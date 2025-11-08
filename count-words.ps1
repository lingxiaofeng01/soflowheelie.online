$content = Get-Content app/page.tsx -Raw
# Remove JSX tags and code
$text = $content -replace '<[^>]+>', ' '
$text = $text -replace '\{[^}]+\}', ' '
$text = $text -replace '[^\w\s]', ' '
$text = $text -replace '\s+', ' '
$words = ($text -split '\s+') | Where-Object { $_.Length -gt 0 }
Write-Host "Total words: $($words.Count)"

# Count keyword occurrences
$keyword = "SoFlo Wheelie Life"
$keywordCount = ([regex]::Matches($content, [regex]::Escape($keyword))).Count
Write-Host "Keyword '$keyword' appears: $keywordCount times"

# Calculate density (Method 1: keyword phrase as 3 words)
$density1 = [math]::Round(($keywordCount * 3 / $words.Count) * 100, 2)
Write-Host "Keyword density (3-word method): $density1%"

# Calculate density (Method 2: keyword phrase as 1 occurrence)
$density2 = [math]::Round(($keywordCount / $words.Count) * 100, 2)
Write-Host "Keyword density (1-occurrence method): $density2%"

