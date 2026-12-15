# HCOM GROUP – Website

Next.js 16 + Tailwind CSS 4 · Landing page cho Công ty TNHH HCOM GROUP.

## Chạy local
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Chỉnh nội dung
Mọi thông tin (hotline, Zalo, email, địa chỉ, số liệu, dịch vụ, đánh giá, FAQ) nằm trong `src/lib/site.ts`.
Các dòng có `TODO` là nội dung mẫu – cần thay bằng thông tin thật. Đổi tên miền thật ở `site.url`.

## Đẩy lên GitHub
```bash
git init && git add . && git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/hcom-group.git
git push -u origin main
```

## Deploy lên Hostinger (gói có Node.js: Business / Cloud / VPS)
1. hPanel → **Websites → Add website → Node.js Apps**.
2. Chọn **Import Git Repository**, kết nối GitHub và chọn repo `hcom-group`, branch `main`.
3. Framework: **Next.js**, Node 20 hoặc 22. Build: `npm run build`, Start: `npm start`.
4. Trỏ tên miền về ứng dụng, bật SSL. Mỗi lần `git push`, bấm **Redeploy**.

> Lưu ý: gói shared hosting thường (Premium/Single) không chạy được Node.js.
