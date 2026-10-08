$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$assetRoot = Join-Path $projectRoot 'assets'
$assetRecords = @()
foreach ($manifest in @('sources.json', 'mac-sources.json')) {
  $assetRecords += Get-Content -LiteralPath (Join-Path $assetRoot $manifest) -Raw | ConvertFrom-Json
}
foreach ($assetRecord in ($assetRecords | Group-Object file | ForEach-Object { $_.Group[0] })) {
  $assetPath = [IO.Path]::GetFullPath((Join-Path $assetRoot $assetRecord.file))
  if (-not $assetPath.StartsWith($assetRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) { throw 'Invalid asset path' }
  if (Test-Path -LiteralPath $assetPath) { continue }
  Invoke-WebRequest -Uri $assetRecord.url -OutFile $assetPath -UseBasicParsing
  Write-Output "Restored $($assetRecord.file)"
}
