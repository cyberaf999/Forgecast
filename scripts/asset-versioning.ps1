# Shared by scripts\bump-asset-versions.ps1 and the asset-version check in
# scripts\check.ps1. Dot-source this file rather than duplicating the logic.
#
# HTML pages load css/js as plain <link>/<script> tags with a manual
# "?v=<token>" cache-busting query string (Apache serves the .html files
# directly; there is no PHP templating step to compute this at request time).
# A forgotten version bump after editing css/js is a real, recurring class of
# bug: the browser keeps serving a stale cached copy. Hashing the referenced
# file's actual bytes removes the human step entirely — the version string is
# only ever "wrong" if the referenced file itself is stale.

function Get-AssetVersionToken {
    param([Parameter(Mandatory)][string] $FilePath)

    $hash = Get-FileHash -LiteralPath $FilePath -Algorithm SHA256
    return $hash.Hash.Substring(0, 10).ToLowerInvariant()
}

# Matches local (non-http, non-data) css/js references with an optional
# existing "?v=..." query string, e.g.:
#   href="css/cashier.css?v=20260908-27"   src="JS/cashier.js?v=20260902-2"
$script:AssetReferencePattern = '(?<attr>href|src)="(?<path>(?:css|JS)/[A-Za-z0-9_.\-]+\.(?:css|js))(?:\?v=[^"]*)?"'

function Get-VersionedAssetReferences {
    param([Parameter(Mandatory)][string] $Html)

    [regex]::Matches($Html, $script:AssetReferencePattern)
}
