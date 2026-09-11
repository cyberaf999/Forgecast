$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$php = 'C:\xampp\php\php.exe'
. (Join-Path $PSScriptRoot 'asset-versioning.ps1')

if (-not (Test-Path -LiteralPath $php)) {
    throw 'XAMPP PHP was not found.'
}

# Source grep. This used to shell out to ripgrep, which meant every check
# below silently did not run on a machine without rg on PATH. Select-String
# is built in, so the guards always run.
#
# Matching is case-sensitive to match ripgrep's default, and the directories
# ripgrep skipped via .gitignore are skipped here explicitly.
function Find-SourcePattern {
    param(
        [Parameter(Mandatory)][string]   $Pattern,
        [Parameter(Mandatory)][string[]] $Path,
        [string[]] $Include     = @(),
        [string[]] $ExcludeLeaf = @()
    )

    $skipDirectories = @('.git', 'lib', 'vendor', 'node_modules', 'storage', 'uploads')

    $files = New-Object System.Collections.Generic.List[System.IO.FileInfo]
    foreach ($target in $Path) {
        if (-not (Test-Path -LiteralPath $target)) { continue }
        if (Test-Path -LiteralPath $target -PathType Leaf) {
            $files.Add((Get-Item -LiteralPath $target))
        } else {
            foreach ($file in Get-ChildItem -LiteralPath $target -Recurse -File) {
                $files.Add($file)
            }
        }
    }

    foreach ($file in $files) {
        $relative = $file.FullName
        if ($relative.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase)) {
            $relative = $relative.Substring($root.Length).TrimStart('\')
        }

        $segments = $relative -split '\\'
        $skipped = $false
        for ($i = 0; $i -lt $segments.Count - 1; $i++) {
            if ($skipDirectories -contains $segments[$i]) { $skipped = $true; break }
        }
        if ($skipped) { continue }

        if ($ExcludeLeaf -contains $file.Name) { continue }

        if ($Include.Count) {
            $included = $false
            foreach ($glob in $Include) {
                if ($file.Name -like $glob) { $included = $true; break }
            }
            if (-not $included) { continue }
        }

        Select-String -LiteralPath $file.FullName -Pattern $Pattern -CaseSensitive |
            ForEach-Object { '{0}:{1}:{2}' -f $relative, $_.LineNumber, $_.Line.Trim() }
    }
}

$failed = @()
Get-ChildItem -LiteralPath $root -Recurse -Filter '*.php' |
    Where-Object { $_.FullName -notlike "*\lib\*" } |
    ForEach-Object {
    & $php -l $_.FullName | Out-Null
    if ($LASTEXITCODE -ne 0) { $failed += $_.FullName }
}
if ($failed.Count) { throw "PHP lint failed: $($failed -join ', ')" }

& $php (Join-Path $root 'scripts\test_sales_forecast.php') | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'Sales forecast regression tests failed.' }

& $php (Join-Path $root 'scripts\test_product_import.php') | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'Product CSV import tests failed.' }

& $php (Join-Path $root 'scripts\test_auth_security.php') | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'Authentication security regression tests failed.' }

& $php (Join-Path $root 'scripts\test_mfa_security.php') | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'MFA security regression tests failed.' }

# Single-quoted so $exception stays literal. Written in double quotes this
# expanded to an empty variable, leaving a pattern that could never match the
# leaked-exception-message case it exists to catch.
$forbiddenPattern = '''error''\s*=>\s*\$exception->getMessage|MAIL_PASSWORD\s*=\s*''[^'']+|password''\s*=>\s*''1234'''
$forbidden = Find-SourcePattern -Pattern $forbiddenPattern -Path $root
if ($forbidden) {
    throw "Forbidden security pattern found:`n$($forbidden -join "`n")"
}

$loginEnumeration = Find-SourcePattern `
    -Pattern 'account_status|This account has been archived|This account is disabled' `
    -Path (Join-Path $root 'api\auth\login.php')
if ($loginEnumeration) {
    throw "Login account-enumeration response found:`n$($loginEnumeration -join "`n")"
}

