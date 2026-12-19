param([string]$Process = "*", [string]$Cache = "")
$ErrorActionPreference = 'Stop'
$taskRoot = Split-Path -Parent $PSScriptRoot
if (-not $Cache) { $Cache = Join-Path $env:LOCALAPPDATA 'MODEVA-bpmn-tools' }
$taskSchemaFile = Join-Path $Cache 'schema\BPMN20.xsd'
if (-not (Test-Path -LiteralPath $taskSchemaFile)) { throw 'Run scripts/prepare_bpmn_tools.py first' }
$taskSchemas = New-Object System.Xml.Schema.XmlSchemaSet
$taskSchemas.XmlResolver = New-Object System.Xml.XmlUrlResolver
$null = $taskSchemas.Add('http://www.omg.org/spec/BPMN/20100524/MODEL', $taskSchemaFile)
$taskSchemas.Compile()
$taskFiles = @(Get-ChildItem -Path (Join-Path $taskRoot "diagrams\bpmn\$Process\*.bpmn") -File)
if ($taskFiles.Count -eq 0) { throw 'No BPMN files matched' }
foreach ($taskFile in $taskFiles) {
    $taskErrors = New-Object 'System.Collections.Generic.List[string]'
    $taskSettings = New-Object System.Xml.XmlReaderSettings
    $taskSettings.Schemas = $taskSchemas
    $taskSettings.ValidationType = [System.Xml.ValidationType]::Schema
    $taskSettings.DtdProcessing = [System.Xml.DtdProcessing]::Prohibit
    $taskSettings.add_ValidationEventHandler({ param($sender, $eventArgs) $taskErrors.Add($eventArgs.Message) })
    $taskReader = [System.Xml.XmlReader]::Create($taskFile.FullName, $taskSettings)
    try { while ($taskReader.Read()) {} } finally { $taskReader.Close() }
    if ($taskErrors.Count) { throw ($taskErrors -join "`n") }
    Write-Output ("Passed XSD: " + $taskFile.Directory.Name + '/' + $taskFile.Name)
}
Write-Output ("Validated " + $taskFiles.Count + ' BPMN files against cached BPMN XSDs; actual download/mirror provenance is in the cache manifest. Document validation only.')
