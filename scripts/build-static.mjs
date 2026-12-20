// Xuất site tĩnh (thư mục out/) để tải lên public_html của Hostinger.
import { spawnSync } from "node:child_process";
import { copyFileSync, writeFileSync } from "node:fs";

const r = spawnSync("npx", ["next", "build"], { stdio: "inherit", shell: true, env: { ...process.env, STATIC_EXPORT: "1" } });
if (r.status !== 0) process.exit(r.status ?? 1);

writeFileSync("out/.htaccess", `# HCOM GROUP – cấu hình Apache cho site tĩnh (Hostinger)
Options -Indexes
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On
# Ép HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [L,R=301]
</IfModule>

<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/png "access plus 1 year"
ExpiresByType text/css "access plus 1 year"
ExpiresByType application/javascript "access plus 1 year"
ExpiresByType font/woff2 "access plus 1 year"
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml
</IfModule>
`);
console.log("\nXong: thư mục out/ đã sẵn sàng để tải lên public_html.");
