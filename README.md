# mhale — Locket Gold & VIP Suite (2 Phương Án: VPS DNS Không VPN & Shadowrocket VPN)

Dự án được chia làm **2 phần độc lập**, phù hợp với từng nhu cầu sử dụng trên iPhone/iPad:

| Tiêu chí | Phần 1: VPS DNS + `.mobileconfig` ([`vps-dns/`](./vps-dns/)) | Phần 2: Shadowrocket Module ([`shadowrocket/`](./shadowrocket/)) |
| :--- | :--- | :--- |
| **Cách hoạt động** | Cài 1 file `.mobileconfig` chứa **Encrypted DNS (DoH)** + **Root CA** trỏ các domain mục tiêu về VPS tự dựng | Cài **Shadowrocket** trên iPhone, nhập file `.module` và chạy script JS giải mã HTTPS ngay trên máy |
| **Có cần bật VPN không?** | **KHÔNG** — dùng native Encrypted DNS của iOS (`SupplementalMatchDomains`), chỉ định tuyến đúng domain cần thiết | **CÓ** — bắt buộc bật VPN của Shadowrocket để bật MITM và chạy script |
| **Chi phí hạ tầng** | Cần 1 VPS (Ubuntu/Debian) + 1 tên miền (có SSL Let's Encrypt) | Không cần VPS (chỉ cần app Shadowrocket trên iOS) |
| **Phạm vi tính năng** | **5 App (không cần VPN):** Locket Gold, Spotify, YouTube (chặn QC), CamScanner SVIP, Truecaller Gold + Web kích hoạt `@username` & Admin | Full suite: Locket Gold, Photobooth & AI Looks, YouTube, Spotify, SoundCloud, AlightMotion, PicsArt, Wink, Truecaller, Kinemaster, CamScanner, BeautyPlus, Lightroom, Sub-Store & chặn QC |
| **Hướng dẫn chi tiết** | Xem [`vps-dns/README.md`](./vps-dns/README.md) | Xem [`shadowrocket/README.md`](./shadowrocket/README.md) |

---

## Cấu trúc thư mục

```text
mhale/
├── README.md                                  # Tổng quan dự án (2 phần)
├── locket_com.mobileconfig                    # File .mobileconfig mẫu tham khảo (Root CA + 3 cấu hình DoH)
│
├── vps-dns/                                   # [PHẦN 1] DNS DoH + MITM + Web Kích hoạt & Admin trên VPS (Không cần VPN)
│   ├── README.md                              # Hướng dẫn chi tiết từ A-Z cách dựng trên VPS & cài iPhone
│   ├── server.mjs                             # Server Node.js (DoH RFC 8484 + HTTPS MITM Reverse Proxy)
│   ├── store.mjs                              # Lưu trữ tài khoản & token DoH theo từng user
│   ├── .env.example                           # File mẫu biến môi trường
│   ├── web/                                   # Web kích hoạt bằng @username (/) & Quản trị (/admin)
│   ├── scripts/
│   │   ├── gen_certs.sh                       # Tạo Root CA (10 năm) & Leaf Cert đa SAN (390 ngày chuẩn iOS)
│   │   └── generate_mobileconfig.mjs          # Tool sinh file .mobileconfig nhúng Root CA + 3 cấu hình DNS
│   ├── nginx/
│   │   ├── stream-sni.conf                    # Nginx SNI Router chia sẻ chung 1 cổng 443 (DoH + MITM)
│   │   └── doh-vhost.conf                     # Nginx HTTPS vhost cho DoH + Web Portal (Let's Encrypt)
│   └── systemd/
│       ├── mhale-dns-mitm.service             # Service DoH + MITM chạy nền 24/7 trên VPS
│       └── mhale-web.service                  # Service Web kích hoạt & Admin chạy nền 24/7
│
└── shadowrocket/                              # [PHẦN 2] Module & Scripts cho Shadowrocket (Phải bật VPN)
    ├── README.md                              # Hướng dẫn cài đặt Shadowrocket chi tiết
    ├── module/
    │   ├── ALL_IN_ONE_BY_MHALE.sgmodule       # [Khuyên dùng] All-in-One Pro v3.0 (Locket, YT, Spotify, SoundCloud, AlightMotion, PicsArt, Wink, Truecaller, Kinemaster, CamScanner, BeautyPlus, Lightroom, Sub-Store)
    │   └── mhale_Shadowrocket.module          # Bản gọn (Locket Gold, Photobooth, AI Looks, YouTube, Spotify, SoundCloud & Chặn QC)
    ├── js/                                    # Toàn bộ 18 script JS tự chủ trên PhTrien/mhale
    └── rules/                                 # Toàn bộ 7 danh sách rules (Banking VN, Direct, Gaming, Ads...)
```

---

## Bắt đầu nhanh

### Phần 1: Dùng DNS trên VPS (Không cần Shadowrocket, không bật VPN)
Đọc hướng dẫn từng bước tại [`vps-dns/README.md`](./vps-dns/README.md). Tóm tắt quy trình:
1. Chuẩn bị 1 VPS Linux (Ubuntu 22.04/24.04) và 1 domain trỏ `A record` về IP VPS (ví dụ `doh.yourdomain.com`).
2. Chạy `bash scripts/gen_certs.sh` để tạo Root CA + chứng chỉ MITM.
3. Chạy `node scripts/generate_mobileconfig.mjs ...` để xuất file `.mobileconfig`.
4. Cấu hình Nginx SNI Routing trên cổng `443` và bật service `mhale-dns-mitm.service`.
5. Cài file `.mobileconfig` trên iPhone → Bật tin cậy chứng chỉ Root CA → Không cần bật VPN.

### Phần 2: Dùng Shadowrocket (Bật VPN Shadowrocket)
Đọc hướng dẫn chi tiết tại [`shadowrocket/README.md`](./shadowrocket/README.md). Link nhập nhanh trong Shadowrocket (**Config → Module → +**):
- **All-in-One Pro v3.0 (Đầy đủ tất cả app):**
  ```text
  https://raw.githubusercontent.com/PhTrien/mhale/main/shadowrocket/module/ALL_IN_ONE_BY_MHALE.sgmodule
  ```
- **Bản gọn (Locket + YouTube + Spotify + SoundCloud):**
  ```text
  https://raw.githubusercontent.com/PhTrien/mhale/main/shadowrocket/module/mhale_Shadowrocket.module
  ```