$runtimeDdl = Find-SourcePattern `
    -Pattern 'CREATE TABLE IF NOT EXISTS|ALTER TABLE|SHOW COLUMNS|SHOW INDEX' `
    -Path (Join-Path $root 'api') -Include '*.php'
if ($runtimeDdl) {
    throw "Runtime DDL found in API code:`n$($runtimeDdl -join "`n")"
}

$duplicateLocalRedirects = Find-SourcePattern `
    -Pattern 'http://forgecast\.local' `
    -Path (Join-Path $root 'JS') -Include '*.js' -ExcludeLeaf 'api.js'
if ($duplicateLocalRedirects) {
    throw "Hardcoded local URL outside shared frontend config:`n$($duplicateLocalRedirects -join "`n")"
}

$stalePaginationUi = Find-SourcePattern `
    -Pattern 'activity-log-pagination|accounts-pagination|products-pagination|pagination-btn|pagination-info|table-filler-row' `
    -Path $root -Include '*.html', '*.js', '*.css'
if ($stalePaginationUi) {
    throw "Stale pagination UI found after the infinite-scroll migration:`n$($stalePaginationUi -join "`n")"
}

$disabledFrontendStubs = Find-SourcePattern `
    -Pattern 'const\s+[A-Za-z0-9_]+\s*=\s*null;' `
    -Path (Join-Path $root 'JS') -Include '*.js'
if ($disabledFrontendStubs) {
    throw "Disabled frontend stubs found; remove their unreachable code instead:`n$($disabledFrontendStubs -join "`n")"
}

$obsoletePurchaseUi = Find-SourcePattern `
    -Pattern 'bulk-restock|bulkRestock|purchasePanel|restock-modal' `
    -Path (Join-Path $root 'JS'), (Join-Path $root 'css'), (Join-Path $root 'dashboard_admin.html') `
    -Include '*.js', '*.css', '*.html'
if ($obsoletePurchaseUi) {
    throw "Obsolete direct-restock UI found after the procurement migration:`n$($obsoletePurchaseUi -join "`n")"
}

$obsoleteForecastUi = Find-SourcePattern `
    -Pattern 'dashboardSalesForecastPanel|dashboardForecastChart|forecastChartWrap|forecastChartTooltip|forecastSummaryGrid|forecastTotalSales|forecastDailyAverage|forecastState|forecastModelNote|dashboard-sales-forecast|dashboard-forecast-chart-svg' `
    -Path (Join-Path $root 'JS'), (Join-Path $root 'css'), (Join-Path $root 'dashboard_admin.html') `
    -Include '*.js', '*.css', '*.html'
if ($obsoleteForecastUi) {
    throw "Obsolete standalone sales-forecast UI found after chart consolidation:`n$($obsoleteForecastUi -join "`n")"
}

