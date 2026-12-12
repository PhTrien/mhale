/**
 * Kho lưu trữ người dùng dạng JSON atomic (không cần cài database ngoài).
 * Dùng chung giữa Web Portal (kích hoạt username + admin) và DoH Server.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const DEFAULT_DB_PATH = process.env.USERS_DB_PATH || path.resolve("data", "users.json");

export const DNS_PLANS = {
  all5: {
    id: "all5",
    label: "5in1 (Locket + Spotify + YT + CamScanner + Truecaller)",
    endpoint: "all5-dns-query",
  },
  locket: {
    id: "locket",
    label: "Locket Gold DNS",
    endpoint: "dns-query",
  },
  spotify: {
    id: "spotify",
    label: "Spotify Premium DNS",
    endpoint: "spotify-dns-query",
  },
  youtube: {
    id: "youtube",
    label: "YouTube AdBlock DNS",
    endpoint: "youtube-dns-query",
  },
  camscanner: {
    id: "camscanner",
    label: "CamScanner VIP DNS",
    endpoint: "camscanner-dns-query",
  },
  truecaller: {
    id: "truecaller",
    label: "Truecaller Gold DNS",
    endpoint: "truecaller-dns-query",
  },
};

function ensureDbFile(dbPath = DEFAULT_DB_PATH) {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ users: [] }, null, 2), "utf8");
  }
}

export function loadDb(dbPath = DEFAULT_DB_PATH) {
  ensureDbFile(dbPath);
  try {
    const raw = fs.readFileSync(dbPath, "utf8");
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.users)) return { users: [] };
    return parsed;
  } catch {
    return { users: [] };
  }
}

export function saveDb(data, dbPath = DEFAULT_DB_PATH) {
  ensureDbFile(dbPath);
  const tmpPath = `${dbPath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmpPath, dbPath);
}

export function normalizeUsername(raw) {
  return String(raw || "")
    .trim()
    .replace(/^@+/, "")
    .toLowerCase();
}

export function isUserActive(user, nowMs = Date.now()) {
  if (!user || !user.enabled) return false;
  if (!user.expiresAt) return true;
  const exp = Date.parse(user.expiresAt);
  if (Number.isNaN(exp)) return true;
  return exp > nowMs;
}

export function createUserRecord(input) {
  const username = normalizeUsername(input.username);
  if (!username || !/^[a-z0-9._-]{2,40}$/.test(username)) {
    throw new Error("Username phải từ 2-40 ký tự (chữ thường, số, ., _, -).");
  }

  const nowIso = new Date().toISOString();
  const token = crypto.randomBytes(12).toString("hex");
  const uid = (input.uid && String(input.uid).trim()) || crypto.randomBytes(14).toString("base64url");
  const dnsPlan = DNS_PLANS[input.dnsPlan] ? input.dnsPlan : "all5";
  const maxDevices = Math.max(1, Math.min(20, Number(input.maxDevices || 2)));
  const aiLimit =
    input.aiLimit === null || input.aiLimit === "" || input.aiLimit === undefined
      ? null
      : Math.max(0, Number(input.aiLimit));

  return {
    id: crypto.randomUUID(),
    username,
    uid,
    token,
    avatarUrl: String(input.avatarUrl || "").trim(),
    ctvLabel: String(input.ctvLabel || "CTV: Bạn (#99120)").trim(),
    packageName: String(input.packageName || "5in1 VIP 💛 Vĩnh Viễn").trim(),
    dnsPlan,
    expiresAt: input.expiresAt || "2099-12-31T23:59:59Z",
    enabled: input.enabled !== false,
    aiUnlocked: input.aiUnlocked !== false,
    aiMode: input.aiMode === "daily" ? "daily" : "total",
    aiLimit, // null = không giới hạn (∞)
    aiUsed: Math.max(0, Number(input.aiUsed || 0)),
    aiTotalShots: Math.max(0, Number(input.aiTotalShots || 0)),
    maxDevices,
    installedDevices: Math.max(0, Number(input.installedDevices || 0)),
    dnsInstallLocked: Boolean(input.dnsInstallLocked),
    downloadUnlocked: input.downloadUnlocked !== false,
    note: String(input.note || "").trim(),
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export function findUserByToken(token, dbPath = DEFAULT_DB_PATH) {
  if (!token) return null;
  const db = loadDb(dbPath);
  return db.users.find((u) => u.token === token) || null;
}

export function findUserByUsername(username, dbPath = DEFAULT_DB_PATH) {
  const norm = normalizeUsername(username);
  if (!norm) return null;
  const db = loadDb(dbPath);
  return db.users.find((u) => u.username === norm) || null;
}
