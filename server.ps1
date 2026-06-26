# ==========================================================================
# STRIVORA LOCAL SERVER - SYSTEM.NET.HTTPLISTENER
# ==========================================================================

$port = 8000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")

try {
    $listener.Start()
    Write-Host "==========================================" -ForegroundColor Green
    Write-Host " Strivora Web Server Running Successfully!" -ForegroundColor Green
    Write-Host " Serving files from: $pwd" -ForegroundColor Yellow
    Write-Host " Access page at:     http://localhost:$port/" -ForegroundColor Cyan
    Write-Host " Press [Ctrl+C] to stop the server." -ForegroundColor Red
    Write-Host "==========================================" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Could not start listener on port $port. Check if port is already in use." -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Exit
}

# Infinite loop handling requests
while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $localPath = $request.Url.LocalPath
        
        # Default document redirect
        if ($localPath -eq "/" -or $localPath -eq "") {
            $localPath = "/index.html"
        }
        
        # Combine relative request path with current directory
        $cleanPath = $localPath.Replace("/", "\").TrimStart("\")
        $filePath = Join-Path $pwd.Path $cleanPath
        
        # Check if requested file exists
        if (Test-Path $filePath -PathType Leaf) {
            # Determine Content-Type based on extension
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = "application/octet-stream"
            
            switch ($ext) {
                ".html" { $contentType = "text/html; charset=utf-8" }
                ".htm"  { $contentType = "text/html; charset=utf-8" }
                ".css"  { $contentType = "text/css" }
                ".js"   { $contentType = "application/javascript" }
                ".jpg"  { $contentType = "image/jpeg" }
                ".jpeg" { $contentType = "image/jpeg" }
                ".png"  { $contentType = "image/png" }
                ".gif"  { $contentType = "image/gif" }
                ".svg"  { $contentType = "image/svg+xml" }
                ".ico"  { $contentType = "image/x-icon" }
                ".json" { $contentType = "application/json" }
            }
            
            # Read binary file content
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            
            # Formulate response
            $response.ContentType = $contentType
            $response.ContentLength64 = $bytes.Length
            $response.StatusCode = 200
            
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            
            # Console Logging: Green for success
            Write-Host "[$((Get-Date).ToString("HH:mm:ss"))] 200 OK  - GET $localPath ($contentType, $($bytes.Length) bytes)" -ForegroundColor Green
        } else {
            # Handle Not Found (404)
            $response.StatusCode = 404
            $notFoundMsg = "404 - File Not Found: $localPath"
            $bytes = [System.Text.Encoding]::UTF8.GetBytes($notFoundMsg)
            $response.ContentType = "text/plain"
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            
            # Console Logging: Yellow for missing resources
            Write-Host "[$((Get-Date).ToString("HH:mm:ss"))] 404 FAIL - GET $localPath" -ForegroundColor Yellow
        }
    } catch {
        # Log request error
        Write-Host "[$((Get-Date).ToString("HH:mm:ss"))] ERROR  - GET $localPath | $_" -ForegroundColor Red
    } finally {
        if ($null -ne $response) {
            $response.Close()
        }
    }
}
