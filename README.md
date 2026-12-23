# SPQM Exam Review Website

Trang web ôn tập môn **Software Process and Quality Management (SPQM)** bám sát tài liệu `SPQM_Review_Student_Updated.pdf` và 14 file bài giảng (`Lecture 01` – `Lecture 14`), tối ưu học trên điện thoại qua **GitHub Pages**.

## Tính năng chính

1. **Tổng quan (`index.html`)**: Theo dõi số lượt thi, điểm cao nhất, số câu hay sai, độ vững theo từng bài giảng, lịch sử làm bài và xuất/nhập file sao lưu tiến độ (`.json`) giữa laptop và điện thoại.
2. **Chế độ Học — Chấm điểm ngay (`study.html`)**:
   - Trả lời từng câu và được chấm điểm trực tiếp theo thang 10 (`Điểm: X.X/10`), hiện số câu đúng/sai, chuỗi đúng liên tiếp, thanh tiến độ xanh/đỏ, giải thích Anh–Việt và trích dẫn slide ngay sau khi chọn đáp án.
   - Hỗ trợ học lần lượt từng bài giảng, ưu tiên câu chưa vững hoặc học lại câu hay sai; nếu dừng giữa chừng chỉ chấm theo số câu đã trả lời.
3. **Kiểm tra Trắc Nghiệm (`quiz.html`)**:
   - Đầy đủ 45 câu trắc nghiệm (Part I).
   - 3 chế độ: **Thi thử như kiểm tra** (đếm ngược thời gian, bảng nhảy câu, gắn cờ xem lại), **Luyện tập chấm ngay**, và **Ôn câu hay sai**.
   - Hỗ trợ trộn câu hỏi, trộn đáp án A/B/C/D, thi lại không giới hạn và giải thích + trích dẫn số slide từng bài giảng.
3. **Ngân hàng câu hay sai (`mistakes.html`)**:
   - Tự động lưu và xếp hạng những câu bạn hay trả lời sai (kèm số lần sai và tỷ lệ sai).
   - Trả lời đúng 2 lần liên tiếp sẽ tự động đánh dấu đã khắc phục.
   - Bấm 1 chạm để tạo đề luyện riêng cho các câu hay sai hoặc câu đánh dấu ⭐ khó.
4. **Trang riêng Câu trả lời ngắn & Tự luận (`written.html`)**:
   - Toàn bộ **19 câu trả lời ngắn (Part II)** và **8 câu tự luận tình huống / 32 ý (Part III)**.
   - Đáp án chuẩn theo slide hiển thị trực tiếp bên dưới từng câu/từng ý, kèm tóm tắt tiếng Việt, tìm kiếm theo từ khóa, lọc theo bài giảng, chế độ làm mờ đáp án để tự nhẩm và đánh dấu "Đã thuộc".

## Cách đưa lên GitHub Pages để học bằng điện thoại

1. Đăng nhập GitHub và tạo 1 repository mới (ví dụ: `spqm-review`, để **Public**, không cần tick README).
2. Mở terminal tại thư mục `spqm-review-web` và chạy:
   ```bash
   git remote add origin https://github.com/<ten-github-cua-ban>/spqm-review.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** · Folder: **`/ (root)`** → bấm **Save**.
4. Chờ 1–2 phút, mở link `https://<ten-github-cua-ban>.github.io/spqm-review/` trên điện thoại để học mọi lúc mọi nơi!
