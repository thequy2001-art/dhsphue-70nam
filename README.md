# Widget Xuân 2027 và 70 năm Trường Đại học Sư phạm, Đại học Huế

Widget iPhone cho cựu sinh viên: đếm ngày đến Tết Đinh Mùi, sau Tết tự chuyển sang đếm ngược lễ kỷ niệm 70 năm (17/4/2027, dự kiến).

![Widget cỡ vừa](anh/vua.webp)

## Cách cài trên iPhone

1. Cài ứng dụng miễn phí [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) từ App Store.
2. Tải tệp [`Xuan2027-70nam.scriptable`](widget/Xuan2027-70nam.scriptable), rồi chạm vào tệp trong **Bản tải về** của Safari để mở bằng Scriptable.
3. Nhấn giữ màn hình chính, chọn **Sửa**, **Thêm tiện ích**, tìm **Scriptable**, chọn cỡ.
4. Nhấn giữ widget, chọn **Sửa tiện ích**, ở mục **Script** chọn **Xuan2027-70nam**.

Không mở được bằng Scriptable: lưu tệp [`Xuan2027-70nam.js`](widget/Xuan2027-70nam.js) vào thư mục **Scriptable** trong iCloud Drive.

## Trong kho có gì

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang hướng dẫn cài, lịch sự kiện và đăng ký gặp mặt |
| `widget/` | Tệp cài widget (hai định dạng, cùng nội dung) |
| `anh/`, `font/` | Hình ảnh và phông chữ của trang |

## Đổi ngày

Sửa `TET`, `HET_TET`, `LE` ở đầu `widget/Xuan2027-70nam.js`, làm tương tự trong tệp `.scriptable`, và dòng `TET=...` ở cuối `index.html`.

## Bản quyền

Logo và hình ảnh Trường thuộc Trường Đại học Sư phạm, Đại học Huế. Phông Be Vietnam Pro và Playfair Display dùng theo giấy phép SIL Open Font License.
