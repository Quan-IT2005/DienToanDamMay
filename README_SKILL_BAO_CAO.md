# SKILL: Tự Động Viết Báo Cáo Chuyên Sâu >= 65 Trang Chuẩn Mẫu ICTU (Word + PDF + LaTeX)

Tài liệu này đóng gói **quy trình và kỹ năng (Skill)** giúp AI Agent tự động nghiên cứu sâu **Source Code dự án**, **File Word ghi chú**, **Thư mục thực hành** và **Mẫu báo cáo ICTU** để xuất ra bộ báo cáo học phần/đồ án đạt chuẩn **tối thiểu 65 trang** ở cả 3 định dạng: **Word (`.docx`)**, **PDF (`.pdf`)** và **LaTeX (`.tex`)**.

---

## 1. Đầu Vào Cần Chuẩn Bị (Inputs)

1. **File Word ghi chú quá trình thực hành** (ví dụ: `Nhóm M10. Siuuuuuuu.docx`): Trình tự các bước đã học, lệnh terminal, prompt đã dùng.
2. **Thư mục tài liệu / dự án bổ sung** (ví dụ: `chuyển đổi số/basinCatalog/`): Mã nguồn, hướng dẫn (`.md`), script sinh dữ liệu.
3. **Thư mục mẫu báo cáo chuẩn ICTU** (`Mau_DA_KLTN_ICTU/Template_DA_KLTN_ICTU/`): Khung `.tex`, logo trường (`logo_ictu.jpg`), mẫu Lời cam đoan, Lời cảm ơn, Nhận xét GVHD.
4. **Source code web hiện tại & Kho ảnh chụp màn hình** (`yt-niche-app/`, `report_images/`, `live_*.png`): Đọc sâu toàn bộ backend (`worker/index.js`, `worker/rag.js`), database (`schema.sql`), frontend (`src/App.jsx`, `src/components/ChatBox.jsx`), cấu hình (`wrangler.jsonc`, `package.json`).

---

## 2. Yêu Cầu Môi Trường

- Python 3.9+ và thư viện `python-docx`: `pip install python-docx`
- Microsoft Word (trên Windows) để tự động cập nhật mục lục, kiểm tra **chính xác số trang ($\ge 65$ trang)** và xuất file **`.pdf`** chuẩn nét.

---

## 3. Quy Trình 6 Bước Của Skill (Workflow Chuẩn 65+ Trang)

### Bước 1: Nghiên Cứu Sâu Toàn Bộ Mã Nguồn & Dữ Liệu (Deep Research)
Không chỉ tóm tắt bề mặt, AI Agent phải đọc kỹ mã nguồn để trích xuất 100% thông số thật:
- **Database Schema:** Đọc toàn bộ `schema.sql`, lập bảng mô tả **từng cột, kiểu dữ liệu, khóa chính/ngoại, chỉ mục** của tất cả các bảng.
- **Đặc tả API Endpoints:** Đọc toàn bộ router trong `worker/index.js`, lập bảng đặc tả đầy đủ (Method, Route, Auth, Input, Output, Mô tả) cho tất cả API.
- **Thuật toán & Công thức toán học:** Trích xuất công thức tính điểm (`Opportunity Score` Geomean, `Outlier Multiplier`, `VPH`, `estimatedRpm`, `Cosine Similarity`), danh sách từ khóa phân loại ngành, 6 công thức tiêu đề, quy trình làm sạch 5 bước trong `clean_events()`.
- **Thống kê thực nghiệm & Kịch bản kiểm thử:** Trích xuất số liệu thật (ví dụ: 3.973 dòng, 567 IP, 297 dòng 1970, 138 dòng test) và xây dựng bảng Test Cases (đầu vào, kỳ vọng, kết quả thực tế).

### Bước 2: Chuẩn Hóa Bộ Mã Nguồn LaTeX (`BaoCao_Nhom10_ICTU/`)
- Copy `Template_DA_KLTN_ICTU` sang thư mục đích.
- **Xóa file `.pdf` mẫu cũ** trong template nếu chưa biên dịch bằng LaTeX để tránh nhầm lẫn.
- Điền đầy đủ nội dung chuyên sâu vào `bia_chinh.tex`, `bia_phu.tex`, `loi_cam_doan.tex`, `loi_cam_on.tex`, `tu_viet_tat.tex`, `phan_mo_dau.tex`, `chuong_1.tex`, `chuong_2.tex`, `chuong_3.tex`, `ket_luan.tex`, `tai_lieu.bib`.

