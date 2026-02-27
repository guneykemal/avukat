$images = @{
    "aile.jpg" = "https://images.unsplash.com/photo-1629218378776-353af7328905?q=80&w=1600"
    "ceza.jpg" = "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1600"
    "miras.jpg" = "https://images.unsplash.com/photo-1555881400-74d7acaacd81?q=80&w=1600"
    "tazminat.jpg" = "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1600"
    "gayrimenkul.jpg" = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600"
    "sigorta.jpg" = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600"
}

$destDir = "public/images/practices"
New-Item -ItemType Directory -Force -Path $destDir

foreach ($name in $images.Keys) {
    $url = $images[$name]
    $path = "$destDir/$name"
    Write-Host "Downloading $name from $url..."
    try {
        Invoke-WebRequest -Uri $url -OutFile $path
    } catch {
        Write-Error "Failed to download $name: $_"
    }
}
