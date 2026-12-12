const $ = (id) => document.getElementById(id);
const TOKEN_KEY = "mhale_admin_token";

let allUsers = [];
let extendingUserId = null;

function getToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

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
  if (!iso) return "2099-12-31 23:59:59";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

async function api(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${getToken()}`,
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
    showLogin();
    throw new Error(data.error || "Phiên đăng nhập hết hạn");
  }
  if (!res.ok) throw new Error(data.error || "Có lỗi xảy ra");
  return data;
}

function showLogin() {
  $("loginCard").classList.remove("hidden");
  $("dashboard").classList.add("hidden");
  $("logoutBtn").classList.add("hidden");
}

function showDashboard() {
  $("loginCard").classList.add("hidden");
  $("dashboard").classList.remove("hidden");
  $("logoutBtn").classList.remove("hidden");
}

function renderStats(stats) {
  $("statsGrid").innerHTML = `
    <div class="stat-card"><div class="stat-label">Tổng khách hàng</div><div class="stat-value">${stats.total}</div></div>
    <div class="stat-card"><div class="stat-label">Đang Bật</div><div class="stat-value" style="color:#4ade80;">${stats.activeCount}</div></div>
    <div class="stat-card"><div class="stat-label">Đang Khóa Link Tải</div><div class="stat-value" style="color:#fb7185;">${stats.lockedDownloadCount}</div></div>
    <div class="stat-card"><div class="stat-label">Lượt cài DNS</div><div class="stat-value" style="color:#38bdf8;">${stats.totalInstalled}</div></div>
    <div class="stat-card"><div class="stat-label">Tổng Ảnh AI</div><div class="stat-value" style="color:#f59e0b;">${stats.totalAiShots}</div></div>
  `;
}

function buildQuickMessage(u) {
  return [
    `Xin chào @${u.username} 👋`,
    `Gói dịch vụ: ${u.packageName}`,
    `Hạn sử dụng: ${formatDate(u.expiresAt)}`,
    `Link kích hoạt & tải DNS (Không cần VPN): ${u.activateUrl}`,
    `---`,
    `Hướng dẫn cài trên iPhone:`,
    `1. Mở link trên bằng Safari → bấm Tải Hồ Sơ DNS (.mobileconfig) → Cho phép`,
    `2. Cài đặt → Đã tải về hồ sơ → Cài đặt`,
    `3. Cài đặt chung → Giới thiệu → Cài đặt tin cậy chứng nhận → Bật Mhale Root CA`,
    `4. Cài đặt chung → VPN & Quản lý thiết bị → DNS → Chọn MHALE (Không cần bật VPN)`,
  ].join("\n");
}

function renderUsers() {
  const q = $("searchInput").value.trim().toLowerCase().replace(/^@+/, "");
  const filter = $("filterSelect").value;

  const list = allUsers.filter((u) => {
    if (q && !u.username.toLowerCase().includes(q) && !u.uid.toLowerCase().includes(q)) return false;
    if (filter === "active" && !u.active) return false;
    if (filter === "inactive" && u.active) return false;
    if (filter === "locked" && u.downloadUnlocked) return false;
    return true;
  });

  if (list.length === 0) {
    $("usersGrid").innerHTML = `<div class="uc-box" style="grid-column:1/-1; text-align:center; padding:28px;">Chưa có khách hàng nào khớp bộ lọc. Bấm <strong>+ Thêm khách hàng mới</strong> để tạo.</div>`;
    return;
  }

  $("usersGrid").innerHTML = list
    .map((u) => {
      const init = (u.username || "U").slice(0, 2).toUpperCase();
      const aiLim = u.aiLimit === null ? "∞" : u.aiLimit;
      const aiSuffix = u.aiMode === "daily" ? "/ngày" : " tổng";
      const aiModeBtnText = u.aiMode === "daily" ? "📅 Theo ngày" : "🪙 Tổng lượt";

      let dnsStatusHtml = `<span style="color:#94a3b8;">○ Chưa cài (${u.installedDevices}/${u.maxDevices})</span>`;
      if (u.dnsInstallLocked) {
        dnsStatusHtml = `<span style="color:#fb7185;">🔒 Đã khóa (${u.installedDevices}/${u.maxDevices})</span>`;
      } else if (u.installedDevices > 0) {
        dnsStatusHtml = `<span style="color:#4ade80;">✓ Đã cài (${u.installedDevices}/${u.maxDevices} máy)</span>`;
      }

      return `
      <article class="user-card ${u.active ? "" : "inactive"}" data-id="${escapeHtml(u.id)}">
        <div class="uc-header">
          <div class="uc-identity">
            <div class="avatar-wrap">
              ${u.avatarUrl
                ? `<img class="avatar" src="${escapeHtml(u.avatarUrl)}" alt="avt" />`
                : `<div class="avatar">${escapeHtml(init)}</div>`}
              <div class="avatar-badge">★</div>
            </div>
            <div class="uc-names">
              <div class="uc-username">@${escapeHtml(u.username)}</div>
              <div class="uc-uid">UID: ${escapeHtml(u.uid)}</div>
              <span class="ctv-pill">${escapeHtml(u.ctvLabel)}</span>
            </div>
          </div>
          <span class="status-pill ${u.active ? "status-on" : "status-off"}">
            ${u.active ? "• Đang Bật" : "• Đang Tắt"}
          </span>
        </div>

        <div class="uc-box">
          <div class="uc-row">
            <span class="uc-label">Gói cước:</span>
            <span class="uc-val-pkg">${escapeHtml(u.packageName)}</span>
          </div>

          <div class="uc-row">
            <span class="uc-label">Gói DNS (5 App):</span>
            <select class="dns-select-inline" data-action="change-plan">
              <option value="all5" ${u.dnsPlan === "all5" ? "selected" : ""}>⭐ 5in1 (Tất cả 5 App)</option>
              <option value="locket" ${u.dnsPlan === "locket" ? "selected" : ""}>💛 Locket Gold DNS</option>
              <option value="spotify" ${u.dnsPlan === "spotify" ? "selected" : ""}>🎧 Spotify Premium DNS</option>
              <option value="youtube" ${u.dnsPlan === "youtube" ? "selected" : ""}>▶️ YouTube AdBlock DNS</option>
              <option value="camscanner" ${u.dnsPlan === "camscanner" ? "selected" : ""}>📄 CamScanner VIP DNS</option>
              <option value="truecaller" ${u.dnsPlan === "truecaller" ? "selected" : ""}>📞 Truecaller Gold DNS</option>
            </select>
          </div>

          <div class="uc-row">
            <span class="uc-label">Hạn sử dụng:</span>
            <span class="uc-val-date">${escapeHtml(formatDate(u.expiresAt))}</span>
          </div>

          <div class="uc-row">
            <span class="uc-label">Ảnh AI (${u.aiUnlocked ? "🔓 Mở" : "🔒 Khóa"}):</span>
            <div class="ai-actions">
              <span style="font-weight:700;">${u.aiUsed}/${aiLim}${aiSuffix}</span>
              <button class="btn btn-xs ${u.aiMode === "daily" ? "btn-blue-soft" : "btn-amber"}" data-action="toggle-ai-mode">${aiModeBtnText}</button>
            </div>
          </div>

          <div class="uc-row">
            <span class="chip">📸 Tổng chụp: ${u.aiTotalShots}</span>
            <div class="ai-actions">
              <button class="btn btn-xs btn-purple-soft" data-action="ai-add">+Lượt</button>
              <button class="btn btn-xs btn-blue-soft" data-action="ai-limit">Mức</button>
              <button class="btn btn-xs" data-action="toggle-ai-lock" title="Khóa/Mở Ảnh AI">${u.aiUnlocked ? "🔓" : "🔒"}</button>
              <button class="btn btn-xs" data-action="edit" title="Chỉnh sửa">✏️</button>
            </div>
          </div>

          <div class="uc-row">
            <span class="uc-label">Cài đặt DNS:</span>
            <div class="ai-actions">
              ${dnsStatusHtml}
              <button class="btn btn-xs btn-blue-soft" data-action="reset-dns">Mở lại</button>
            </div>
          </div>

          <div class="uc-row">
            <span class="uc-label">Khóa link tải:</span>
            <button class="btn btn-xs ${u.downloadUnlocked ? "btn-green" : "btn-red"}" data-action="toggle-download">
              ${u.downloadUnlocked ? "🔓 Mở Cho Tải (Bấm Khóa)" : "🔒 Đang Khóa"}
            </button>
          </div>
        </div>

        <button class="copy-msg-btn" data-action="copy-msg">📋 💬 Copy Tin Nhắn Nhanh Gửi Khách</button>

        <div class="uc-footer">
          <div class="switch-wrap" data-action="toggle-enabled">
            <div class="switch ${u.enabled ? "on" : ""}"></div>
            <span style="color:${u.enabled ? "#4ade80" : "#94a3b8"};">${u.enabled ? "Bật" : "Tắt"}</span>
          </div>
          <div class="uc-footer-right">
            <button class="btn btn-xs btn-amber" data-action="open-extend">+ Gia hạn</button>
            <a class="btn btn-xs" href="${escapeHtml(u.activateUrl)}" target="_blank">Link DNS ↗</a>
            <button class="btn btn-xs btn-red" data-action="delete" title="Xóa khách hàng">🗑️</button>
          </div>
        </div>
      </article>
      `;
    })
    .join("");
}

async function refreshUsers() {
  const data = await api("/api/admin/users");
  allUsers = data.users || [];
  renderStats(data.stats);
  renderUsers();
}

// ---------- EVENTS ----------
$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password: $("adminPasswordInput").value }),
    });
    const data = await res.json();
    if (!res.ok) return showToast(data.error || "Đăng nhập thất bại");
    localStorage.setItem(TOKEN_KEY, data.token);
    $("adminPasswordInput").value = "";
    showDashboard();
    await refreshUsers();
    showToast("Đăng nhập thành công!");
  } catch (err) {
    showToast(err.message);
  }
});

$("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem(TOKEN_KEY);
  showLogin();
});

$("searchInput").addEventListener("input", renderUsers);
$("filterSelect").addEventListener("change", renderUsers);

// Modal helpers
function openModal(id) {
  $(id).classList.add("open");
}
function closeModal(id) {
  $(id).classList.remove("open");
}

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

$("openAddModalBtn").addEventListener("click", () => {
  $("userModalTitle").textContent = "Thêm khách hàng mới";
  $("fId").value = "";
  $("fUsername").value = "";
  $("fUid").value = "";
  $("fPackageName").value = "5in1 VIP 💛 Vĩnh Viễn";
  $("fCtvLabel").value = "CTV: Bạn (#99120)";
  $("fDnsPlan").value = "all5";
  $("fMaxDevices").value = 2;
  $("fExpiresAt").value = "2099-12-31 23:59:59";
  $("fAvatarUrl").value = "";
  $("fAiMode").value = "total";
  $("fAiLimit").value = "";
  openModal("userModal");
});

$("userForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = $("fId").value;
  const rawExp = $("fExpiresAt").value.trim();
  const expIso = rawExp.includes("T") ? rawExp : rawExp.replace(" ", "T") + "Z";
  const payload = {
    username: $("fUsername").value.trim(),
    uid: $("fUid").value.trim() || undefined,
    packageName: $("fPackageName").value.trim(),
    ctvLabel: $("fCtvLabel").value.trim(),
    dnsPlan: $("fDnsPlan").value,
    maxDevices: Number($("fMaxDevices").value || 2),
    expiresAt: expIso,
    avatarUrl: $("fAvatarUrl").value.trim(),
    aiMode: $("fAiMode").value,
    aiLimit: $("fAiLimit").value === "" ? null : Number($("fAiLimit").value),
  };

  try {
    if (id) {
      await api(`/api/admin/users/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      showToast("Đã cập nhật thông tin khách hàng!");
    } else {
      await api("/api/admin/users", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      showToast(`Đã thêm khách @${payload.username}!`);
    }
    closeModal("userModal");
    await refreshUsers();
  } catch (err) {
    showToast(err.message);
  }
});

