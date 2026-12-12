#!/usr/bin/env node
/**
 * Tạo file .mobileconfig cho iPhone (DNS-over-HTTPS + Root CA) — 5 Apps:
 *   1. Locket Gold
 *   2. Spotify
 *   3. YouTube
 *   4. CamScanner
 *   5. Truecaller
 *
 * Nhúng Root CA + 6 cấu hình DNS chuyển đổi trực tiếp trong Cài đặt iPhone (không cần VPN):
 *   - 5in1 (Locket + Spotify + YouTube + CamScanner + Truecaller) [Mặc định]
 *   - Locket Gold DNS
 *   - Spotify Premium DNS
 *   - YouTube AdBlock DNS
 *   - CamScanner VIP DNS
 *   - Truecaller Gold DNS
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
  displayName = "Mhale DNS 5in1",
  caDisplayName = "Mhale Root CA",
  identifier = "com.mhale.dns.profile",
  userToken = "",
  preferredPlan = "all5",
}) {
  const rootUuid = crypto.randomUUID();
  const caUuid = crypto.randomUUID();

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

  const youtubeDomains = [
    "youtubei.googleapis.com",
    "www.youtube.com",
    "s.youtube.com",
  ];

  const camscannerDomains = [
    "api.intsig.net",
    "api-cs.intsig.net",
    "ap1.intsig.net",
    "api-cs-us.intsig.net",
    "api-cs-eu.intsig.net",
  ];

  const truecallerDomains = [
    "premium-noneu.truecaller.com",
    "premium-eu.truecaller.com",
    "premium-asia.truecaller.com",
    "premium-us.truecaller.com",
  ];

  const all5Domains = [
    ...locketDomains,
    ...spotifyDomains,
    ...youtubeDomains,
    ...camscannerDomains,
    ...truecallerDomains,
  ];

  const cleanDomain = dohDomain.replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const pathPrefix = userToken ? `/u/${userToken}` : "";

  const defs = {
    all5: buildDnsPayload({
      uuid: crypto.randomUUID(),
      displayName: "5in1 (Locket + Spotify + YT + CamScanner + Truecaller)",
      description: "Áp dụng cả 5 app không cần bật VPN",
      serverUrl: `https://${cleanDomain}${pathPrefix}/all5-dns-query`,
      serverIp,
      domains: all5Domains,
    }),
    locket: buildDnsPayload({
      uuid: crypto.randomUUID(),
      displayName: "Locket Gold DNS",
      description: "Chỉ áp dụng cho Locket Gold",
      serverUrl: `https://${cleanDomain}${pathPrefix}/dns-query`,
      serverIp,
      domains: locketDomains,
    }),
    spotify: buildDnsPayload({
      uuid: crypto.randomUUID(),
      displayName: "Spotify Premium DNS",
      description: "Chỉ áp dụng cho Spotify",
      serverUrl: `https://${cleanDomain}${pathPrefix}/spotify-dns-query`,
      serverIp,
      domains: spotifyDomains,
    }),
    youtube: buildDnsPayload({
      uuid: crypto.randomUUID(),
      displayName: "YouTube AdBlock DNS",
      description: "Chỉ áp dụng chặn quảng cáo YouTube",
      serverUrl: `https://${cleanDomain}${pathPrefix}/youtube-dns-query`,
      serverIp,
      domains: youtubeDomains,
    }),
    camscanner: buildDnsPayload({
      uuid: crypto.randomUUID(),
      displayName: "CamScanner VIP DNS",
      description: "Chỉ áp dụng mở khóa CamScanner SVIP",
      serverUrl: `https://${cleanDomain}${pathPrefix}/camscanner-dns-query`,
      serverIp,
      domains: camscannerDomains,
    }),
    truecaller: buildDnsPayload({
      uuid: crypto.randomUUID(),
      displayName: "Truecaller Gold DNS",
      description: "Chỉ áp dụng mở khóa Truecaller Gold",
      serverUrl: `https://${cleanDomain}${pathPrefix}/truecaller-dns-query`,
      serverIp,
      domains: truecallerDomains,
    }),
  };

  const keys = Object.keys(defs);
  const firstKey = defs[preferredPlan] ? preferredPlan : "all5";
  const orderedKeys = [firstKey, ...keys.filter((k) => k !== firstKey)];
  const orderedPayloads = orderedKeys.map((k) => defs[k]);

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>PayloadDisplayName</key>
    <string>${escapeXml(displayName)}</string>
    <key>PayloadDescription</key>
    <string>Cấu hình Encrypted DNS (DoH) 5in1: Locket, Spotify, YouTube, CamScanner, Truecaller (Không cần VPN)</string>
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

        <!-- 2. Các cấu hình Encrypted DNS (DoH) cho 5 App -->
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
      "Cách dùng:\n  node scripts/generate_mobileconfig.mjs --ca ./certs/ca.crt --ip <VPS_IP> --domain <doh.yourdomain.com> [--name 'Mhale DNS 5in1'] [--out ./mhale_dns.mobileconfig]"
    );
    process.exit(1);
  }
  const pem = fs.readFileSync(args.ca, "utf8");
  const xml = generateMobileConfig({
    caBase64Der: pemToBase64Der(pem),
    serverIp: args.ip,
    dohDomain: args.domain,
    displayName: args.name || "Mhale DNS 5in1 (No VPN)",
    caDisplayName: args.caname || "Mhale Root CA",
  });
  const outPath = args.out || "./mhale_dns.mobileconfig";
  fs.writeFileSync(outPath, xml, "utf8");
  console.log(`Đã tạo file cấu hình iPhone (5 App): ${outPath}`);
}
