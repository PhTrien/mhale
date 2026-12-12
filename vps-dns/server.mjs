#!/usr/bin/env node
/**
 * mhale VPS DNS-over-HTTPS (DoH) + HTTPS MITM Reverse Proxy (5-in-1)
 * ------------------------------------------------------------------
 * Hỗ trợ 5 ứng dụng không cần Shadowrocket / không cần bật VPN trên iPhone:
 *   1. Locket Gold (RevenueCat + Firebase Remote Config)
 *   2. Spotify (chặn quảng cáo endpoint)
 *   3. YouTube (chặn quảng cáo endpoint trên youtubei / www.youtube.com / s.youtube.com)
 *   4. CamScanner (mở khóa SVIP & toàn bộ đặc quyền query_property / queryProperty / getPrivilegeItem)
 *   5. Truecaller (mở khóa Gold subscriptions/status & products/apple)
 *
 * Yêu cầu: Node.js >= 18 (không cần cài thêm gói npm ngoài).
 */

import http from "node:http";
import https from "node:https";
import dgram from "node:dgram";
import fs from "node:fs";
import zlib from "node:zlib";
import { Resolver } from "node:dns/promises";
import { findUserByToken, isUserActive } from "./store.mjs";

// ===================== CẤU HÌNH =====================
const CONFIG = {
  vpsPublicIp: process.env.VPS_PUBLIC_IP || "127.0.0.1",
  dohHost: process.env.DOH_BIND_HOST || "127.0.0.1",
  dohPort: Number(process.env.DOH_PORT || 8053),
  mitmHost: process.env.MITM_BIND_HOST || "127.0.0.1",
  mitmPort: Number(process.env.MITM_PORT || 9443),
  mitmCertPath: process.env.MITM_CERT_PATH || "./certs/mitm.crt",
  mitmKeyPath: process.env.MITM_KEY_PATH || "./certs/mitm.key",
  upstreamDns: (process.env.UPSTREAM_DNS || "1.1.1.1,8.8.8.8")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  dnsTtl: Number(process.env.DNS_TTL || 60),
  enableMitm: process.env.ENABLE_MITM !== "false",
  logRequests: process.env.LOG_REQUESTS !== "false",
};

// ===================== DANH SÁCH DOMAIN 5 APP =====================
const LOCKET_DOMAINS = new Set([
  "api.revenuecat.com",
  "api.rc-backup.com",
  "firebaseremoteconfig.googleapis.com",
  "api.locketcamera.com",
  "us-central1-locket-4252a.cloudfunctions.net",
]);

const SPOTIFY_DOMAINS = new Set([
  "spclient.wg.spotify.com",
  "apresolve.spotify.com",
  "spclient.spotify.com",
  "gae2-spclient.spotify.com",
  "guc3-spclient.spotify.com",
  "gue1-spclient.spotify.com",
  "gew1-spclient.spotify.com",
  "gew4-spclient.spotify.com",
]);

const YOUTUBE_DOMAINS = new Set([
  "youtubei.googleapis.com",
  "www.youtube.com",
  "s.youtube.com",
]);

const CAMSCANNER_DOMAINS = new Set([
  "api.intsig.net",
  "api-cs.intsig.net",
  "ap1.intsig.net",
  "api-cs-us.intsig.net",
  "api-cs-eu.intsig.net",
]);

const TRUECALLER_DOMAINS = new Set([
  "premium-noneu.truecaller.com",
  "premium-eu.truecaller.com",
  "premium-asia.truecaller.com",
  "premium-us.truecaller.com",
]);

export function isCamScannerHost(host) {
  return CAMSCANNER_DOMAINS.has(host) || /^ap[a-z0-9-]*\.intsig\.net$/i.test(host);
}

export function isTruecallerHost(host) {
  return TRUECALLER_DOMAINS.has(host) || /^premium-[a-z0-9-]+\.truecaller\.com$/i.test(host);
}

export function matchesAppGroup(group, host) {
  if (group === "locket") return LOCKET_DOMAINS.has(host);
  if (group === "spotify") return SPOTIFY_DOMAINS.has(host);
  if (group === "youtube") return YOUTUBE_DOMAINS.has(host);
  if (group === "camscanner") return isCamScannerHost(host);
  if (group === "truecaller") return isTruecallerHost(host);
  if (group === "all5") {
    return (
      LOCKET_DOMAINS.has(host) ||
      SPOTIFY_DOMAINS.has(host) ||
      YOUTUBE_DOMAINS.has(host) ||
      isCamScannerHost(host) ||
      isTruecallerHost(host)
    );
  }
  return false;
}

