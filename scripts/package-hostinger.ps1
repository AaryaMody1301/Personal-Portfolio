# Compatibility entry point for the existing Windows release process.
$ErrorActionPreference = 'Stop'
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    npm run package:hostinger
    if ($LASTEXITCODE -ne 0) { throw 'Hostinger packaging failed' }
} finally {
    Pop-Location
}
