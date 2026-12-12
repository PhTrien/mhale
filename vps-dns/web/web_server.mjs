#!/usr/bin/env node
/**
 * Mhale Web Portal:
 *  - Trang công khai (/): Kích hoạt & tải hồ sơ DNS (.mobileconfig) bằng @username
 *  - Trang quản trị (/admin): Quản lý khách hàng, gia hạn, bật/tắt, khóa/mở link tải, hạn mức Ảnh AI, copy tin nhắn nhanh
 *
 * Yêu cầu: Node.js >= 18 (không cần cài thêm gói npm ngoài).
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import {
  DNS_PLANS,
  loadDb,
  saveDb,
  normalizeUsername,
  isUserActive,
  createUserRecord,
} from "../store.mjs";
import { generateMobileConfig } from "../scripts/generate_mobileconfig.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, "public");

const WEB_CONFIG = {
  host: process.env.WEB_BIND_HOST || "127.0.0.1",
  port: Number(process.env.WEB_PORT || 3000),
  adminPassword: process.env.ADMIN_PASSWORD || "mhale2026",
  sessionSecret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"),
  vpsPublicIp: process.env.VPS_PUBLIC_IP || "127.0.0.1",
  dohDomain: process.env.DOH_DOMAIN || "doh.yourdomain.com",
  caCertPath: process.env.CA_CERT_PATH || path.resolve(__dirname, "..", "certs", "ca.crt"),
  siteName: process.env.SITE_NAME || "MHALE Network Tools",
  shadowrocketModuleUrl:
    process.env.SHADOWROCKET_MODULE_URL ||
    "https://raw.githubusercontent.com/PhTrien/mhale/main/shadowrocket/module/ALL_IN_ONE_BY_MHALE.sgmodule",
  dbPath: process.env.USERS_DB_PATH || path.resolve(__dirname, "..", "data", "users.json"),
};

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": String(Buffer.byteLength(body)),
    "cache-control": "no-store",
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("Body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

// ===================== ADMIN TOKEN AUTH =====================
function signSessionToken(ttlSeconds = 86400 * 7) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload = Buffer.from(JSON.stringify({ role: "admin", exp })).toString("base64url");
  const sig = crypto
    .createHmac("sha256", WEB_CONFIG.sessionSecret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  const expected = crypto
    .createHmac("sha256", WEB_CONFIG.sessionSecret)
    .update(payload)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return decoded.role === "admin" && decoded.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

function isAuthorizedAdmin(req) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : String(req.headers["x-admin-token"] || "");
  return verifySessionToken(token);
}

function readCaBase64Der(caPath = WEB_CONFIG.caCertPath) {
  if (!fs.existsSync(caPath)) return null;
  const pem = fs.readFileSync(caPath, "utf8");
  const cleaned = pem
    .replace(/-----BEGIN CERTIFICATE-----/g, "")
    .replace(/-----END CERTIFICATE-----/g, "")
    .replace(/\s+/g, "");
  return cleaned || null;
}

function buildPublicUserView(user, baseUrl) {
  const active = isUserActive(user);
  const plan = DNS_PLANS[user.dnsPlan] || DNS_PLANS.all9;
  const canDownload =
    active &&
    user.downloadUnlocked &&
    !user.dnsInstallLocked &&
    user.installedDevices < user.maxDevices;

  return {
    username: user.username,
    uid: user.uid,
    avatarUrl: user.avatarUrl,
    ctvLabel: user.ctvLabel,
    packageName: user.packageName,
    dnsPlan: user.dnsPlan,
    dnsPlanLabel: plan.label,
    expiresAt: user.expiresAt,
    enabled: user.enabled,
    active,
    aiUnlocked: user.aiUnlocked,
    aiMode: user.aiMode,
    aiLimit: user.aiLimit,
    aiUsed: user.aiUsed,
    aiTotalShots: user.aiTotalShots,
    maxDevices: user.maxDevices,
    installedDevices: user.installedDevices,
    dnsInstallLocked: user.dnsInstallLocked,
    downloadUnlocked: user.downloadUnlocked,
    canDownload,
    downloadUrl: canDownload ? `${baseUrl}/dl/${user.token}.mobileconfig` : null,
  };
}

function serveStaticFile(res, filePath) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const data = fs.readFileSync(filePath);
  res.writeHead(200, {
    "content-type": MIME_TYPES[ext] || "application/octet-stream",
    "content-length": String(data.length),
  });
  res.end(data);
}

// ===================== HTTP SERVER =====================
export function createWebServer(overrides = {}) {
  const cfg = { ...WEB_CONFIG, ...overrides };

  return http.createServer(async (req, res) => {
    try {
      const proto = req.headers["x-forwarded-proto"] || "http";
      const host = req.headers.host || `${cfg.host}:${cfg.port}`;
      const baseUrl = `${proto}://${host}`;
      const url = new URL(req.url || "/", baseUrl);
      const pathname = url.pathname;

      // ---------- PUBLIC API ----------
      if (req.method === "GET" && pathname === "/api/public/config") {
        return sendJson(res, 200, {
          siteName: cfg.siteName,
          dohDomain: cfg.dohDomain,
          shadowrocketModuleUrl: cfg.shadowrocketModuleUrl,
          dnsPlans: Object.values(DNS_PLANS),
        });
      }

      if (req.method === "GET" && pathname === "/api/public/activate") {
        const username = normalizeUsername(url.searchParams.get("username"));
        if (!username) {
          return sendJson(res, 400, { error: "Vui lòng nhập username cần kích hoạt." });
        }
        const db = loadDb(cfg.dbPath);
        const user = db.users.find((u) => u.username === username);
        if (!user) {
          return sendJson(res, 404, { error: `Không tìm thấy tài khoản @${username} trong hệ thống.` });
        }
        return sendJson(res, 200, {
          ok: true,
          user: buildPublicUserView(user, baseUrl),
        });
      }

      // ---------- TẢI FILE .MOBILECONFIG THEO TOKEN ----------
      const dlMatch = pathname.match(/^\/dl\/([a-f0-9]{16,64})\.mobileconfig$/);
      if (req.method === "GET" && dlMatch) {
        const token = dlMatch[1];
        const db = loadDb(cfg.dbPath);
        const user = db.users.find((u) => u.token === token);
        if (!user) {
          res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
          res.end("Link tải không tồn tại.");
          return;
        }
        if (!isUserActive(user)) {
          res.writeHead(403, { "content-type": "text/plain; charset=utf-8" });
          res.end("Tài khoản đã bị tắt hoặc hết hạn sử dụng.");
          return;
        }
        if (!user.downloadUnlocked) {
          res.writeHead(403, { "content-type": "text/plain; charset=utf-8" });
          res.end("Link tải hồ sơ DNS đang bị khóa bởi quản trị viên.");
          return;
        }
        if (user.dnsInstallLocked || user.installedDevices >= user.maxDevices) {
          res.writeHead(403, { "content-type": "text/plain; charset=utf-8" });
          res.end(`Đã đạt giới hạn cài đặt (${user.installedDevices}/${user.maxDevices} máy). Liên hệ admin để mở lại.`);
          return;
        }

        const caDer = readCaBase64Der(cfg.caCertPath);
        if (!caDer) {
          res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
          res.end("Server chưa có chứng chỉ Root CA (chạy ./scripts/gen_certs.sh trước).");
          return;
        }

        // Ghi nhận lượt tải/cài đặt
        user.installedDevices += 1;
        if (user.installedDevices >= user.maxDevices) {
          user.dnsInstallLocked = true;
        }
        user.updatedAt = new Date().toISOString();
        saveDb(db, cfg.dbPath);

        const xml = generateMobileConfig({
          caBase64Der: caDer,
          serverIp: cfg.vpsPublicIp,
          dohDomain: cfg.dohDomain,
          displayName: `MHALE DNS (@${user.username})`,
          caDisplayName: "Mhale Root CA",
          identifier: `com.mhale.dns.${user.username}`,
          userToken: user.token,
          preferredPlan: user.dnsPlan === "locket" ? "locket" : user.dnsPlan === "spotify" ? "spotify" : "combo",
        });

        const buf = Buffer.from(xml, "utf8");
        res.writeHead(200, {
          "content-type": "application/x-apple-aspen-config",
          "content-disposition": `attachment; filename="mhale_${user.username}.mobileconfig"`,
          "content-length": String(buf.length),
          "cache-control": "no-store",
        });
        res.end(buf);
        return;
      }

      // ---------- ADMIN AUTH ----------
      if (req.method === "POST" && pathname === "/api/admin/login") {
        const body = await readJsonBody(req);
        const pass = String(body.password || "");
        const a = Buffer.from(pass);
        const b = Buffer.from(cfg.adminPassword);
        if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
          return sendJson(res, 401, { error: "Sai mật khẩu quản trị." });
        }
        return sendJson(res, 200, { ok: true, token: signSessionToken() });
      }

      // ---------- ADMIN CRUD ----------
      if (pathname.startsWith("/api/admin/")) {
        if (!isAuthorizedAdmin(req)) {
          return sendJson(res, 401, { error: "Chưa đăng nhập hoặc phiên đã hết hạn." });
        }

        // GET /api/admin/users
        if (req.method === "GET" && pathname === "/api/admin/users") {
          const db = loadDb(cfg.dbPath);
          const nowMs = Date.now();
          const users = db.users.map((u) => ({
            ...u,
            active: isUserActive(u, nowMs),
            dnsPlanLabel: (DNS_PLANS[u.dnsPlan] || DNS_PLANS.all9).label,
            downloadUrl: `${baseUrl}/dl/${u.token}.mobileconfig`,
            activateUrl: `${baseUrl}/?u=${encodeURIComponent(u.username)}`,
          }));
          const stats = {
            total: users.length,
            activeCount: users.filter((u) => u.active).length,
            disabledCount: users.filter((u) => !u.active).length,
            lockedDownloadCount: users.filter((u) => !u.downloadUnlocked).length,
            totalInstalled: users.reduce((sum, u) => sum + (u.installedDevices || 0), 0),
            totalAiShots: users.reduce((sum, u) => sum + (u.aiTotalShots || 0), 0),
          };
          return sendJson(res, 200, { ok: true, stats, users, dnsPlans: Object.values(DNS_PLANS) });
        }

        // POST /api/admin/users
        if (req.method === "POST" && pathname === "/api/admin/users") {
          const body = await readJsonBody(req);
          const db = loadDb(cfg.dbPath);
          const norm = normalizeUsername(body.username);
          if (db.users.some((u) => u.username === norm)) {
            return sendJson(res, 409, { error: `Username @${norm} đã tồn tại.` });
          }
          const created = createUserRecord(body);
          db.users.unshift(created);
          saveDb(db, cfg.dbPath);
          return sendJson(res, 201, { ok: true, user: created });
        }

        // Match /api/admin/users/:id[/action]
        const userMatch = pathname.match(/^\/api\/admin\/users\/([^/]+)(?:\/([^/]+))?$/);
        if (userMatch) {
          const id = decodeURIComponent(userMatch[1]);
          const action = userMatch[2] || "";
          const db = loadDb(cfg.dbPath);
          const idx = db.users.findIndex((u) => u.id === id);
          if (idx === -1) {
            return sendJson(res, 404, { error: "Không tìm thấy người dùng." });
          }
          const user = db.users[idx];

          // DELETE /api/admin/users/:id
          if (req.method === "DELETE" && !action) {
            db.users.splice(idx, 1);
            saveDb(db, cfg.dbPath);
            return sendJson(res, 200, { ok: true });
          }

          // PATCH /api/admin/users/:id
          if (req.method === "PATCH" && !action) {
            const body = await readJsonBody(req);
            const editable = [
              "uid",
              "avatarUrl",
              "ctvLabel",
              "packageName",
              "dnsPlan",
              "expiresAt",
              "enabled",
              "aiUnlocked",
              "aiMode",
              "aiLimit",
              "aiUsed",
              "aiTotalShots",
              "maxDevices",
              "installedDevices",
              "dnsInstallLocked",
              "downloadUnlocked",
              "note",
            ];
            for (const key of editable) {
              if (Object.prototype.hasOwnProperty.call(body, key)) {
                user[key] = body[key];
              }
            }
            if (body.username) {
              const norm = normalizeUsername(body.username);
              if (norm !== user.username && db.users.some((u) => u.username === norm)) {
                return sendJson(res, 409, { error: `Username @${norm} đã tồn tại.` });
              }
              user.username = norm;
            }
            user.updatedAt = new Date().toISOString();
            saveDb(db, cfg.dbPath);
            return sendJson(res, 200, { ok: true, user });
          }

          // POST /api/admin/users/:id/extend
          if (req.method === "POST" && action === "extend") {
            const body = await readJsonBody(req);
            if (body.permanent) {
              user.expiresAt = "2099-12-31T23:59:59Z";
              user.packageName = body.packageName || "LOCKETGOLD 💛 Vĩnh Viễn";
            } else if (body.customDate) {
              user.expiresAt = new Date(body.customDate).toISOString();
            } else {
              const days = Math.max(1, Number(body.days || 30));
              const baseTime = Math.max(Date.now(), Date.parse(user.expiresAt) || Date.now());
              user.expiresAt = new Date(baseTime + days * 86400 * 1000).toISOString();
              if (days >= 365) user.packageName = `LOCKETGOLD 💛 1 Năm (${days} ngày)`;
            }
            user.updatedAt = new Date().toISOString();
            saveDb(db, cfg.dbPath);
            return sendJson(res, 200, { ok: true, user });
          }

          // POST /api/admin/users/:id/ai-add
          if (req.method === "POST" && action === "ai-add") {
            const body = await readJsonBody(req);
            if (body.unlimited) {
              user.aiLimit = null;
            } else if (typeof body.setLimit === "number") {
              user.aiLimit = Math.max(0, body.setLimit);
            } else {
              const add = Number(body.add || 10);
              user.aiLimit = user.aiLimit === null ? add : Math.max(0, user.aiLimit + add);
            }
            user.updatedAt = new Date().toISOString();
            saveDb(db, cfg.dbPath);
            return sendJson(res, 200, { ok: true, user });
          }

          // POST /api/admin/users/:id/reset-dns
          if (req.method === "POST" && action === "reset-dns") {
            const body = await readJsonBody(req);
            user.dnsInstallLocked = false;
            if (body.resetCount) {
              user.installedDevices = 0;
            } else if (user.installedDevices >= user.maxDevices) {
              user.maxDevices = user.installedDevices + 1;
            }
            user.updatedAt = new Date().toISOString();
            saveDb(db, cfg.dbPath);
            return sendJson(res, 200, { ok: true, user });
          }
        }

        return sendJson(res, 404, { error: "API endpoint không tồn tại." });
      }

      // ---------- STATIC FRONTEND ROUTES ----------
      if (pathname === "/" || pathname === "/index.html") {
        return serveStaticFile(res, path.join(PUBLIC_DIR, "index.html"));
      }
      if (pathname === "/admin" || pathname === "/admin/" || pathname === "/admin.html") {
        return serveStaticFile(res, path.join(PUBLIC_DIR, "admin.html"));
      }

      const safeRel = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
      return serveStaticFile(res, path.join(PUBLIC_DIR, safeRel));
    } catch (err) {
      return sendJson(res, 500, { error: err.message || "Internal Server Error" });
    }
  });
}

const isMain = process.argv[1]?.endsWith("web_server.mjs");
if (isMain) {
  const srv = createWebServer();
  srv.listen(WEB_CONFIG.port, WEB_CONFIG.host, () => {
    console.log(`[WEB] Portal listening on http://${WEB_CONFIG.host}:${WEB_CONFIG.port}`);
    console.log(`[WEB] Activation page: http://${WEB_CONFIG.host}:${WEB_CONFIG.port}/`);
    console.log(`[WEB] Admin dashboard: http://${WEB_CONFIG.host}:${WEB_CONFIG.port}/admin`);
  });
}