const upstreamResolver = new Resolver();
upstreamResolver.setServers(CONFIG.upstreamDns);

function log(...args) {
  if (CONFIG.logRequests) {
    console.log(new Date().toISOString(), ...args);
  }
}

// ===================== DNS WIRE-FORMAT HELPERS =====================
function parseDnsQuery(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  const id = buf.readUInt16BE(0);
  const flags = buf.readUInt16BE(2);
  const qdcount = buf.readUInt16BE(4);
  if (qdcount < 1) return null;

  let offset = 12;
  const labels = [];
  let guard = 0;
  while (offset < buf.length && guard++ < 128) {
    const len = buf[offset];
    if (len === 0) {
      offset += 1;
      break;
    }
    if ((len & 0xc0) !== 0) return null;
    offset += 1;
    if (offset + len > buf.length) return null;
    labels.push(buf.subarray(offset, offset + len).toString("ascii"));
    offset += len;
  }
  if (offset + 4 > buf.length) return null;
  const qtype = buf.readUInt16BE(offset);
  const qclass = buf.readUInt16BE(offset + 2);
  const questionEnd = offset + 4;

  return {
    id,
    flags,
    qname: labels.join(".").toLowerCase(),
    qtype,
    qclass,
    questionSection: buf.subarray(12, questionEnd),
  };
}

function ipv4ToBuffer(ip) {
  const parts = ip.split(".").map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    throw new Error(`Invalid IPv4 address: ${ip}`);
  }
  return Buffer.from(parts);
}

function buildDnsResponse(query, ipv4String) {
  const header = Buffer.alloc(12);
  header.writeUInt16BE(query.id, 0);
  const rd = query.flags & 0x0100;
  header.writeUInt16BE(0x8080 | rd, 2);
  header.writeUInt16BE(1, 4);

  if (query.qtype === 1 && ipv4String) {
    header.writeUInt16BE(1, 6);
    header.writeUInt16BE(0, 8);
    header.writeUInt16BE(0, 10);

    const ipBuf = ipv4ToBuffer(ipv4String);
    const answer = Buffer.alloc(16);
    answer.writeUInt16BE(0xc00c, 0);
    answer.writeUInt16BE(1, 2);
    answer.writeUInt16BE(1, 4);
    answer.writeUInt32BE(CONFIG.dnsTtl, 6);
    answer.writeUInt16BE(4, 10);
    ipBuf.copy(answer, 12);

    return Buffer.concat([header, query.questionSection, answer]);
  }

  // Trả NOERROR rỗng cho AAAA (28) và HTTPS/SVCB (65/64) để ép iOS dùng IPv4 + TCP/443 (chặn QUIC)
  header.writeUInt16BE(0, 6);
  header.writeUInt16BE(0, 8);
  header.writeUInt16BE(0, 10);
  return Buffer.concat([header, query.questionSection]);
}

function forwardDnsUdp(queryBuf, upstreamIp = CONFIG.upstreamDns[0], timeoutMs = 4000) {
  return new Promise((resolve, reject) => {
    const socket = dgram.createSocket("udp4");
    const timer = setTimeout(() => {
      socket.close();
      reject(new Error("Upstream DNS timeout"));
    }, timeoutMs);

    socket.once("message", (msg) => {
      clearTimeout(timer);
      socket.close();
      resolve(msg);
    });
    socket.once("error", (err) => {
      clearTimeout(timer);
      socket.close();
      reject(err);
    });
    socket.send(queryBuf, 53, upstreamIp);
  });
}

function getAppGroupForEndpoint(pathname) {
  if (pathname === "/all5-dns-query" || pathname === "/combo-dns-query") return "all5";
  if (pathname === "/dns-query" || pathname === "/locket-dns-query") return "locket";
  if (pathname === "/spotify-dns-query") return "spotify";
  if (pathname === "/youtube-dns-query") return "youtube";
  if (pathname === "/camscanner-dns-query") return "camscanner";
  if (pathname === "/truecaller-dns-query") return "truecaller";
  return null;
}

