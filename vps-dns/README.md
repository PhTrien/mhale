# Phần 1: Hệ thống DNS (DoH) + MITM trên VPS — Chỉ cài `.mobileconfig`, KHÔNG cần Shadowrocket / KHÔNG cần bật VPN

Phần này hướng dẫn chi tiết cách tự dựng toàn bộ hệ thống trên **VPS Linux** để iPhone chỉ cần cài **1 file `.mobileconfig`** (tham khảo cấu trúc của [`../locket_com.mobileconfig`](../locket_com.mobileconfig)) là hoạt động ngay, **không cần cài Shadowrocket và không cần bật VPN**.

---

## 1. Nguyên lý hoạt động (Phân tích từ `locket_com.mobileconfig`)

File `.mobileconfig` của iOS gộp 2 loại payload chuẩn của Apple:
1. **`com.apple.security.root` (Root CA):** Cài chứng chỉ Root CA tự ký của bạn vào iPhone. Khi bạn bật tin cậy chứng chỉ trong *Cài đặt chung → Giới thiệu → Cài đặt tin cậy chứng nhận*, iPhone sẽ tin tưởng các chứng chỉ HTTPS do VPS xuất ra cho các domain mục tiêu.
2. **`com.apple.dnsSettings.managed` (Encrypted DNS - DoH):** Cấu hình iOS sử dụng **DNS-over-HTTPS** (`https://doh.yourdomain.com/...`) **CHỈ RIÊNG** cho danh sách domain nằm trong `SupplementalMatchDomains` (ví dụ `api.revenuecat.com`, `firebaseremoteconfig.googleapis.com`, `api.locketcamera.com`, `*spotify.com`).
   - Toàn bộ ứng dụng khác (ngân hàng, game, Facebook, TikTok, duyệt web...) vẫn dùng DNS bình thường và đi thẳng ra Internet — **không qua VPN, không tốn pin, không chậm mạng**.
   - Trong cùng 1 file `.mobileconfig` có sẵn **6 cấu hình DNS** cho **5 ứng dụng** để bạn chọn chuyển đổi ngay trong Cài đặt iPhone (giống `locket_com.mobileconfig`):
     - `5in1 (Locket + Spotify + YT + CamScanner + Truecaller)` → `/all5-dns-query` [Mặc định]
     - `Locket Gold DNS` → `/dns-query`
     - `Spotify Premium DNS` → `/spotify-dns-query`
     - `YouTube AdBlock DNS` → `/youtube-dns-query`
     - `CamScanner VIP DNS` → `/camscanner-dns-query`
     - `Truecaller Gold DNS` → `/truecaller-dns-query`

### Luồng gói tin trên VPS (chỉ dùng 1 IPv4 + 1 cổng 443)

```text
iPhone (Không bật VPN)
  │
  ├─ 1. Hỏi DNS cho api.revenuecat.com qua DoH:
  │     HTTPS SNI = doh.yourdomain.com ──► Nginx Stream (:443)
  │                                          └──► Nginx DoH vhost (127.0.0.1:8443, Let's Encrypt)
  │                                                 └──► server.mjs DoH (127.0.0.1:8053)
  │                                                        └──► Trả về A = <VPS_PUBLIC_IP>
  │                                                             (Trả rỗng cho AAAA & HTTPS/SVCB để chặn QUIC)
  │
  └─ 2. App kết nối HTTPS tới api.revenuecat.com (lúc này trỏ vào <VPS_PUBLIC_IP>:443):
        HTTPS SNI = api.revenuecat.com ──► Nginx Stream (:443)
                                             └──► server.mjs MITM (127.0.0.1:9443, ký bởi Root CA)
                                                    ├──► Tra IP thật qua 1.1.1.1 / 8.8.8.8
                                                    ├──► Gửi request lên server thật (xóa header ETag/cache)
                                                    └──► Chỉnh sửa JSON phản hồi & trả về iPhone
```

---

## 2. Yêu cầu chuẩn bị

- **1 VPS Linux** (Ubuntu 22.04 / 24.04 hoặc Debian 12), có **1 địa chỉ IPv4 Public** (ví dụ `103.211.207.247`), mở cổng `80/tcp` và `443/tcp`.
- **1 Tên miền (Domain / Subdomain)** đã trỏ bản ghi `A` về IP của VPS, ví dụ:
  - Type: `A` | Name: `doh` | Content: `<VPS_PUBLIC_IP>` | Proxy (Cloudflare): **TẮT (DNS Only - mây xám)**!
  > **Quan trọng:** Nếu dùng Cloudflare, bắt buộc tắt Proxy (để DNS Only) vì cổng `443` cần nhận trực tiếp SNI của các domain MITM.

---

