# Sổ tay phím tắt Windows

Website tĩnh tiếng Việt để tra cứu phím tắt Windows: tìm kiếm có dấu hoặc không dấu, lọc theo nhóm thao tác (Soạn thảo, Duyệt web, Cửa sổ) và nút xóa lọc.

Trang thử nghiệm theo skill `github-web-builder`: HTML, CSS và JavaScript thuần, không cần build, xuất bản bằng GitHub Pages.

## Chạy tại máy

    python3 -m http.server 8080 --bind 127.0.0.1

Mở http://127.0.0.1:8080/ . Trên Windows có thể dùng `py -3` thay cho `python3`.

## Sửa nội dung

- Thêm hoặc sửa phím tắt: sửa danh sách `<li data-topic="...">` trong `index.html`.
- Giao diện: `styles.css`. Tìm kiếm và lọc: `app.js`.
- Đường dẫn dùng dạng tương đối (`./styles.css`, `./app.js`) để chạy đúng cả ở thư mục con của GitHub Pages.

## Xuất bản

GitHub Pages, nguồn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`. File `.nojekyll` để Pages phục vụ nguyên trạng, không qua Jekyll.
