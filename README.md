# Portfolio Minh Thiện

Dự án Next.js sử dụng App Router (Next 15) để hiển thị portfolio và blog cá nhân. Nội dung được chuyển đổi từ bộ HTML tĩnh trong thư mục gốc.

## Lệnh cơ bản

```bash
npm install
npm run dev
```

Sau đó mở `http://localhost:3000`.

- `npm run build`: build production (đã cấu hình SSG cho từng bài viết)
- `npm run lint`: chạy ESLint với cấu hình Next.js mặc định

## Cấu trúc chính

- `app/page.tsx`: trang landing chính
- `app/blog/page.tsx`: danh sách bài viết
- `app/posts/[slug]/page.tsx`: trang bài viết tĩnh
- `app/components/`: các thành phần chung (header, footer)
- `app/data/posts.ts`: nội dung bài viết dạng dữ liệu
- `app/globals.css`: stylesheet được port từ dự án HTML ban đầu

## Ảnh & phông chữ

- Ảnh được lấy từ Unsplash với cấu hình `next.config.ts` cho phép domain từ xa.
- Font sử dụng `Source Sans 3` thông qua `next/font`.

## Ghi chú

- Form liên hệ và newsletter là form tĩnh (placeholder `action="#"`).
- Nếu cần thêm bài viết mới, chỉ cần bổ sung vào `app/data/posts.ts` và Next.js sẽ tự SSG khi build.
