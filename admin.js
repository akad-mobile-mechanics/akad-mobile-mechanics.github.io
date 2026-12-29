(() => {
  if (window.__AKAD_ADMIN_READY__) return;
  window.__AKAD_ADMIN_READY__ = true;

  const ADMIN_EXTRA_CSS = `
.akad-admin-host{max-width:1240px;margin:18px auto;padding:0 12px}
.akad-admin-shell{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#1E293B}
.akad-admin-top{background:linear-gradient(135deg,#0F172A 0%,#1E293B 70%,#293548 100%);color:#FFF;border-bottom:3px solid #F26522;border-radius:12px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.akad-admin-top-left{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.akad-admin-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.akad-badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:900;letter-spacing:.4px;background:#334155;color:#FFF}
.akad-badge.master{background:#F26522;color:#FFF}
.akad-badge.staff{background:#2563EB;color:#FFF}
.akad-muted{font-size:12px;color:#CBD5E1}
.akad-admin-login{max-width:420px;margin:18px auto;background:#FFF;border:1.5px solid #E2E8F0;border-radius:14px;padding:18px;box-shadow:0 8px 24px rgba(15,23,42,.08);display:flex;flex-direction:column;gap:10px}
.akad-admin-login input{padding:10px 12px;border:1.5px solid #CBD5E1;border-radius:10px;font-size:14px;width:100%;box-sizing:border-box}
.akad-admin-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid #E2E8F0}
.akad-admin-tabs button{padding:8px 13px;border-radius:10px;border:1.5px solid #E2E8F0;background:#F8FAFC;color:#334155;font-size:12.5px;font-weight:800;cursor:pointer;transition:all .15s ease}
.akad-admin-tabs button:hover{border-color:#F26522;color:#0F172A}
.akad-admin-tabs button.active{background:#0F172A;color:#FFF;border-color:#0F172A;box-shadow:0 3px 10px rgba(15,23,42,.18)}
.adm-card{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px 16px;margin-bottom:14px;box-shadow:0 2px 10px rgba(15,23,42,.04)}
.adm-card h3{margin:0 0 10px;font-size:15px;font-weight:900;color:#0F172A;display:flex;align-items:center;gap:6px}
.adm-toolbar{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;align-items:center;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:10px 12px}
.adm-toolbar input,.adm-toolbar select{padding:8px 10px;border-radius:8px;border:1.5px solid #CBD5E1;background:#FFF;font-size:13px;color:#0F172A}
.adm-toolbar input{flex:1;min-width:220px}
.adm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:12px}
.adm-grid label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:800;color:#334155}
.adm-grid input[type="text"],.adm-grid input[type="email"],.adm-grid input[type="password"],.adm-grid input[type="number"],.adm-grid input[type="date"],.adm-grid input[type="time"],.adm-grid input[type="file"],.adm-grid select{padding:8px 10px;border-radius:8px;border:1.5px solid #CBD5E1;background:#FFF;font-size:13px;color:#0F172A;width:100%;box-sizing:border-box}
.adm-grid input:disabled,.adm-grid select:disabled{background:#F1F5F9;color:#64748B;cursor:not-allowed}
.adm-check-label{flex-direction:row!important;align-items:center;gap:8px!important;background:#FFF7ED;border:1.5px solid #FDBA74;border-radius:9px;padding:8px 10px;cursor:pointer;color:#7C2D12!important;margin-top:auto}
.adm-check-label input{width:auto!important;cursor:pointer}
.adm-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.adm-table-wrap{width:100%;overflow-x:auto;border:1px solid #E2E8F0;border-radius:12px;background:#FFF}
.adm-table{width:100%;border-collapse:collapse;font-size:12.5px}
.adm-table th{background:#1E293B;color:#FFF;padding:9px 10px;text-align:left;font-size:11.5px;font-weight:800;white-space:nowrap}
.adm-table td{padding:9px 10px;border-bottom:1px solid #E2E8F0;vertical-align:middle}
.adm-table tr:last-child td{border-bottom:none}
.adm-table tr:hover td{background:#F8FAFC}
.adm-table select{padding:5px 7px;border-radius:7px;border:1px solid #CBD5E1;font-size:12px;font-weight:700;background:#FFF}
.adm-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
.adm-kpi-card{background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:12px;padding:12px 14px}
.adm-kpi-card.highlight{background:#FFF7ED;border-color:#FDBA74}
.adm-kpi-card small{font-size:11.5px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:.3px}
.adm-kpi-card strong{display:block;font-size:20px;font-weight:900;color:#0F172A;margin-top:4px}
.adm-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:7px 12px;border-radius:8px;border:1px solid transparent;font-size:12px;font-weight:800;cursor:pointer;transition:opacity .15s ease}
.adm-btn:hover{opacity:.9}
.adm-btn-primary{background:#F26522;color:#FFF}
.adm-btn-dark{background:#1E293B;color:#FFF}
.adm-btn-soft{background:#F1F5F9;color:#1E293B;border-color:#CBD5E1}
.adm-btn-danger{background:#DC2626;color:#FFF}
.adm-btn-sm{padding:5px 9px;font-size:11.5px}
.akad-inv-sheet{position:relative;background:#FFF;color:#1E293B;width:100%;max-width:215.9mm;min-height:252mm;margin:0 auto;padding:0 0 10mm 0;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.12)}
.akad-inv-wm{position:absolute;top:54%;left:50%;width:62%;max-width:400px;transform:translate(-50%,-50%);opacity:.07;pointer-events:none;z-index:0;object-fit:contain}
.akad-inv-wm-txt{position:absolute;top:54%;left:50%;transform:translate(-50%,-50%) rotate(-24deg);font-size:52px;font-weight:900;color:#1E293B;opacity:.05;letter-spacing:4px;white-space:nowrap;pointer-events:none;z-index:0}
.akad-inv-content{position:relative;z-index:1;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}
.akad-inv-head{background:linear-gradient(135deg,#0F172A 0%,#1E293B 65%,#293548 100%);color:#FFF;border-bottom:4px solid #F26522;padding:16px 22px;display:flex;justify-content:space-between;align-items:center;gap:12px}
.akad-inv-logo{height:52px;width:52px;object-fit:contain;display:block;border-radius:10px;background:rgba(255,255,255,.06);padding:3px}
.akad-inv-body{padding:14px 22px 0}
.akad-inv-banner{background:#1E293B;color:#FFF;border-radius:8px;padding:8px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;font-size:12px;font-weight:800}
.akad-inv-pill{background:#F26522;color:#FFF;padding:3px 9px;border-radius:6px;font-family:"Courier New",monospace;font-weight:900;font-size:11.5px}
.akad-inv-status-paid,.akad-inv-status-void{color:#FFF;font-weight:900;font-size:11px;padding:4px 12px;border-radius:6px;display:inline-block;margin-top:6px}
.akad-inv-status-paid{background:#22C55E;border:1.5px solid #86EFAC}
.akad-inv-status-void{background:#DC2626;border:1.5px solid #FCA5A5}
.akad-inv-info-grid{display:grid;grid-template-columns:1fr 1fr;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;margin-bottom:12px;background:rgba(255,255,255,.88)}
.akad-inv-info-col{padding:8px 12px;display:flex;flex-direction:column;gap:6px;font-size:11px}
.akad-inv-info-col:first-child{border-right:1px solid #CBD5E1}
.akad-inv-info-row{border-left:3px solid #F26522;padding-left:7px;border-bottom:1px solid #F1F5F9;padding-bottom:4px}
.akad-inv-info-row:last-child{border-bottom:none;padding-bottom:0}
.akad-inv-table-wrap{border:1px solid #CBD5E1;border-radius:8px 8px 0 8px;overflow:hidden;background:rgba(255,255,255,.88)}
.akad-inv-table{width:100%;border-collapse:collapse;font-size:11px}
.akad-inv-table th{background:#1E293B;color:#FFF;padding:7px 8px;font-weight:800;font-size:10.5px;text-align:left;border-right:1px solid #334155}
.akad-inv-table th:last-child,.akad-inv-table td:last-child{border-right:none}
.akad-inv-table td{padding:7px 8px;border-bottom:1px solid #E2E8F0;border-right:1px solid #E2E8F0;vertical-align:middle}
.akad-inv-totals-wrap{display:flex;justify-content:flex-end;margin-bottom:10px}
.akad-inv-totals-tbl{width:54%;border-collapse:collapse;font-size:11.5px;border:1px solid #CBD5E1;border-top:none;border-radius:0 0 8px 8px;overflow:hidden;background:rgba(255,255,255,.92)}
.akad-inv-totals-tbl td{padding:6px 10px;border-bottom:1px solid #E2E8F0}
.akad-inv-totals-grand{background:#FFF7ED;color:#C84D12;font-weight:900;font-size:12.5px;border-top:2px solid #F26522}
.akad-inv-box{border:1px solid #CBD5E1;border-radius:8px;padding:8px 12px;font-size:11px;line-height:1.45;margin-bottom:8px;background:rgba(255,255,255,.9)}
.akad-inv-sigs{display:flex;justify-content:space-between;gap:36px;margin-top:28px;padding:0 18px;font-size:10.5px;text-align:center}
.akad-inv-sig-line{flex:1;border-top:1.5px dashed #94A3B8;padding-top:6px}
.dvi-item-card{border:1px solid #E2E8F0;border-left:4px solid #94A3B8;border-radius:10px;padding:10px 12px;margin-bottom:8px;background:#FFF;break-inside:avoid}
.dvi-item-card.ok{border-left-color:#16A34A}.dvi-item-card.warn{border-left-color:#F59E0B}.dvi-item-card.urgent{border-left-color:#DC2626}
@media(max-width:640px){.akad-inv-info-grid{grid-template-columns:1fr}.akad-inv-totals-tbl{width:100%}}
`;

  const ADMIN_STATE = {
    pin: "",
    role: "staff",
    loaded: false,
    activeTab: "ordenes",
    gasVersion: "",
    search: "",
    statusFilter: "ALL",
    editingOrderId: null,
    editingServiceId: null
  };

  function ensureAdminStyles() {
    if (!document.getElementById("akadAdminExtraStyles")) {
      const style = document.createElement("style");
      style.id = "akadAdminExtraStyles";
      style.textContent = ADMIN_EXTRA_CSS;
      document.head.appendChild(style);
    }
  }

  function ensureAdminCollections() {
    window.ordenesAdmin = Array.isArray(window.ordenesAdmin) ? window.ordenesAdmin : [];
    window.clientesAdmin = Array.isArray(window.clientesAdmin) ? window.clientesAdmin : [];
    window.gastosAdmin = Array.isArray(window.gastosAdmin) ? window.gastosAdmin : [];
    window.crucesAdmin = Array.isArray(window.crucesAdmin) ? window.crucesAdmin : [];
    window.facturasAdmin = Array.isArray(window.facturasAdmin) ? window.facturasAdmin : [];
    window.inventarioAdmin = Array.isArray(window.inventarioAdmin) ? window.inventarioAdmin : [];
  }

  function getTaxRate() {
    return typeof FL_TAX_RATE === "number" ? FL_TAX_RATE : 0.065;
  }

  function safeEsc(v) {
    return typeof esc === "function" ? esc(String(v ?? "")) : String(v ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function safeToast(msg, type = "info") {
    if (typeof showToast === "function") showToast(msg, type);
    else console.log(`[AKAD ${type}]`, msg);
  }

  function safeMoney(n) {
    return typeof formatUsd === "function" ? formatUsd(n) : `$${Number(n || 0).toFixed(2)}`;
  }

  async function adminCall(action, payload = {}, useGet = false) {
    if (!ADMIN_STATE.pin) throw new Error("PIN de administrador requerido.");
    const req = Object.assign({ action, pin: ADMIN_STATE.pin }, payload);
    const res = useGet
      ? await apiGet(req)
      : await postApi(req, { allowGetFallback: false });
    if (!res || res.ok === false) {
      const errMsg = typeof formatGasActionError === "function"
        ? formatGasActionError(res, action)
        : (res?.error || `Error en ${action}`);
      throw new Error(errMsg);
    }
    return res;
  }

  function ensureAdminContainer() {
    ensureAdminStyles();
    let host = document.getElementById("tabTaller");
    if (!host) {
      host = document.createElement("section");
      host.id = "tabTaller";
      host.className = "panel akad-admin-host";
      (document.querySelector("main") || document.body).appendChild(host);
    }
    host.style.display = "block";
    if (!document.getElementById("akadAdminShell")) {
      host.innerHTML = `
        <div id="akadAdminShell" class="card-light akad-admin-shell">
          <div class="akad-admin-top">
            <div class="akad-admin-top-left">
              <strong style="font-size:16px;">Panel de Administración AKAD</strong>
              <span id="akadAdminRoleBadge" class="akad-badge">SIN SESIÓN</span>
              <span id="akadAdminVersionNote" class="akad-muted"></span>
            </div>
            <div class="akad-admin-actions">
              <button type="button" id="admBtnRefreshAll" class="btn btn-soft btn-sm adm-btn adm-btn-soft adm-btn-sm">🔄 Actualizar</button>
              <button type="button" id="admBtnLock" class="btn btn-danger btn-sm adm-btn adm-btn-danger adm-btn-sm">🔒 Cerrar sesión</button>
            </div>
          </div>
          <div id="akadAdminLoginBox" class="admin-login-box akad-admin-login">
            <h3 style="margin:0;font-size:16px;font-weight:900;">🔐 Acceso por Rango de Administrador</h3>
            <p style="margin:0;font-size:12.5px;color:#64748B;line-height:1.45;">Ingresa tu PIN de <b>Operador (Staff)</b> o <b>Admin Mayor (Master)</b>.</p>
            <input type="password" id="admPinInput" placeholder="PIN staff o master" autocomplete="off" />
            <button type="button" id="admPinSubmit" class="btn btn-primary adm-btn adm-btn-primary" style="width:100%;">🔓 Entrar al Panel</button>
          </div>
          <div id="akadAdminBody" style="display:none;">
            <nav id="akadAdminTabs" class="admin-subtabs akad-admin-tabs">
              <button type="button" class="admin-subtab-btn active" data-adm-tab="ordenes">📋 Órdenes</button>
              <button type="button" class="admin-subtab-btn" data-adm-tab="disponibilidad">📅 Disponibilidad</button>
              <button type="button" class="admin-subtab-btn" data-adm-tab="servicios">🛠️ Servicios</button>
              <button type="button" class="admin-subtab-btn" id="admTabBtnFidelidad" data-adm-tab="fidelidad">🛢️ Fidelidad</button>
              <button type="button" class="admin-subtab-btn" data-adm-tab="facturas">🧾 Facturas</button>
              <button type="button" class="admin-subtab-btn" data-adm-tab="finanzas">📊 Finanzas &amp; Inventario</button>
              <button type="button" class="admin-subtab-btn" data-adm-tab="dvi">🩺 DVI</button>
              <button type="button" class="admin-subtab-btn" data-adm-tab="config">⚙️ Configuración</button>
            </nav>
            <div id="admSecCitas" data-adm-panel="ordenes"></div>
            <div id="admSecDisp" data-adm-panel="disponibilidad" style="display:none;"></div>
            <div id="admSecServicios" data-adm-panel="servicios" style="display:none;"></div>
            <div id="admSecFidelidad" data-adm-panel="fidelidad" style="display:none;"></div>
            <div id="admSecFacturas" data-adm-panel="facturas" style="display:none;"></div>
            <div id="admSecFinanzas" data-adm-panel="finanzas" style="display:none;"></div>
            <div id="admSecDvi" data-adm-panel="dvi" style="display:none;"></div>
            <div id="admSecConfig" data-adm-panel="config" style="display:none;"></div>
          </div>
        </div>`;
      bindAdminShellEvents();
    }
    return host;
  }

  function bindAdminShellEvents() {
    document.getElementById("admPinSubmit")?.addEventListener("click", async () => {
      const pin = (document.getElementById("admPinInput")?.value || "").trim();
      if (!pin) return safeToast("Ingresa el PIN.", "warn");
      await authenticateAndLoad(pin);
    });
    document.getElementById("admPinInput")?.addEventListener("keydown", e => {
      if (e.key === "Enter") document.getElementById("admPinSubmit")?.click();
    });
    document.getElementById("admBtnRefreshAll")?.addEventListener("click", () => loadAdminData(true));
    document.getElementById("admBtnLock")?.addEventListener("click", lockAdminSession);
    document.querySelectorAll("#akadAdminTabs [data-adm-tab]").forEach(btn => {
      btn.addEventListener("click", () => switchAdminTab(btn.dataset.admTab));
    });
  }

  function lockAdminSession() {
    ADMIN_STATE.pin = "";
    ADMIN_STATE.role = "staff";
    ADMIN_STATE.loaded = false;
    const login = document.getElementById("akadAdminLoginBox");
    const body = document.getElementById("akadAdminBody");
    const badge = document.getElementById("akadAdminRoleBadge");
    if (login) login.style.display = "";
    if (body) body.style.display = "none";
    if (badge) {
      badge.textContent = "SIN SESIÓN";
      badge.className = "akad-badge";
    }
  }

  function switchAdminTab(tab) {
    ADMIN_STATE.activeTab = tab;
    document.querySelectorAll("#akadAdminTabs [data-adm-tab]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.admTab === tab);
    });
    document.querySelectorAll("#akadAdminBody [data-adm-panel]").forEach(panel => {
      panel.style.display = panel.dataset.admPanel === tab ? "" : "none";
    });
    if (tab === "ordenes") renderTablaTaller();
    if (tab === "disponibilidad") renderAdminAvailabilityTable();
    if (tab === "servicios") renderAdminServicesList();
    if (tab === "fidelidad" && typeof window.renderAdminLoyalty === "function") window.renderAdminLoyalty();
    if (tab === "facturas" && typeof window.renderAdminInvoices === "function") window.renderAdminInvoices();
    if (tab === "finanzas" && typeof window.renderAdminFinanceAndInventory === "function") window.renderAdminFinanceAndInventory();
    if (tab === "dvi" && typeof window.renderAdminDvi === "function") window.renderAdminDvi();
    if (tab === "config" && typeof window.renderAdminConfig === "function") window.renderAdminConfig();
  }

  async function authenticateAndLoad(pin) {
    ADMIN_STATE.pin = pin;
    try {
      const auth = await adminCall("authPin", {}, true);
      ADMIN_STATE.role = (auth.role || "staff").toLowerCase();
      ADMIN_STATE.gasVersion = auth.version || "";
      const badge = document.getElementById("akadAdminRoleBadge");
      if (badge) {
        badge.textContent = ADMIN_STATE.role === "master" ? "👑 MASTER" : "📋 STAFF";
        badge.className = `akad-badge ${ADMIN_STATE.role === "master" ? "master" : "staff"}`;
      }
      const verNote = document.getElementById("akadAdminVersionNote");
      if (verNote && typeof EXPECTED_GAS_VERSION !== "undefined" && auth.version && auth.version !== EXPECTED_GAS_VERSION) {
        verNote.textContent = ` · GAS ${auth.version} != ${EXPECTED_GAS_VERSION}`;
      } else if (verNote && auth.version) {
        verNote.textContent = ` · GAS ${auth.version}`;
      }
      document.getElementById("akadAdminLoginBox").style.display = "none";
      document.getElementById("akadAdminBody").style.display = "";
      await loadAdminData(false);
    } catch (err) {
      lockAdminSession();
      safeToast(err.message || "PIN inválido.", "error");
    }
  }

  async function loadAdminData(notify = false) {
    ensureAdminCollections();
    const lite = ADMIN_STATE.role === "staff" ? "1" : "0";
    const res = await adminCall("adminList", { lite }, true);
    window.ordenesAdmin = Array.isArray(res.ordenes) ? res.ordenes : (Array.isArray(res.turnos) ? res.turnos : []);
    window.clientesAdmin = Array.isArray(res.clientes) ? res.clientes : [];
    window.gastosAdmin = Array.isArray(res.gastos) ? res.gastos : [];
    window.crucesAdmin = Array.isArray(res.cruces) ? res.cruces : [];
    window.facturasAdmin = Array.isArray(res.facturas) ? res.facturas : [];
    window.inventarioAdmin = Array.isArray(res.inventario) ? res.inventario : [];
    if (res.disponibilidad && typeof applyAvailabilityData === "function") applyAvailabilityData(res.disponibilidad);
    if (res.config && typeof applyCloudConfig === "function") applyCloudConfig(res.config);
    ADMIN_STATE.loaded = true;
    renderTablaTaller();
    renderAdminAvailabilityTable();
    renderAdminServicesList();
    if (notify) safeToast("Datos actualizados.", "success");
  }

  function renderTablaTaller() {
    ensureAdminCollections();
    const container = document.getElementById("admSecCitas");
    if (!container) return;
    const rows = window.ordenesAdmin.filter(o => {
      const q = ADMIN_STATE.search.trim().toLowerCase();
      const st = ADMIN_STATE.statusFilter;
      const matchSt = st === "ALL" || String(o.estatus || o.estado || "").toUpperCase() === st;
      const hay = `${o.id || ""} ${o.cliente || ""} ${o.telefono || ""} ${o.vehiculo || ""} ${o.servicio || ""}`.toLowerCase();
      return matchSt && (!q || hay.includes(q));
    });

    container.innerHTML = `
      <div class="adm-toolbar">
        <input type="search" id="admOrdenSearch" placeholder="Buscar orden, cliente, vehículo..." value="${safeEsc(ADMIN_STATE.search)}" />
        <select id="admOrdenStatus">
          <option value="ALL">Todos</option>
          <option value="PENDIENTE">PENDIENTE</option>
          <option value="EN_PROCESO">EN_PROCESO</option>
          <option value="COMPLETADA">COMPLETADA</option>
          <option value="CANCELADA">CANCELADA</option>
        </select>
      </div>
      <div class="table-wrap adm-table-wrap">
        <table class="adm-table">
          <thead>
            <tr><th>ID</th><th>Cliente</th><th>Vehículo</th><th>Servicio</th><th>Fecha/Hora</th><th>Estado</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            ${rows.map(o => {
              const id = safeEsc(o.id || o.turno_id || "");
              const st = String(o.estatus || o.estado || "PENDIENTE").toUpperCase();
              const cls = typeof badgeClass === "function" ? badgeClass(st) : "akad-badge";
              return `<tr data-order-id="${id}">
                <td><b>${id}</b></td>
                <td><b>${safeEsc(o.cliente || "")}</b><br><small style="color:#64748B;">${safeEsc(o.telefono || "")}</small></td>
                <td>${safeEsc(o.vehiculo || "")}</td>
                <td>${safeEsc(o.servicio || "")}</td>
                <td>${safeEsc(o.fecha || "")} ${safeEsc(o.hora || "")}</td>
                <td><span class="${cls}">${safeEsc(st)}</span></td>
                <td>
                  <div class="action-btns adm-actions">
                    <select class="adm-order-status" data-id="${id}">
                      ${["PENDIENTE", "EN_PROCESO", "COMPLETADA", "CANCELADA"].map(x => `<option value="${x}" ${x === st ? "selected" : ""}>${x}</option>`).join("")}
                    </select>
                    <button type="button" class="btn btn-soft btn-sm adm-btn adm-btn-soft adm-btn-sm adm-obs-btn" data-id="${id}">Obs</button>
                    <button type="button" class="btn btn-dark btn-sm adm-btn adm-btn-dark adm-btn-sm adm-fact-btn" data-id="${id}">🧾 Factura</button>
                    ${ADMIN_STATE.role === "master" ? `<button type="button" class="btn btn-danger btn-sm adm-btn adm-btn-danger adm-btn-sm adm-del-order" data-id="${id}">Eliminar</button>` : ""}
                  </div>
                </td>
              </tr>`;
            }).join("") || `<tr><td colspan="7" style="color:#64748B;">Sin órdenes registradas.</td></tr>`}
          </tbody>
        </table>
      </div>`;

    const sel = document.getElementById("admOrdenStatus");
    if (sel) sel.value = ADMIN_STATE.statusFilter;
    document.getElementById("admOrdenSearch")?.addEventListener("input", e => { ADMIN_STATE.search = e.target.value; renderTablaTaller(); });
    sel?.addEventListener("change", e => { ADMIN_STATE.statusFilter = e.target.value; renderTablaTaller(); });

    container.querySelectorAll(".adm-order-status").forEach(el => {
      el.addEventListener("change", async () => {
        try {
          await adminCall("updateTurno", { id: el.dataset.id, estatus: el.value });
          const item = window.ordenesAdmin.find(x => String(x.id || x.turno_id) === el.dataset.id);
          if (item) item.estatus = el.value;
          safeToast("Estado actualizado.", "success");
          renderTablaTaller();
        } catch (err) { safeToast(err.message, "error"); }
      });
    });

    container.querySelectorAll(".adm-obs-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const obs = prompt("Observación para la orden:");
        if (!obs || !obs.trim()) return;
        try {
          await adminCall("addObservacion", { id: btn.dataset.id, observacion: obs.trim() });
          safeToast("Observación guardada.", "success");
        } catch (err) { safeToast(err.message, "error"); }
      });
    });

    container.querySelectorAll(".adm-fact-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const ord = window.ordenesAdmin.find(x => String(x.id || x.turno_id) === btn.dataset.id);
        if (ord && typeof window.openInvoiceFromOrder === "function") window.openInvoiceFromOrder(ord);
      });
    });

    container.querySelectorAll(".adm-del-order").forEach(btn => {
      btn.addEventListener("click", () => {
        const doDelete = async () => {
          try {
            await adminCall("deleteTurno", { id: btn.dataset.id });
            window.ordenesAdmin = window.ordenesAdmin.filter(x => String(x.id || x.turno_id) !== btn.dataset.id);
            safeToast("Orden eliminada.", "success");
            renderTablaTaller();
          } catch (err) { safeToast(err.message, "error"); }
        };
        if (typeof openConfirmModal === "function") openConfirmModal("Eliminar orden", "¿Confirmas eliminar esta orden?", doDelete);
        else if (confirm("¿Eliminar orden?")) doDelete();
      });
    });
  }

  function renderAdminAvailabilityTable() {
    const container = document.getElementById("admSecDisp");
    if (!container) return;
    const maxDefault = Number(document.getElementById("admDispMaxClientes")?.value || window.akadMaxClientesHora || 2);
    container.innerHTML = `
      <div class="logo-admin-box adm-card">
        <h3>📅 Disponibilidad y walk-ins</h3>
        <div class="adm-grid">
          <label>Fecha <input type="date" id="admDispFecha" value="${new Date().toISOString().slice(0, 10)}" /></label>
          <label>Hora <input type="time" id="admDispHora" value="09:00" /></label>
          <label>Walk-ins <input type="number" id="admDispWalkins" min="0" value="0" /></label>
          <label>Delta walk-ins <input type="number" id="admDispDelta" value="0" /></label>
          <label>Máx clientes/hora <input type="number" id="admDispMaxClientes" min="1" value="${maxDefault}" ${ADMIN_STATE.role !== "master" ? "disabled" : ""} /></label>
          <label class="adm-check-label"><input type="checkbox" id="admDispOcupado" /> Bloqueo manual (ocupado)</label>
        </div>
        <button type="button" id="admSaveDispBtn" class="btn btn-primary btn-sm adm-btn adm-btn-primary">Guardar disponibilidad</button>
      </div>`;
    document.getElementById("admSaveDispBtn")?.addEventListener("click", async () => {
      const payload = {
        fecha: document.getElementById("admDispFecha")?.value || "",
        hora: document.getElementById("admDispHora")?.value || "",
        walkins: Number(document.getElementById("admDispWalkins")?.value || 0),
        delta_walkins: Number(document.getElementById("admDispDelta")?.value || 0),
        ocupado_manual: Boolean(document.getElementById("admDispOcupado")?.checked)
      };
      if (ADMIN_STATE.role === "master") {
        payload.max_clientes_hora = Number(document.getElementById("admDispMaxClientes")?.value || maxDefault);
      }
      try {
        const res = await adminCall("saveDisponibilidad", payload);
        if (res.disponibilidad && typeof applyAvailabilityData === "function") applyAvailabilityData(res.disponibilidad);
        safeToast("Disponibilidad guardada.", "success");
      } catch (err) { safeToast(err.message, "error"); }
    });
  }

  async function abrirAccesoAdmin(pinPreset = "") {
    ensureAdminContainer();
    if (pinPreset) {
      await authenticateAndLoad(pinPreset);
    } else if (ADMIN_STATE.pin && ADMIN_STATE.loaded) {
      document.getElementById("akadAdminBody").style.display = "";
      switchAdminTab(ADMIN_STATE.activeTab);
    } else {
      document.getElementById("admPinInput")?.focus();
    }
  }

  window.AKAD_ADMIN_CTX = { ADMIN_STATE, ADMIN_EXTRA_CSS, adminCall, ensureAdminCollections, getTaxRate, safeEsc, safeToast, safeMoney, switchAdminTab, loadAdminData };
  window.renderTablaTaller = renderTablaTaller;
  window.renderAdminAvailabilityTable = renderAdminAvailabilityTable;
  window._abrirAccesoAdminReal = abrirAccesoAdmin;
})();

