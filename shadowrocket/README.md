# Phần 2: Module & Toàn bộ Script cho Shadowrocket (Phải bật VPN Shadowrocket)

Phần này chứa toàn bộ file module, 10 script JS và 7 bộ rules được sao chép đầy đủ từ `https://chunn-suite.hoortoo-nvt.workers.dev/module/Chunn_Shadowrocket.module`, đồng thời cung cấp thêm bản self-host trỏ thẳng về kho mã nguồn `https://github.com/PhTrien/mhale`.

> **Lưu ý:** Phương án này **bắt buộc phải bật VPN của Shadowrocket** trên iPhone thì MITM và các script mới hoạt động. Nếu bạn muốn dùng **không cần Shadowrocket và không cần bật VPN**, hãy xem [Phần 1: VPS DNS + `.mobileconfig`](../vps-dns/README.md).

---

## 1. Danh sách tệp đã sao chép

### File Module (`module/`)
- [`module/mhale_Shadowrocket.module`](./module/mhale_Shadowrocket.module): **Khuyên dùng** — toàn bộ `script-path` và `RULE-SET` đã được trỏ về `https://raw.githubusercontent.com/PhTrien/mhale/main/shadowrocket/...` (tự chủ mã nguồn trên GitHub).
  - *Ghi chú:* 2 quy tắc `[URL Rewrite]` xử lý động server-side (`generateCaption` và `pb-result`) vẫn giữ URL Worker gốc vì cần backend render ảnh/caption động.
- [`module/Chunn_Shadowrocket.module`](./module/Chunn_Shadowrocket.module): Bản sao nguyên gốc từ `chunn-suite.hoortoo-nvt.workers.dev`.

### Scripts (`js/`) — 10 tệp
| Tệp | Chức năng |
| :--- | :--- |
| `js/Chunn_Locket.js` | Chỉnh sửa Firebase Remote Config cho Locket Gold, Camera Styles, Photobooth & AI Looks |
| `js/revenuecat_multi.js` | Mở khóa RevenueCat VIP/Gold cho Locket và 130+ app dùng RevenueCat |
| `js/Chunn_Photobooth.js` | Xử lý request/response Photobooth & AI Looks 2 tầng |
| `js/soundcloud.js` | Mở khóa cấu hình SoundCloud Go+ trên iOS |
| `js/youtube.response.js` | Chặn quảng cáo & hỗ trợ tính năng YouTube (phụ đề/lyric tiếng Việt) |
| `js/spot-NoHomeAd.js` | Xóa quảng cáo trang chủ Spotify |
| `js/spot-NoSearchAd.js` | Xóa quảng cáo mục tìm kiếm Spotify |
| `js/spot-NoScrollAd.js` | Xóa quảng cáo khi cuộn Spotify |
| `js/spot-gabo.js` | Xử lý endpoint `gabo-receiver-service` của Spotify |
| `js/spot-proto-ev3.js` | Vá cấu hình protobuf (`bootstrap`, `customize`, `remote-config-resolver`) cho Spotify |

### Rules (`rules/`) — 7 tệp
- `rules/Banking_VN.list` — Cho ứng dụng ngân hàng Việt Nam đi thẳng (`DIRECT`)
- `rules/Direct.list` — Danh sách tên miền đi thẳng (`DIRECT`)
- `rules/Gaming_Direct.list` — Danh sách game đi thẳng (`DIRECT`)
- `rules/Ads.list` — Bộ lọc chặn quảng cáo (`REJECT-DROP`)
- `rules/Tracking.list` — Bộ lọc chặn theo dõi (`REJECT`)
- `rules/Gambling.list` — Bộ lọc chặn cờ bạc (`REJECT`)
- `rules/hostsVN_threat.conf` — Bộ lọc chống mã độc/lừa đảo từ hostsVN (`REJECT`)

---

## 2. Hướng dẫn cài đặt trên Shadowrocket (iOS)

### Bước 1: Nhập Module
1. Mở app **Shadowrocket** trên iPhone.
2. Vào tab **Cấu hình (Config)** → chọn mục **Mô-đun (Module)** → nhấn dấu **`+`** góc trên bên phải.
3. Dán link Raw sau và nhấn **Tải về (Download)**:
   ```text
   https://raw.githubusercontent.com/PhTrien/mhale/main/shadowrocket/module/mhale_Shadowrocket.module
   ```
4. Tích chọn bật module vừa tải.

### Bước 2: Bật HTTPS Decryption & Cài chứng chỉ CA của Shadowrocket
1. Trong Shadowrocket, vào **Cấu hình (Config)** → nhấn biểu tượng **`(i)`** cạnh file config đang dùng (thường là `default.conf`) → chọn **Giải mã HTTPS (HTTPS Decryption)**.
2. Bật công tắc **Giải mã HTTPS**.
3. Nhấn **Tạo chứng chỉ CA mới (Generate New CA)** → nhấn **Cài đặt chứng chỉ (Install Certificate)** → cho phép tải hồ sơ về máy.
4. Vào **Cài đặt iPhone → Đã tải về hồ sơ** → cài đặt chứng chỉ Shadowrocket.
5. Vào **Cài đặt iPhone → Cài đặt chung → Giới thiệu → Cài đặt tin cậy chứng nhận** → **bật công tắc tin cậy** cho chứng chỉ Shadowrocket vừa cài.

### Bước 3: Bật VPN Shadowrocket
1. Quay lại màn hình chính Shadowrocket, chọn chế độ định tuyến là **Cấu hình (Config)** (không cần server proxy nước ngoài nếu chỉ dùng module local; có thể dùng cấu hình mặc định hoặc node bất kỳ).
2. Gạt công tắc **Kết nối (Connected)** sang màu xanh để bật VPN Shadowrocket.
3. Đóng hẳn app Locket / YouTube / Spotify / SoundCloud rồi mở lại để áp dụng.