function resolveDohRoute(pathname) {
  const userMatch = pathname.match(
    /^\/u\/([a-f0-9]{16,64})\/(all5-dns-query|combo-dns-query|dns-query|locket-dns-query|spotify-dns-query|youtube-dns-query|camscanner-dns-query|truecaller-dns-query)$/
  );
  if (userMatch) {
    const token = userMatch[1];
    const endpoint = `/${userMatch[2]}`;
    const user = findUserByToken(token);
    if (!user || !isUserActive(user)) {
      return { group: null, blockedByUserStatus: true, username: user?.username || token };
    }
    return { group: getAppGroupForEndpoint(endpoint), blockedByUserStatus: false, username: user.username };
  }
  return { group: getAppGroupForEndpoint(pathname), blockedByUserStatus: false, username: null };
}

// ===================== DoH HTTP SERVER =====================
function readRequestBody(req, maxBytes = 10 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("Request body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

export function createDohServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

      if (url.pathname === "/health") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            ok: true,
            apps: ["locket", "spotify", "youtube", "camscanner", "truecaller"],
            vpsPublicIp: CONFIG.vpsPublicIp,
            endpoints: [
              "/all5-dns-query",
              "/combo-dns-query",
              "/dns-query",
              "/spotify-dns-query",
              "/youtube-dns-query",
              "/camscanner-dns-query",
              "/truecaller-dns-query",
            ],
          })
        );
        return;
      }

      const route = resolveDohRoute(url.pathname);
      if (!route.group && !route.blockedByUserStatus) {
        res.writeHead(404, { "content-type": "text/plain" });
        res.end("Not Found");
        return;
      }

      let dnsQueryBuf = null;
      if (req.method === "POST") {
        dnsQueryBuf = await readRequestBody(req, 65535);
      } else if (req.method === "GET") {
        const b64 = url.searchParams.get("dns");
        if (b64) {
          dnsQueryBuf = Buffer.from(b64.replace(/-/g, "+").replace(/_/g, "/"), "base64");
        }
      }

      if (!dnsQueryBuf || dnsQueryBuf.length < 12) {
        res.writeHead(400, { "content-type": "text/plain" });
        res.end("Bad DNS Query");
        return;
      }

      const parsed = parseDnsQuery(dnsQueryBuf);
      if (!parsed) {
        res.writeHead(400, { "content-type": "text/plain" });
        res.end("Malformed DNS Query");
        return;
      }

      let dnsResponseBuf;
      if (route.group && matchesAppGroup(route.group, parsed.qname)) {
        dnsResponseBuf = buildDnsResponse(parsed, CONFIG.vpsPublicIp);
        log(
          `[DoH HIJACK] ${route.username ? `@${route.username} ` : ""}${url.pathname} ${parsed.qname} (qtype=${parsed.qtype}) -> ${CONFIG.vpsPublicIp}`
        );
      } else {
        dnsResponseBuf = await forwardDnsUdp(dnsQueryBuf);
        log(
          `[DoH PASS]   ${route.username ? `@${route.username} (inactive) ` : ""}${url.pathname} ${parsed.qname} (qtype=${parsed.qtype})`
        );
      }

      res.writeHead(200, {
        "content-type": "application/dns-message",
        "content-length": String(dnsResponseBuf.length),
        "cache-control": `max-age=${CONFIG.dnsTtl}`,
      });
      res.end(dnsResponseBuf);
    } catch (err) {
      log("[DoH ERR]", err.message);
      res.writeHead(502, { "content-type": "text/plain" });
      res.end("Bad Gateway");
    }
  });
}

// ===================== MITM PATCHERS (5 APPS) =====================