## 3. Hướng dẫn cài đặt từng bước trên VPS (Ubuntu/Debian)

### Bước 1: Cài đặt Node.js (>= 18), Nginx (kèm module `stream`), OpenSSL và Certbot

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git openssl nginx libnginx-mod-stream certbot

# Cài Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v   # Kiểm tra >= v18
```

### Bước 2: Mở tường lửa (UFW) cho cổng 80 và 443

```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### Bước 3: Tải source về `/opt/mhale`

```bash
sudo git clone https://github.com/PhTrien/mhale.git /opt/mhale
cd /opt/mhale/vps-dns
```

### Bước 4: Cấp chứng chỉ SSL thật (Let's Encrypt) cho tên miền DoH

iOS bắt buộc endpoint `ServerURL` (`https://doh.yourdomain.com/...`) phải có chứng chỉ SSL hợp lệ. Chạy Certbot để lấy SSL trước khi bật Nginx:

```bash
sudo systemctl stop nginx
sudo certbot certonly --standalone -d doh.yourdomain.com --agree-tos -m your@email.com --non-interactive
```

Sau khi thành công, chứng chỉ nằm ở `/etc/letsencrypt/live/doh.yourdomain.com/`.

### Bước 5: Tạo Root CA và chứng chỉ MITM đa tên miền (Leaf Cert)

> **Lưu ý chuẩn Apple iOS 13+:** Chứng chỉ Leaf Cert **không được có hiệu lực quá 398 ngày**, nếu không Safari/App trên iPhone sẽ báo lỗi TLS kể cả khi đã tin cậy Root CA. Script `gen_certs.sh` đã đặt sẵn **390 ngày** cho Leaf Cert và **3650 ngày (10 năm)** cho Root CA.

```bash
cd /opt/mhale/vps-dns
chmod +x scripts/gen_certs.sh
./scripts/gen_certs.sh ./certs
```

Kết quả trong `./certs/`:
- `ca.crt` & `ca.key`: Chứng chỉ Root CA (sẽ nhúng `ca.crt` vào file `.mobileconfig`).
- `mitm.crt` & `mitm.key`: Chứng chỉ máy chủ dùng cho `server.mjs`.

### Bước 6: Tạo file `.env` cấu hình VPS

```bash
cp .env.example .env
nano .env
```

Sửa `VPS_PUBLIC_IP` thành **IPv4 thật của VPS**:
```env
VPS_PUBLIC_IP=103.xxx.xxx.xxx
DOH_BIND_HOST=127.0.0.1
DOH_PORT=8053
MITM_BIND_HOST=127.0.0.1
MITM_PORT=9443
MITM_CERT_PATH=./certs/mitm.crt
MITM_KEY_PATH=./certs/mitm.key
UPSTREAM_DNS=1.1.1.1,8.8.8.8
DNS_TTL=60
ENABLE_MITM=true
LOG_REQUESTS=true
```

### Bước 7: Tạo file `.mobileconfig` để cài lên iPhone

```bash
node scripts/generate_mobileconfig.mjs \
  --ca ./certs/ca.crt \
  --ip 103.xxx.xxx.xxx \
  --domain doh.yourdomain.com \
  --name "Mhale DNS (No VPN)" \
  --out ./mhale_dns.mobileconfig
```

File `mhale_dns.mobileconfig` vừa sinh ra có thể:
- Gửi trực tiếp qua AirDrop / Telegram / Zalo về iPhone, **hoặc**
- Tải trực tiếp bằng Safari tại `https://doh.yourdomain.com/profile.mobileconfig` (đã cấu hình sẵn trong `nginx/doh-vhost.conf`).

### Bước 8: Cấu hình Nginx SNI Routing (chia sẻ chung cổng 443)

1. Copy file vhost DoH và thay `doh.yourdomain.com` bằng tên miền thật của bạn:
   ```bash
   sudo cp /opt/mhale/vps-dns/nginx/doh-vhost.conf /etc/nginx/sites-available/doh.conf
   sudo sed -i 's/doh.yourdomain.com/TEN_MIEN_CUA_BAN/g' /etc/nginx/sites-available/doh.conf
   sudo ln -sf /etc/nginx/sites-available/doh.conf /etc/nginx/sites-enabled/doh.conf
   sudo rm -f /etc/nginx/sites-enabled/default
   ```

2. Thêm khối `stream {}` từ `nginx/stream-sni.conf` vào cuối file `/etc/nginx/nginx.conf` (ngang hàng với `http {}`, **không** đặt bên trong `http {}`), nhớ thay `doh.yourdomain.com` bằng tên miền thật của bạn.
   ```bash
   sudo nano /etc/nginx/nginx.conf
   ```

