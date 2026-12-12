# Phần 2: Module & Toàn bộ Script cho Shadowrocket (Phải bật VPN Shadowrocket)

Phần này chứa toàn bộ file module, 10 script JS và 7 bộ rules được sao chép đầy đủ từ `https://chunn-suite.hoortoo-nvt.workers.dev/module/Chunn_Shadowrocket.module`, đồng thời cung cấp thêm bản self-host trỏ thẳng về kho mã nguồn `https://github.com/PhTrien/mhale`.

> **Lưu ý:** Phương án này **bắt buộc phải bật VPN của Shadowrocket** trên iPhone thì MITM và các script mới hoạt động. Nếu bạn muốn dùng **không cần Shadowrocket và không cần bật VPN**, hãy xem [Phần 1: VPS DNS + `.mobileconfig`](../vps-dns/README.md).

---

## 1. Danh sách tệp đã sao chép

### File Module (`module/`)
- [`module/ALL_IN_ONE_BY_MHALE.sgmodule`](./module/ALL_IN_ONE_BY_MHALE.sgmodule): **All-in-One Pro v3.0 (Khuyên dùng)** — gộp toàn bộ bộ Locket Gold/Photobooth/AI Looks + YouTube + Spotify + SoundCloud + chặn QC mới nhất với 9 app VIP từ bản `ShadowrocketConfig` cũ (`Sub-Store`, `AlightMotion`, `PicsArt`, `Wink`, `Truecaller`, `Kinemaster`, `CamScanner`, `BeautyPlus`, `Lightroom`).
- [`module/mhale_Shadowrocket.module`](./module/mhale_Shadowrocket.module): Bản gọn — Locket Gold, Photobooth, AI Looks, YouTube, Spotify, SoundCloud & Chặn QC.

### Scripts (`js/`) — 18 tệp
| Tệp | Chức năng |
| :--- | :--- |
| `js/mhale_Locket.js` | Chỉnh sửa Firebase Remote Config cho Locket Gold, Camera Styles, Photobooth & AI Looks |
| `js/revenuecat_multi.js` | Mở khóa RevenueCat VIP/Gold cho Locket và 130+ app dùng RevenueCat |
| `js/mhale_Photobooth.js` | Xử lý request/response Photobooth & AI Looks 2 tầng |
| `js/AlightMotion.js` | Mở khóa AlightMotion Pro |
| `js/PicsArt.js` | Mở khóa PicsArt Gold |
| `js/WinkVipCrack.js` | Mở khóa Wink VIP |
| `js/TrueCaller.js` | Mở khóa Truecaller Gold |
| `js/Kinemaster.js` | Mở khóa Kinemaster Premium |
| `js/CamScanner.js` | Mở khóa CamScanner Pro |
| `js/BeautyPlus.js` | Mở khóa BeautyPlus VIP |
| `js/lightroom.js` | Mở khóa Adobe Lightroom Premium |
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
   https://raw.githubusercontent.com/PhTrien/mhale/main/shadowrocket/module/ALL_IN_ONE_BY_MHALE.sgmodule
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
