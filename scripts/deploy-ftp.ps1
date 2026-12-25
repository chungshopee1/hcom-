# Tải thư mục out/ lên hosting qua FTPS (FTP có mã hoá). Mật khẩu chỉ nhập lúc chạy, không lưu vào đâu.
param(
  [string]$Server = "trenton.maychu.cloud",
  [string]$RemoteDir = ""
)
$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$out = Join-Path (Split-Path $PSScriptRoot -Parent) "out"
if (-not (Test-Path (Join-Path $out "index.html"))) { Write-Host "Chưa có thư mục out. Chạy: npm run build:static" -ForegroundColor Red; exit 1 }

$user = Read-Host "Tên đăng nhập FTP (trong email hosting)"
$secure = Read-Host "Mật khẩu FTP" -AsSecureString
$cred = New-Object System.Net.NetworkCredential($user, $secure)

function New-FtpRequest([string]$path, [string]$method) {
  $req = [System.Net.FtpWebRequest]::Create("ftp://$Server/$path")
  $req.Method = $method
  $req.Credentials = $cred
  $req.EnableSsl = $true
  $req.UsePassive = $true
  $req.UseBinary = $true
  $req.KeepAlive = $true
  return $req
}

function Get-FtpList([string]$path) {
  $res = (New-FtpRequest $path ([System.Net.WebRequestMethods+Ftp]::ListDirectory)).GetResponse()
  $reader = New-Object System.IO.StreamReader($res.GetResponseStream())
  $names = $reader.ReadToEnd() -split "`r?`n" | Where-Object { $_ }
  $reader.Close(); $res.Close()
  return $names | ForEach-Object { ($_ -split "/")[-1] }
}

try { $root = Get-FtpList "" }
catch { Write-Host "Không đăng nhập được: $($_.Exception.Message)" -ForegroundColor Red; exit 1 }

if (-not $RemoteDir) {
  if ($root -contains "domains") { $RemoteDir = "domains/hcomgroup.vn/public_html" }   # DirectAdmin
  elseif ($root -contains "public_html") { $RemoteDir = "public_html" }                # cPanel
  else { Write-Host "Thư mục gốc FTP gồm: $($root -join ', ')"; $RemoteDir = Read-Host "Nhập thư mục web (để trống nếu chính là thư mục gốc)" }
}
$prefix = if ($RemoteDir) { "$RemoteDir/" } else { "" }
Write-Host "Sẽ tải lên: $Server/$prefix"
Write-Host "Đang có sẵn: $((Get-FtpList $RemoteDir) -join ', ')"
if ((Read-Host "File trùng tên sẽ bị ghi đè. Tiếp tục? (y/n)") -ne "y") { exit 0 }

# Tạo thư mục (bỏ qua nếu đã tồn tại)
$dirs = Get-ChildItem $out -Recurse -Directory -Force | Sort-Object { $_.FullName.Length }
foreach ($d in $dirs) {
  $rel = $d.FullName.Substring($out.Length + 1).Replace("\", "/")
  try { (New-FtpRequest "$prefix$rel" ([System.Net.WebRequestMethods+Ftp]::MakeDirectory)).GetResponse().Close() } catch {}
}

$files = Get-ChildItem $out -Recurse -File -Force
$i = 0; $failed = @()
foreach ($f in $files) {
  $i++
  $rel = $f.FullName.Substring($out.Length + 1).Replace("\", "/")
  Write-Progress -Activity "Đang tải lên" -Status "$i/$($files.Count) $rel" -PercentComplete (100 * $i / $files.Count)
  try {
    $req = New-FtpRequest "$prefix$rel" ([System.Net.WebRequestMethods+Ftp]::UploadFile)
    $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
    $stream = $req.GetRequestStream(); $stream.Write($bytes, 0, $bytes.Length); $stream.Close()
    $req.GetResponse().Close()
  } catch { $failed += "$rel : $($_.Exception.Message)" }
}
Write-Progress -Activity "Đang tải lên" -Completed

if ($failed.Count) { Write-Host "Lỗi $($failed.Count)/$($files.Count) file:" -ForegroundColor Red; $failed | Select-Object -First 10 }
else { Write-Host "Xong: đã tải $($files.Count) file." -ForegroundColor Green }
