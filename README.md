# Ứng dụng và widget Xuân 2027 và 70 năm Trường Đại học Sư phạm, Đại học Huế

Dành cho cựu sinh viên: đếm ngày đến Tết Đinh Mùi, sau Tết tự chuyển sang đếm ngược lễ kỷ niệm 70 năm (17/4/2027, dự kiến).

![Widget cỡ vừa](anh/vua.webp)

## Ứng dụng toàn màn hình

Mở https://thequy2001-art.github.io/dhsphue-70nam/app/ bằng Safari (iPhone) hoặc Chrome (Android), rồi chọn **Thêm vào MH chính**. Ứng dụng đếm từng giây, có nút hẹn về thăm Trường và lì xì mồng 1 Tết.

## Cài widget trên iPhone

**Phần 1: Cài Scriptable.** Cài ứng dụng miễn phí [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) và mở một lần.

**Phần 2: Tải widget.** Mở [trang hướng dẫn](https://thequy2001-art.github.io/dhsphue-70nam/) bằng Safari, bấm **Tải widget**, mở **Bản tải về**, chạm vào tệp rồi bấm **Add to My Scripts**.

**Phần 3: Đưa ra màn hình chính.** Nhấn giữ màn hình, chọn **Sửa**, **Thêm tiện ích**, tìm **Scriptable** và chọn cỡ. Nhấn giữ widget, chọn **Sửa tiện ích**, ở dòng **Script** chọn **Xuan2027-70nam**.

Ảnh từng bước, cách cập nhật và xử lý trục trặc có trên trang hướng dẫn.

## Liên hệ

Trường Đại học Sư phạm, Đại học Huế
- Trang web: https://dhsphue.edu.vn
- Điện thoại: 02343.824243

## Trong kho có gì

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang giới thiệu, hướng dẫn cài, lịch sự kiện và đăng ký gặp mặt |
| `app/` | Ứng dụng toàn màn hình, trang xem ảnh |
| `cong-cu/` | Đọc danh sách ảnh từ Google Drive, chạy định kỳ |
| `huong-dan/` | Ảnh hướng dẫn từng bước |
| `widget/` | Tệp cài widget (hai định dạng, cùng nội dung) |
| `anh/`, `font/` | Hình ảnh và phông chữ của trang |

## Đổi ngày

**Thêm màn hình mới cho widget, không ai phải cài lại:** đặt bốn ảnh `<tên>-S.jpg`, `-M.jpg`, `-L.jpg`, `-T.jpg` vào `widget/tu/`, rồi thêm một mục vào `man` trong `widget/lich.json`: `tu` (từ ngày), `den` (trước ngày), `anh` (tên ảnh), `mo` (link khi chạm, không bắt buộc), `dem` (đếm ngược, không bắt buộc). Đổi ảnh thì đặt tên mới. Xem thử trước bằng `widget/lich-thu.json`: gõ `thu` vào dòng Parameter của widget.

**Đổi mã widget:** tăng `BAN_MA` trong mã và `ma` trong `widget/lich.json` cùng một số. Máy đã cài tự nhận khi người dùng chạm mở widget. Vì mã này chạy trên máy người dùng, tài khoản GitHub cần bật xác thực hai bước.

Sửa `TET`, `HET_TET`, `LE` ở đầu `widget/Xuan2027-70nam.js`, làm tương tự trong tệp `.scriptable`, dòng `TET=...` ở cuối `index.html` và trong `app/index.html`.

## Bản quyền

- **Mã nguồn** (HTML, CSS, JavaScript): giấy phép [MIT](LICENSE).
- **Logo, tên và hình ảnh** của Trường Đại học Sư phạm, Đại học Huế, cùng các hình trang trí (chú dê, cành mai, chữ "Xuân Đinh Mùi 2027"): **không** thuộc giấy phép MIT, kể cả phần hình được nhúng trong tệp ở thư mục `widget/`. Không dùng lại khi chưa được chủ sở hữu cho phép.
- **Phông chữ** Be Vietnam Pro, Playfair Display và Charm: giấy phép SIL Open Font License, xem [`font/OFL-BeVietnamPro.txt`](font/OFL-BeVietnamPro.txt), [`font/Charm-OFL.txt`](font/Charm-OFL.txt) và [`font/OFL-PlayfairDisplay.txt`](font/OFL-PlayfairDisplay.txt).