// 1. Locket Gold (RevenueCat)
export function patchRevenueCatJson(rawText, userAgent = "") {
  let obj;
  try {
    obj = JSON.parse(rawText);
  } catch {
    return rawText;
  }
  if (!obj || typeof obj !== "object") return rawText;

  const nowIso = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  const expiresIso = "2099-12-31T23:59:59Z";
  const purchaseIso = "2024-01-01T00:00:00Z";

  if (!obj.subscriber || typeof obj.subscriber !== "object") obj.subscriber = {};
  const sub = obj.subscriber;
  if (!sub.first_seen) sub.first_seen = purchaseIso;
  if (!sub.original_app_user_id) sub.original_app_user_id = "$RCAnonymousID:mhale";
  if (!sub.entitlements || typeof sub.entitlements !== "object") sub.entitlements = {};
  if (!sub.subscriptions || typeof sub.subscriptions !== "object") sub.subscriptions = {};

  const uaLower = String(userAgent).toLowerCase();
  const isLocket = uaLower.includes("locket") || uaLower.includes("com.locket");
  const entries = isLocket
    ? [
        ["Gold", "locket_1600_1y"],
        ["pro", "locket_1600_1y"],
      ]
    : [
        ["Gold", "locket_1600_1y"],
        ["pro", "pro_yearly"],
        ["premium", "premium_yearly"],
      ];

  for (const [entitlementKey, productId] of entries) {
    sub.subscriptions[productId] = {
      is_sandbox: false,
      ownership_type: "PURCHASED",
      billing_issues_detected_at: null,
      period_type: "normal",
      expires_date: expiresIso,
      grace_period_expires_date: null,
      unsubscribe_detected_at: null,
      original_purchase_date: purchaseIso,
      purchase_date: purchaseIso,
      store: "app_store",
      store_transaction_id: "490001234567890",
    };

    sub.entitlements[entitlementKey] = {
      grace_period_expires_date: null,
      purchase_date: purchaseIso,
      original_purchase_date: purchaseIso,
      product_identifier: productId,
      expires_date: expiresIso,
      store_transaction_id: "490001234567890",
    };
  }

  obj.request_date = nowIso;
  obj.request_date_ms = Date.now();
  return JSON.stringify(obj);
}

// 1b. Locket Firebase Remote Config
export function patchFirebaseRemoteConfig(rawText) {
  let obj;
  try {
    obj = JSON.parse(rawText);
  } catch {
    return rawText;
  }
  if (!obj || typeof obj !== "object") return rawText;
  if (!obj.entries || typeof obj.entries !== "object") obj.entries = {};

  const overrides = {
    is_gold_enabled: "true",
    gold_enabled: "true",
    video_max_duration_seconds: "15",
    max_video_duration: "15",
    camera_roll_enabled: "true",
    custom_app_icons_enabled: "true",
    custom_themes_enabled: "true",
    paywall_enabled: "false",
  };
  for (const [k, v] of Object.entries(overrides)) {
    obj.entries[k] = v;
  }
  return JSON.stringify(obj);
}

// 2. Spotify Ad Blocking
function isSpotifyAdPath(host, pathname) {
  if (!host.endsWith("spotify.com")) return false;
  return (
    pathname.startsWith("/pendragon") ||
    pathname.startsWith("/ads/") ||
    pathname.startsWith("/ad-logic/") ||
    pathname.includes("/ad-on-app-open") ||
    pathname.includes("/premium-marketing/upsellOffer") ||
    pathname.startsWith("/canvaz-cache/") ||
    pathname.startsWith("/storylines/")
  );
}

// 3. YouTube Ad Blocking
export function isYouTubeAdPath(host, pathname) {
  if (host === "www.youtube.com" || host === "s.youtube.com") {
    return (
      pathname.startsWith("/pagead") ||
      pathname.startsWith("/ptracking") ||
      pathname.startsWith("/api/stats/ads") ||
      pathname.startsWith("/api/stats/qoe?adcontext") ||
      pathname.includes("adformat") ||
      pathname.startsWith("/get_midroll_info") ||
      pathname.startsWith("/get_vmap")
    );
  }
  if (host === "youtubei.googleapis.com") {
    return pathname.includes("ad_break") || pathname.includes("/youtubei/v1/log_event");
  }
  return false;
}