// Delegated card actions
$("usersGrid").addEventListener("click", async (e) => {
  const target = e.target.closest("[data-action]");
  if (!target) return;
  const card = target.closest(".user-card");
  if (!card) return;
  const id = card.dataset.id;
  const user = allUsers.find((u) => u.id === id);
  if (!user) return;
  const action = target.dataset.action;

  try {
    if (action === "toggle-enabled") {
      await api(`/api/admin/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ enabled: !user.enabled }),
      });
      showToast(`${!user.enabled ? "Đã bật" : "Đã tắt"} @${user.username}`);
      await refreshUsers();
    } else if (action === "toggle-download") {
      await api(`/api/admin/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ downloadUnlocked: !user.downloadUnlocked }),
      });
      showToast(`${!user.downloadUnlocked ? "Đã mở khóa link tải" : "Đã khóa link tải"} cho @${user.username}`);
      await refreshUsers();
    } else if (action === "toggle-ai-lock") {
      await api(`/api/admin/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ aiUnlocked: !user.aiUnlocked }),
      });
      await refreshUsers();
    } else if (action === "toggle-ai-mode") {
      const nextMode = user.aiMode === "daily" ? "total" : "daily";
      await api(`/api/admin/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ aiMode: nextMode }),
      });
      await refreshUsers();
    } else if (action === "ai-add") {
      const val = prompt("Nhập số lượt Ảnh AI muốn cộng thêm:", "10");
      if (val === null) return;
      await api(`/api/admin/users/${id}/ai-add`, {
        method: "POST",
        body: JSON.stringify({ add: Number(val) || 10 }),
      });
      showToast("Đã cộng thêm lượt Ảnh AI!");
      await refreshUsers();
    } else if (action === "ai-limit") {
      const val = prompt("Nhập mức giới hạn Ảnh AI (để trống = Không giới hạn ∞):", user.aiLimit === null ? "" : String(user.aiLimit));
      if (val === null) return;
      await api(`/api/admin/users/${id}/ai-add`, {
        method: "POST",
        body: val.trim() === "" ? JSON.stringify({ unlimited: true }) : JSON.stringify({ setLimit: Number(val) }),
      });
      showToast("Đã cập nhật mức Ảnh AI!");
      await refreshUsers();
    } else if (action === "reset-dns") {
      await api(`/api/admin/users/${id}/reset-dns`, {
        method: "POST",
        body: JSON.stringify({ resetCount: true }),
      });
      showToast(`Đã mở lại lượt cài DNS cho @${user.username}!`);
      await refreshUsers();
    } else if (action === "copy-msg") {
      await navigator.clipboard.writeText(buildQuickMessage(user));
      showToast(`Đã copy tin nhắn nhanh gửi @${user.username}!`);
    } else if (action === "open-extend") {
      extendingUserId = id;
      $("extendModalTitle").textContent = `Gia hạn cho @${user.username}`;
      openModal("extendModal");
    } else if (action === "edit") {
      $("userModalTitle").textContent = `Chỉnh sửa @${user.username}`;
      $("fId").value = user.id;
      $("fUsername").value = user.username;
      $("fUid").value = user.uid;
      $("fPackageName").value = user.packageName;
      $("fCtvLabel").value = user.ctvLabel;
      $("fDnsPlan").value = user.dnsPlan;
      $("fMaxDevices").value = user.maxDevices;
      $("fExpiresAt").value = formatDate(user.expiresAt);
      $("fAvatarUrl").value = user.avatarUrl || "";
      $("fAiMode").value = user.aiMode;
      $("fAiLimit").value = user.aiLimit === null ? "" : user.aiLimit;
      openModal("userModal");
    } else if (action === "delete") {
      if (!confirm(`Xác nhận xóa khách hàng @${user.username}?`)) return;
      await api(`/api/admin/users/${id}`, { method: "DELETE" });
      showToast(`Đã xóa @${user.username}`);
      await refreshUsers();
    }
  } catch (err) {
    showToast(err.message);
  }
});

