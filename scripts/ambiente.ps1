# Execute: . ./scripts/ambiente.ps1
# Usa Node já instalado ou a instalação portátil preparada neste computador.
$nodeCommand = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCommand) {
    $portableRoot = Join-Path $env:LOCALAPPDATA 'PortalJornadas/node'
    $portableNode = Get-ChildItem -LiteralPath $portableRoot -Directory -ErrorAction SilentlyContinue |
        Where-Object { Test-Path -LiteralPath (Join-Path $_.FullName 'node.exe') } |
        Sort-Object Name -Descending | Select-Object -First 1
    if (-not $portableNode) {
        throw 'Instale Node.js 24 LTS (com npm), abra outro terminal e tente novamente.'
    }
    $env:PATH = "$($portableNode.FullName);$env:PATH"
}
$env:NEXT_TELEMETRY_DISABLED = '1'
node --version
npm.cmd --version