// 4. CamScanner SVIP (chuyển thể từ CamScanner.js)
export function patchCamScannerJson(rawText, reqPath) {
  let obj;
  try {
    obj = JSON.parse(rawText);
  } catch {
    return rawText;
  }
  if (!obj || typeof obj !== "object") return rawText;
  if (!obj.data || typeof obj.data !== "object") obj.data = {};

  const vip = {
    group1_paid: 1,
    ms_first_pay: 0,
    vip_type: "svip",
    auto_renewal: true,
    in_trial: 1,
    members_page: 0,
    pc_vip: 1,
    renew_type: "year",
    renew_method: "appstore",
    ys_first_pay: 0,
    initial_tm: "32662137600",
    product_id: "com.intsig.camscanner.premiums.oneyear.autorenewable.free.test1",
    vip_level_info: { score: 0, level: 0, next_score: 1, start_score: 0, create_time: 0 },
    nxt_renew_tm: "32662137600",
    last_payment_method: "appstore",
    grade: 2,
    svip: 1,
    expiry: 32662137600,
    pending: 0,
    level_info: { level: 1, end_days: 30, days: 1 },
    inherited_flag: 0,
    group2_paid: 0,
  };

  if (reqPath.includes("/purchase/cs/query_property") || reqPath.includes("/purchase/cs/query_prop")) {
    obj.data.psnl_vip_property = vip;
    obj.data.fax_balance = "99999";
    obj.data.used_points = "99999";
    obj.data.points = "99999";
    obj.data.pdfword_balance = "100010";
    obj.data.bookmode_balance = 100010;
    obj.data.immt_expy_points = "99999";
    obj.data.ocr_balance = 99999;
    obj.data.no_login_ocr_balance = "99999";
    obj.data.CamScanner_RoadMap = 100000;
  } else if (reqPath.includes("/queryProperty")) {
    if (!obj.data.ar_property || typeof obj.data.ar_property !== "object") obj.data.ar_property = {};
    obj.data.ar_property.psnl_vip_property = vip;
  } else if (reqPath.includes("/getPrivilegeItem")) {
    obj.data.data = {
      document: [
        { balance: -1, item: "CamScanner_Pic2pdf" },
        { balance: -1, item: "CamScanner_PdfCompress" },
        { balance: -1, item: "CamScanner_PdfEncrypt" },
        { balance: -1, item: "CamScanner_FileMerge" },
        { balance: -1, item: "CamScanner_PdfExtract" },
        { balance: -1, item: "CamScanner_PdfWatermark" },
        { balance: -1, item: "CamScanner_PdfSign" },
        { balance: 99999, item: "CamScanner_Intellect_Erase" },
      ],
      transfer: [
        { balance: -1, item: "CamScanner_ExcelRecoginze" },
        { balance: -1, item: "CamScanner_RoadMap" },
        { balance: -1, item: "CamScanner_Pdf2ppt" },
        { balance: 99999, item: "CamScanner_CloudOCR" },
      ],
      other: [
        { balance: 99999, item: "CamScanner_Translation" },
        { balance: -1, item: "CamScanner_DirNum" },
        { balance: -1, item: "CamScanner_IP_REMOVEAD" },
        { balance: -1, item: "CamScanner_PingTu" },
        { balance: 99999, item: "CamScanner_Points" },
        { balance: 99999, item: "CamScanner_Fax_Balance" },
      ],
      scaner: [
        { balance: 99999, item: "CamScanner_ImageRestore" },
        { balance: -1, item: "CamScanner_Patting" },
        { balance: 99999, item: "CamScanner_Profile_Card_Format" },
        { balance: -1, item: "CamScanner_BookMode" },
        { balance: -1, item: "CamScanner_CertMode" },
        { balance: -1, item: "CamScanner_HDScan" },
        { balance: 99999, item: "CamScanner_CloudOCR" },
      ],
      pure: [{ balance: -1, item: "CamScanner_IP_REMOVEAD" }],
    };
  }

  return JSON.stringify(obj);
}

// 5. Truecaller Gold (chuyển thể từ TrueCaller.js)
const TRUECALLER_FEATURES = [
  { id: "siri_search", rank: 1, status: "Included" },
  { id: "no_ads", rank: 2, status: "Included" },
  { id: "spam_blocking", rank: -2147483648, status: "Included" },
  { id: "extended_spam_blocking", rank: 3, status: "Included" },
  { id: "caller_id", rank: -2147483648, status: "Included" },
  { id: "ct_call_recording", rank: 7, status: "Included" },
  { id: "who_viewed_my_profile", rank: 9, status: "Included" },
  { id: "incognito_mode", rank: 11, status: "Included" },
  { id: "premium_badge", rank: 15, status: "Included" },
  { id: "premium_support", rank: 16, status: "Included" },
  { id: "live_chat_support", rank: 17, status: "Included" },
  { id: "premium_app_icon", rank: 19, status: "Included" },
  { id: "gold_caller_id", rank: 20, status: "Included" },
];

