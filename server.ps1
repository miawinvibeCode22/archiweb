$port = 3000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Prefixes.Add("http://127.0.0.1:$port/")

try {
    $listener.Start()
    Write-Host "Server running at http://localhost:$port/"
} catch {
    $port = 8080
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://localhost:$port/")
    $listener.Prefixes.Add("http://127.0.0.1:$port/")
    $listener.Start()
    Write-Host "Server running at http://localhost:$port/"
}

$webRoot = $PSScriptRoot

try {
    while ($listener.IsListening) {
        try {
            $context = $listener.GetContext()
            $request = $context.Request
            $response = $context.Response
            
            $path = $request.Url.LocalPath
            if ($path -eq '/' -or [string]::IsNullOrWhiteSpace($path)) { 
                $path = '/index.html' 
            }
            
            $relativePath = $path.TrimStart('/').Replace('/', '\')
            $filePath = [System.IO.Path]::Combine($webRoot, $relativePath)
            
            if (Test-Path $filePath -PathType Leaf) {
                $bytes = [System.IO.File]::ReadAllBytes($filePath)
                $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                switch ($ext) {
                    '.html' { $response.ContentType = 'text/html' }
                    '.jpg'  { $response.ContentType = 'image/jpeg' }
                    '.jpeg' { $response.ContentType = 'image/jpeg' }
                    '.png'  { $response.ContentType = 'image/png' }
                    '.js'   { $response.ContentType = 'text/javascript' }
                    '.css'  { $response.ContentType = 'text/css' }
                    default { $response.ContentType = 'application/octet-stream' }
                }
                $response.ContentLength64 = $bytes.Length
                if ($request.HttpMethod -ne 'HEAD') {
                    $response.OutputStream.Write($bytes, 0, $bytes.Length)
                }
            } else {
                $response.StatusCode = 404
            }
            $response.OutputStream.Close()
        } catch {
            Write-Host "Request error: $_"
        }
    }
} finally {
    if ($listener.IsListening) {
        $listener.Stop()
    }
}
