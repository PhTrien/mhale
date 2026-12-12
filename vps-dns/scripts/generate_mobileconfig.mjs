#!/usr/bin/env node
/**
 * Tạo file .mobileconfig cho iPhone (DNS-over-HTTPS + Root CA)
 * Tham khảo cấu trúc từ locket_com.mobileconfig:
 *  - Nhúng chứng chỉ Root CA (com.apple.security.root)
 *  - Tạo 3 cấu hình DNS có thể chuyển đổi trong Cài đặt iPhone:
 *      1. Locket + Spotify (Combo) [Mặc định]
 *      2. Locket Gold DNS
 *      3. Spotify Premium DNS
 *
 * Ví dụ chạy:
 *   node scripts/generate_mobileconfig.mjs \
 *     --ca ./certs/ca.crt \
 *     --ip 103.xxx.xxx.xxx \
 *     --domain doh.yourdomain.com \
 *     --name "Mhale DNS (No VPN)" \
 *     --out ./mhale_dns.mobileconfig
 */

import fs from "node:fs";
import crypto from "node:crypto";

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    if (k.startsWith("--") && i + 1 < argv.length) {
      args[k.slice(2)] = argv[++i];
    }
  }
  return args;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function pemToBase64Der(pemText) {
  const cleaned = pemText
    .replace(/-----BEGIN CERTIFICATE-----/g, "")
    .replace(/-----END CERTIFICATE-----/g, "")
    .replace(/\s+/g, "");
  if (!cleaned) throw new Error("File CA PEM rỗng hoặc không hợp lệ.");
  return cleaned;
}

function buildDnsPayload({ uuid, displayName, description, serverUrl, serverIp, domains }) {
  const domainXml = domains.map((d) => `                    <string>${escapeXml(d)}</string>`).join("\n");
  return `        <dict>
            <key>PayloadType</key>
            <string>com.apple.dnsSettings.managed</string>
            <key>PayloadVersion</key>
            <integer>1</integer>
            <key>PayloadIdentifier</key>
            <string>com.apple.dnsSettings.managed.${uuid}</string>
            <key>PayloadUUID</key>
            <string>${uuid}</string>
            <key>PayloadDisplayName</key>
            <string>${escapeXml(displayName)}</string>
            <key>PayloadDescription</key>
            <string>${escapeXml(description)}</string>
            <key>DNSSettings</key>
            <dict>
                <key>DNSProtocol</key>
                <string>HTTPS</string>
                <key>ServerURL</key>
                <string>${escapeXml(serverUrl)}</string>
                <key>ServerAddresses</key>
                <array>
                    <string>${escapeXml(serverIp)}</string>
                </array>
                <key>SupplementalMatchDomains</key>
                <array>
${domainXml}
                </array>
            </dict>
        </dict>`;
}