export function patchTruecallerJson(reqPath) {
  if (/\/subscriptions\/status/.test(reqPath)) {
    return JSON.stringify({
      expire: "9999-01-09T01:01:01Z",
      start: "2024-01-07T02:32:04Z",
      paymentProvider: "Apple",
      isExpired: false,
      isGracePeriodExpired: false,
      subscriptionStatus: "INITIAL_BUY",
      inAppPurchaseAllowed: true,
      product: {
        id: "renewable.gold.annual",
        sku: "renewable.gold.annual",
        contentType: "subscription",
        productType: "GoldYearly",
        isFreeTrial: true,
      },
      tier: { id: "gold", feature: TRUECALLER_FEATURES },
    });
  }
  if (/\/products\/apple/.test(reqPath)) {
    return JSON.stringify({
      tier: [
        {
          id: "gold",
          product: [
            {
              productType: "GoldYearly",
              id: "renewable.gold.annual",
              sku: "renewable.gold.annual",
              contentType: "subscription",
              rank: 6,
              paymentProvider: "Apple",
              clientProductMetadata: {
                selectionRank: 5,
                displayOrder: 5,
                isEntitledPremiumScreenProduct: false,
              },
            },
          ],
          feature: TRUECALLER_FEATURES,
          rank: 5,
        },
      ],
    });
  }
  return null;
}

function decompressBody(buf, encoding) {
  const enc = (encoding || "").toLowerCase();
  if (enc.includes("gzip")) return zlib.gunzipSync(buf);
  if (enc.includes("br")) return zlib.brotliDecompressSync(buf);
  if (enc.includes("deflate")) return zlib.inflateSync(buf);
  return buf;
}