// Change DNS plan dropdown
$("usersGrid").addEventListener("change", async (e) => {
  const sel = e.target.closest("[data-action='change-plan']");
  if (!sel) return;
  const card = sel.closest(".user-card");
  if (!card) return;
  try {
    await api(`/api/admin/users/${card.dataset.id}`, {
      method: "PATCH",
      body: JSON.stringify({ dnsPlan: sel.value }),
    });
    showToast("Đã đổi gói DNS!");
    await refreshUsers();
  } catch (err) {
    showToast(err.message);
  }
});

// Extend buttons
document.querySelectorAll("[data-extend-days]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    if (!extendingUserId) return;
    try {
      await api(`/api/admin/users/${extendingUserId}/extend`, {
        method: "POST",
        body: JSON.stringify({ days: Number(btn.dataset.extendDays) }),
      });
      closeModal("extendModal");
      showToast("Gia hạn thành công!");
      await refreshUsers();
    } catch (err) {
      showToast(err.message);
    }
  });
});

$("extendPermanentBtn").addEventListener("click", async () => {
  if (!extendingUserId) return;
  try {
    await api(`/api/admin/users/${extendingUserId}/extend`, {
      method: "POST",
      body: JSON.stringify({ permanent: true }),
    });
    closeModal("extendModal");
    showToast("Đã nâng lên gói Vĩnh Viễn (2099)!");
    await refreshUsers();
  } catch (err) {
    showToast(err.message);
  }
});

// Init
(async function init() {
  if (!getToken()) {
    showLogin();
    return;
  }
  try {
    showDashboard();
    await refreshUsers();
  } catch {
    showLogin();
  }
})();
