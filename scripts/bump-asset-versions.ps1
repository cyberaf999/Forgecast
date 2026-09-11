# Rewrites the "?v=" cache-busting query string on every local css/js
# <link>/<script> reference in the top-level *.html pages so it matches a hash
# of that file's current content. Run this after editing any css/js file and
# before committing — it replaces manually incrementing version suffixes
# (easy to forget) with a value that is always correct by construction.
#
# Usage: C:\xampp\php\php.exe -v ; powershell -ExecutionPolicy Bypass -File scripts\bump-asset-versions.ps1

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
. (Join-Path $PSScriptRoot 'asset-versioning.ps1')

$changedFiles = @()

Get-ChildItem -LiteralPath $root -Filter '*.html' | ForEach-Object {
    $htmlFile = $_
    $html = [System.IO.File]::ReadAllText($htmlFile.FullName)
    $original = $html
    $updatedAny = $false

    foreach ($match in (Get-VersionedAssetReferences -Html $html)) {
        $relativePath = $match.Groups['path'].Value
        $assetPath = Join-Path $root ($relativePath.Replace('/', '\'))
        if (-not (Test-Path -LiteralPath $assetPath -PathType Leaf)) {
            Write-Warning "$($htmlFile.Name): referenced asset not found, skipping: $relativePath"
            continue
        }

        $token = Get-AssetVersionToken -FilePath $assetPath
        $attr = $match.Groups['attr'].Value
        # Built with concatenation, not "...$var?v=$token..." interpolation:
        # PowerShell parses a "?" immediately after an interpolated variable
        # name as part of the name (silently resolving to nothing) rather
        # than as literal text, which previously dropped the asset path.
        $newTag = $attr + '="' + $relativePath + '?v=' + $token + '"'
        if ($match.Value -ne $newTag) {
            $html = $html.Replace($match.Value, $newTag)
            $updatedAny = $true
        }
    }

    if ($updatedAny -and $html -ne $original) {
        [System.IO.File]::WriteAllText($htmlFile.FullName, $html)
        $changedFiles += $htmlFile.Name
    }
}

if ($changedFiles.Count) {
    Write-Host "Updated asset versions in: $($changedFiles -join ', ')" -ForegroundColor Green
} else {
    Write-Host 'All asset versions already match file content.' -ForegroundColor Green
}
