$ErrorActionPreference = 'Stop'

# Java source se data banta hai jo Vercel seedha serve karta hai.
Push-Location $PSScriptRoot
try {
    java PuzzleData.java --write
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
    Pop-Location
}