(() => {
  const ctx = window.AKAD_ADMIN_CTX;
  if (!ctx) return;
  const { ADMIN_STATE, ADMIN_EXTRA_CSS, adminCall, ensureAdminCollections, getTaxRate, safeEsc, safeToast, safeMoney, loadAdminData } = ctx;

  function compressImageToDataUrl(file, maxSide = 1200, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Imagen inválida."));
        img.onload = () => {
          const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const g = canvas.getContext("2d");
          g.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderAdminServicesList() {
    const container = document.getElementById("admSecServicios");
    if (!container) return;
    const isMaster = ADMIN_STATE.role === "master";
    const services = Array.isArray(window.serviciosAdmin) ? window.serviciosAdmin : (Array.isArray(window.serviciosData) ? window.serviciosData : []);

    container.innerHTML = `
      <div class="logo-admin-box adm-card">
        <h3>🛠️ Servicios y fotos</h3>
        <div class="adm-grid">
          <input type="hidden" id="admSrvId" />
          <label>Nombre <input type="text" id="admSrvNombre" ${!isMaster ? "disabled" : ""} /></label>
          <label>Categoría <input type="text" id="admSrvCat" ${!isMaster ? "disabled" : ""} /></label>
          <label>Precio USD <input type="number" step="0.01" id="admSrvPrecio" ${!isMaster ? "disabled" : ""} /></label>
          <label>Foto (JPG/WebP) <input type="file" id="admSrvFile" accept="image/*" ${!isMaster ? "disabled" : ""} /></label>
        </div>
        <div class="adm-actions">
          ${isMaster ? `<button type="button" id="admSrvSave" class="btn btn-primary btn-sm adm-btn adm-btn-primary">Guardar servicio</button>` : ""}
          ${isMaster ? `<button type="button" id="admSrvSync" class="btn btn-dark btn-sm adm-btn adm-btn-dark">📁 Sincronizar fotos Drive</button>` : ""}
          <button type="button" id="admSrvTranslate" class="btn btn-soft btn-sm adm-btn adm-btn-soft">🌐 Traducir textos</button>
        </div>
      </div>
      <div class="table-wrap adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th>Servicio</th><th>Categoría</th><th>Precio</th><th>Foto</th><th>Acciones</th></tr></thead>
          <tbody>
            ${services.map(s => `<tr>
              <td><b>${safeEsc(s.nombre || s.titulo || "")}</b></td>
              <td>${safeEsc(s.categoria || "")}</td>
              <td><b>${safeMoney(s.precio || 0)}</b></td>
              <td>${s.imagen ? `<img src="${safeEsc(s.imagen)}" alt="" style="width:48px;height:36px;object-fit:cover;border-radius:6px;border:1px solid #CBD5E1;" />` : "-"}</td>
              <td>
                <div class="action-btns adm-actions">
                  ${isMaster ? `<button type="button" class="btn btn-soft btn-sm adm-btn adm-btn-soft adm-btn-sm adm-srv-edit" data-id="${safeEsc(s.id || "")}">✏️ Editar</button>
                  <button type="button" class="btn btn-danger btn-sm adm-btn adm-btn-danger adm-btn-sm adm-srv-del" data-id="${safeEsc(s.id || "")}">Borrar</button>` : "-"}
                </div>
              </td>
            </tr>`).join("") || `<tr><td colspan="5" style="color:#64748B;">Sin servicios cargados.</td></tr>`}
          </tbody>
        </table>
      </div>`;

    document.getElementById("admSrvSave")?.addEventListener("click", async () => {
      try {
        const file = document.getElementById("admSrvFile")?.files?.[0];
        const imagen_data = file ? await compressImageToDataUrl(file) : "";
        const payload = {
          id: document.getElementById("admSrvId")?.value || "",
          nombre: document.getElementById("admSrvNombre")?.value || "",
          categoria: document.getElementById("admSrvCat")?.value || "",
          precio: Number(document.getElementById("admSrvPrecio")?.value || 0),
          imagen_data
        };
        await adminCall("saveServicio", payload);
        safeToast("Servicio guardado.", "success");
        await loadAdminData(false);
      } catch (err) { safeToast(err.message, "error"); }
    });

    document.getElementById("admSrvSync")?.addEventListener("click", async () => {
      try {
        await adminCall("syncFotosDrive", {});
        safeToast("Fotos sincronizadas con Drive.", "success");
        await loadAdminData(false);
      } catch (err) { safeToast(err.message, "error"); }
    });

    document.getElementById("admSrvTranslate")?.addEventListener("click", async () => {
      try {
        await adminCall("translateTexts", {});
        safeToast("Traducción ejecutada.", "success");
      } catch (err) { safeToast(err.message, "error"); }
    });

    container.querySelectorAll(".adm-srv-edit").forEach(btn => {
      btn.addEventListener("click", () => {
        const s = services.find(x => String(x.id) === btn.dataset.id);
        if (!s) return;
        document.getElementById("admSrvId").value = s.id || "";
        document.getElementById("admSrvNombre").value = s.nombre || s.titulo || "";
        document.getElementById("admSrvCat").value = s.categoria || "";
        document.getElementById("admSrvPrecio").value = s.precio || 0;
      });
    });

    container.querySelectorAll(".adm-srv-del").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await adminCall("deleteServicio", { id: btn.dataset.id });
          safeToast("Servicio eliminado.", "success");
          await loadAdminData(false);
        } catch (err) { safeToast(err.message, "error"); }
      });
    });
  }

  function renderAdminLoyalty() {
    ensureAdminCollections();
    const container = document.getElementById("admSecFidelidad");
    if (!container) return;
    const isMaster = ADMIN_STATE.role === "master";
    container.innerHTML = `
      <div class="logo-admin-box adm-card">
        <h3>🛢️ Programa de fidelidad</h3>
        <div class="adm-grid">
          <label>Cliente <input type="text" id="admFidNombre" ${!isMaster ? "disabled" : ""} /></label>
          <label>Teléfono <input type="text" id="admFidTel" ${!isMaster ? "disabled" : ""} /></label>
          <label>Visitas/Ciclo <input type="number" id="admFidVisitas" min="0" value="0" ${!isMaster ? "disabled" : ""} /></label>
          <label>Placa/Vehículo <input type="text" id="admFidPlaca" ${!isMaster ? "disabled" : ""} /></label>
        </div>
        ${isMaster ? `<button type="button" id="admFidSave" class="btn btn-primary btn-sm adm-btn adm-btn-primary">Guardar cliente</button>` : `<p style="font-size:12px;color:#64748B;">Solo lectura para staff.</p>`}
      </div>
      <div class="table-wrap adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th>Cliente</th><th>Teléfono</th><th>Vehículo</th><th>Visitas</th><th>Acciones</th></tr></thead>
          <tbody>
            ${window.clientesAdmin.map(c => `<tr>
              <td><b>${safeEsc(c.nombre || "")}</b></td>
              <td>${safeEsc(c.telefono || "")}</td>
              <td>${safeEsc(c.vehiculo || c.placa || "")}</td>
              <td><b>${safeEsc(c.visitas || 0)}</b></td>
              <td>
                <div class="action-btns adm-actions">
                  ${isMaster ? `<button type="button" class="btn btn-soft btn-sm adm-btn adm-btn-soft adm-btn-sm adm-fid-reset" data-id="${safeEsc(c.id || c.telefono || "")}">🔄 Reiniciar ciclo</button>
                  <button type="button" class="btn btn-danger btn-sm adm-btn adm-btn-danger adm-btn-sm adm-fid-del" data-id="${safeEsc(c.id || c.telefono || "")}">Eliminar</button>` : "-"}
                </div>
              </td>
            </tr>`).join("") || `<tr><td colspan="5" style="color:#64748B;">Sin clientes registrados.</td></tr>`}
          </tbody>
        </table>
      </div>`;

    document.getElementById("admFidSave")?.addEventListener("click", async () => {
      try {
        await adminCall("saveClienteFidelidad", {
          nombre: document.getElementById("admFidNombre")?.value || "",
          telefono: document.getElementById("admFidTel")?.value || "",
          visitas: Number(document.getElementById("admFidVisitas")?.value || 0),
          vehiculo: document.getElementById("admFidPlaca")?.value || ""
        });
        safeToast("Cliente guardado.", "success");
        await loadAdminData(false);
        renderAdminLoyalty();
      } catch (err) { safeToast(err.message, "error"); }
    });

    container.querySelectorAll(".adm-fid-reset").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await adminCall("resetCicloFidelidad", { id: btn.dataset.id });
          safeToast("Ciclo reiniciado.", "success");
          await loadAdminData(false);
          renderAdminLoyalty();
        } catch (err) { safeToast(err.message, "error"); }
      });
    });

    container.querySelectorAll(".adm-fid-del").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await adminCall("deleteCliente", { id: btn.dataset.id });
          safeToast("Cliente eliminado.", "success");
          await loadAdminData(false);
          renderAdminLoyalty();
        } catch (err) { safeToast(err.message, "error"); }
      });
    });
  }

  function buildInvoiceHtml(inv) {
    const rows = (inv.items || []).map(it =>
      `<tr><td style="text-align:center;">${Number(it.qty || 1)}</td><td><b>${safeEsc(it.desc)}</b></td><td style="text-align:right;">${safeMoney(it.unit)}</td><td style="text-align:right;"><b>${safeMoney((it.qty || 1) * Number(it.unit || 0))}</b></td></tr>`
    ).join("");
    const logoSrc = typeof akadLogoConfig !== "undefined" && akadLogoConfig && typeof imgUrl === "function" ? imgUrl(akadLogoConfig, 420) : "";
    const emailTxt = typeof akadEmailConfig !== "undefined" && akadEmailConfig ? akadEmailConfig : "akadmechanics@gmail.com";
    const fdacsTxt = typeof akadFdacsConfig !== "undefined" && akadFdacsConfig ? `<div><b>FL MV Reg # (FDACS):</b> ${safeEsc(akadFdacsConfig)}</div>` : "";
    const fecha = new Date().toISOString().slice(0, 10);
    return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Factura ${safeEsc(inv.numero || "")}</title><style>@page{size:letter portrait;margin:8mm;}body{font-family:Arial,sans-serif;color:#1E293B;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}${ADMIN_EXTRA_CSS}.akad-inv-sheet{border:none;box-shadow:none;min-height:auto;}</style></head><body>
      <div class="akad-inv-sheet">
        ${logoSrc ? `<img class="akad-inv-wm" src="${safeEsc(logoSrc)}" alt="" />` : `<div class="akad-inv-wm-txt">AKAD MOBILE MECHANICS</div>`}
        <div class="akad-inv-content">
          <div class="akad-inv-head">
            <div style="display:flex;align-items:center;gap:12px;">
              ${logoSrc ? `<img class="akad-inv-logo" src="${safeEsc(logoSrc)}" alt="AKAD" />` : `<div class="akad-inv-logo" style="display:flex;align-items:center;justify-content:center;font-size:24px;">🔧</div>`}
              <div>
                <div style="font-size:18px;font-weight:900;letter-spacing:.3px;">AKAD MOBILE MECHANICS</div>
                <div style="font-size:11px;color:#F26522;font-weight:800;">www.akad.repair</div>
                <div style="font-size:10.5px;color:#E2E8F0;margin-top:3px;line-height:1.4;">549 N Goldenrod Rd Ste 5, Orlando, FL 32807-8219<br>Tel / WhatsApp: +1 321-914-6552 · ${safeEsc(emailTxt)}</div>
              </div>
            </div>
            <div style="text-align:right;font-size:11px;">
              <div><b>FL Sales Tax #:</b> 58-8020199366-3</div>
              <div><b>FL LLC Doc #:</b> L25000086994</div>
              ${fdacsTxt}
              <span class="akad-inv-status-paid">✓ PAGADO</span>
            </div>
          </div>
          <div class="akad-inv-body">
            <div class="akad-inv-banner">
              <span>FACTURA DE SERVICIO</span>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <span>FACTURA # <span class="akad-inv-pill">${safeEsc(inv.numero || "")}</span></span>
                ${inv.orden_id ? `<span>ORDEN # <span class="akad-inv-pill">${safeEsc(inv.orden_id)}</span></span>` : ""}
              </div>
            </div>
            <div class="akad-inv-info-grid">
              <div class="akad-inv-info-col">
                <div class="akad-inv-info-row"><b>CLIENTE:</b> ${safeEsc(inv.cliente || "—")}</div>
                <div class="akad-inv-info-row"><b>MÉTODO DE PAGO:</b> ${safeEsc(inv.metodo_pago || "CASH")}</div>
              </div>
              <div class="akad-inv-info-col">
                <div class="akad-inv-info-row"><b>FECHA:</b> ${safeEsc(fecha)}</div>
                <div class="akad-inv-info-row"><b>VEHÍCULO:</b> ${safeEsc(inv.vehiculo || "—")}</div>
              </div>
            </div>
            <div class="akad-inv-table-wrap">
              <table class="akad-inv-table">
                <thead><tr><th style="width:62px;text-align:center;">CANT</th><th>CONCEPTO</th><th style="width:98px;text-align:right;">PRECIO UNIT.</th><th style="width:92px;text-align:right;">TOTAL</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
            <div class="akad-inv-totals-wrap">
              <table class="akad-inv-totals-tbl">
                <tr><td style="text-align:right;font-weight:700;">SUBTOTAL:</td><td style="text-align:right;font-weight:800;width:94px;">${safeMoney(inv.subtotal)}</td></tr>
                <tr><td style="text-align:right;font-weight:700;">Tax FL (${(getTaxRate() * 100).toFixed(1)}%):</td><td style="text-align:right;font-weight:800;">${safeMoney(inv.tax_cobrado)}</td></tr>
                <tr class="akad-inv-totals-grand"><td style="text-align:right;">TOTAL PAGADO (USD):</td><td style="text-align:right;">${safeMoney(inv.total)}</td></tr>
              </table>
            </div>
            <div style="text-align:center;font-size:9.5px;color:#64748B;margin-top:14px;">Keep this slip for reference · Florida Motor Vehicle Repair Act (F.S. § 559.911)</div>
            <div class="akad-inv-sigs">
              <div class="akad-inv-sig-line"><b>AKAD Mobile Mechanics</b><br><span style="color:#64748B;">Elaborado por (AKAD)</span></div>
              <div class="akad-inv-sig-line"><b>${safeEsc(inv.cliente || "Cliente")}</b><br><span style="color:#64748B;">Recibe Cliente / Firma</span></div>
            </div>
          </div>
        </div>
      </div>
    </body></html>`;
  }

  function renderAdminInvoices(prefillOrder = null) {
    ensureAdminCollections();
    const container = document.getElementById("admSecFacturas");
    if (!container) return;
    const isMaster = ADMIN_STATE.role === "master";
    const baseConcept = prefillOrder ? `${prefillOrder.servicio || "Servicio taller"} (${prefillOrder.vehiculo || ""})` : "";
    const baseAmount = prefillOrder ? Number(prefillOrder.total || prefillOrder.precio || 0) : 0;

    container.innerHTML = `
      <div class="logo-admin-box adm-card">
        <h3>🧾 Facturación &amp; PDF</h3>
        <div class="adm-grid">
          <label>Orden ID <input type="text" id="admFacOrdenId" value="${safeEsc(prefillOrder?.id || "")}" ${!isMaster ? "disabled" : ""} /></label>
          <label>Cliente <input type="text" id="admFacCliente" value="${safeEsc(prefillOrder?.cliente || "")}" ${!isMaster ? "disabled" : ""} /></label>
          <label>Vehículo <input type="text" id="admFacVehiculo" value="${safeEsc(prefillOrder?.vehiculo || "")}" ${!isMaster ? "disabled" : ""} /></label>
          <label>Concepto <input type="text" id="admFacDesc" value="${safeEsc(baseConcept)}" ${!isMaster ? "disabled" : ""} /></label>
          <label>Subtotal USD <input type="number" step="0.01" id="admFacSub" value="${baseAmount}" ${!isMaster ? "disabled" : ""} /></label>
          <label>Costo repuestos <input type="number" step="0.01" id="admFacParts" value="0" ${!isMaster ? "disabled" : ""} /></label>
          <label class="adm-check-label"><input type="checkbox" id="admFacTaxable" checked ${!isMaster ? "disabled" : ""} /> Aplicar tax Florida (6.5%)</label>
          <label>Método pago <select id="admFacPago" ${!isMaster ? "disabled" : ""}><option>CASH</option><option>CARD</option><option>ZELLE</option><option>MIXTO</option></select></label>
        </div>
        ${isMaster ? `<button type="button" id="admFacSave" class="btn btn-primary btn-sm adm-btn adm-btn-primary">☁️ Emitir y guardar en Drive</button>` : `<p style="font-size:12px;color:#64748B;">Solo master puede emitir o anular facturas.</p>`}
      </div>
      <div class="table-wrap adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th>Factura</th><th>Cliente</th><th>Total</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            ${window.facturasAdmin.map(f => {
              const an = String(f.estatus || "").toUpperCase() === "ANULADA";
              return `<tr style="${an ? "opacity:.65;" : ""}">
                <td><b>${safeEsc(f.numero || f.id || "")}</b></td>
                <td>${safeEsc(f.cliente || "")}</td>
                <td><b>${safeMoney(f.total || 0)}</b></td>
                <td><span class="badge ${an ? "st-cancelada" : "st-completada"}">${safeEsc(f.estatus || "PAGADA")}</span></td>
                <td>
                  ${isMaster && !an ? `<button type="button" class="btn btn-danger btn-sm adm-btn adm-btn-danger adm-btn-sm adm-fac-void" data-id="${safeEsc(f.id || f.numero || "")}">Anular</button>` : "-"}
                </td>
              </tr>`;
            }).join("") || `<tr><td colspan="5" style="color:#64748B;">Sin facturas registradas.</td></tr>`}
          </tbody>
        </table>
      </div>`;

    document.getElementById("admFacSave")?.addEventListener("click", async () => {
      try {
        const sub = Number(document.getElementById("admFacSub")?.value || 0);
        const taxable = Boolean(document.getElementById("admFacTaxable")?.checked);
        const tax_cobrado = taxable ? Number((sub * getTaxRate()).toFixed(2)) : 0;
        const total = Number((sub + tax_cobrado).toFixed(2));
        const inv = {
          numero: `FAC-${Date.now().toString().slice(-6)}`,
          orden_id: document.getElementById("admFacOrdenId")?.value || "",
          cliente: document.getElementById("admFacCliente")?.value || "",
          vehiculo: document.getElementById("admFacVehiculo")?.value || "",
          costo_repuestos: Number(document.getElementById("admFacParts")?.value || 0),
          metodo_pago: document.getElementById("admFacPago")?.value || "CASH",
          subtotal: sub,
          tax_cobrado,
          total,
          estatus: "PAGADA",
          items: [{ desc: document.getElementById("admFacDesc")?.value || "Servicio", qty: 1, unit: sub }]
        };
        const html_factura = buildInvoiceHtml(inv);
        await adminCall("saveFacturaDrive", {
          factura_json: JSON.stringify(inv),
          html_factura,
          orden_id: inv.orden_id,
          total: inv.total,
          tax_cobrado: inv.tax_cobrado,
          costo_repuestos: inv.costo_repuestos,
          estatus: inv.estatus
        });
        safeToast("Factura guardada.", "success");
        await loadAdminData(false);
        renderAdminInvoices();
      } catch (err) { safeToast(err.message, "error"); }
    });

    container.querySelectorAll(".adm-fac-void").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await adminCall("anularFactura", { id: btn.dataset.id, estatus: "ANULADA" });
          safeToast("Factura anulada.", "success");
          await loadAdminData(false);
          renderAdminInvoices();
        } catch (err) { safeToast(err.message, "error"); }
      });
    });
  }

  window.renderAdminServicesList = renderAdminServicesList;
  window.renderAdminLoyalty = renderAdminLoyalty;
  window.renderAdminInvoices = renderAdminInvoices;
  window.openInvoiceFromOrder = (order) => {
    ctx.switchAdminTab("facturas");
    renderAdminInvoices(order);
  };
  window.cerrarModalFactura = () => {
    const m = document.getElementById("modalFactura");
    if (m) m.style.display = "none";
  };
})();

(() => {
  const ctx = window.AKAD_ADMIN_CTX;
  if (!ctx) return;
  const { ADMIN_STATE, ADMIN_EXTRA_CSS, adminCall, ensureAdminCollections, safeEsc, safeToast, safeMoney, loadAdminData } = ctx;

  function renderAdminFinanceAndInventory() {
    ensureAdminCollections();
    const container = document.getElementById("admSecFinanzas");
    if (!container) return;
    const isMaster = ADMIN_STATE.role === "master";

    const totalFacturas = window.facturasAdmin
      .filter(f => String(f.estatus || "").toUpperCase() !== "ANULADA")
      .reduce((acc, f) => acc + Number(f.total || 0), 0);
    const totalGastos = window.gastosAdmin.reduce((acc, g) => acc + Number(g.monto || g.total || 0), 0);
    const balance = totalFacturas - totalGastos;

    container.innerHTML = `
      <div class="logo-admin-box adm-card">
        <h3>📊 Resumen financiero</h3>
        <div class="finance-kpi-grid adm-kpi-grid">
          <div class="finance-kpi-card highlight adm-kpi-card highlight"><small>Ingresos (Facturas activas)</small><strong>${safeMoney(totalFacturas)}</strong></div>
          <div class="finance-kpi-card adm-kpi-card"><small>Gastos registrados</small><strong>${safeMoney(totalGastos)}</strong></div>
          <div class="finance-kpi-card highlight adm-kpi-card highlight"><small>Balance neto</small><strong style="color:${balance >= 0 ? "#15803D" : "#B91C1C"};">${safeMoney(balance)}</strong></div>
        </div>
      </div>

      <div class="logo-admin-box adm-card">
        <h3>🧾 Gastos</h3>
        <div class="adm-grid">
          <label>Concepto <input type="text" id="admGastoConcepto" ${!isMaster ? "disabled" : ""} /></label>
          <label>Categoría <input type="text" id="admGastoCat" placeholder="Repuestos, Renta, Servicios..." ${!isMaster ? "disabled" : ""} /></label>
          <label>Monto USD <input type="number" step="0.01" id="admGastoMonto" ${!isMaster ? "disabled" : ""} /></label>
          <label>Fecha <input type="date" id="admGastoFecha" value="${new Date().toISOString().slice(0, 10)}" ${!isMaster ? "disabled" : ""} /></label>
        </div>
        ${isMaster ? `<button type="button" id="admGastoSave" class="btn btn-primary btn-sm adm-btn adm-btn-primary" style="margin-bottom:10px;">+ Guardar gasto</button>` : `<p style="font-size:12px;color:#64748B;">Solo master puede registrar gastos.</p>`}
        <div class="table-wrap adm-table-wrap">
          <table class="adm-table">
            <thead><tr><th>Fecha</th><th>Concepto</th><th>Categoría</th><th>Monto</th><th>Acciones</th></tr></thead>
            <tbody>
              ${window.gastosAdmin.map(g => `<tr>
                <td>${safeEsc(g.fecha || "")}</td>
                <td><b>${safeEsc(g.concepto || "")}</b></td>
                <td>${safeEsc(g.categoria || "")}</td>
                <td><b>${safeMoney(g.monto || g.total || 0)}</b></td>
                <td>${isMaster ? `<button type="button" class="btn btn-danger btn-sm adm-btn adm-btn-danger adm-btn-sm adm-gasto-del" data-id="${safeEsc(g.id || "")}">Borrar</button>` : "-"}</td>
              </tr>`).join("") || `<tr><td colspan="5" style="color:#64748B;">Sin gastos registrados.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <div class="logo-admin-box adm-card">
        <h3>🔁 Cruces de caja</h3>
        <div class="adm-grid">
          <label>Fecha <input type="date" id="admCruceFecha" value="${new Date().toISOString().slice(0, 10)}" ${!isMaster ? "disabled" : ""} /></label>
          <label>Efectivo esperado <input type="number" step="0.01" id="admCruceEsp" value="0" ${!isMaster ? "disabled" : ""} /></label>
          <label>Efectivo contado <input type="number" step="0.01" id="admCruceReal" value="0" ${!isMaster ? "disabled" : ""} /></label>
          <label>Notas <input type="text" id="admCruceNota" ${!isMaster ? "disabled" : ""} /></label>
        </div>
        ${isMaster ? `<button type="button" id="admCruceSave" class="btn btn-dark btn-sm adm-btn adm-btn-dark" style="margin-bottom:10px;">+ Guardar cruce</button>` : ""}
        <div class="table-wrap adm-table-wrap">
          <table class="adm-table">
            <thead><tr><th>Fecha</th><th>Esperado</th><th>Contado</th><th>Diferencia</th><th>Acciones</th></tr></thead>
            <tbody>
              ${window.crucesAdmin.map(c => {
                const esp = Number(c.esperado || 0);
                const real = Number(c.contado || 0);
                return `<tr>
                  <td>${safeEsc(c.fecha || "")}</td>
                  <td>${safeMoney(esp)}</td>
                  <td>${safeMoney(real)}</td>
                  <td><b>${safeMoney(real - esp)}</b></td>
                  <td>${isMaster ? `<button type="button" class="btn btn-danger btn-sm adm-btn adm-btn-danger adm-btn-sm adm-cruce-del" data-id="${safeEsc(c.id || "")}">Borrar</button>` : "-"}</td>
                </tr>`;
              }).join("") || `<tr><td colspan="5" style="color:#64748B;">Sin cruces registrados.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <div class="logo-admin-box adm-card">
        <h3>📦 Inventario por lotes</h3>
        <div class="adm-grid">
          <label>Repuesto/Lote <input type="text" id="admInvNombre" ${!isMaster ? "disabled" : ""} /></label>
          <label>Cantidad <input type="number" min="1" id="admInvCant" value="1" ${!isMaster ? "disabled" : ""} /></label>
          <label>Costo unitario <input type="number" step="0.01" id="admInvCosto" value="0" ${!isMaster ? "disabled" : ""} /></label>
          <label>Gasto ID (opcional) <input type="text" id="admInvGastoId" ${!isMaster ? "disabled" : ""} /></label>
        </div>
        ${isMaster ? `<button type="button" id="admInvSave" class="btn btn-primary btn-sm adm-btn adm-btn-primary" style="margin-bottom:10px;">+ Guardar lote</button>` : ""}
        <div class="table-wrap adm-table-wrap">
          <table class="adm-table">
            <thead><tr><th>Lote</th><th>Cantidad</th><th>Costo unit.</th><th>Gasto vinculado</th><th>Acciones</th></tr></thead>
            <tbody>
              ${window.inventarioAdmin.map(it => `<tr>
                <td><b>${safeEsc(it.nombre || it.repuesto || "")}</b></td>
                <td>${safeEsc(it.cantidad || 0)}</td>
                <td>${safeMoney(it.costo_unitario || it.costo || 0)}</td>
                <td>${safeEsc(it.gasto_id || "-")}</td>
                <td>${isMaster ? `<button type="button" class="btn btn-danger btn-sm adm-btn adm-btn-danger adm-btn-sm adm-inv-del" data-id="${safeEsc(it.id || "")}">Borrar</button>` : "-"}</td>
              </tr>`).join("") || `<tr><td colspan="5" style="color:#64748B;">Sin lotes en inventario.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>`;

    document.getElementById("admGastoSave")?.addEventListener("click", async () => {
      try {
        await adminCall("saveGasto", {
          concepto: document.getElementById("admGastoConcepto")?.value || "",
          categoria: document.getElementById("admGastoCat")?.value || "",
          monto: Number(document.getElementById("admGastoMonto")?.value || 0),
          fecha: document.getElementById("admGastoFecha")?.value || ""
        });
        safeToast("Gasto guardado.", "success");
        await loadAdminData(false);
        renderAdminFinanceAndInventory();
      } catch (err) { safeToast(err.message, "error"); }
    });

    container.querySelectorAll(".adm-gasto-del").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await adminCall("deleteGasto", { id: btn.dataset.id });
          safeToast("Gasto eliminado.", "success");
          await loadAdminData(false);
          renderAdminFinanceAndInventory();
        } catch (err) { safeToast(err.message, "error"); }
      });
    });

    document.getElementById("admCruceSave")?.addEventListener("click", async () => {
      try {
        await adminCall("saveCruceCaja", {
          fecha: document.getElementById("admCruceFecha")?.value || "",
          esperado: Number(document.getElementById("admCruceEsp")?.value || 0),
          contado: Number(document.getElementById("admCruceReal")?.value || 0),
          nota: document.getElementById("admCruceNota")?.value || ""
        });
        safeToast("Cruce de caja guardado.", "success");
        await loadAdminData(false);
        renderAdminFinanceAndInventory();
      } catch (err) { safeToast(err.message, "error"); }
    });

    container.querySelectorAll(".adm-cruce-del").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await adminCall("deleteCruceCaja", { id: btn.dataset.id });
          safeToast("Cruce eliminado.", "success");
          await loadAdminData(false);
          renderAdminFinanceAndInventory();
        } catch (err) { safeToast(err.message, "error"); }
      });
    });

    document.getElementById("admInvSave")?.addEventListener("click", async () => {
      try {
        await adminCall("saveInventarioLote", {
          nombre: document.getElementById("admInvNombre")?.value || "",
          cantidad: Number(document.getElementById("admInvCant")?.value || 0),
          costo_unitario: Number(document.getElementById("admInvCosto")?.value || 0),
          gasto_id: document.getElementById("admInvGastoId")?.value || ""
        });
        safeToast("Lote guardado.", "success");
        await loadAdminData(false);
        renderAdminFinanceAndInventory();
      } catch (err) { safeToast(err.message, "error"); }
    });

    container.querySelectorAll(".adm-inv-del").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await adminCall("deleteInventarioLote", { id: btn.dataset.id });
          safeToast("Lote eliminado.", "success");
          await loadAdminData(false);
          renderAdminFinanceAndInventory();
        } catch (err) { safeToast(err.message, "error"); }
      });
    });
  }

  function renderAdminDvi() {
    const container = document.getElementById("admSecDvi");
    if (!container) return;
    const isMaster = ADMIN_STATE.role === "master";
    const list = Array.isArray(window.dviAdmin) ? window.dviAdmin : [];

    container.innerHTML = `
      <div class="logo-admin-box adm-card">
        <h3>🩺 Inspección Digital (DVI)</h3>
        <div class="adm-grid">
          <label>Orden ID <input type="text" id="admDviOrdenId" /></label>
          <label>Cliente <input type="text" id="admDviCliente" /></label>
          <label>Vehículo <input type="text" id="admDviVehiculo" /></label>
          <label>Frenos <select id="admDviFrenos"><option>OK</option><option>ATENCION</option><option>CRITICO</option></select></label>
          <label>Llantas <select id="admDviLlantas"><option>OK</option><option>ATENCION</option><option>CRITICO</option></select></label>
          <label>Fluidos <select id="admDviFluidos"><option>OK</option><option>ATENCION</option><option>CRITICO</option></select></label>
          <label>Notas <input type="text" id="admDviNotas" /></label>
        </div>
        <button type="button" id="admDviSave" class="btn btn-primary btn-sm adm-btn adm-btn-primary">☁️ Guardar DVI</button>
      </div>
      <div class="table-wrap adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th>ID</th><th>Orden</th><th>Cliente</th><th>Vehículo</th><th>Acciones</th></tr></thead>
          <tbody>
            ${list.map(d => `<tr>
              <td><b>${safeEsc(d.id || "")}</b></td>
              <td>${safeEsc(d.orden_id || "")}</td>
              <td>${safeEsc(d.cliente || "")}</td>
              <td>${safeEsc(d.vehiculo || "")}</td>
              <td>${isMaster ? `<button type="button" class="btn btn-danger btn-sm adm-btn adm-btn-danger adm-btn-sm adm-dvi-del" data-id="${safeEsc(d.id || "")}">Borrar</button>` : "-"}</td>
            </tr>`).join("") || `<tr><td colspan="5" style="color:#64748B;">Sin inspecciones DVI registradas.</td></tr>`}
          </tbody>
        </table>
      </div>`;

    document.getElementById("admDviSave")?.addEventListener("click", async () => {
      try {
        const dvi = {
          orden_id: document.getElementById("admDviOrdenId")?.value || "",
          cliente: document.getElementById("admDviCliente")?.value || "",
          vehiculo: document.getElementById("admDviVehiculo")?.value || "",
          frenos: document.getElementById("admDviFrenos")?.value || "OK",
          llantas: document.getElementById("admDviLlantas")?.value || "OK",
          fluidos: document.getElementById("admDviFluidos")?.value || "OK",
          notas: document.getElementById("admDviNotas")?.value || ""
        };
        const stCls = v => v === "CRITICO" ? "urgent" : (v === "ATENCION" ? "warn" : "ok");
        const html_dvi = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>DVI — ${safeEsc(dvi.vehiculo)}</title><style>@page{size:letter portrait;margin:8mm;}body{font-family:Arial,sans-serif;color:#1E293B;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}${ADMIN_EXTRA_CSS}.akad-inv-sheet{border:none;box-shadow:none;min-height:auto;}</style></head><body>
          <div class="akad-inv-sheet">
            <div class="akad-inv-wm-txt">AKAD MOBILE MECHANICS</div>
            <div class="akad-inv-content">
              <div class="akad-inv-head">
                <div><div style="font-size:18px;font-weight:900;">AKAD MOBILE MECHANICS</div><div style="font-size:10.5px;color:#E2E8F0;">549 N Goldenrod Rd Ste 5, Orlando, FL 32807 · +1 321-914-6552</div></div>
                <div style="text-align:right;font-size:11px;"><span class="akad-inv-pill">DVI</span><div style="margin-top:4px;">FECHA: <b>${new Date().toISOString().slice(0, 10)}</b></div></div>
              </div>
              <div class="akad-inv-body">
                <div class="akad-inv-banner"><span>REPORTE DE INSPECCIÓN DIGITAL (DVI)</span><span>Inspección Multipunto</span></div>
                <div class="akad-inv-info-grid">
                  <div class="akad-inv-info-col"><div class="akad-inv-info-row"><b>CLIENTE:</b> ${safeEsc(dvi.cliente || "—")}</div><div class="akad-inv-info-row"><b>ORDEN:</b> ${safeEsc(dvi.orden_id || "—")}</div></div>
                  <div class="akad-inv-info-col"><div class="akad-inv-info-row"><b>VEHÍCULO:</b> ${safeEsc(dvi.vehiculo || "—")}</div></div>
                </div>
                <div class="dvi-item-card ${stCls(dvi.frenos)}"><b>FRENOS:</b> ${safeEsc(dvi.frenos)}</div>
                <div class="dvi-item-card ${stCls(dvi.llantas)}"><b>LLANTAS:</b> ${safeEsc(dvi.llantas)}</div>
                <div class="dvi-item-card ${stCls(dvi.fluidos)}"><b>FLUIDOS:</b> ${safeEsc(dvi.fluidos)}</div>
                ${dvi.notas ? `<div class="akad-inv-box"><b>NOTAS:</b> ${safeEsc(dvi.notas)}</div>` : ""}
              </div>
            </div>
          </div>
        </body></html>`;
        await adminCall("saveDvi", { dvi_json: JSON.stringify(dvi), html_dvi });
        safeToast("Inspección DVI guardada.", "success");
        await loadAdminData(false);
        renderAdminDvi();
      } catch (err) { safeToast(err.message, "error"); }
    });

    container.querySelectorAll(".adm-dvi-del").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await adminCall("deleteDvi", { id: btn.dataset.id });
          safeToast("DVI eliminado.", "success");
          await loadAdminData(false);
          renderAdminDvi();
        } catch (err) { safeToast(err.message, "error"); }
      });
    });
  }

  function renderAdminConfig() {
    const container = document.getElementById("admSecConfig");
    if (!container) return;
    const isMaster = ADMIN_STATE.role === "master";
    const currentEmail = document.getElementById("akadEmailInput")?.value || window.akadConfig?.akad_email || "";
    const currentFdacs = document.getElementById("akadFdacsInput")?.value || window.akadConfig?.akad_fdacs || "";

    container.innerHTML = `
      <div class="logo-admin-box adm-card">
        <h3>⚙️ Configuración del taller</h3>
        <div class="adm-grid">
          <label>Email AKAD <input type="email" id="akadEmailInput" value="${safeEsc(currentEmail)}" ${!isMaster ? "disabled" : ""} /></label>
          <label>Registro FDACS <input type="text" id="akadFdacsInput" value="${safeEsc(currentFdacs)}" ${!isMaster ? "disabled" : ""} /></label>
          <label>Nuevo PIN Master <input type="password" id="admCfgPinMaster" placeholder="(opcional)" ${!isMaster ? "disabled" : ""} /></label>
          <label>Nuevo PIN Staff <input type="password" id="admCfgPinStaff" placeholder="(opcional)" ${!isMaster ? "disabled" : ""} /></label>
        </div>
        ${isMaster ? `<button type="button" id="admCfgSave" class="btn btn-primary btn-sm adm-btn adm-btn-primary">Guardar configuración</button>` : `<p style="font-size:12px;color:#64748B;">Solo master puede modificar la configuración.</p>`}
      </div>`;

    document.getElementById("admCfgSave")?.addEventListener("click", async () => {
      try {
        const payload = {
          akad_email: document.getElementById("akadEmailInput")?.value || "",
          akad_fdacs: document.getElementById("akadFdacsInput")?.value || ""
        };
        const pm = (document.getElementById("admCfgPinMaster")?.value || "").trim();
        const ps = (document.getElementById("admCfgPinStaff")?.value || "").trim();
        if (pm) payload.admin_pin_master = pm;
        if (ps) payload.admin_pin_staff = ps;
        const res = await adminCall("saveConfig", payload);
        if (res.config && typeof applyCloudConfig === "function") applyCloudConfig(res.config);
        safeToast("Configuración guardada.", "success");
      } catch (err) { safeToast(err.message, "error"); }
    });
  }

  window.renderAdminFinanceAndInventory = renderAdminFinanceAndInventory;
  window.renderAdminDvi = renderAdminDvi;
  window.renderAdminConfig = renderAdminConfig;
})();
