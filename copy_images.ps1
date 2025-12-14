$source = "Resume"
$dest = "assets\img"
# Get all files including hidden/dotfiles
$files = Get-ChildItem -Path $source -Force | Where-Object { $_.Name -like "*.jpg" }
$count = 0

Write-Host "Found $($files.Count) images."

foreach ($file in $files) {
    $count++
    $newName = "gallery-item-$count.jpg"
    Copy-Item -Path $file.FullName -Destination "$dest\$newName" -Force
}

Write-Host "COPIED_COUNT:$count"
