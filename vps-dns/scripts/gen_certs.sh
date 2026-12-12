#!/usr/bin/env bash
set -euo pipefail

# Tạo Root CA (10 năm) và Leaf Cert đa tên miền (390 ngày - tuân thủ giới hạn <= 398 ngày của iOS 13+)
OUT_DIR="${1:-./certs}"
CA_NAME="${CA_NAME:-Mhale Root CA}"

mkdir -p "$OUT_DIR"

echo "[1/3] Tạo Root CA ($CA_NAME)..."
openssl genrsa -out "$OUT_DIR/ca.key" 2048
openssl req -x509 -new -nodes \
  -key "$OUT_DIR/ca.key" \
  -sha256 -days 3650 \
  -subj "/C=VN/O=$CA_NAME/CN=$CA_NAME" \
  -addext "basicConstraints=critical,CA:TRUE" \
  -addext "keyUsage=critical,keyCertSign,cRLSign" \
  -addext "subjectKeyIdentifier=hash" \
  -out "$OUT_DIR/ca.crt"

echo "[2/3] Tạo CSR và danh sách SAN cho các domain MITM..."
cat > "$OUT_DIR/san.cnf" <<'EOF'
[req]
distinguished_name = req_distinguished_name
req_extensions = v3_req
prompt = no

[req_distinguished_name]
C = VN
O = Mhale MITM
CN = api.revenuecat.com

[v3_req]
basicConstraints = CA:FALSE
keyUsage = digitalSignature, keyEncipherment
extendedKeyUsage = serverAuth
subjectAltName = @alt_names

[alt_names]
# 1. Locket Gold
DNS.1 = api.revenuecat.com
DNS.2 = api.rc-backup.com
DNS.3 = firebaseremoteconfig.googleapis.com
DNS.4 = api.locketcamera.com
DNS.5 = us-central1-locket-4252a.cloudfunctions.net
# 2. Spotify
DNS.6 = spclient.wg.spotify.com
DNS.7 = apresolve.spotify.com
DNS.8 = spclient.spotify.com
DNS.9 = gae2-spclient.spotify.com
DNS.10 = guc3-spclient.spotify.com
DNS.11 = gue1-spclient.spotify.com
DNS.12 = gew1-spclient.spotify.com
DNS.13 = gew4-spclient.spotify.com
# 3. YouTube
DNS.14 = youtubei.googleapis.com
DNS.15 = www.youtube.com
DNS.16 = s.youtube.com
# 4. CamScanner
DNS.17 = api.intsig.net
DNS.18 = api-cs.intsig.net
DNS.19 = *.intsig.net
# 5. Truecaller
DNS.20 = premium-noneu.truecaller.com
DNS.21 = premium-eu.truecaller.com
DNS.22 = premium-asia.truecaller.com
DNS.23 = premium-us.truecaller.com
DNS.24 = *.truecaller.com
EOF

openssl genrsa -out "$OUT_DIR/mitm.key" 2048
openssl req -new -key "$OUT_DIR/mitm.key" -out "$OUT_DIR/mitm.csr" -config "$OUT_DIR/san.cnf"

echo "[3/3] Ký Leaf Cert bằng Root CA (hiệu lực 390 ngày)..."
openssl x509 -req \
  -in "$OUT_DIR/mitm.csr" \
  -CA "$OUT_DIR/ca.crt" \
  -CAkey "$OUT_DIR/ca.key" \
  -CAcreateserial \
  -out "$OUT_DIR/mitm.crt" \
  -days 390 -sha256 \
  -extfile "$OUT_DIR/san.cnf" \
  -extensions v3_req

rm -f "$OUT_DIR/mitm.csr" "$OUT_DIR/san.cnf"
chmod 600 "$OUT_DIR/ca.key" "$OUT_DIR/mitm.key"

echo "Hoàn tất! Chứng chỉ đã lưu tại: $OUT_DIR/"
ls -la "$OUT_DIR"
