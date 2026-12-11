<#
.SYNOPSIS
Starts the local booking service and portal. Press Ctrl+C to stop both.
.DESCRIPTION
Requires Python with booking-service dependencies and the portal's npm
dependencies to be installed. The CARE backend must be started separately.
The portal calls the booking service, which requires the CARE backend for team data.
#>
param(
    [string]$BookingServicePath = "$env:USERPROFILE\work\booking-service",
    [string]$Python = "python"
)

$ErrorActionPreference = "Stop"
$portalPath = $PSScriptRoot
$appPath = Join-Path $BookingServicePath "app.py"
$vitePath = Join-Path $portalPath "node_modules\vite\bin\vite.js"
$processes = @()
$oldPort = $env:PORT
$oldDebug = $env:DEBUG

try {
    if (-not (Test-Path -LiteralPath $appPath -PathType Leaf)) {
        throw "Booking service not found: $appPath"
    }
    if (-not (Test-Path -LiteralPath $vitePath -PathType Leaf)) {
        throw "Portal dependencies are missing. Run npm install in $portalPath."
    }

    $pythonCommand = (Get-Command $Python -CommandType Application -ErrorAction Stop).Source
    $nodeCommand = (Get-Command node.exe -CommandType Application -ErrorAction Stop).Source
    & $pythonCommand -c "import flask, requests, dateutil, redis"
    if ($LASTEXITCODE -ne 0) {
        throw "Python dependencies are missing. Install $BookingServicePath\requirements.txt using $pythonCommand."
    }

    foreach ($port in @(5000, 3000)) {
        $listener = [System.Net.Sockets.TcpListener]::new(
            [System.Net.IPAddress]::Any, $port
        )
        try {
            $listener.ExclusiveAddressUse = $true
            $listener.Start()
        } catch {
            throw "Cannot listen on port ${port}. Check whether another process is using it. $($_.Exception.Message)"
        } finally {
            $listener.Stop()
        }
    }

    # Disable Flask's reloader so the launched process can be stopped reliably.
    $env:PORT = "5000"
    $env:DEBUG = "False"
    $processes += Start-Process -FilePath $pythonCommand -ArgumentList "-u", "`"$appPath`"" `
        -WorkingDirectory $BookingServicePath -NoNewWindow -PassThru
    $processes += Start-Process -FilePath $nodeCommand -ArgumentList "`"$vitePath`"", "--strictPort" `
        -WorkingDirectory $portalPath -NoNewWindow -PassThru

    foreach ($url in @("http://127.0.0.1:5000/health", "http://127.0.0.1:3000/")) {
        $ready = $false
        $deadline = (Get-Date).AddSeconds(30)
        while ((Get-Date) -lt $deadline) {
            foreach ($process in $processes) {
                $process.Refresh()
                if ($process.HasExited) {
                    throw "A server exited during startup (PID $($process.Id), exit code $($process.ExitCode))."
                }
            }
            try {
                $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2
                if ($response.StatusCode -eq 200) {
                    $ready = $true
                    break
                }
            } catch {
                Start-Sleep -Milliseconds 500
            }
        }
        if (-not $ready) {
            throw "Server did not become ready at $url within 30 seconds."
        }
    }

    Write-Host "`nBooking service: http://127.0.0.1:5000/health"
    Write-Host "Booking portal:  http://127.0.0.1:3000/"
    Write-Warning "Start the CARE backend separately. Doctors must have CARE schedules configured for the selected date."
    Write-Host "Press Ctrl+C to stop both servers."

    while ($true) {
        Start-Sleep -Seconds 1
        foreach ($process in $processes) {
            $process.Refresh()
            if ($process.HasExited) {
                throw "A server exited (PID $($process.Id), exit code $($process.ExitCode)). Stopping the other server."
            }
        }
    }
} finally {
    foreach ($process in $processes) {
        $process.Refresh()
        if (-not $process.HasExited) {
            Stop-Process -Id $process.Id
        }
    }
    $env:PORT = $oldPort
    $env:DEBUG = $oldDebug
}