$frontendFailures = @()
Get-ChildItem -LiteralPath $root -Filter '*.html' | ForEach-Object {
    $htmlFile = $_
    $html = [System.IO.File]::ReadAllText($htmlFile.FullName)
    $ids = [regex]::Matches($html, '\bid\s*=\s*["'']([^"'']+)["'']') |
        ForEach-Object { $_.Groups[1].Value }
    $duplicates = $ids | Group-Object | Where-Object { $_.Count -gt 1 }
    foreach ($duplicate in $duplicates) {
        $frontendFailures += "$($htmlFile.Name): duplicate id '$($duplicate.Name)'"
    }

    $assets = [regex]::Matches($html, '\b(?:src|href)\s*=\s*["'']([^"'']+)["'']') |
        ForEach-Object { $_.Groups[1].Value }
    foreach ($asset in $assets) {
        if ($asset -match '^(?:#|https?:|data:|mailto:|tel:|javascript:)') { continue }
        $cleanAsset = ($asset -split '[?#]')[0]
        if ([string]::IsNullOrWhiteSpace($cleanAsset)) { continue }
        $assetPath = Join-Path $htmlFile.DirectoryName ([Uri]::UnescapeDataString($cleanAsset).Replace('/', '\'))
        if (-not (Test-Path -LiteralPath $assetPath)) {
            $frontendFailures += "$($htmlFile.Name): missing asset '$asset'"
        }
    }

    $knownIds = @{}
    $ids | ForEach-Object { $knownIds[$_] = $true }
    $scriptSources = [regex]::Matches($html, '<script[^>]+src\s*=\s*["'']([^"'']+)["'']') |
        ForEach-Object { $_.Groups[1].Value }
    foreach ($scriptSource in $scriptSources) {
        if ($scriptSource -match '^(?:https?:|data:)') { continue }
        $cleanScript = ($scriptSource -split '[?#]')[0]
        $scriptPath = Join-Path $htmlFile.DirectoryName ([Uri]::UnescapeDataString($cleanScript).Replace('/', '\'))
        if (-not (Test-Path -LiteralPath $scriptPath)) { continue }
        $javascript = [System.IO.File]::ReadAllText($scriptPath)
        $elementReferences = [regex]::Matches($javascript, 'getElementById\(["'']([^"'']+)["'']\)') |
            ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
        foreach ($elementId in $elementReferences) {
            if (-not $knownIds.ContainsKey($elementId)) {
                $frontendFailures += "$($htmlFile.Name): '$scriptSource' references missing id '$elementId'"
            }
        }
    }
}

Get-ChildItem -LiteralPath (Join-Path $root 'JS') -Filter '*.js' | ForEach-Object {
    $javascript = [System.IO.File]::ReadAllText($_.FullName)
    $apiReferences = [regex]::Matches($javascript, '(api/[A-Za-z0-9_./-]+\.php)') |
        ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
    foreach ($apiReference in $apiReferences) {
        $apiPath = Join-Path $root $apiReference.Replace('/', '\')
        if (-not (Test-Path -LiteralPath $apiPath)) {
            $frontendFailures += "$($_.Name): missing API endpoint '$apiReference'"
        }
    }
}

if ($frontendFailures.Count) {
    throw "Frontend integrity checks failed:`n$($frontendFailures -join "`n")"
}

$staleAssetVersions = @()
Get-ChildItem -LiteralPath $root -Filter '*.html' | ForEach-Object {
    $htmlFile = $_
    $html = [System.IO.File]::ReadAllText($htmlFile.FullName)
    foreach ($match in (Get-VersionedAssetReferences -Html $html)) {
        $relativePath = $match.Groups['path'].Value
        $assetPath = Join-Path $root ($relativePath.Replace('/', '\'))
        if (-not (Test-Path -LiteralPath $assetPath -PathType Leaf)) { continue }

        $expectedToken = Get-AssetVersionToken -FilePath $assetPath
        $expectedSuffix = '?v=' + $expectedToken + '"'
        if (-not $match.Value.EndsWith($expectedSuffix)) {
            $staleAssetVersions += "$($htmlFile.Name): '$relativePath' cache-busting version is stale"
        }
    }
}
if ($staleAssetVersions.Count) {
    throw "Stale asset version found (run scripts\bump-asset-versions.ps1):`n$($staleAssetVersions -join "`n")"
}

$manifestPath = Join-Path $root 'site.webmanifest'
if (-not (Test-Path -LiteralPath $manifestPath)) {
    throw 'site.webmanifest is missing.'
}

try {
    $manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
} catch {
    throw "site.webmanifest is invalid JSON: $($_.Exception.Message)"
}

if (-not $manifest.name -or -not $manifest.short_name -or -not $manifest.start_url) {
    throw 'site.webmanifest is missing required application metadata.'
}

foreach ($icon in @($manifest.icons)) {
    if (-not $icon.src) { throw 'site.webmanifest contains an icon without a src.' }
    $iconPath = Join-Path $root ([string] $icon.src).Replace('/', '\')
    if (-not (Test-Path -LiteralPath $iconPath -PathType Leaf)) {
        throw "site.webmanifest references missing icon '$($icon.src)'."
    }
}

Write-Host 'Static checks passed.' -ForegroundColor Green
exit 0