// ===================== HTTPS MITM REVERSE PROXY =====================
export function createMitmServer(tlsOptions) {
  return https.createServer(tlsOptions, async (clientReq, clientRes) => {
    const rawHost = (clientReq.headers.host || "").split(":")[0].toLowerCase();
    const reqPath = clientReq.url || "/";

    if (!rawHost || !matchesAppGroup("all5", rawHost)) {
      clientRes.writeHead(403, { "content-type": "text/plain" });
      clientRes.end("Domain not allowed");
      return;
    }

    // Chặn nhanh quảng cáo Spotify & YouTube ngay tại VPS
    if (isSpotifyAdPath(rawHost, reqPath) || isYouTubeAdPath(rawHost, reqPath)) {
      log(`[MITM BLOCK] https://${rawHost}${reqPath}`);
      const isJson = reqPath.startsWith("/pendragon") || rawHost === "youtubei.googleapis.com";
      clientRes.writeHead(200, {
        "content-type": isJson ? "application/json" : "text/plain",
      });
      clientRes.end(isJson ? "{}" : "");
      return;
    }

    try {
      const ips = await upstreamResolver.resolve4(rawHost);
      const upstreamIp = ips[0];
      const reqBody = await readRequestBody(clientReq);

      const shouldPatchRc =
        (rawHost === "api.revenuecat.com" || rawHost === "api.rc-backup.com") &&
        /\/(receipts|subscribers)/.test(reqPath);
      const shouldPatchFrc =
        rawHost === "firebaseremoteconfig.googleapis.com" &&
        reqPath.startsWith("/v1/projects/");
      const shouldPatchCs =
        isCamScannerHost(rawHost) &&
        (reqPath.includes("/purchase/cs/query_prop") ||
          reqPath.includes("/queryProperty") ||
          reqPath.includes("/getPrivilegeItem"));
      const shouldPatchTc =
        isTruecallerHost(rawHost) &&
        /\/v\d\/(subscriptions\/status|products\/apple)/.test(reqPath);

      const needJsonPatch = shouldPatchRc || shouldPatchFrc || shouldPatchCs || shouldPatchTc;

      const forwardHeaders = { ...clientReq.headers };
      delete forwardHeaders["if-none-match"];
      delete forwardHeaders["if-modified-since"];
      delete forwardHeaders["x-revenuecat-etag"];
      delete forwardHeaders["x-goog-if-none-match"];
      if (needJsonPatch) {
        forwardHeaders["accept-encoding"] = "identity";
      }

      const upstreamReq = https.request(
        {
          host: upstreamIp,
          port: 443,
          servername: rawHost,
          method: clientReq.method,
          path: reqPath,
          headers: forwardHeaders,
        },
        async (upstreamRes) => {
          try {
            const chunks = [];
            for await (const c of upstreamRes) chunks.push(c);
            let bodyBuf = Buffer.concat(chunks);
            const respHeaders = { ...upstreamRes.headers };
            delete respHeaders["transfer-encoding"];

            if (needJsonPatch && upstreamRes.statusCode === 200) {
              const decoded = decompressBody(bodyBuf, respHeaders["content-encoding"]).toString("utf8");
              let patched = decoded;
              if (shouldPatchRc) patched = patchRevenueCatJson(decoded, clientReq.headers["user-agent"]);
              else if (shouldPatchFrc) patched = patchFirebaseRemoteConfig(decoded);
              else if (shouldPatchCs) patched = patchCamScannerJson(decoded, reqPath);
              else if (shouldPatchTc) patched = patchTruecallerJson(reqPath) || decoded;

              bodyBuf = Buffer.from(patched, "utf8");
              delete respHeaders["content-encoding"];
              delete respHeaders["etag"];
              respHeaders["content-length"] = String(bodyBuf.length);
              log(`[MITM PATCH] https://${rawHost}${reqPath} (${bodyBuf.length}B)`);
            } else {
              respHeaders["content-length"] = String(bodyBuf.length);
              log(`[MITM PASS]  https://${rawHost}${reqPath} [${upstreamRes.statusCode}]`);
            }

            clientRes.writeHead(upstreamRes.statusCode || 200, respHeaders);
            clientRes.end(bodyBuf);
          } catch (innerErr) {
            log("[MITM RES ERR]", rawHost, innerErr.message);
            if (!clientRes.headersSent) {
              clientRes.writeHead(502, { "content-type": "text/plain" });
            }
            clientRes.end("MITM response error");
          }
        }
      );

      upstreamReq.on("error", (err) => {
        log("[MITM UPSTREAM ERR]", rawHost, err.message);
        if (!clientRes.headersSent) {
          clientRes.writeHead(502, { "content-type": "text/plain" });
        }
        clientRes.end("Upstream connection error");
      });

      if (reqBody.length > 0) upstreamReq.write(reqBody);
      upstreamReq.end();
    } catch (err) {
      log("[MITM ERR]", rawHost, err.message);
      if (!clientRes.headersSent) {
        clientRes.writeHead(502, { "content-type": "text/plain" });
      }
      clientRes.end("Bad Gateway");
    }
  });
}

// ===================== KHỞI CHẠY =====================
const isMain =
  import.meta.url === `file://${process.argv[1]?.replace(/\\/g, "/")}` ||
  process.argv[1]?.endsWith("server.mjs");

if (isMain) {
  const dohServer = createDohServer();
  dohServer.listen(CONFIG.dohPort, CONFIG.dohHost, () => {
    console.log(
      `[DoH]  Listening on http://${CONFIG.dohHost}:${CONFIG.dohPort} (5 Apps: Locket, Spotify, YouTube, CamScanner, Truecaller | VPS_PUBLIC_IP=${CONFIG.vpsPublicIp})`
    );
  });

  if (CONFIG.enableMitm) {
    if (!fs.existsSync(CONFIG.mitmCertPath) || !fs.existsSync(CONFIG.mitmKeyPath)) {
      console.error(`[MITM] Không tìm thấy chứng chỉ tại ${CONFIG.mitmCertPath} / ${CONFIG.mitmKeyPath}`);
      console.error(`[MITM] Chạy ./scripts/gen_certs.sh trước khi bật MITM.`);
      process.exit(1);
    }
    const tlsOptions = {
      cert: fs.readFileSync(CONFIG.mitmCertPath),
      key: fs.readFileSync(CONFIG.mitmKeyPath),
    };
    const mitmServer = createMitmServer(tlsOptions);
    mitmServer.listen(CONFIG.mitmPort, CONFIG.mitmHost, () => {
      console.log(`[MITM] Listening on https://${CONFIG.mitmHost}:${CONFIG.mitmPort}`);
    });
  }
}
