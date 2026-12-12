const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
}

function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso) {
  if (!iso) return "Không giới hạn";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function initials(username) {
  return (username || "U").slice(0, 2).toUpperCase();
}

function renderResult(user) {
  const box = $("resultBox");
  box.classList.remove("hidden");

  const statusHtml = user.active
    ? `<span class="status-pill status-on">• Đang Bật</span>`
    : `<span class="status-pill status-off">• Đã Tắt / Hết Hạn</span>`;

  const aiLimitText = user.aiLimit === null ? "∞" : user.aiLimit;
  const aiSuffix = user.aiMode === "daily" ? "/ngày" : " tổng";

  let actionHtml = "";
  if (user.canDownload && user.downloadUrl) {
    actionHtml = `
      <a class="btn btn-primary" style="width:100%; padding:11px;" href="${escapeHtml(user.downloadUrl)}">
        ⬇️ Tải Hồ Sơ DNS (.mobileconfig) cho @${escapeHtml(user.username)}
      </a>`;
  } else {
    let reason = "Tài khoản chưa sẵn sàng tải.";
    if (!user.active) reason = "Tài khoản hiện đang bị tắt hoặc đã hết hạn sử dụng.";
    else if (!user.downloadUnlocked) reason = "Link tải đang bị khóa bởi quản trị viên. Hãy nhắn admin mở khóa tải.";
    else if (user.dnsInstallLocked || user.installedDevices >= user.maxDevices) {
      reason = `Đã đạt giới hạn cài đặt (${user.installedDevices}/${user.maxDevices} máy). Nhắn admin bấm "Mở lại".`;
    }
    actionHtml = `<div class="btn btn-red" style="width:100%; cursor:default;">🔒 ${escapeHtml(reason)}</div>`;
  }

  box.innerHTML = `
    <div class="user-card ${user.active ? "" : "inactive"}">
      <div class="uc-header">
        <div class="uc-identity">
          <div class="avatar-wrap">
            ${user.avatarUrl
              ? `<img class="avatar" src="${escapeHtml(user.avatarUrl)}" alt="avatar" />`
              : `<div class="avatar">${escapeHtml(initials(user.username))}</div>`}
            <div class="avatar-badge">★</div>
          </div>
          <div class="uc-names">
            <div class="uc-username">@${escapeHtml(user.username)}</div>
            <div class="uc-uid">UID: ${escapeHtml(user.uid)}</div>
            <span class="ctv-pill">${escapeHtml(user.ctvLabel)}</span>
          </div>
        </div>
        ${statusHtml}
      </div>

      <div class="uc-box">
        <div class="uc-row">
          <span class="uc-label">Gói cước:</span>
          <span class="uc-val-pkg">${escapeHtml(user.packageName)}</span>
        </div>
        <div class="uc-row">
          <span class="uc-label">Gói DNS:</span>
          <span class="chip" style="color:#fde68a;">⭐ ${escapeHtml(user.dnsPlanLabel)}</span>
        </div>
        <div class="uc-row">
          <span class="uc-label">Hạn sử dụng:</span>
          <span class="uc-val-date">${escapeHtml(formatDate(user.expiresAt))}</span>
        </div>
        <div class="uc-row">
          <span class="uc-label">Ảnh AI (${user.aiUnlocked ? "🔓 Mở" : "🔒 Khóa"}):</span>
          <span>${user.aiUsed}/${aiLimitText}${aiSuffix}</span>
        </div>
        <div class="uc-row">
          <span class="uc-label">Cài đặt DNS:</span>
          <span>${user.installedDevices}/${user.maxDevices} máy ${user.dnsInstallLocked ? "(🔒 Đã khóa)" : "(✓ Sẵn sàng)"}</span>
        </div>
      </div>

      ${actionHtml}
    </div>
  `;
}

async function lookupUsername(raw) {
  const username = String(raw || "").trim().replace(/^@+/, "");
  if (!username) return;
  const box = $("resultBox");
  box.classList.remove("hidden");
  box.innerHTML = `<div class="uc-box">Đang kiểm tra tài khoản @${escapeHtml(username)}...</div>`;

  try {
    const res = await fetch(`/api/public/activate?username=${encodeURIComponent(username)}`);
    const data = await res.json();
    if (!res.ok) {
      box.innerHTML = `<div class="btn btn-red" style="width:100%; cursor:default;">⚠️ ${escapeHtml(data.error || "Không tìm thấy tài khoản")}</div>`;
      return;
    }
    renderResult(data.user);
  } catch (err) {
    box.innerHTML = `<div class="btn btn-red" style="width:100%; cursor:default;">Lỗi kết nối máy chủ.</div>`;
  }
}

// Tabs
$("tabDnsBtn").addEventListener("click", () => {
  $("tabDnsBtn").classList.add("active");
  $("tabSrBtn").classList.remove("active");
  $("panelDns").classList.remove("hidden");
  $("dnsGuideSection").classList.remove("hidden");
  $("panelSr").classList.add("hidden");
});

$("tabSrBtn").addEventListener("click", () => {
  $("tabSrBtn").classList.add("active");
  $("tabDnsBtn").classList.remove("active");
  $("panelSr").classList.remove("hidden");
  $("panelDns").classList.add("hidden");
  $("dnsGuideSection").classList.add("hidden");
});

$("copySrBtn").addEventListener("click", async () => {
  const txt = $("srUrlText").textContent.trim();
  await navigator.clipboard.writeText(txt);
  showToast("Đã sao chép link Module Shadowrocket!");
});

$("activateForm").addEventListener("submit", (e) => {
  e.preventDefault();
  lookupUsername($("usernameInput").value);
});

// Load config & auto lookup ?u=username
(async function init() {
  try {
    const res = await fetch("/api/public/config");
    if (res.ok) {
      const cfg = await res.json();
      if (cfg.siteName) $("siteTitle").textContent = cfg.siteName;
      if (cfg.shadowrocketModuleUrl) $("srUrlText").textContent = cfg.shadowrocketModuleUrl;
    }
  } catch {}

  const u = new URLSearchParams(location.search).get("u");
  if (u) {
    $("usernameInput").value = u;
    lookupUsername(u);
  }
})();