export function generateMobileConfig({
  caBase64Der,
  serverIp,
  dohDomain,
  displayName = "Mhale DNS",
  caDisplayName = "Mhale Root CA",
  identifier = "com.mhale.dns.profile",
  userToken = "",
  preferredPlan = "combo",
}) {
  const rootUuid = crypto.randomUUID();
  const caUuid = crypto.randomUUID();
  const comboUuid = crypto.randomUUID();
  const locketUuid = crypto.randomUUID();
  const spotifyUuid = crypto.randomUUID();

  const locketDomains = [
    "api.revenuecat.com",
    "api.rc-backup.com",
    "firebaseremoteconfig.googleapis.com",
    "api.locketcamera.com",
  ];

  const spotifyDomains = [
    "spclient.wg.spotify.com",
    "apresolve.spotify.com",
    "spclient.spotify.com",
    "gae2-spclient.spotify.com",
    "guc3-spclient.spotify.com",
    "gue1-spclient.spotify.com",
    "gew1-spclient.spotify.com",
    "gew4-spclient.spotify.com",
  ];

  const comboDomains = [...locketDomains, ...spotifyDomains];

  const cleanDomain = dohDomain.replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const pathPrefix = userToken ? `/u/${userToken}` : "";

  const comboPayload = buildDnsPayload({
    uuid: comboUuid,
    displayName: "Locket + Spotify (Combo)",
    description: "Áp dụng cả Locket Gold & Spotify Premium (Không cần bật VPN)",
    serverUrl: `https://${cleanDomain}${pathPrefix}/combo-dns-query`,
    serverIp,
    domains: comboDomains,
  });

  const locketPayload = buildDnsPayload({
    uuid: locketUuid,
    displayName: "Locket Gold DNS",
    description: "Chỉ áp dụng cho Locket Gold (Không cần bật VPN)",
    serverUrl: `https://${cleanDomain}${pathPrefix}/dns-query`,
    serverIp,
    domains: locketDomains,
  });

  const spotifyPayload = buildDnsPayload({
    uuid: spotifyUuid,
    displayName: "Spotify Premium DNS",
    description: "Chỉ áp dụng cho Spotify (Không cần bật VPN)",
    serverUrl: `https://${cleanDomain}${pathPrefix}/spotify-dns-query`,
    serverIp,
    domains: spotifyDomains,
  });

  const orderedPayloads =
    preferredPlan === "locket"
      ? [locketPayload, comboPayload, spotifyPayload]
      : preferredPlan === "spotify"
        ? [spotifyPayload, comboPayload, locketPayload]
        : [comboPayload, locketPayload, spotifyPayload];

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>PayloadDisplayName</key>
    <string>${escapeXml(displayName)}</string>
    <key>PayloadDescription</key>
    <string>Cấu hình Encrypted DNS (DoH) + Root CA không cần Shadowrocket / không cần bật VPN</string>
    <key>PayloadIdentifier</key>
    <string>${escapeXml(identifier)}</string>
    <key>PayloadRemovalDisallowed</key>
    <false/>
    <key>PayloadType</key>
    <string>Configuration</string>
    <key>PayloadUUID</key>
    <string>${rootUuid}</string>
    <key>PayloadVersion</key>
    <integer>1</integer>
    <key>PayloadContent</key>
    <array>
        <!-- 1. Root CA -->
        <dict>
            <key>PayloadCertificateFileName</key>
            <string>Mhale_Root_CA.crt</string>
            <key>PayloadContent</key>
            <data>${caBase64Der}</data>
            <key>PayloadDescription</key>
            <string>Chứng chỉ Root CA dùng để giải mã HTTPS trên VPS</string>
            <key>PayloadDisplayName</key>
            <string>${escapeXml(caDisplayName)}</string>
            <key>PayloadIdentifier</key>
            <string>com.apple.security.root.${caUuid}</string>
            <key>PayloadType</key>
            <string>com.apple.security.root</string>
            <key>PayloadUUID</key>
            <string>${caUuid}</string>
            <key>PayloadVersion</key>
            <integer>1</integer>
        </dict>

        <!-- 2. Các cấu hình Encrypted DNS (DoH) -->
${orderedPayloads.join("\n\n")}
    </array>
</dict>
</plist>
`;
}

const isMain = process.argv[1]?.endsWith("generate_mobileconfig.mjs");
if (isMain) {
  const args = parseArgs(process.argv);
  if (!args.ca || !args.ip || !args.domain) {
    console.error(
      "Cách dùng:\n  node scripts/generate_mobileconfig.mjs --ca ./certs/ca.crt --ip <VPS_IP> --domain <doh.yourdomain.com> [--name 'Mhale DNS'] [--out ./mhale_dns.mobileconfig]"
    );
    process.exit(1);
  }
  const pem = fs.readFileSync(args.ca, "utf8");
  const xml = generateMobileConfig({
    caBase64Der: pemToBase64Der(pem),
    serverIp: args.ip,
    dohDomain: args.domain,
    displayName: args.name || "Mhale DNS (No VPN)",
    caDisplayName: args.caname || "Mhale Root CA",
  });
  const outPath = args.out || "./mhale_dns.mobileconfig";
  fs.writeFileSync(outPath, xml, "utf8");
  console.log(`Đã tạo file cấu hình iPhone: ${outPath}`);
}