### Bước 3: Thiết Kế Cấu Trúc Nội Dung Đạt >= 65 Trang (Không Chép Thừa, Đúng Chiều Sâu Kỹ Thuật)
Phân bổ dung lượng hợp lý theo khung ICTU (Times New Roman 13pt, giãn dòng 1.3, lề 2-2-3-2 cm):
- **Phần thủ tục đầu quyển (~6--7 trang):** Bìa chính (viền đôi + logo), Bìa phụ, Lời cam đoan, Lời cảm ơn, Danh mục từ viết tắt, Mục lục, Danh mục bảng, Danh mục hình vẽ, Phần mở đầu.
- **Chương 1 -- Cơ sở lý thuyết (~15--17 trang):** Phân tích sâu kiến trúc Edge Computing, Cloudflare Stack (Workers, D1, KV, R2, Vectorize, Workers AI), React 19 + Hono.js, RAG (BGE-M3 1024d, Cosine, Llama 3.2/Gemma 7B, Scope Guardrails), Voice AI (STT/TTS 1.25x), Apache Iceberg & Streamlit, **và phần Cơ sở lý thuyết Phân tích Thiết kế Hệ thống (BPMN, Use Case, ERD, Sequence, Kiến trúc phân tầng)**.
- **Chương 2 -- Khảo sát & Phân tích hệ thống (~13--15 trang):** Hiện trạng 2 bài toán, Use Case chi tiết theo vai trò, **Sơ đồ Use Case & Sơ đồ BPMN/Activity**, Yêu cầu phi chức năng, Mô hình toán học & Thuật toán cốt lõi.
- **Chương 3 -- Thiết kế & Triển khai hệ thống (~30--35 trang):**
  - *Sơ đồ thiết kế:* **Sơ đồ Kiến trúc triển khai, Sơ đồ ERD cơ sở dữ liệu, Sơ đồ Tuần tự (Sequence Diagram)** tự động vẽ bằng Python `matplotlib` (220+ DPI) và nhúng vào báo cáo.
  - *Phần 3.1 (theo file Word + `yt-niche-app`):* Kiến trúc tổng thể, Thiết kế chi tiết 8 bảng CSDL D1, Đặc tả 18+ API Backend, Các bước cài đặt & deploy từ đầu, Chi tiết RAG (`worker/rag.js`) & Voice UI (`ChatBox.jsx`), Bảng Test Cases & Bộ ảnh chụp màn hình thực tế.
  - *Phần 3.2 (theo thư mục `chuyển đổi số/basinCatalog`):* Cấu trúc dự án, Cài đặt `.venv`, Cấu hình `.env` & R2, Thống kê tập dữ liệu 3.973 dòng, Pipeline `clean_events()` 5 bước, Giao diện Streamlit & Xử lý sự cố.
- **Phần cuối (~4--5 trang):** Kết luận & Kiến nghị, Tài liệu tham khảo, Trang Nhận xét của GVHD.

### Bước 4: Sinh File Word (`.docx`) Bằng `python-docx`
- Cài đặt lề chuẩn ICTU (`2cm, 2cm, 3cm, 2cm`), font `Times New Roman 13pt`, khung viền đôi ở section bìa, chèn `logo_ictu.jpg` và toàn bộ ảnh thực tế (`report_images/`, `live_*.png`) kèm chú thích `Hình 3.x`.

### Bước 5: Tự Động Xuất PDF & Kiểm Tra Số Trang Qua Microsoft Word COM
Dùng PowerShell / Python COM (`Word.Application`) mở file `.docx`, kiểm tra tổng số trang (`ComputeStatistics(2)`):
- Nếu tổng số trang **$< 65$ trang**: Bổ sung chiều sâu phân tích mã nguồn, bảng đặc tả hoặc kịch bản kiểm thử rồi xuất lại.
- Khi đạt **$\ge 65$ trang**: Xuất trực tiếp sang `.pdf` (`wdFormatPDF = 17`) để đảm bảo `.docx` và `.pdf` khớp 100%.

---

## 4. Prompt Mẫu Tái Sử Dụng Skill

```text
Áp dụng README_SKILL_BAO_CAO.md:
Đọc sâu toàn bộ mã nguồn và tài liệu tại:
1. File Word ghi chú: "<ĐƯỜNG_DẪN_FILE_WORD>"
2. Thư mục thực hành: "<ĐƯỜNG_DẪN_THƯ_MỤC_BỔ_SUNG>"
3. Mẫu báo cáo ICTU: "<ĐƯỜNG_DẪN_MẪU_ICTU>"
4. Source web hiện tại & thư mục ảnh: "<ĐƯỜNG_DẪN_SRC>"

Yêu cầu:
- Nghiên cứu sâu toàn bộ schema, API, thuật toán, mã nguồn và số liệu thực nghiệm trong code.
- Viết báo cáo hoàn chỉnh tối thiểu 65 trang chuẩn mẫu ICTU (đủ Bìa, Lời cam đoan, Lời cảm ơn, Từ viết tắt, Mục lục, Danh mục bảng/hình, Phần mở đầu, Chương 1-3, Kết luận, TLTK, Nhận xét GVHD).
- Trình tự Chương 3 theo file Word trước rồi đến thư mục thực hành sau, chèn đầy đủ ảnh chụp màn hình thực tế.
- Xuất đồng thời: Bộ LaTeX (.tex), file Word (.docx) và file PDF (.pdf) đã kiểm tra đủ >= 65 trang.
```