3. Kiểm tra cấu hình Nginx và khởi động lại:
   ```bash
   sudo nginx -t
   sudo systemctl enable --now nginx
   sudo systemctl restart nginx
   ```

### Bước 9: Bật dịch vụ `mhale-dns-mitm` và `mhale-web` chạy nền 24/7 bằng `systemd`

```bash
sudo cp /opt/mhale/vps-dns/systemd/mhale-dns-mitm.service /etc/systemd/system/
sudo cp /opt/mhale/vps-dns/systemd/mhale-web.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now mhale-dns-mitm mhale-web
sudo systemctl status mhale-dns-mitm mhale-web
```

Sau khi bật xong:
- **Trang kích hoạt bằng `@username` cho khách:** `https://doh.yourdomain.com/`
- **Trang quản trị người dùng (Admin Dashboard):** `https://doh.yourdomain.com/admin` (đăng nhập bằng `ADMIN_PASSWORD` trong `.env`)
  - Tạo khách hàng mới theo `@username`, chọn gói DNS (`9in1`, `Combo`, `Locket`, `Spotify`), chỉnh hạn mức Ảnh AI, gia hạn (`+7/+30/+90/+365 ngày` hoặc `Vĩnh viễn 2099`), bật/tắt trạng thái (tắt là DoH tự ngắt ngay lập tức!), khóa/mở link tải `.mobileconfig`, mở lại lượt cài DNS và copy tin nhắn nhanh gửi khách.

Kiểm tra nhanh từ VPS:
```bash
curl -s https://doh.yourdomain.com/health
# Kỳ vọng trả về: {"ok":true,"vpsPublicIp":"...","endpoints":[...]}
```

Xem log realtime khi iPhone kết nối:
```bash
sudo journalctl -u mhale-dns-mitm -u mhale-web -f
```

---

## 4. Hướng dẫn cài đặt trên iPhone (KHÔNG cần Shadowrocket / KHÔNG cần VPN)

1. **Tải hồ sơ:** Mở **Safari** trên iPhone và truy cập `https://doh.yourdomain.com/profile.mobileconfig` (hoặc mở file `mhale_dns.mobileconfig` gửi qua AirDrop/Files) → chọn **Cho phép (Allow)**.
2. **Cài đặt hồ sơ:** Vào **Cài đặt (Settings) → Đã tải về hồ sơ (Profile Downloaded)** (hoặc *Cài đặt chung → VPN & Quản lý thiết bị*) → chọn **Mhale DNS (No VPN)** → **Cài đặt (Install)** → nhập mật khẩu máy.
3. **Bật tin cậy chứng chỉ Root CA (BẮT BUỘC):**
   - Vào **Cài đặt → Cài đặt chung → Giới thiệu → Cài đặt tin cậy chứng nhận** (*Settings → General → About → Certificate Trust Settings*).
   - Bật công tắc xanh cho **Mhale Root CA** → chọn **Tiếp tục**.
4. **Chọn cấu hình DNS muốn dùng:**
   - Vào **Cài đặt → Cài đặt chung → VPN & Quản lý thiết bị → DNS**.
   - Chọn 1 trong 3 cấu hình: `Locket + Spotify (Combo)`, `Locket Gold DNS`, hoặc `Spotify Premium DNS`.
   - Không cần bật bất kỳ VPN nào!
5. **Làm mới app:** Đóng hoàn toàn app Locket / Spotify (vuốt lên khỏi đa nhiệm) rồi mở lại. Nếu Locket từng lưu cache cũ, đăng xuất rồi đăng nhập lại (hoặc cài lại app).

---

## 5. Khắc phục sự cố thường gặp

- **Lỗi không kết nối được Locket / báo lỗi SSL:** Kiểm tra bước 3 trên iPhone đã bật **Cài đặt tin cậy chứng nhận** cho Root CA chưa, và kiểm tra `openssl x509 -in certs/mitm.crt -noout -dates` xem Leaf Cert có vượt quá 398 ngày không.
- **Locket không hiện Gold dù log thấy `[DoH HIJACK]` nhưng không thấy `[MITM PATCH]`:** Có thể mạng/iOS đang dùng DNS cũ trong cache → Bật/tắt chế độ Máy bay 5 giây rồi mở lại app.
- **Gia hạn SSL Let's Encrypt tự động:** Vì cổng 80 vẫn đang lắng nghe ở `doh-vhost.conf` (`/.well-known/acme-challenge/`), dùng `certbot renew --webroot -w /var/www/html` để gia hạn mà không cần dừng Nginx.
- **Gia hạn Leaf Cert sau ~1 năm:** Chạy lại bước ký `mitm.crt` bằng cùng `ca.crt`/`ca.key` cũ (không cần cài lại `.mobileconfig` trên iPhone!) rồi `sudo systemctl restart mhale-dns-mitm`.
