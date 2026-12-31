window.__AKAD_ADMIN_READY__ = true;

const ADMIN_EXTRA_CSS = `.modal-card-invoice{max-width:98vw;width:98vw;max-height:94vh;overflow-y:auto;border-radius:14px}.modal-card-invoice .modal-header{position:sticky;top:0;z-index:20;background:#FFF;border-bottom:1px solid var(--border);padding-bottom:10px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.akad-modal-toolbar{display:flex;gap:5px;flex-wrap:nowrap;align-items:center;overflow-x:auto;max-width:100%}.akad-modal-toolbar .akad-doc-action-btn,.akad-modal-toolbar .btn-sm{padding:6px 9px;font-size:11.5px;gap:4px}.akad-doc-action-btn{display:inline-flex;align-items:center;gap:5px;padding:7px 11px;border-radius:9px;font-size:12px;font-weight:800;border:1.5px solid #CBD5E1;background:#F1F5F9;color:#0F172A;cursor:pointer;white-space:nowrap;line-height:1.1}.akad-doc-action-btn:hover{background:#E2E8F0}.akad-doc-action-btn.wa{background:#16A34A;border-color:#15803D;color:#FFF}.akad-doc-action-btn.wa:hover{background:#15803D}.akad-btn-back{background:#F1F5F9;color:#0F172A;border:1.5px solid #CBD5E1;font-weight:800;font-size:12px;padding:7px 12px;border-radius:9px;cursor:pointer;white-space:nowrap}.akad-btn-back:hover{background:#E2E8F0}.akad-status-select{border:none;border-radius:999px;padding:4px 10px;font-size:11.5px;font-weight:800;cursor:pointer;outline:none;max-width:155px}.akad-inv-layout{display:grid;grid-template-columns:1.05fr 1fr;gap:16px;align-items:start}.akad-inv-line-row{display:grid;grid-template-columns:2.1fr .95fr .65fr .85fr auto;gap:5px;align-items:center;margin-bottom:6px}.akad-inv-line-row input,.akad-inv-line-row select{padding:6px 8px;border-radius:8px;border:1px solid var(--border);font-size:12px;background:#FFF;width:100%}.akad-inv-profit-box{background:#ECFDF5;border:1.5px solid #6EE7B7;color:#065F46;border-radius:10px;padding:9px 12px;font-size:12.5px;font-weight:800;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:8px}.akad-inv-sheet{position:relative;background:#FFF;color:#1E293B;width:100%;max-width:215.9mm;min-height:252mm;margin:0 auto;padding:0 0 10mm;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.12)}.akad-inv-wm{position:absolute;top:54%;left:50%;width:62%;max-width:400px;transform:translate(-50%,-50%);opacity:.07;pointer-events:none;z-index:0;object-fit:contain}.akad-inv-wm-txt{position:absolute;top:54%;left:50%;transform:translate(-50%,-50%) rotate(-24deg);font-size:52px;font-weight:900;color:#1E293B;opacity:.05;letter-spacing:4px;white-space:nowrap;pointer-events:none;z-index:0}.akad-inv-content{position:relative;z-index:1;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}.akad-inv-head{background:linear-gradient(135deg,#0F172A 0%,#1E293B 65%,#293548 100%);color:#FFF;border-bottom:4px solid #F26522;padding:16px 22px;display:flex;justify-content:space-between;align-items:center;gap:12px}.akad-inv-logo{height:52px;width:52px;object-fit:contain;display:block;border-radius:10px;background:rgba(255,255,255,.06);padding:3px}.akad-inv-body{padding:14px 22px 0}.akad-inv-banner{background:#1E293B;color:#FFF;border-radius:8px;padding:8px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;font-size:12px;font-weight:800}.akad-inv-pill{background:#F26522;color:#FFF;padding:3px 9px;border-radius:6px;font-family:"Courier New",monospace;font-weight:900;font-size:11.5px}.akad-inv-status-paid,.akad-inv-status-void,.akad-inv-status-quote{color:#FFF;font-weight:900;font-size:11px;padding:4px 12px;border-radius:6px;display:inline-block;margin-top:6px}.akad-inv-status-paid{background:#22C55E;border:1.5px solid #86EFAC}.akad-inv-status-void{background:#DC2626;border:1.5px solid #FCA5A5}.akad-inv-status-quote{background:#334155;color:#F8FAFC;border:1.5px solid #94A3B8}.akad-inv-info-grid{display:grid;grid-template-columns:1fr 1fr;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;margin-bottom:12px;background:rgba(255,255,255,.88)}.akad-inv-info-col{padding:8px 12px;display:flex;flex-direction:column;gap:6px;font-size:11px}.akad-inv-info-col:first-child{border-right:1px solid #CBD5E1}.akad-inv-info-row{border-left:3px solid #F26522;padding-left:7px;border-bottom:1px solid #F1F5F9;padding-bottom:4px}.akad-inv-info-row:last-child{border-bottom:none;padding-bottom:0}.akad-inv-table-wrap{border:1px solid #CBD5E1;border-radius:8px 8px 0 8px;overflow:hidden;background:rgba(255,255,255,.88)}.akad-inv-table{width:100%;border-collapse:collapse;font-size:11px}.akad-inv-table th{background:#1E293B;color:#FFF;padding:7px 8px;font-weight:800;font-size:10.5px;text-align:left;border-right:1px solid #334155}.akad-inv-table th:last-child,.akad-inv-table td:last-child{border-right:none}.akad-inv-table td{padding:7px 8px;border-bottom:1px solid #E2E8F0;border-right:1px solid #E2E8F0;vertical-align:middle}.akad-inv-totals-wrap{display:flex;justify-content:flex-end;margin-bottom:10px}.akad-inv-totals-tbl{width:54%;border-collapse:collapse;font-size:11.5px;border:1px solid #CBD5E1;border-top:none;border-radius:0 0 8px 8px;overflow:hidden;background:rgba(255,255,255,.92)}.akad-inv-totals-tbl td{padding:6px 10px;border-bottom:1px solid #E2E8F0}.akad-inv-totals-grand{background:#FFF7ED;color:#C84D12;font-weight:900;font-size:12.5px;border-top:2px solid #F26522}.akad-inv-box{border:1px solid #CBD5E1;border-radius:8px;padding:8px 12px;font-size:11px;line-height:1.45;margin-bottom:8px;background:rgba(255,255,255,.9)}.akad-inv-warranty{display:flex;align-items:center;gap:10px}.akad-inv-w-icon{width:28px;height:28px;border-radius:50%;background:#F26522;color:#FFF;display:inline-flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}.akad-inv-sigs{display:flex;justify-content:space-between;gap:36px;margin-top:28px;padding:0 18px;font-size:10.5px;text-align:center}.akad-inv-sig-line{flex:1;border-top:1.5px dashed #94A3B8;padding-top:6px}.dvi-summary-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.dvi-sum-card{border-radius:10px;padding:9px 11px;border:1.5px solid #E2E8F0;background:#FFF;font-size:11.5px}.dvi-sum-card.ok{border-top:3px solid #16A34A;background:#F0FDF4;color:#166534}.dvi-sum-card.warn{border-top:3px solid #F59E0B;background:#FFFBEB;color:#92400E}.dvi-sum-card.urgent{border-top:3px solid #DC2626;background:#FEF2F2;color:#991B1B}.dvi-item-card{border:1px solid #E2E8F0;border-left:4px solid #94A3B8;border-radius:10px;padding:10px 12px;margin-bottom:8px;background:#FFF;break-inside:avoid}.dvi-item-card.ok{border-left-color:#16A34A}.dvi-item-card.warn{border-left-color:#F59E0B}.dvi-item-card.urgent{border-left-color:#DC2626}.dvi-photos-row{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.dvi-photo-thumb{width:84px;height:64px;object-fit:cover;border-radius:6px;border:1px solid #CBD5E1}.dvi-ed-item{background:#FFF;border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:8px}@media(max-width:960px){.akad-inv-layout{grid-template-columns:1fr}.akad-inv-sheet{min-height:auto}.akad-modal-toolbar{flex-wrap:wrap}}@media(max-width:640px){.akad-inv-line-row{grid-template-columns:1fr 1fr}.akad-inv-info-grid,.dvi-summary-grid{grid-template-columns:1fr}.akad-inv-totals-tbl{width:100%}}`;

let akadDocLang = "es", currentAdminToken = "", dvisAdmin = [], dviActiveOrderId = "", dviActiveDriveUrl = "", dviItemsState = [];
try { currentAdminToken = sessionStorage.getItem("akad_admin_token_v1") || ""; } catch (_) {}
const AKAD_PUSH_TEMPLATES = {
  oil: {
    title: "🛢️ Oil Change Loyalty (5+1 FREE) · AKAD",
    body: "Time for an oil change? Book at AKAD Mobile Mechanics and earn stamps toward your 6th oil change FREE!"
  },
  slots: {
    title: "📅 Open Shop Slots Today · AKAD",
    body: "We have open mechanic slots today (8:00 AM – 6:30 PM). Tap to book your appointment in seconds!"
  },
  mobile: {
    title: "🚗 Mobile Mechanic Available · Orlando",
    body: "Need service at your home or workplace? Book our mobile mechanic team directly from our portal."
  },
  promo: {
    title: "🔧 Maintenance Reminder · AKAD",
    body: "Keep your vehicle running smoothly: brakes, A/C, diagnostics, and full inspections available Mon–Sat."
  }
};
let prefacturaActivaId = "", prefacturaOrdenId = "", prefacturasAdmin = [], invoiceSourcePrefacturaId = "";
const PAY_OPTS_4 = [["Cash", "Cash (Efectivo)"], ["POS", "POS / Tarjeta"], ["Cash App", "Cash App"], ["PayPal", "PayPal"]];
const PAY_OPTS_5 = [...PAY_OPTS_4, ["Mixto", "Mixto (Desglose por método)"]];
const DVI_PRESETS_BASE = [
  ["FRENOS", "BRAKES", "PASTILLAS DE FRENO DELANTERAS", "FRONT BRAKE PADS"],
  ["FRENOS", "BRAKES", "PASTILLAS DE FRENO TRASERAS", "REAR BRAKE PADS"],
  ["FRENOS", "BRAKES", "DISCOS / ROTORES Y CALIPERS", "BRAKE ROTORS & CALIPERS"],
  ["SUSPENSIÓN", "SUSPENSION", "BRAZOS DE CONTROL (CONTROL ARMS)", "CONTROL ARMS & BUSHINGS"],
  ["SUSPENSIÓN", "SUSPENSION", "AMORTIGUADORES / STRUTS", "SHOCKS & STRUTS"],
  ["SUSPENSIÓN", "SUSPENSION", "RÓTULAS Y TERMINALES DE DIRECCIÓN", "BALL JOINTS & TIE RODS"],
  ["MOTOR", "ENGINE", "ACEITE DE MOTOR Y FUGAS", "ENGINE OIL & LEAKS"],
  ["MOTOR", "ENGINE", "REFRIGERANTE, RADIADOR Y MANGUERAS", "COOLANT, RADIATOR & HOSES"],
  ["MOTOR", "ENGINE", "CORREAS, FILTROS Y SOPORTES", "BELTS, FILTERS & MOUNTS"],
  ["ELÉCTRICO", "ELECTRICAL", "BATERÍA Y SISTEMA DE CARGA", "BATTERY & CHARGING SYSTEM"],
  ["ELÉCTRICO", "ELECTRICAL", "ESCANEO OBD-II / LUCES DE TABLERO", "OBD-II SCAN / DASHBOARD LIGHTS"],
  ["LLANTAS", "TIRES", "NEUMÁTICOS, DESGASTE Y PRESIÓN PSI", "TIRES, TREAD DEPTH & PSI"],
  ["TRANSMISIÓN", "DRIVETRAIN", "TRANSMISIÓN, FLECHAS (CV AXLES) Y FLUIDOS", "TRANSMISSION, CV AXLES & FLUIDS"],
  ["A/C Y CABINA", "A/C & CABIN", "AIRE ACONDICIONADO Y FILTRO DE CABINA", "A/C SYSTEM & CABIN FILTER"]
].map(([sysEs, sysEn, es, en]) => ({ sysEs, sysEn, es, en }));

const isMasterAdmin = () => currentAdminRole === "master";
const canUseFactura = () => currentAdminRole === "master" || currentAdminRole === "staff";
const canUseLoyalty = () => currentAdminRole === "master" || currentAdminRole === "staff";
const readCustomDviPresets = () => { try { const c = JSON.parse(localStorage.getItem("akad_custom_dvi_presets") || "[]"); return Array.isArray(c) ? c : []; } catch (_) { return []; } };
const getDviPresetsAll = () => [...DVI_PRESETS_BASE, ...readCustomDviPresets()];
const emptyRow = (cols, txt) => `<tr><td colspan="${cols}" style="color:var(--muted);">${esc(txt)}</td></tr>`;
const optsHtml = (arr, selVal) => arr.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${v === selVal ? " selected" : ""}>${esc(l)}</option>`; }).join("");
const fld = (id, lbl, ctrl, mb = 8) => `<div class="field" style="margin-bottom:${mb}px;"><label for="${id}">${lbl}</label>${ctrl}</div>`;
const inp = (id, type = "text", extra = "") => `<input type="${type}" id="${id}" ${extra} />`;
const sel = (id, opts, extra = "") => `<select id="${id}" ${extra}>${optsHtml(opts)}</select>`;
const setFields = map => Object.entries(map).forEach(([id, v]) => { if ($(id)) $(id).value = v ?? ""; });
const mixtoHtml = (boxId, pfx, title, fn, infoId) => `<div id="${boxId}" style="display:none;background:#FFF7ED;border:1.5px solid #FDBA74;border-radius:10px;padding:9px;margin:6px 0 9px;"><div style="font-size:11.5px;font-weight:800;color:#7C2D12;margin-bottom:6px;">${title}</div><div class="grid-2" style="gap:6px;">${[["POS", "POS / Tarjeta ($)"], ["PayPal", "PayPal ($)"], ["CashApp", "Cash App ($)"], ["Cash", "Cash / Efectivo ($)"]].map(([k, l]) => fld(pfx + k, l, inp(pfx + k, "number", `min="0" step="0.01" placeholder="0.00" oninput="${fn}()"`), 0)).join("")}</div><div id="${infoId}" style="font-size:11.5px;font-weight:800;color:#9A3412;margin-top:6px;"></div></div>`;
const parseJsonSafe = (raw, fb = {}) => { try { return raw ? JSON.parse(raw) : fb; } catch (_) { return fb; } };
const mixtoEntriesText = d => Object.entries(d || {}).filter(([, v]) => v > 0).map(([k, v]) => `${k}: ${formatUsd(v)}`);

function calcularFlSalesTax(taxableAmount, rateBase = 0.06, surtax = 0.005, surtaxCap = 5000) {
  const amt = Math.max(0, Number(taxableAmount) || 0);
  if (amt <= 0) return 0;
  const surtaxBase = Math.min(amt, surtaxCap);
  return Number((amt * rateBase + surtaxBase * surtax).toFixed(2));
}

function resolverBaseDesdeTotalInclusivo(totalFinal, applyTax, taxExempt) {
  const total = Math.max(0, Number(totalFinal) || 0);
  if (!applyTax || taxExempt) return { subtotal: Number(total.toFixed(2)), tax: 0 };
  const capTotal = 5000 * (1 + 0.065);
  const subtotal = total <= capTotal ? total / 1.065 : 5000 + (total - capTotal) / 1.06;
  const subRound = Number(subtotal.toFixed(2));
  return { subtotal: subRound, tax: Number((total - subRound).toFixed(2)) };
}

function setAdminDocLang(lang) {
  akadDocLang = lang === "en" ? "en" : "es";
  ["adminGlobalLang", "invLangSelect", "dviIdioma", "preLangSelect"].forEach(id => { if ($(id)) $(id).value = akadDocLang; });
  if ($("invoiceModalBackdrop")?.classList.contains("open")) recalcularTotalesFactura();
  if ($("dviModalBackdrop")?.classList.contains("open")) renderDviPreview();
  if ($("prefacturaModalBackdrop")?.classList.contains("open")) renderPrefacturaPreview();
}

async function runAdminAction({ btnId, statusId, payload, allowGet = false, loadingMsg, okMsg, toastMsg, errFallback = "Error", onOk }) {
  const btn = btnId ? $(btnId) : null;
  if (btn) btn.disabled = true;
  if (statusId && loadingMsg) setStatus(statusId, loadingMsg);
  try {
    const authPayload = currentAdminToken ? { token: currentAdminToken } : { pin: currentAdminPin };
    const res = await postApi(Object.assign(authPayload, payload), { allowGetFallback: allowGet });
    if (!res?.ok) throw new Error(res?.error || errFallback);
    if (onOk) await onOk(res);
    if (statusId && okMsg !== undefined) setStatus(statusId, typeof okMsg === "function" ? okMsg(res) : okMsg);
    if (toastMsg) showToast(typeof toastMsg === "function" ? toastMsg(res) : toastMsg, "success");
    return res;
  } catch (err) {
    const msg = formatGasActionError(err, errFallback);
    if (statusId) setStatus(statusId, msg, true); else showToast(msg, "error");
    return null;
  } finally { if (btn) btn.disabled = false; }
}

const traducirTextosGAS = async (texts, target, btnId) => {
  const res = await runAdminAction({ btnId, payload: { action: "translateTexts", target, texts: JSON.stringify(texts) }, toastMsg: target === "en" ? "Traducido a Inglés." : "Traducido a Español.", errFallback: "Error al traducir." });
  return Array.isArray(res?.translated) ? res.translated : null;
};

function loadChartJs() {
  if (typeof Chart !== "undefined") return Promise.resolve();
  return chartJsPromise || (chartJsPromise = new Promise((res, rej) => {
    const s = Object.assign(document.createElement("script"), { src: "https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js", onload: res, onerror: () => { chartJsPromise = null; rej(new Error("No se pudo cargar Chart.js")); } });
    document.body.appendChild(s);
  }));
}

const ADMIN_PANEL_HTML = `<section id="tabTaller" class="panel"><div class="card-light">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;"><h2 style="margin-bottom:0;">Panel de Administración AKAD</h2><button class="btn btn-soft btn-sm" type="button" onclick="volverAFormulario()">Volver a servicios</button></div>
  <div id="adminLoginBox" class="admin-login-box">
    <h3 style="font-size:16px;font-weight:900;margin-bottom:6px;">🔐 Acceso por Rango de Administrador</h3>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px;line-height:1.45;">Ingresa tu clave según tu nivel de acceso:<br>- <b>Rango Citas (Operador):</b> citas, walk-ins, estatus, DVI, Club Fidelidad Aceite y ver/crear facturas.<br>- <b>Admin Mayor:</b> acceso total, pre-facturas/presupuestos, generar facturas, servicios, inventario, balance y caja.</p>
    <form onsubmit="iniciarSesionAdmin(event)">${fld("adminPinInput", "Clave / PIN de Acceso *", inp("adminPinInput", "password", 'required placeholder="Ingresa tu PIN..." autocomplete="current-password"'), 12)}<button type="submit" class="btn btn-primary" id="btnLoginAdmin" style="width:100%;">🔓 Entrar al Panel</button><div class="status-msg" id="adminLoginMsg"></div></form>
  </div>
  <div id="tallerWorkspace" style="display:none;">
    <div class="admin-role-bar">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;"><span class="admin-role-pill staff" id="adminRoleBadge">📋 Rango Citas</span><span style="font-size:12px;color:#E5DDD5;">Conectado a la base de datos</span></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;"><select id="adminGlobalLang" aria-label="Idioma de envío" style="padding:5px 8px;border-radius:8px;border:1px solid #475569;background:#1E293B;color:#FFF;font-size:12px;font-weight:800;cursor:pointer;" onchange="setAdminDocLang(this.value)"><option value="es" selected>🇪🇸 ES (Envío)</option><option value="en">🇺🇸 EN (Send)</option></select><button class="btn btn-soft btn-sm" type="button" onclick="cargarPanelTaller()">🔄 Refrescar</button><button class="btn btn-danger btn-sm" type="button" onclick="cerrarSesionAdmin()">🔒 Cerrar sesión</button></div>
    </div>
    <div class="gas-outdated-banner" id="gasOutdatedBanner">⚠️ <b>Actualización pendiente en la base de datos:</b> publica la nueva versión de tu <code>Codigo.gs</code> para habilitar Facturas, Anulación e Inspección DVI.</div>
    <div class="admin-subtabs" id="adminSubTabs">
      ${[["admTabBtnCitas", "admSecCitas", "📋 Citas y Órdenes", 0], ["admTabBtnDvi", "admSecDvi", "🩺 Inspección DVI", 0], ["admTabBtnFacturas", "admSecFacturas", "🧾 Facturas (Drive)", 0], ["admTabBtnFidelidad", "admSecFidelidad", "Club Fidelidad Aceite", 0], ["admTabBtnPush", "admSecNotificaciones", "🔔 Notificaciones", 0], ["admTabBtnLotes", "admSecLotes", "📦 Lotes / Piezas", 1], ["admTabBtnFinanzas", "admSecFinanzas", "📊 Balance y Gráficas", 1], ["admTabBtnInventario", "admSecInventario", "🛠️ Servicios y Config", 1]].map(([id, sec, lbl, m], i) => `<button type="button" class="admin-subtab-btn${i === 0 ? " active" : ""}" id="${id}"${m ? ' data-master-only="true"' : ""} onclick="switchAdminSection('${sec}', this)">${lbl}</button>`).join("")}
    </div>
    <div class="status-msg" id="tallerStatusMsg" style="margin-bottom:10px;"></div>

    <div id="admSecNotificaciones" class="admin-section">
      <div class="grid-2" style="align-items:start;">
        <div class="loyalty-subcard">
          <h3 style="font-size:15px;font-weight:900;margin-bottom:6px;">🔔 Enviar Alerta Push a Clientes Suscritos</h3>
          <p style="font-size:12px;color:var(--muted);margin-bottom:10px;">Envía notificaciones directas al celular o navegador de los clientes que activaron la campana. Gratis e ilimitado.</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-soft btn-sm" onclick="aplicarPlantillaPushAkad('oil')">🛢️ Oil Loyalty 5+1</button>
            <button type="button" class="btn btn-soft btn-sm" onclick="aplicarPlantillaPushAkad('slots')">📅 Open Slots Today</button>
            <button type="button" class="btn btn-soft btn-sm" onclick="aplicarPlantillaPushAkad('mobile')">🚗 Mobile Mechanic</button>
            <button type="button" class="btn btn-soft btn-sm" onclick="aplicarPlantillaPushAkad('promo')">🔧 Maintenance</button>
          </div>
          ${fld("akadPushTitle", "Título de la notificación *", inp("akadPushTitle", "text", 'maxlength="100" value="🛢️ Oil Change Loyalty (5+1 FREE) · AKAD" oninput="actualizarVistaPreviaPushAkad()"'))}
          ${fld("akadPushBody", "Mensaje *", '<textarea id="akadPushBody" rows="3" maxlength="240" oninput="actualizarVistaPreviaPushAkad()">Time for an oil change? Book at AKAD Mobile Mechanics and earn stamps toward your 6th oil change FREE!</textarea>')}
          <div class="field" style="margin-bottom:8px;">
            <label class="check-pill-label" for="akadPushUseImg"><input type="checkbox" id="akadPushUseImg" onchange="toggleImagenPushAkad()" /><span>Incluir imagen en la alerta (opcional)</span></label>
          </div>
          <div id="akadPushImgWrap" style="display:none;">
            ${fld("akadPushImgUrl", "URL de imagen (https://...)", inp("akadPushImgUrl", "url", 'placeholder="https://lh3.googleusercontent.com/d/..." oninput="actualizarVistaPreviaPushAkad()"'))}
          </div>
          <button type="button" class="btn btn-primary" id="btnAkadSendPush" style="width:100%;" onclick="enviarNotificacionPushAkad()">🔔 Enviar notificación ahora</button>
          <div class="status-msg" id="akadPushStatusMsg"></div>
        </div>
        <div class="loyalty-subcard" style="background:#141417;color:#FFF;border-color:rgba(242,101,34,.45);">
          <div style="font-size:11px;font-weight:800;color:#FFB996;text-transform:uppercase;letter-spacing:.6px;margin-bottom:6px;">Vista previa en celular</div>
          <div style="background:#FFF;color:#141417;border-radius:14px;padding:13px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;color:#5E5954;font-weight:700;margin-bottom:5px;"><span>Chrome · AKAD Mobile Mechanics</span><span>now</span></div>
            <div id="akadPushPrevTitle" style="font-size:14px;font-weight:900;line-height:1.3;margin-bottom:4px;">🛢️ Oil Change Loyalty (5+1 FREE) · AKAD</div>
            <div id="akadPushPrevBody" style="font-size:12.5px;color:#5E5954;line-height:1.45;">Time for an oil change? Book at AKAD Mobile Mechanics and earn stamps toward your 6th oil change FREE!</div>
            <img id="akadPushPrevImg" src="" alt="Preview" style="display:none;width:100%;max-height:170px;object-fit:cover;border-radius:10px;margin-top:8px;border:1px solid #E4DDD4;" />
          </div>
          <p style="font-size:11.5px;color:#D6CEC6;margin-top:10px;line-height:1.45;">Al tocar la alerta, el cliente abre directamente el portal de AKAD para agendar o ver su tarjeta de fidelidad.</p>
        </div>
      </div>
    </div>

    <div id="admSecCitas" class="admin-section active">
      <div class="logo-admin-box" id="adminAddCitaBox" style="margin-top:0;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;"><h3 style="font-size:15px;font-weight:800;margin-bottom:0;">➕ Añadir Nueva Cita / Turno Manual</h3><span style="font-size:12px;color:var(--muted);">Registra citas telefónicas o de clientes en el taller</span></div>
        <form id="formAdminCrearCita" onsubmit="crearCitaDesdeAdmin(event)">
          <div class="grid-2">
            ${fld("admCitaNombre", "Nombre del cliente *", inp("admCitaNombre", "text", 'required placeholder="Ej. Luis Martínez"'))}
            ${fld("admCitaTel", "WhatsApp (10 dígitos EE. UU., sin 1) *", inp("admCitaTel", "tel", 'required maxlength="10" placeholder="3219146552" inputmode="numeric" oninput="this.value=sanitizeUs10DigitsValue(this.value)"'))}
            ${fld("admCitaFecha", "Fecha (Lun – Sáb) *", inp("admCitaFecha", "date", 'required onchange="actualizarSelectFranjaAdmin()"'))}
            ${fld("admCitaFranja", "Franja horaria *", '<select id="admCitaFranja" required></select>')}
            ${fld("admCitaModalidad", "Modalidad *", sel("admCitaModalidad", ["En taller", "A domicilio"], 'onchange="toggleAdmCitaDireccion()"'))}
            ${fld("admCitaPago", "Método de pago *", sel("admCitaPago", [["POS", "POS / Tarjeta"], ["PayPal", "PayPal"], ["Cash App", "Cash App"], ["Cash", "Cash (Efectivo)"], ["Mixto", "Mixto (2+ métodos)"]]))}
            ${fld("admCitaVehiculo", "Vehículo", inp("admCitaVehiculo", "text", 'placeholder="Ej. 2018 Ford F-150"'))}
            ${fld("admCitaPlaca", "Placa", inp("admCitaPlaca", "text", 'placeholder="ABC1234"'))}
          </div>
          <div class="field" id="admCitaDirWrap" style="display:none;margin-bottom:8px;"><label for="admCitaDir">Dirección del servicio a domicilio *</label>${inp("admCitaDir", "text", 'placeholder="Calle, número, referencia o ZIP..."')}</div>
          ${fld("admCitaServicios", "Servicios solicitados *", inp("admCitaServicios", "text", 'required placeholder="Ej. Diagnóstico y Escaneo en Taller, Cambio de Aceite"'))}
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;"><button type="submit" class="btn btn-primary btn-sm" id="btnAdmCrearCita">+ Registrar Cita en la Base de Datos</button><span class="status-msg" id="admCitaStatusMsg" style="margin-top:0;"></span></div>
        </form>
      </div>
      <div class="logo-admin-box" id="adminDisponibilidadBox" style="margin-top:0;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;"><div><h3 style="font-size:15px;font-weight:800;margin-bottom:2px;">📅 Disponibilidad del Taller &amp; Clientes sin Cita (Ocupado / Libre)</h3><span style="font-size:12px;color:var(--muted);">Suma clientes que llegan sin cita al local o marca una hora como <b>OCUPADO</b>.</span></div><button class="btn btn-soft btn-sm" type="button" onclick="cargarPanelTaller(true)">🔄 Actualizar</button></div>
        <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:10px;">
          <div class="field" style="margin-bottom:0;min-width:170px;"><label for="admDispFecha">Fecha a gestionar</label>${inp("admDispFecha", "date", 'onchange="renderAdminAvailabilityTable()"')}</div>
          <div id="admCapMasterWrap" data-master-only="true" style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;"><div class="field" style="margin-bottom:0;width:155px;"><label for="admDispMaxClientes">Máx. clientes / hora</label>${inp("admDispMaxClientes", "number", 'min="1" max="50" value="3"')}</div><button class="btn btn-primary btn-sm" type="button" id="btnGuardarMaxCap" onclick="guardarMaxClientesHoraAdmin()">Guardar límite</button></div>
          <span class="status-msg" id="admDispStatusMsg" style="margin-top:0;"></span>
        </div>
        <div class="table-wrap"><table><thead><tr><th>Franja Horaria</th><th>Citas Web</th><th>Sin Cita (Walk-in)</th><th>Total / Cupo</th><th>Estado en Web</th><th>Control Rápido</th></tr></thead><tbody id="adminDisponibilidadBody"></tbody></table></div>
      </div>
      <div class="grid-2" style="margin-top:16px;margin-bottom:12px;">
        ${fld("filtroTaller", "Filtrar órdenes por Código, Cliente, Teléfono, Modelo, Placa o Dirección", inp("filtroTaller", "text", 'placeholder="Placa, teléfono, nombre, dirección o código..." oninput="renderTablaTaller()"'), 0)}
        ${fld("filtroEstatusTaller", "Filtrar por estatus", '<select id="filtroEstatusTaller" onchange="renderTablaTaller()"></select>', 0)}
      </div>
      <div class="table-wrap"><table><thead><tr><th>Orden / Agenda</th><th>Cliente / WhatsApp</th><th>Servicios / Pago / Modalidad</th><th>Modelo / Placa</th><th>Estatus (clic para cambiar)</th><th>Acciones</th></tr></thead><tbody id="tallerBody"></tbody></table></div>
      <div class="editor-box" id="editorOrdenBox">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
          <h3 style="font-size:15px;font-weight:800;">Editando Orden: <span id="editOrdenId"></span></h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="btn btn-soft btn-sm" type="button" onclick="abrirModalDviDesdeOrden(ordenActivaId)">🩺 Inspección DVI</button><button class="btn btn-soft btn-sm" data-master-only="true" type="button" onclick="abrirModalPrefacturaDesdeOrden(ordenActivaId)">📋 Pre-factura</button><button class="btn btn-dark btn-sm" type="button" onclick="abrirModalFactura(ordenActivaId)">🧾 Abrir Factura</button><button class="btn btn-danger btn-sm" id="btnBorrarOrdenEditor" data-master-only="true" type="button" onclick="borrarOrdenPermanente(ordenActivaId)">Borrar permanentemente</button><button class="btn btn-soft btn-sm" type="button" onclick="cerrarEditor()">Cerrar</button></div>
        </div>
        <div class="grid-2">
          ${fld("editTelefono", "Teléfono / WhatsApp del cliente", inp("editTelefono", "text", 'placeholder="+1 3219146552"'), 10)}
          ${fld("editModelo", "Modelo del vehículo", inp("editModelo"), 10)}
          ${fld("editPlaca", "Placa", inp("editPlaca"), 10)}
          ${fld("editEstatus", "Estatus", '<select id="editEstatus" onchange="onEditEstatusChange()"></select>', 10)}
          ${fld("editHora", "Fecha y franja", inp("editHora"), 10)}
          ${fld("editMinutosTrabajo", "⏱️ Duración del trabajo (minutos)", inp("editMinutosTrabajo", "number", 'min="0" step="1" placeholder="Ej. 45"'), 10)}
        </div>
        <div id="masterPricingFields" data-master-only="true" style="background:#FFF;border:1.5px solid var(--accent);border-radius:12px;padding:12px;margin-bottom:12px;">
          <h4 style="font-size:13.5px;font-weight:900;color:var(--accent-dark);margin-bottom:8px;">💵 Cobro Final, Método(s) de Pago Reales e Impuestos (Solo Admin Mayor)</h4>
          <div class="grid-2">
            ${fld("editPrecioFinal", "Monto base / orden ($)", inp("editPrecioFinal", "text", 'placeholder="Ej. 100" oninput="actualizarTotalEditorPreview()"'))}
            ${fld("editMontoExtra", "Servicio extra cobrado ($)", inp("editMontoExtra", "number", 'min="0" step="0.01" placeholder="Ej. 45" oninput="actualizarTotalEditorPreview()"'))}
            ${fld("editCostoRepuestos", "Costo de repuestos / aceite comprados ($)", inp("editCostoRepuestos", "number", 'min="0" step="0.01" placeholder="Ej. 28.50" oninput="actualizarTotalEditorPreview()"'))}
            ${fld("editTaxCobrado", "FL Sales Tax cobrado ($ — 6.5%)", inp("editTaxCobrado", "number", 'min="0" step="0.01" placeholder="Ej. 6.50" oninput="actualizarTotalEditorPreview()"'))}
            ${fld("editCategoriaExtra", "Categoría del servicio extra", sel("editCategoriaExtra", [["", "— Sin extra / Seleccionar —"], "Repuestos / Piezas", "Mano de Obra Extra", "Diagnóstico Especial", "Servicio Móvil / Urgencia", "Fluidos / Aditivos", "Otro Extra"]))}
            ${fld("editDetalleExtra", "Detalle del servicio extra", inp("editDetalleExtra", "text", 'placeholder="Ej. Cambio de sensor O2 adicional"'))}
            ${fld("editMetodoPago", "Método de pago final utilizado", sel("editMetodoPago", PAY_OPTS_5, 'onchange="toggleEditPagoMixtoBox()"'))}
            ${fld("editFechaCobro", "Fecha de cobro (para balance)", inp("editFechaCobro", "date"))}
          </div>
          ${mixtoHtml("editPagoMixtoBox", "mixto", "💳 Desglose de Pago Mixto:", "actualizarTotalEditorPreview", "mixtoSumaInfo")}
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px;"><label class="check-pill-label" for="editPagado"><input type="checkbox" id="editPagado" onchange="onEditPagadoToggle()" /><span>Orden Cobrada / Pagada (incluir en Balance)</span></label><span id="editTotalCobroPreview" style="font-size:13px;font-weight:900;color:#065F46;"></span></div>
        </div>
        <button class="btn btn-primary btn-sm" id="btnGuardarOrden" type="button" onclick="guardarCambiosOrden()">Guardar Cambios de la Orden</button><span class="status-msg" id="editorStatusMsg" style="margin-left:8px;"></span>
        <hr style="margin:14px 0;border:none;border-top:1px solid var(--border);" />
        <h4 style="font-size:13.5px;font-weight:800;margin-bottom:8px;">Observaciones del taller (registro interno)</h4>
        <div class="grid-2">${fld("obsMecanico", "Mecánico (opcional)", inp("obsMecanico"), 6)}${fld("obsTexto", "Nueva observación", inp("obsTexto"), 6)}</div>
        <button class="btn btn-soft btn-sm" id="btnAgregarObs" type="button" onclick="agregarObservacion()">+ Agregar Observación</button>
        <div class="obs-list" id="obsLista"></div>
      </div>
      <div class="history-box" id="historialBox"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="font-size:14.5px;font-weight:800;color:#0F172A;">Historial de Visitas: <span id="historialTitulo"></span></h3><button class="btn btn-soft btn-sm" type="button" onclick="$('historialBox').style.display='none'">Cerrar</button></div><div id="historialContenido" style="font-size:12.5px;color:#1E293B;"></div></div>
    </div>

    <div id="admSecDvi" class="admin-section"><div class="logo-admin-box" style="margin-top:0;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;"><div><h3 style="font-size:16px;font-weight:900;margin-bottom:2px;">🩺 Reportes de Inspección Digital (DVI)</h3><span style="font-size:12px;color:var(--muted);">Inspección tipo semáforo (Verde / Amarillo / Rojo) con fotos, códigos OBD-II y envío por WhatsApp en Español o Inglés.</span></div><button type="button" class="btn btn-primary btn-sm" onclick="abrirModalDvi()">+ Nueva Inspección DVI</button></div>
      ${fld("filtroDviTexto", "Buscar inspección por Cliente, Vehículo, Placa o ID", inp("filtroDviTexto", "text", 'placeholder="Ej. DVI-ORD-1002, Mazda, Carlos..." oninput="renderTablaDviAdmin()"'), 10)}
      <div class="table-wrap"><table><thead><tr><th>Reporte / Fecha</th><th>Cliente / Vehículo</th><th>Semáforo</th><th>Técnico / Idioma</th><th>Acciones</th></tr></thead><tbody id="adminDviBody"></tbody></table></div>
    </div></div>

    <div id="admSecFacturas" class="admin-section"><div class="logo-admin-box" style="margin-top:0;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <div><h3 style="font-size:16px;font-weight:900;margin-bottom:2px;">🧾 Archivo de Facturas en Google Drive</h3><span style="font-size:12px;color:var(--muted);">Crea, edita o anula facturas. Cada PDF se guarda en tu carpeta <b>AKAD_Facturas</b> de Google Drive.</span></div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <label for="admInvStartNum" data-master-only="true" style="font-size:12px;font-weight:800;color:var(--muted);">Iniciar N° Factura en:</label>
          <input type="number" id="admInvStartNum" data-master-only="true" min="1" step="1" class="admin-inline-input" style="width:96px;padding:6px 8px;" placeholder="1001" />
          <button type="button" class="btn btn-soft btn-sm" data-master-only="true" onclick="guardarInicioFacturaAdmin()">Guardar N°</button>
          <button type="button" class="btn btn-soft btn-sm" data-master-only="true" onclick="abrirModalPrefactura(null)">+ Nueva Pre-factura</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="abrirModalFacturaLibre()">+ Nueva Factura Manual</button>
        </div>
      </div>
      <div id="adminPrefacturasWrap" data-master-only="true" style="margin-bottom:14px;">
        <h4 style="font-size:13.5px;font-weight:800;margin-bottom:6px;">📋 Pre-facturas / Presupuestos (pendientes de generar factura)</h4>
        <div class="table-wrap"><table><thead><tr><th>Ref. / Fecha</th><th>Cliente / Vehículo</th><th>Estimado</th><th>Acciones</th></tr></thead><tbody id="adminPrefacturasBody"></tbody></table></div>
      </div>
      <div class="grid-2" style="margin-bottom:10px;">${fld("filtroFacturasTexto", "Buscar por Cliente, N° Factura, Orden o Placa", inp("filtroFacturasTexto", "text", 'placeholder="Ej. 1001, Carlos, ABC123..." oninput="renderTablaFacturasAdmin()"'), 0)}${fld("filtroFacturasFecha", "Filtrar por fecha exacta (opcional)", inp("filtroFacturasFecha", "date", 'onchange="renderTablaFacturasAdmin()"'), 0)}</div>
      <div class="table-wrap"><table><thead><tr><th>Factura / Fecha</th><th>Cliente / Vehículo</th><th>Subtotal / Tax</th><th>Total</th><th>Acciones / Drive</th></tr></thead><tbody id="adminFacturasBody"></tbody></table></div>
    </div></div>

    <div id="admSecFidelidad" class="admin-section"><div class="logo-admin-box" id="adminLoyaltyBox" style="margin-top:0;">
      <div style="margin-bottom:10px;"><h3 style="font-size:15px;font-weight:800;margin-bottom:2px;display:flex;align-items:center;gap:7px;" id="admFidelidadTitle"><span class="oil-engine-slot" data-size="22"></span> Clientes &amp; Check Fidelidad Cambio de Aceite (5 + 6° Gratis)</h3><span style="font-size:12px;color:var(--muted);">Tiquera a nombre del cliente (multi-vehículo) con código único de 12 caracteres.</span></div>
      <form id="formAdminCliente" onsubmit="guardarClienteAdmin(event)" style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;margin-bottom:12px;">
        <input type="hidden" id="admCliId" value="" /><div class="grid-2">${fld("admCliNombre", "Nombre del cliente *", inp("admCliNombre", "text", 'required placeholder="Ej. Carlos Pérez"'))}${fld("admCliTel", "WhatsApp (obligatorio si no hay Placa)", inp("admCliTel", "text", 'placeholder="+1 3219146552"'))}${fld("admCliVehiculo", "Vehículo (opcional)", inp("admCliVehiculo", "text", 'placeholder="Ej. 2020 Toyota Corolla"'))}${fld("admCliPlaca", "Placa de referencia", inp("admCliPlaca", "text", 'placeholder="ABC1234"'))}${fld("admCliSellos", "Sellos iniciales (0 a 6)", inp("admCliSellos", "number", 'min="0" max="6" value="0"'))}<div class="field" style="margin-bottom:8px;display:flex;align-items:flex-end;"><label class="check-pill-label" for="admCliFidelidad" style="width:100%;padding:9px 12px;"><input type="checkbox" id="admCliFidelidad" checked /><span>Activo en Fidelidad Cambio de Aceite</span></label></div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><button type="submit" class="btn btn-primary btn-sm" id="btnGuardarCliAdmin">+ Registrar / Actualizar Cliente</button><button type="button" class="btn btn-soft btn-sm" id="btnCancelarCliAdmin" style="display:none;" onclick="limpiarFormClienteAdmin()">Cancelar</button><span class="status-msg" id="admCliStatusMsg" style="margin-top:0;"></span></div>
      </form>
      ${fld("filtroClientesAdmin", "Buscar cliente por nombre, teléfono, placa, vehículo o código", inp("filtroClientesAdmin", "text", 'placeholder="Buscar cliente..." oninput="renderTablaClientesAdmin()"'), 10)}
      <div class="table-wrap"><table><thead><tr><th>Cliente / Código AKAD</th><th>Check Fidelidad Aceite</th><th>Sellos (1–5 + 6° Gratis)</th><th>Tarjeta .JPG / WhatsApp</th></tr></thead><tbody id="adminClientesBody"></tbody></table></div>
    </div></div>

    <div id="admSecLotes" class="admin-section" data-master-only="true"><div class="logo-admin-box" style="margin-top:0;">
      <h3 style="font-size:16px;font-weight:900;margin-bottom:4px;">📦 Registro de Lotes, Piezas e Insumos (Gastos Operativos)</h3>
      <p style="font-size:12px;color:var(--muted);margin-bottom:12px;">Registra compras a cualquier proveedor, inventario propio o implemento cruzado. Se descuenta automáticamente como <b>Gasto Operativo</b> en el Balance.</p>
      <form id="formAdminLote" onsubmit="guardarLoteInventarioAdmin(event)" style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;margin-bottom:14px;">
        <div class="grid-2">
          ${fld("loteFecha", "Fecha de compra *", inp("loteFecha", "date", "required"))}${fld("loteProducto", "Producto / Pieza / Aceite *", inp("loteProducto", "text", 'required placeholder="Ej. Control Arms Nissan Rogue 2014"'))}
          ${fld("loteRef", "N° Factura Proveedor / Lote / SKU", inp("loteRef", "text", 'placeholder="Ej. INV-4427-376977"'))}${fld("loteCantidad", "Cantidad (unidades) *", inp("loteCantidad", "number", 'min="1" step="1" value="1" required'))}
          ${fld("loteCostoTotal", "Costo Total Pagado ($) *", inp("loteCostoTotal", "number", 'min="0.01" step="0.01" required placeholder="Ej. 135.05"'))}${fld("loteProveedor", "Proveedor / Tienda (cualquiera)", inp("loteProveedor", "text", 'placeholder="Ej. AutoZone / O\'Reilly / Amazon / Stock"'))}
          ${fld("loteMetodoPago", "Pagado con *", sel("loteMetodoPago", PAY_OPTS_4))}${fld("loteNotas", "Destino / Observaciones (Orden o Inventario)", inp("loteNotas", "text", 'placeholder="Ej. ORD-1002 / Stock Inventario / Implemento cruzado"'))}
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;"><button type="submit" class="btn btn-primary btn-sm" id="btnGuardarLote">+ Registrar Lote y Cargar Gasto Operativo</button><span class="status-msg" id="loteStatusMsg" style="margin-top:0;"></span></div>
      </form>
      ${fld("filtroLotesAdmin", "Buscar en inventario de lotes", inp("filtroLotesAdmin", "text", 'placeholder="Producto, lote, proveedor, orden o fecha..." oninput="renderTablaLotesAdmin()"'), 10)}
      <div class="table-wrap"><table><thead><tr><th>Fecha / Lote</th><th>Producto / Proveedor</th><th>Cant. / Costo Unit.</th><th>Costo Total / Cuenta</th><th></th></tr></thead><tbody id="adminLotesBody"></tbody></table></div>
    </div></div>

    <div id="admSecFinanzas" class="admin-section" data-master-only="true"><div class="logo-admin-box" style="margin-top:0;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <div><h3 style="font-size:16px;font-weight:900;margin-bottom:2px;">📊 Balance General, Rentabilidad, Impuestos FL y Gráficas</h3><span style="font-size:12px;color:var(--muted);">Ventas, desglose real de pagos (sencillo y mixto), lotes/gastos operativos, FL Sales Tax (6.5%) y rentabilidad.</span></div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><select id="finPeriodoFiltro" aria-label="Periodo financiero" class="admin-inline-input" style="width:auto;" onchange="renderFinanzasPanel()">${optsHtml([["day", "Día seleccionado"], ["week", "Últimos 7 días"], ["month", "Mes del filtro"], ["all", "Histórico completo"]], "month")}</select><input type="date" id="finFechaFiltro" aria-label="Fecha filtro financiero" class="admin-inline-input" style="width:auto;" onchange="renderFinanzasPanel()" /><button type="button" class="btn btn-soft btn-sm" onclick="seleccionarHoyFinanzas()">Hoy</button><button type="button" class="btn btn-primary btn-sm" onclick="cargarPanelTaller()">🔄 Actualizar</button></div>
      </div>
      <div class="finance-kpi-grid" id="finKpiGrid"></div>
      <div class="charts-grid">${[["chartServiciosTop", "🏆 Servicios Más Vendidos (Cantidad y Ventas $)"], ["chartRentabilidadSrv", "📈 Rentabilidad Neta vs. Costo por Servicio ($)"], ["chartTiemposSrv", "⏱️ Tiempo Promedio por Servicio (Minutos)"], ["chartMetodosPago", "💳 Distribución por Método de Pago ($)"]].map(([id, t]) => `<div class="chart-card"><h4>${t}</h4><div class="chart-wrap"><canvas id="${id}"></canvas></div></div>`).join("")}</div>
      <div class="grid-2" style="margin-bottom:14px;">
        <div style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;"><h4 style="font-size:13.5px;font-weight:800;margin-bottom:8px;">⚡ Servicios Extras Cobrados por Categoría</h4><div class="table-wrap"><table><thead><tr><th>Categoría</th><th>Cant.</th><th>Total ($)</th></tr></thead><tbody id="finExtrasCatBody"></tbody></table></div></div>
        <div style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;"><h4 style="font-size:13.5px;font-weight:800;margin-bottom:8px;">🏦 Desglose de Cuentas por Método de Pago</h4><div class="table-wrap"><table><thead><tr><th>Cuenta</th><th>Ingresos</th><th>Gastos</th><th>Cruces</th><th>Saldo Neto</th></tr></thead><tbody id="finCuentasBody"></tbody></table></div></div>
      </div>
      <div class="grid-2">
        <div style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;">
          <h4 style="font-size:14px;font-weight:800;margin-bottom:8px;">🧾 Registrar Gasto Operativo / Compra</h4>
          <form id="formAdminGasto" onsubmit="guardarGastoAdmin(event)"><div class="grid-2">${fld("gastoFecha", "Fecha *", inp("gastoFecha", "date", "required"))}${fld("gastoMonto", "Monto ($) *", inp("gastoMonto", "number", 'min="0.01" step="0.01" required placeholder="Ej. 35.00"'))}${fld("gastoCategoria", "Categoría *", sel("gastoCategoria", ["Repuestos / Piezas", "Insumos de Taller", "Combustible / Traslado", "Herramientas", "Pago Técnico / Ayudante", "Impuestos / Licencias", "Otros Gastos"]))}${fld("gastoMetodo", "Pagado con *", sel("gastoMetodo", PAY_OPTS_4))}</div>${fld("gastoConcepto", "Concepto / Detalle *", inp("gastoConcepto", "text", 'required placeholder="Ej. Filtro de aceite + limpiador de frenos"'))}<button type="submit" class="btn btn-primary btn-sm" id="btnGuardarGasto">+ Registrar Gasto</button><span class="status-msg" id="gastoStatusMsg" style="margin-left:8px;"></span></form>
          <div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>Detalle</th><th>Cuenta</th><th>Monto</th><th></th></tr></thead><tbody id="finGastosBody"></tbody></table></div>
        </div>
        <div style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;">
          <h4 style="font-size:14px;font-weight:800;margin-bottom:8px;">🔁 Cruce de Dinero (Efectivo → Depósito Cash App)</h4>
          <form id="formAdminCruce" onsubmit="guardarCruceAdmin(event)"><div class="grid-2">${fld("cruceFecha", "Fecha *", inp("cruceFecha", "date", "required"))}${fld("cruceMonto", "Monto ($) *", inp("cruceMonto", "number", 'min="0.01" step="0.01" required placeholder="Ej. 150.00"'))}${fld("cruceOrigen", "Sale de *", `<select id="cruceOrigen">${optsHtml(PAY_OPTS_4, "Cash")}</select>`)}${fld("cruceDestino", "Entra a *", `<select id="cruceDestino">${optsHtml(PAY_OPTS_4, "Cash App")}</select>`)}</div>${fld("cruceNota", "Nota / Referencia", inp("cruceNota", "text", 'placeholder="Ej. Depósito de efectivo del día a Cash App"'))}<button type="submit" class="btn btn-dark btn-sm" id="btnGuardarCruce">+ Registrar Cruce</button><span class="status-msg" id="cruceStatusMsg" style="margin-left:8px;"></span></form>
          <div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>Movimiento</th><th>Monto</th><th></th></tr></thead><tbody id="finCrucesBody"></tbody></table></div>
        </div>
      </div>
    </div></div>

    <div id="admSecInventario" class="admin-section" data-master-only="true">
      <div class="logo-admin-box" style="margin-top:0;"><h3 style="font-size:14.5px;font-weight:800;margin-bottom:6px;">🔑 Claves de Acceso de Administradores (Bóveda Segura)</h3><div class="grid-2">${fld("cfgPinStaff", "Nuevo PIN Rango Citas (Operador)", inp("cfgPinStaff", "password", 'placeholder="Nuevo PIN Operador..." autocomplete="new-password"'))}${fld("cfgPinMaster", "Nuevo PIN Admin Mayor (Acceso Total)", inp("cfgPinMaster", "password", 'placeholder="Nuevo PIN Admin Mayor..." autocomplete="new-password"'))}</div><button class="btn btn-dark btn-sm" type="button" onclick="guardarPinesAdmin()">Guardar PINs en Bóveda</button><span class="status-msg" id="pinConfigStatusMsg" style="margin-left:8px;"></span></div>
      <div class="logo-admin-box"><h3 style="font-size:14.5px;font-weight:800;margin-bottom:8px;">Correo Oficial de AKAD</h3><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><input class="admin-inline-input" type="email" id="akadEmailInput" aria-label="Correo oficial de AKAD" placeholder="akadmechanics@gmail.com" style="max-width:320px;" /><button class="btn btn-primary btn-sm" type="button" onclick="guardarCorreoAkad()">Guardar correo</button><span class="status-msg" id="emailStatusMsg" style="margin-top:0;"></span></div></div>
      <div class="logo-admin-box"><h3 style="font-size:14.5px;font-weight:800;margin-bottom:8px;">Adjuntar Logo de Marca (Admin)</h3><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><input type="file" id="adminLogoFile" aria-label="Adjuntar logo de marca" accept="image/*" style="max-width:280px;" onchange="subirLogoAdmin(event)" /><button class="btn btn-soft btn-sm" type="button" onclick="resetearLogoAdmin()">Restaurar logo por defecto</button><span class="status-msg" id="logoStatusMsg" style="margin-top:0;"></span></div></div>
      <div class="logo-admin-box"><h3 style="font-size:14.5px;font-weight:800;margin-bottom:4px;display:flex;align-items:center;gap:7px;"><span class="oil-engine-slot" data-size="20"></span> Logo de Tickera Cambio de Aceite (Fidelidad)</h3><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><input type="file" id="adminLoyaltyLogoFile" aria-label="Adjuntar logo de tickera" accept="image/*" style="max-width:280px;" onchange="subirLoyaltyLogoAdmin(event)" /><button class="btn btn-soft btn-sm" type="button" onclick="resetearLoyaltyLogoAdmin()">Usar lámpara naranja + motor</button><span class="status-msg" id="loyaltyLogoStatusMsg" style="margin-top:0;"></span></div></div>
      <div class="logo-admin-box" id="adminServiciosBox">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;"><h3 style="font-size:14.5px;font-weight:800;margin-bottom:0;" id="srvFormHeading">Crear o Editar Servicio / Foto HD en Catálogo</h3><div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="btn btn-primary btn-sm" id="btnSyncFotosDrive" type="button" onclick="sincronizarFotosADrive()">📁 Sincronizar Fotos a Drive</button><button class="btn btn-dark btn-sm" id="btnSubirCatalogoPendiente" type="button" onclick="sincronizarCatalogoLocalANube()">☁️ Subir catálogo pendiente</button><button class="btn btn-soft btn-sm" id="btnCancelarEdicionSrv" type="button" style="display:none;" onclick="cancelarEdicionServicio()">Cancelar edición</button></div></div>
        <form id="formServicioAdmin" onsubmit="guardarServicioAdmin(event)">
          <input type="hidden" id="srvEditId" value="" /><input type="hidden" id="srvImageData" value="" /><input type="hidden" id="srvImagePos" value="50% 50%" />
          <div class="grid-2">${fld("srvEmoji", "Emoji del servicio *", inp("srvEmoji", "text", 'value="🔧" maxlength="8" required'), 10)}${fld("srvPrice", "Precio fijo opcional (vacío = precio variado)", inp("srvPrice", "number", 'min="0" step="1" placeholder="Ej. 75"'), 10)}${fld("srvImageFile", "Adjuntar foto en HD (WebP en Drive)", inp("srvImageFile", "file", 'accept="image/*" onchange="subirFotoServicioAdmin(event)"'), 10)}${fld("srvImageUrl", "O pegar URL / ruta de foto HD", inp("srvImageUrl", "text", 'placeholder="https://... o assets/..." oninput="onSrvImageUrlChange()"'), 10)}${fld("srvEnTitle", "Título (EN) *", inp("srvEnTitle", "text", "required"), 10)}${fld("srvEsTitle", "Título (ES) *", inp("srvEsTitle", "text", "required"), 10)}${fld("srvEnDesc", "Descripción (EN) *", '<textarea id="srvEnDesc" rows="3" required></textarea>', 10)}${fld("srvEsDesc", "Descripción (ES) *", '<textarea id="srvEsDesc" rows="3" required></textarea>', 10)}</div>
          <div class="cover-preview-wrap" id="srvCoverPreviewWrap"><div class="crop-stage" id="srvCropStage"><img id="srvCoverPreviewImg" alt="Vista previa" style="object-position:50% 50%;" /><div class="crop-grid"></div></div><div style="flex:1;min-width:210px;font-size:12.5px;"><b>Encuadre de tarjeta (arrastra la cuadrícula)</b><div class="crop-sliders"><div><label for="srvCropX">Horizontal: <span id="cropXVal">50%</span></label><input type="range" id="srvCropX" min="0" max="100" value="50" oninput="actualizarEncuadreDesdeSliders()" /></div><div><label for="srvCropY">Vertical: <span id="cropYVal">50%</span></label><input type="range" id="srvCropY" min="0" max="100" value="50" oninput="actualizarEncuadreDesdeSliders()" /></div></div><button type="button" class="btn btn-soft btn-sm" style="margin-top:8px;" onclick="quitarFotoPortadaAdmin()">Quitar foto</button></div></div>
          <div class="field"><label for="srvMobileDelivery" style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;color:var(--ink);"><input type="checkbox" id="srvMobileDelivery" style="width:auto;" /><span>Servicio a domicilio / móvil</span></label></div>
          <button class="btn btn-primary btn-sm" id="btnGuardarServicio" type="submit">+ Crear Servicio</button><span class="status-msg" id="srvAdminStatusMsg" style="margin-left:8px;"></span>
        </form>
        <div class="srv-admin-list" id="adminServicesList"></div>
      </div>
    </div>
  </div>
</div></section>`;

const INVOICE_MODAL_HTML = `<div class="modal-backdrop" id="invoiceModalBackdrop" onclick="if(event.target===this)cerrarModalFactura()"><div class="modal-card modal-card-invoice" role="dialog" aria-modal="true" aria-labelledby="invModalTitle"><div class="modal-content">
  <div class="modal-header">
    <div><div class="modal-title" id="invModalTitle">🧾 Factura / Invoice — Florida (§ 559.911)</div><div style="font-size:11.5px;color:var(--muted);margin-top:2px;">Invoice #: <b id="invNumberLabel">1001</b> · Tax automático (6.5% con repuestos / 0% solo mano de obra)</div></div>
    <div class="akad-modal-toolbar">
      <select id="invEstatus" aria-label="Estatus de factura" style="padding:5px 7px;border-radius:9px;border:1.5px solid var(--border);font-size:11.5px;font-weight:800;cursor:pointer;" onchange="recalcularTotalesFactura()"><option value="PAGADA">✓ PAGADA</option><option value="PENDIENTE">⏳ PENDIENTE</option><option value="ANULADA">✕ ANULADA</option></select>
      <select id="invLangSelect" aria-label="Idioma de factura" style="padding:5px 7px;border-radius:9px;border:1.5px solid var(--border);font-size:11.5px;font-weight:800;cursor:pointer;" onchange="setAdminDocLang(this.value)"><option value="es" selected>🇪🇸 ES</option><option value="en">🇺🇸 EN</option></select>
      <button type="button" class="akad-doc-action-btn" id="btnTraducirInv" onclick="traducirFacturaActual()" title="Traducir textos al idioma seleccionado">🌐 Traducir</button>
      <button type="button" class="akad-doc-action-btn wa" onclick="enviarFacturaWhatsApp()">💬 WhatsApp</button>
      <button type="button" class="akad-doc-action-btn" onclick="imprimirFacturaPDF()">🖨️ PDF</button>
      <button type="button" class="btn btn-primary btn-sm" id="btnGuardarFacturaOrden" onclick="guardarFacturaEnOrden()">☁️ Guardar Drive</button>
      <button type="button" class="akad-doc-action-btn" id="btnVolverAPrefactura" style="display:none;" onclick="volverAPrefacturaDesdeFactura()">← Pre-factura</button>
      <button type="button" class="akad-btn-back" onclick="cerrarModalFactura()">← Menú</button>
    </div>
  </div>
  <div class="akad-inv-layout">
    <div>
      <div class="grid-2" style="gap:8px;">
        ${fld("invFecha", "Fecha de emisión *", inp("invFecha", "date", 'oninput="recalcularTotalesFactura()"'), 6)}${fld("invTaxMode", "Modo de impuesto", sel("invTaxMode", [["exclusive", "Tax aparte (+6.5%)"], ["inclusive", "Tax incluido (precio cerrado)"]], 'onchange="recalcularTotalesFactura()"'), 6)}
        ${fld("invClienteNombre", "Nombre del cliente (editable)", inp("invClienteNombre", "text", 'placeholder="Ej. Tere M." oninput="recalcularTotalesFactura()"'), 6)}${fld("invClienteTel", "Teléfono / WhatsApp", inp("invClienteTel", "text", 'placeholder="+1 321..." oninput="recalcularTotalesFactura()"'), 6)}
        ${fld("invVehiculo", "Vehículo (Año / Marca / Modelo)", inp("invVehiculo", "text", 'placeholder="Ej. 2014 Nissan Rogue" oninput="recalcularTotalesFactura()"'), 6)}${fld("invPlaca", "Placa", inp("invPlaca", "text", 'placeholder="ABC1234" oninput="recalcularTotalesFactura()"'), 6)}
        ${fld("invMillaje", "Odómetro / Millaje", inp("invMillaje", "text", 'placeholder="Ej. 112,450 mi" oninput="recalcularTotalesFactura()"'), 6)}${fld("invClienteDir", "Dirección del cliente (opcional)", inp("invClienteDir", "text", 'placeholder="Calle, ciudad, ZIP..." oninput="recalcularTotalesFactura()"'), 6)}
      </div>
      <div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;padding:8px 10px;margin:6px 0 8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><select id="invCatalogSelect" class="admin-inline-input" style="flex:1;min-width:190px;padding:6px 8px;font-size:12px;"></select><button type="button" class="btn btn-dark btn-sm" onclick="agregarServicioCatalogoAFactura()">+ Agregar del catálogo</button><button type="button" class="btn btn-soft btn-sm" onclick="agregarLineaFactura('', 'part', '', 1, 0)">+ Línea manual</button></div>
      <div id="invLinesContainer"></div>
      <div class="grid-2" style="gap:8px;margin-top:8px;">${fld("invShopFee", "Shop Supplies / Waste Fee ($)", inp("invShopFee", "number", 'min="0" step="0.01" value="0" oninput="recalcularTotalesFactura()"'), 6)}${fld("invMetodoPago", "Método de pago", sel("invMetodoPago", PAY_OPTS_5, 'onchange="toggleInvPagoMixtoBox()"'), 6)}</div>
      <div style="background:#F8FAFC;border:1.5px solid #CBD5E1;border-radius:10px;padding:8px 10px;margin:6px 0 8px;">
        <label class="check-pill-label" for="invTaxExempt" style="background:transparent;border:none;padding:0;">
          <input type="checkbox" id="invTaxExempt" onchange="toggleInvTaxExempt()" />
          <span>Exonerar Sales Tax (0% — Cliente con certificado de exención / reventa)</span>
        </label>
        <div id="invTaxExemptRefWrap" style="display:none;margin-top:6px;">
          <input type="text" id="invTaxExemptRef" placeholder="N° de certificado o motivo (ej. Resale Cert #...)" oninput="recalcularTotalesFactura()" style="width:100%;padding:6px 8px;border-radius:8px;border:1px solid var(--border);font-size:12px;" />
        </div>
      </div>
      ${mixtoHtml("invPagoMixtoBox", "invMixto", "💳 Cantidad por cada método (Pago Mixto):", "recalcularTotalesFactura", "invMixtoSumaInfo")}
      ${fld("invGarantia", "Garantía (visible en factura)", inp("invGarantia", "text", 'value="La garantía aplicable se especificará por escrito en esta factura acorde al servicio y repuestos suministrados por AKAD." oninput="recalcularTotalesFactura()"'), 6)}
      ${fld("invNotas", "Observaciones adicionales (opcional)", inp("invNotas", "text", 'placeholder="Notas técnicas o recomendaciones..." oninput="recalcularTotalesFactura()"'), 6)}
      ${fld("invCostoInterno", "🔒 Costo interno de repuestos ($ — NO sale en el PDF)", inp("invCostoInterno", "number", 'min="0" step="0.01" value="0" oninput="recalcularTotalesFactura()"'), 4)}
      <div class="akad-inv-profit-box" id="invProfitBox"></div>
    </div>
    <div class="akad-inv-sheet" id="invPreviewSheet"></div>
  </div>
</div></div></div>`;

const DVI_MODAL_HTML = `<div class="modal-backdrop" id="dviModalBackdrop" onclick="if(event.target===this)cerrarModalDvi()"><div class="modal-card modal-card-invoice" role="dialog" aria-modal="true" aria-labelledby="dviModalTitle"><div class="modal-content">
  <div class="modal-header">
    <div><div class="modal-title" id="dviModalTitle">🩺 Reporte de Inspección Digital (DVI)</div><div style="font-size:11.5px;color:var(--muted);margin-top:2px;">ID: <b id="dviIdLabel">DVI-0000</b> · Semáforo, fotos WebP y envío por WhatsApp</div></div>
    <div class="akad-modal-toolbar">
      <select id="dviIdioma" aria-label="Idioma del reporte" style="padding:6px 9px;border-radius:9px;border:1.5px solid var(--border);font-size:12px;font-weight:800;" onchange="setAdminDocLang(this.value)"><option value="es">🇪🇸 Español</option><option value="en">🇺🇸 English</option></select>
      <button type="button" class="akad-doc-action-btn" id="btnTraducirDvi" onclick="traducirDviActual()" title="Traducir hallazgos y recomendación">🌐 Traducir</button>
      <button type="button" class="akad-doc-action-btn" id="btnAbrirPrefacturaDvi" data-master-only="true" onclick="abrirPrefacturaDesdeDvi()">📋 Pre-factura</button>
      <button type="button" class="akad-doc-action-btn wa" onclick="enviarDviWhatsApp()">💬 WhatsApp</button>
      <button type="button" class="akad-doc-action-btn" onclick="imprimirDviPDF()">🖨️ PDF</button>
      <button type="button" class="btn btn-primary btn-sm" id="btnGuardarDvi" onclick="guardarDviAdmin()">☁️ Guardar Drive</button>
      <button type="button" class="akad-btn-back" onclick="cerrarModalDvi()">← Menú</button>
    </div>
  </div>
  <div class="akad-inv-layout">
    <div>
      <div class="grid-2" style="gap:8px;">
        ${fld("dviFecha", "Fecha *", inp("dviFecha", "date", 'oninput="renderDviPreview()"'), 6)}${fld("dviTecnico", "Técnico / Quien inspecciona *", inp("dviTecnico", "text", 'placeholder="Ej. Lead Mechanic AKAD" oninput="renderDviPreview()"'), 6)}
        ${fld("dviClienteNombre", "Cliente", inp("dviClienteNombre", "text", 'placeholder="Nombre del cliente" oninput="renderDviPreview()"'), 6)}${fld("dviClienteTel", "WhatsApp", inp("dviClienteTel", "text", 'placeholder="+1 321..." oninput="renderDviPreview()"'), 6)}
        ${fld("dviVehiculo", "Vehículo (Año / Marca / Modelo)", inp("dviVehiculo", "text", 'placeholder="Ej. 2022 Mazda CX-5" oninput="renderDviPreview()"'), 6)}${fld("dviPlaca", "Placa", inp("dviPlaca", "text", 'placeholder="ABC1234" oninput="renderDviPreview()"'), 6)}
        ${fld("dviMillaje", "Odómetro / Millaje", inp("dviMillaje", "text", 'placeholder="Ej. 42,500 mi" oninput="renderDviPreview()"'), 6)}${fld("dviObdCodes", "Códigos de Escáner OBD-II (opcional)", inp("dviObdCodes", "text", 'placeholder="Ej. P0300, P0420, C1103" oninput="renderDviPreview()"'), 6)}
      </div>
      <div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;padding:8px 10px;margin:8px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><select id="dviPresetSelect" class="admin-inline-input" style="flex:1;min-width:170px;padding:6px 8px;font-size:12px;"></select><button type="button" class="btn btn-dark btn-sm" onclick="agregarPuntoDviDesdePreset()">+ Añadir punto</button><select id="dviCatalogSelect" class="admin-inline-input" style="flex:1;min-width:170px;padding:6px 8px;font-size:12px;"></select><button type="button" class="btn btn-soft btn-sm" onclick="agregarPuntoDviDesdeCatalogo()">+ Servicio AKAD</button><button type="button" class="btn btn-soft btn-sm" onclick="agregarPuntoDvi('', '', 'ok', '', [])">+ Punto libre</button></div>
      <div id="dviItemsEditor"></div>
      <div class="field" style="margin-top:8px;"><label for="dviRecomendacion">Observación / Recomendación final del técnico</label><textarea id="dviRecomendacion" rows="3" placeholder="Recomendaciones generales, prioridad de reparación o notas..." oninput="renderDviPreview()"></textarea></div>
    </div>
    <div class="akad-inv-sheet" id="dviPreviewSheet"></div>
  </div>
</div></div></div>`;

const PREFACTURA_MODAL_HTML = `<div class="modal-backdrop" id="prefacturaModalBackdrop" onclick="if(event.target===this)cerrarModalPrefactura()"><div class="modal-card modal-card-invoice" role="dialog" aria-modal="true"><div class="modal-content">
  <div class="modal-header">
    <div><div class="modal-title">📋 Presupuesto / Pre-factura Manual</div><div style="font-size:11.5px;color:var(--muted);margin-top:2px;">Sin número de factura ni sello de pagado · Tax estimado (6.5% con repuestos / 0% solo mano de obra)</div></div>
    <div class="akad-modal-toolbar">
      <select id="preLangSelect" aria-label="Idioma de pre-factura" style="padding:5px 7px;border-radius:9px;border:1.5px solid var(--border);font-size:11.5px;font-weight:800;cursor:pointer;" onchange="setAdminDocLang(this.value)"><option value="es" selected>🇪🇸 ES</option><option value="en">🇺🇸 EN</option></select>
      <button type="button" class="akad-doc-action-btn" id="btnTraducirPre" onclick="traducirPrefacturaActual()" title="Traducir conceptos y notas">🌐 Traducir</button>
      <button type="button" class="akad-doc-action-btn" onclick="imprimirPrefacturaPDF()">🖨️ PDF</button>
      <button type="button" class="akad-doc-action-btn" onclick="guardarPrefacturaLocal()">💾 Guardar</button>
      <button type="button" class="akad-doc-action-btn wa" onclick="enviarPrefacturaWhatsApp()">💬 WhatsApp</button>
      <button type="button" class="btn btn-primary btn-sm" id="btnGenerarFacturaDesdePre" data-master-only="true" onclick="convertirPrefacturaAFactura()">🧾 Generar Factura</button>
      <button type="button" class="akad-btn-back" onclick="cerrarModalPrefactura()">← Menú</button>
    </div>
  </div>
  <div class="akad-inv-layout">
    <div>
      <div class="grid-2" style="gap:8px;">
        ${fld("preFecha", "Fecha *", inp("preFecha", "date", 'oninput="renderPrefacturaPreview()"'), 6)}
        ${fld("preTaxExempt", "Exención de impuesto", sel("preTaxExempt", [["no", "Aplicar regla FL (6.5% piezas)"], ["yes", "Exento de tax (0%)"]], 'onchange="renderPrefacturaPreview()"'), 6)}
        ${fld("preCliente", "Cliente", inp("preCliente", "text", 'oninput="renderPrefacturaPreview()"'), 6)}
        ${fld("preTel", "Teléfono / WhatsApp", inp("preTel", "text", 'oninput="renderPrefacturaPreview()"'), 6)}
        ${fld("preVehiculo", "Vehículo", inp("preVehiculo", "text", 'oninput="renderPrefacturaPreview()"'), 6)}
        ${fld("prePlaca", "Placa", inp("prePlaca", "text", 'oninput="renderPrefacturaPreview()"'), 6)}
        ${fld("preExtraDiag", "Diagnóstico / extra inicial ($)", inp("preExtraDiag", "number", 'min="0" step="0.01" value="0" oninput="renderPrefacturaPreview()"'), 6)}
        ${fld("preSubidaEst", "Subida / ajuste de presupuesto ($)", inp("preSubidaEst", "number", 'min="0" step="0.01" value="0" oninput="renderPrefacturaPreview()"'), 6)}
      </div>
      <div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;padding:8px 10px;margin:8px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <select id="preCatalogSelect" class="admin-inline-input" style="flex:1;min-width:190px;padding:6px 8px;font-size:12px;"></select>
        <button type="button" class="btn btn-dark btn-sm" onclick="agregarServicioCatalogoAPrefactura()">+ Agregar del catálogo</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="agregarLineaPrefactura('Atención personalizada', 'labor', 1, 0)">+ Atención personalizada</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="agregarLineaPrefactura('', 'part', 1, 0)">+ Línea pieza</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="limpiarLineasPrefactura()">🧹 Limpiar</button>
      </div>
      <div id="preLinesBox"></div>
      ${fld("preNotas", "Observaciones / Diagnóstico previo", inp("preNotas", "text", 'oninput="renderPrefacturaPreview()"'), 6)}
    </div>
    <div class="akad-inv-sheet" id="prePreviewSheet"></div>
  </div>
</div></div></div>`;

function montarDomAdmin() {
  if (!$("akadAdminExtraStyles")) document.head.appendChild(Object.assign(document.createElement("style"), { id: "akadAdminExtraStyles", textContent: ADMIN_EXTRA_CSS }));
  if (!$("tabTaller")) document.querySelector("main")?.insertAdjacentHTML("beforeend", ADMIN_PANEL_HTML);
  if (!$("invoiceModalBackdrop")) document.body.insertAdjacentHTML("beforeend", INVOICE_MODAL_HTML);
  if (!$("dviModalBackdrop")) document.body.insertAdjacentHTML("beforeend", DVI_MODAL_HTML);
  if (!$("prefacturaModalBackdrop")) document.body.insertAdjacentHTML("beforeend", PREFACTURA_MODAL_HTML);
  renderStaticOilEngineSlots();
  if ($("admTabBtnFidelidad")) $("admTabBtnFidelidad").innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${getLoyaltyEmblemHtml(17)}<span>Club Fidelidad Aceite</span></span>`;
  if (!window.__AKAD_UPPERCASE_BOUND__) {
    window.__AKAD_UPPERCASE_BOUND__ = true;
    document.addEventListener("input", e => {
      const el = e.target;
      if (!el?.closest("#tabTaller, #invoiceModalBackdrop, #dviModalBackdrop, #prefacturaModalBackdrop")) return;
      if (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && (el.type === "text" || el.type === "search"))) {
        const s = el.selectionStart, n = el.selectionEnd, up = el.value.toUpperCase();
        if (el.value !== up) { el.value = up; try { el.setSelectionRange(s, n); } catch (_) {} }
      }
    });
  }
}

// ==================== SESIÓN, ROLES Y CARGA DEL PANEL ====================
window._abrirAccesoAdminReal = function () {
  montarDomAdmin(); switchTab("tabTaller");
  if ($("filtroEstatusTaller") && !$("filtroEstatusTaller").options.length) $("filtroEstatusTaller").innerHTML = `<option value="">Todos los estatus</option>${optsHtml(STATUS_KEYS)}`;
  if ($("editEstatus") && !$("editEstatus").options.length) $("editEstatus").innerHTML = optsHtml(STATUS_KEYS);
  const hoy = formatIsoDate(new Date());
  ["admCitaFecha", "admDispFecha", "loteFecha", "finFechaFiltro", "gastoFecha", "cruceFecha"].forEach(id => { if ($(id) && !$(id).value) $(id).value = hoy; });
  if ($("admInvStartNum") && !$("admInvStartNum").value) $("admInvStartNum").value = localStorage.getItem("akad_inv_start_num") || "1001";
  actualizarSelectFranjaAdmin(); initCropDrag();
  const logged = Boolean(currentAdminPin && currentAdminRole);
  $("adminLoginBox").style.display = logged ? "none" : "block"; $("tallerWorkspace").style.display = logged ? "block" : "none";
  if (logged) { aplicarPermisosRolAdmin(); cargarPanelTaller(true); } else $("adminPinInput")?.focus();
};

function aplicarPermisosRolAdmin() {
  const m = isMasterAdmin(), s = canUseFactura(), l = canUseLoyalty(), b = $("adminRoleBadge");
  if (b) { b.className = "admin-role-pill " + (m ? "master" : "staff"); b.textContent = m ? "👑 Admin Mayor (Acceso Total)" : "📋 Rango Citas (Operador)"; }
  document.querySelectorAll("[data-master-only='true']").forEach(el => { el.style.display = m ? "" : "none"; });
  if ($("admTabBtnFacturas")) $("admTabBtnFacturas").style.display = s ? "" : "none";
  if ($("admTabBtnFidelidad")) $("admTabBtnFidelidad").style.display = l ? "" : "none";
  if (!m && !["admSecCitas", "admSecDvi", "admSecFacturas", "admSecFidelidad"].includes(activeAdminSection)) switchAdminSection("admSecCitas", $("admTabBtnCitas"));
}

async function iniciarSesionAdmin(ev) {
  ev.preventDefault();
  const pin = ($("adminPinInput")?.value || "").trim(); if (!pin) return;
  await runAdminAction({
    btnId: "btnLoginAdmin", statusId: "adminLoginMsg", payload: { action: "adminList", pin, lite: "1" },
    loadingMsg: "Entrando y cargando citas...", okMsg: "", errFallback: "Clave incorrecta.",
    onOk: r => {
      if (!r.role) throw new Error("Clave incorrecta.");
      currentAdminPin = pin; currentAdminRole = r.role;
      if (r.adminToken) { currentAdminToken = r.adminToken; try { sessionStorage.setItem("akad_admin_token_v1", currentAdminToken); } catch (_) {} }
      $("adminPinInput").value = "";
      $("adminLoginBox").style.display = "none"; $("tallerWorkspace").style.display = "block";
      aplicarPermisosRolAdmin(); $("gasOutdatedBanner")?.classList.toggle("show", r.version !== EXPECTED_GAS_VERSION);
      ordenesAdmin = r.orders || []; if (r.availability) applyAvailabilityData(r.availability);
      renderTablaTaller(); renderAdminAvailabilityTable(); setTimeout(() => cargarPanelTaller(false), 150);
    }
  });
}

function cerrarSesionAdmin() {
  const tok = currentAdminToken;
  currentAdminPin = currentAdminRole = currentAdminToken = "";
  try { sessionStorage.removeItem("akad_admin_token_v1"); } catch (_) {}
  if (tok) postApi({ action: "logoutAdmin", token: tok }, { allowGetFallback: false }).catch(() => {});
  ordenesAdmin = clientesAdmin = gastosAdmin = crucesAdmin = facturasAdmin = inventarioAdmin = dvisAdmin = prefacturasAdmin = [];
  prefacturaOrdenId = invoiceSourcePrefacturaId = "";
  cerrarEditor(); $("tallerWorkspace").style.display = "none"; $("adminLoginBox").style.display = "block"; setStatus("tallerStatusMsg", "");
}

function switchAdminSection(secId, btn) {
  if (!isMasterAdmin() && !["admSecCitas", "admSecDvi", "admSecFacturas", "admSecFidelidad", "admSecNotificaciones"].includes(secId)) return;
  activeAdminSection = secId;
  document.querySelectorAll(".admin-section, .admin-subtab-btn").forEach(el => el.classList.remove("active"));
  $(secId)?.classList.add("active"); btn?.classList.add("active");
  ({ admSecDvi: renderTablaDviAdmin, admSecFinanzas: renderFinanzasPanel, admSecFacturas: renderTablaFacturasAdmin, admSecLotes: renderTablaLotesAdmin, admSecFidelidad: renderTablaClientesAdmin, admSecInventario: renderAdminServicesList })[secId]?.();
}

async function cargarPanelTaller(lite = false) {
  if (!currentAdminPin) return;
  await runAdminAction({
    statusId: "tallerStatusMsg", payload: { action: "adminList", lite: lite ? "1" : "" },
    loadingMsg: lite ? "Actualizando órdenes..." : "Cargando datos del taller desde Google Sheets...", errFallback: "Error al cargar el panel.",
    okMsg: () => `Sincronizado (${ordenesAdmin.length} órdenes).`,
    onOk: r => {
      currentAdminRole = r.role || currentAdminRole; aplicarPermisosRolAdmin();
      $("gasOutdatedBanner")?.classList.toggle("show", r.version !== EXPECTED_GAS_VERSION);
      ordenesAdmin = r.orders || []; if (r.availability) applyAvailabilityData(r.availability);
      renderTablaTaller(); renderAdminAvailabilityTable(); if (lite) return;
      dvisAdmin = r.dvis || [];
      if (Array.isArray(r.services)) { servicesCatalog = mergeServicesWithDefaults(r.services); renderServicesCatalog(); }
      if (r.config) { applyCloudConfig(r.config); if (r.config.inv_start_num && $("admInvStartNum")) { $("admInvStartNum").value = r.config.inv_start_num; try { localStorage.setItem("akad_inv_start_num", r.config.inv_start_num); } catch (_) {} } }
      renderTablaDviAdmin();
      if (canUseFactura()) { facturasAdmin = r.facturas || []; renderTablaFacturasAdmin(); }
      if (canUseLoyalty()) { clientesAdmin = r.clients || []; renderTablaClientesAdmin(); }
      if (isMasterAdmin()) {
        gastosAdmin = r.gastos || []; crucesAdmin = r.cruces || []; inventarioAdmin = r.inventario || [];
        renderAdminServicesList(); renderTablaLotesAdmin();
        if (activeAdminSection === "admSecFinanzas") renderFinanzasPanel();
      }
    }
  });
}

// ==================== CITAS MANUALES Y DISPONIBILIDAD ====================
const actualizarSelectFranjaAdmin = () => { if ($("admCitaFranja")) $("admCitaFranja").innerHTML = optsHtml(BUSINESS_TIME_SLOTS.map(s => s.value)); };
const toggleAdmCitaDireccion = () => { const d = $("admCitaModalidad")?.value === "A domicilio"; if ($("admCitaDirWrap")) $("admCitaDirWrap").style.display = d ? "block" : "none"; if ($("admCitaDir")) $("admCitaDir").required = d; };

async function crearCitaDesdeAdmin(ev) {
  ev.preventDefault();
  const tel10 = sanitizeUs10DigitsValue($("admCitaTel").value), modalidad = $("admCitaModalidad").value, dir = ($("admCitaDir")?.value || "").trim();
  if (tel10.length !== 10) return setStatus("admCitaStatusMsg", "El WhatsApp debe tener 10 dígitos de EE. UU.", true);
  if (modalidad === "A domicilio" && !dir) return setStatus("admCitaStatusMsg", "Indica la dirección para servicio a domicilio.", true);
  await runAdminAction({
    btnId: "btnAdmCrearCita", statusId: "admCitaStatusMsg", loadingMsg: "Registrando cita...", errFallback: "Error al registrar cita.",
    payload: { action: "createTurno", cliente_nombre: $("admCitaNombre").value.trim(), cliente_telefono: `+1 ${tel10}`, hora_aproximada: `${$("admCitaFecha").value} | ${$("admCitaFranja").value}`, modalidad, direccion_referencia: modalidad === "A domicilio" ? dir : "", metodo_pago: $("admCitaPago").value, modelo: $("admCitaVehiculo").value.trim(), placa: $("admCitaPlaca").value.trim().toUpperCase(), servicios: $("admCitaServicios").value.trim() },
    okMsg: r => `Cita ${r.data?.id || ""} registrada.`, toastMsg: r => `Cita ${r.data?.id || ""} registrada.`,
    onOk: async () => { $("formAdminCrearCita").reset(); $("admCitaFecha").value = formatIsoDate(new Date()); toggleAdmCitaDireccion(); await cargarPanelTaller(true); }
  });
}

function renderAdminAvailabilityTable() {
  const body = $("adminDisponibilidadBody"); if (!body) return;
  const f = $("admDispFecha")?.value || formatIsoDate(new Date());
  body.innerHTML = BUSINESS_TIME_SLOTS.map(s => {
    const i = getSlotAvailability(f, s.value);
    return `<tr><td><b>${esc(s.value)}</b></td><td>${i.online}</td><td><div class="action-btns" style="align-items:center;"><button type="button" class="btn btn-soft btn-sm" onclick="cambiarWalkinsAdmin('${esc(f)}','${esc(s.value)}',-1)">−</button><b>${i.walkins}</b><button type="button" class="btn btn-soft btn-sm" onclick="cambiarWalkinsAdmin('${esc(f)}','${esc(s.value)}',1)">+</button></div></td><td><b>${i.total} / ${i.maxPerSlot}</b></td><td><span class="badge ${i.busy ? "st-en-reparacion" : "st-completada"}">${i.busy ? "⛔ OCUPADO" : "✅ Libre"}</span></td><td><button type="button" class="btn ${i.manualBusy ? "btn-soft" : "btn-danger"} btn-sm" onclick="toggleOcupadoManualAdmin('${esc(f)}','${esc(s.value)}',${!i.manualBusy})">${i.manualBusy ? "Liberar hora" : "Marcar OCUPADO"}</button></td></tr>`;
  }).join("");
}

const saveDisp = (p, l, ok, t) => runAdminAction({ statusId: "admDispStatusMsg", allowGet: true, loadingMsg: l, okMsg: ok, toastMsg: t, payload: Object.assign({ action: "saveDisponibilidad" }, p), onOk: r => r.availability && applyAvailabilityData(r.availability) });
const cambiarWalkinsAdmin = (fecha, franja, delta_walkins) => saveDisp({ fecha, franja, delta_walkins }, "Actualizando walk-ins...", "Disponibilidad actualizada.");
const toggleOcupadoManualAdmin = (fecha, franja, ocupado_manual) => saveDisp({ fecha, franja, ocupado_manual }, "Actualizando estado...", ocupado_manual ? "Franja marcada como OCUPADO." : "Franja liberada.");
const guardarMaxClientesHoraAdmin = () => isMasterAdmin() && saveDisp({ max_clientes_hora: parseInt($("admDispMaxClientes")?.value || "3", 10) || 3 }, "Guardando límite...", `Límite guardado: ${$("admDispMaxClientes")?.value || 3} clientes/hora.`, "Límite por hora actualizado.");

// ==================== TABLA Y EDITOR DE ÓRDENES ====================
const statusSelectStyle = st => {
  const s = String(st || "");
  if (/complet/i.test(s)) return "background:#DCFCE7;color:#166534;";
  if (/cancel|rechaz/i.test(s)) return "background:#FEE2E2;color:#991B1B;";
  if (/curso|repar|proceso/i.test(s)) return "background:#FEF3C7;color:#92400E;";
  return "background:#E0F2FE;color:#075985;";
};

async function cambiarEstatusRapidoOrden(orderId, nuevoEstatus) {
  const idx = ordenesAdmin.findIndex(x => x.id === orderId);
  if (idx === -1) return;
  const prev = Object.assign({}, ordenesAdmin[idx]);
  const patch = { estatus: nuevoEstatus };
  if (isMasterAdmin() && nuevoEstatus === "Completada" && !prev.pagado) {
    patch.pagado = true;
    patch.fecha_cobro = prev.fecha_cobro || formatIsoDate(new Date());
  }
  ordenesAdmin[idx] = Object.assign({}, prev, patch);
  if (ordenActivaId === orderId && $("editEstatus")) {
    $("editEstatus").value = nuevoEstatus;
    if (isMasterAdmin() && $("editPagado") && patch.pagado !== undefined) $("editPagado").checked = patch.pagado;
  }
  renderTablaTaller();

  const payload = Object.assign({ action: "updateTurno", id: orderId, estatus: nuevoEstatus }, isMasterAdmin() && patch.pagado !== undefined ? { pagado: true, fecha_cobro: patch.fecha_cobro } : {});
  const res = await runAdminAction({ payload, toastMsg: `${orderId} → ${nuevoEstatus}`, errFallback: "No se pudo actualizar el estatus." });
  if (!res) {
    ordenesAdmin[idx] = prev;
    renderTablaTaller();
  }
}

function renderTablaTaller() {
  const body = $("tallerBody"); if (!body) return;
  const q = ($("filtroTaller")?.value || "").trim().toLowerCase(), stF = ($("filtroEstatusTaller")?.value || "").trim(), m = isMasterAdmin(), s = canUseFactura(), vc = {};
  ordenesAdmin.forEach(o => { const k = normalizarTel(o.cliente_telefono) || normalizarPlaca(o.placa); if (k) vc[k] = (vc[k] || 0) + 1; });
  const rows = ordenesAdmin.filter(o => (!stF || o.estatus === stF) && (!q || `${o.id} ${o.cliente_nombre} ${o.cliente_telefono} ${o.modelo} ${o.placa} ${o.direccion_referencia} ${o.servicios}`.toLowerCase().includes(q)));
  body.innerHTML = rows.length ? rows.map(o => {
    const t10 = normalizarTel(o.cliente_telefono), k = t10 || normalizarPlaca(o.placa), v = k ? (vc[k] || 1) : 1;
    const wa = t10.length === 10 ? `<a class="btn-wa-mini" href="https://wa.me/1${t10}?text=${encodeURIComponent(`Hola ${o.cliente_nombre}, te escribimos de AKAD Mobile Mechanics sobre tu orden ${o.id} (${o.estatus}).`)}" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>` : "";
    const statusOpts = STATUS_KEYS.includes(o.estatus) ? STATUS_KEYS : [o.estatus, ...STATUS_KEYS];
    return `<tr><td><b>${esc(o.id)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(o.hora_aproximada)}</div>${m && o.pagado ? `<span class="badge st-completada" style="margin-top:4px;">💵 Cobrada</span>` : ""}</td><td><b>${esc(o.cliente_nombre)}</b>${v > 1 ? `<span class="visits-pill">${v} visitas</span>` : ""}<div style="font-size:12px;">${esc(o.cliente_telefono)}</div>${wa}</td><td><div>${esc(o.servicios || "—")}</div><div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${esc(o.metodo_pago)} · ${esc(o.modalidad)}${o.precio_final ? ` · <b>${esc(o.precio_final)}</b>` : ""}</div>${o.direccion_referencia ? `<div style="font-size:11px;color:#9A3412;">📍 ${esc(o.direccion_referencia)}</div>` : ""}${m && parseMoneyAmount(o.monto_extra) > 0 ? `<div class="extra-cat-pill">+Extra: ${formatUsd(parseMoneyAmount(o.monto_extra))}</div>` : ""}</td><td><div>${esc(o.modelo || "—")}</div><div style="font-size:12px;font-weight:700;">${esc(o.placa || "—")}</div></td><td><select class="akad-status-select" aria-label="Cambiar estatus de ${esc(o.id)}" style="${statusSelectStyle(o.estatus)}" onchange="cambiarEstatusRapidoOrden('${esc(o.id)}', this.value)">${optsHtml(statusOpts, o.estatus)}</select></td><td><div class="action-btns"><button type="button" class="btn btn-primary btn-sm" onclick="editarOrden('${esc(o.id)}')">Editar</button><button type="button" class="btn btn-soft btn-sm" title="Inspección DVI" onclick="abrirModalDviDesdeOrden('${esc(o.id)}')">🩺</button>${m ? `<button type="button" class="btn btn-soft btn-sm" title="Pre-factura" onclick="abrirModalPrefacturaDesdeOrden('${esc(o.id)}')">📋</button>` : ""}${s ? `<button type="button" class="btn btn-dark btn-sm" title="Factura" onclick="abrirModalFactura('${esc(o.id)}')">🧾</button>` : ""}${v > 1 ? `<button type="button" class="btn btn-soft btn-sm" onclick="verHistorialCliente('${esc(o.id)}')">Historial</button>` : ""}</div></td></tr>`;
  }).join("") : emptyRow(6, "No hay órdenes que coincidan con el filtro.");
}

const getMixtoObj = pfx => ({ POS: parseMoneyAmount($(pfx + "POS")?.value), PayPal: parseMoneyAmount($(pfx + "PayPal")?.value), "Cash App": parseMoneyAmount($(pfx + "CashApp")?.value), Cash: parseMoneyAmount($(pfx + "Cash")?.value) });
const setMixtoInputs = (pfx, d = {}) => setFields({ [pfx + "POS"]: d.POS || "", [pfx + "PayPal"]: d.PayPal || "", [pfx + "CashApp"]: d["Cash App"] || "", [pfx + "Cash"]: d.Cash || "" });

function editarOrden(orderId) {
  const o = ordenesAdmin.find(x => x.id === orderId); if (!o) return;
  ordenActivaId = o.id; $("editOrdenId").textContent = o.id;
  setFields({ editTelefono: o.cliente_telefono, editModelo: o.modelo, editPlaca: o.placa, editHora: o.hora_aproximada, editMinutosTrabajo: o.minutos_trabajo });
  $("editEstatus").value = STATUS_KEYS.includes(o.estatus) ? o.estatus : STATUS_KEYS[0];
  if (isMasterAdmin()) {
    setFields({ editPrecioFinal: o.precio_final, editMontoExtra: o.monto_extra, editCostoRepuestos: o.costo_repuestos, editTaxCobrado: o.tax_cobrado, editCategoriaExtra: o.categoria_extra, editDetalleExtra: o.detalle_extra });
    $("editMetodoPago").value = ["POS", "PayPal", "Cash App", "Cash", "Mixto"].includes(o.metodo_pago) ? o.metodo_pago : (String(o.metodo_pago || "").startsWith("Mixto") ? "Mixto" : "POS");
    $("editFechaCobro").value = o.fecha_cobro || formatIsoDate(new Date()); $("editPagado").checked = Boolean(o.pagado);
    setMixtoInputs("mixto", parseJsonSafe(o.pago_desglose_json, {})); toggleEditPagoMixtoBox();
  }
  renderObservacionesEditor(o); setStatus("editorStatusMsg", "");
  $("editorOrdenBox").style.display = "block"; $("editorOrdenBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

const cerrarEditor = () => { ordenActivaId = null; if ($("editorOrdenBox")) $("editorOrdenBox").style.display = "none"; };
const onEditEstatusChange = () => { if (isMasterAdmin() && $("editEstatus").value === "Completada" && !$("editPagado").checked) { $("editPagado").checked = true; onEditPagadoToggle(); } };
const onEditPagadoToggle = () => { if ($("editPagado").checked && !$("editFechaCobro").value) $("editFechaCobro").value = formatIsoDate(new Date()); actualizarTotalEditorPreview(); };
const toggleEditPagoMixtoBox = () => { if ($("editPagoMixtoBox")) $("editPagoMixtoBox").style.display = $("editMetodoPago")?.value === "Mixto" ? "block" : "none"; actualizarTotalEditorPreview(); };

function actualizarTotalEditorPreview() {
  const total = parseMoneyAmount($("editPrecioFinal")?.value) + parseMoneyAmount($("editMontoExtra")?.value) + parseMoneyAmount($("editTaxCobrado")?.value);
  if ($("editTotalCobroPreview")) $("editTotalCobroPreview").textContent = `Total cobro: ${formatUsd(total)}`;
  if ($("editMetodoPago")?.value === "Mixto" && $("mixtoSumaInfo")) $("mixtoSumaInfo").textContent = `Suma desglose: ${formatUsd(Object.values(getMixtoObj("mixto")).reduce((a, b) => a + b, 0))} (Total orden: ${formatUsd(total)})`;
}

async function guardarCambiosOrden() {
  if (!ordenActivaId) return;
  const payload = { action: "updateTurno", id: ordenActivaId, cliente_telefono: $("editTelefono").value.trim(), modelo: $("editModelo").value.trim(), placa: $("editPlaca").value.trim().toUpperCase(), estatus: $("editEstatus").value, hora_aproximada: $("editHora").value.trim(), minutos_trabajo: $("editMinutosTrabajo").value.trim() };
  if (isMasterAdmin()) Object.assign(payload, { precio_final: $("editPrecioFinal").value.trim(), monto_extra: $("editMontoExtra").value.trim(), costo_repuestos: $("editCostoRepuestos").value.trim(), tax_cobrado: $("editTaxCobrado").value.trim(), categoria_extra: $("editCategoriaExtra").value, detalle_extra: $("editDetalleExtra").value.trim(), metodo_pago: $("editMetodoPago").value, pagado: $("editPagado").checked, fecha_cobro: $("editPagado").checked ? ($("editFechaCobro").value || formatIsoDate(new Date())) : "", pago_desglose_json: $("editMetodoPago").value === "Mixto" ? JSON.stringify(getMixtoObj("mixto")) : "" });
  await runAdminAction({ btnId: "btnGuardarOrden", statusId: "editorStatusMsg", payload, loadingMsg: "Guardando cambios...", okMsg: "Orden actualizada.", toastMsg: `Orden ${ordenActivaId} guardada.`, errFallback: "Error al guardar.", onOk: () => cargarPanelTaller(true) });
}

async function borrarOrdenPermanente(id) {
  if (!isMasterAdmin() || !id || !(await openConfirmModal("Borrar orden permanentemente", `¿Seguro que deseas eliminar la orden ${id} y sus observaciones?`, "Sí, borrar"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "deleteTurno", id }, toastMsg: `Orden ${id} eliminada.`, errFallback: "Error al borrar orden.", onOk: async () => { cerrarEditor(); await cargarPanelTaller(true); } });
}

function renderObservacionesEditor(o) {
  const l = $("obsLista"), obs = Array.isArray(o?.observaciones) ? o.observaciones : [];
  if (l) l.innerHTML = obs.length ? obs.map(x => `<div class="obs-item"><div class="obs-meta">${esc(x.fecha_hora)} • ${esc(x.mecanico)}</div><div>${esc(x.texto)}</div></div>`).join("") : `<div style="font-size:12px;color:var(--muted);">Sin observaciones registradas.</div>`;
}

async function agregarObservacion() {
  const texto = ($("obsTexto")?.value || "").trim(); if (!ordenActivaId || !texto) return;
  await runAdminAction({ btnId: "btnAgregarObs", allowGet: true, toastMsg: "Observación agregada.", errFallback: "Error al agregar observación.", payload: { action: "addObservacion", orden_id: ordenActivaId, mecanico: ($("obsMecanico")?.value || "").trim() || "Taller", texto }, onOk: async () => { $("obsTexto").value = ""; await cargarPanelTaller(true); const u = ordenesAdmin.find(x => x.id === ordenActivaId); if (u) renderObservacionesEditor(u); } });
}

function verHistorialCliente(id) {
  const o = ordenesAdmin.find(x => x.id === id); if (!o) return;
  const tel = normalizarTel(o.cliente_telefono), pl = normalizarPlaca(o.placa);
  const m = ordenesAdmin.filter(x => (tel && normalizarTel(x.cliente_telefono) === tel) || (pl && normalizarPlaca(x.placa) === pl));
  $("historialTitulo").textContent = `${o.cliente_nombre} (${m.length} visitas)`;
  $("historialContenido").innerHTML = m.map(x => `<div style="padding:6px 0;border-bottom:1px solid #E2E8F0;"><b>${esc(x.id)}</b> · ${esc(x.hora_aproximada)} · <span class="${badgeClass(x.estatus)}">${esc(x.estatus)}</span><br>${esc(x.servicios)} ${x.precio_final ? `— <b>${esc(x.precio_final)}</b>` : ""}</div>`).join("");
  $("historialBox").style.display = "block";
}

// ==================== FACTURAS FLORIDA (CORRELATIVO + DRIVE + EXONERACIÓN) ====================
function getNextInvoiceNumber() {
  const start = Math.max(1, parseInt($("admInvStartNum")?.value || localStorage.getItem("akad_inv_start_num") || "1001", 10) || 1001);
  let max = start - 1;
  facturasAdmin.forEach(f => { const m = String(f.factura_id || "").match(/(\d+)$/); if (m) max = Math.max(max, parseInt(m[1], 10)); });
  return String(max + 1);
}

async function guardarInicioFacturaAdmin() {
  if (!isMasterAdmin()) return;
  const n = Math.max(1, parseInt($("admInvStartNum")?.value || "1001", 10) || 1001);
  $("admInvStartNum").value = n; try { localStorage.setItem("akad_inv_start_num", String(n)); } catch (_) {}
  await runAdminAction({ allowGet: true, payload: { action: "saveConfig", clave: "inv_start_num", valor: String(n) }, toastMsg: `Próxima factura iniciará desde ${n}.` });
}

const poblarSelectCatalogoFactura = () => { if ($("invCatalogSelect")) $("invCatalogSelect").innerHTML = `<option value="">— Elegir servicio de AKAD —</option>` + servicesCatalog.map(s => `<option value="${esc(s.id)}">${esc(akadDocLang === "en" ? s.enTitle : s.esTitle)} ${typeof s.price === "number" ? `($${s.price})` : "(Variable)"}</option>`).join(""); };

function agregarServicioCatalogoAFactura() {
  const s = servicesCatalog.find(x => x.id === $("invCatalogSelect")?.value); if (!s) return;
  const isDiag = /diag|scan|escan/i.test(s.id + " " + s.esTitle);
  agregarLineaFactura(akadDocLang === "en" ? s.enTitle : s.esTitle, isDiag ? "labor" : "part", "", 1, typeof s.price === "number" ? s.price : 0);
  $("invCatalogSelect").value = "";
}

const toggleInvPagoMixtoBox = () => { if ($("invPagoMixtoBox")) $("invPagoMixtoBox").style.display = $("invMetodoPago")?.value === "Mixto" ? "block" : "none"; recalcularTotalesFactura(); };

const toggleInvTaxExempt = () => {
  const checked = Boolean($("invTaxExempt")?.checked);
  if ($("invTaxExemptRefWrap")) $("invTaxExemptRefWrap").style.display = checked ? "block" : "none";
  recalcularTotalesFactura();
};

function cargarDatosEnModalFactura(f, o, idOvr) {
  poblarSelectCatalogoFactura(); invoiceOrderId = f?.orden_id || o?.id || "";
  $("invNumberLabel").textContent = idOvr || f?.factura_id || getNextInvoiceNumber();
  const defGarantia = akadDocLang === "en"
    ? "Any applicable warranty is specified in writing on this invoice according to the service and parts supplied by AKAD."
    : "La garantía aplicable se especificará por escrito en esta factura acorde al servicio y repuestos suministrados por AKAD.";
  setFields({ invFecha: f?.fecha || o?.fecha_cobro || formatIsoDate(new Date()), invClienteNombre: f?.cliente_nombre ?? o?.cliente_nombre ?? "", invClienteTel: f?.cliente_telefono ?? o?.cliente_telefono ?? "", invClienteDir: f?.cliente_dir ?? o?.direccion_referencia ?? "", invVehiculo: f?.vehiculo ?? o?.modelo ?? "", invPlaca: f?.placa ?? o?.placa ?? "", invMillaje: f?.millaje || "", invShopFee: f?.shopFee ?? "0", invCostoInterno: f?.costo_repuestos ?? o?.costo_repuestos ?? "0", invGarantia: f?.garantia || defGarantia, invNotas: f?.notas || "", invTaxMode: f?.taxMode || "exclusive", invTaxExemptRef: f?.taxExemptRef || "", invEstatus: (f?.estatus || "PAGADA").toUpperCase() });
  if ($("invTaxExempt")) $("invTaxExempt").checked = Boolean(f?.taxExempt);
  if ($("invTaxExemptRefWrap")) $("invTaxExemptRefWrap").style.display = f?.taxExempt ? "block" : "none";
  const mp = f?.metodo_pago || o?.metodo_pago || "Cash";
  $("invMetodoPago").value = ["Cash", "POS", "PayPal", "Cash App", "Mixto"].includes(mp) ? mp : (String(mp).startsWith("Mixto") ? "Mixto" : "Cash");
  setMixtoInputs("invMixto", f?.pago_desglose || parseJsonSafe(o?.pago_desglose_json, {}));
  $("invLinesContainer").innerHTML = "";
  if (Array.isArray(f?.lines) && f.lines.length) f.lines.forEach(l => agregarLineaFactura(l.desc, l.type, "", l.qty, l.unit));
  else if (o) {
    const matched = String(o.servicios || "").split(",").map(x => x.trim()).filter(Boolean).map(p => servicesCatalog.find(s => p.toLowerCase().includes(s.esTitle.toLowerCase()) || p.toLowerCase().includes(s.enTitle.toLowerCase()))).filter(Boolean);
    if (matched.length) matched.forEach(s => { const d = /diag|scan|escan/i.test(s.id + " " + s.esTitle); agregarLineaFactura(akadDocLang === "en" ? s.enTitle : s.esTitle, d ? "labor" : "part", "", 1, typeof s.price === "number" ? s.price : 0); });
    else agregarLineaFactura(o.servicios || "Diagnostic & Repair Service", "labor", "", 1, parseMoneyAmount(o.precio_final));
    if (parseMoneyAmount(o.monto_extra) > 0) agregarLineaFactura(o.detalle_extra || o.categoria_extra || "Extra Service / Parts", "part", "", 1, parseMoneyAmount(o.monto_extra));
  } else agregarLineaFactura(akadDocLang === "en" ? "Shop Diagnostics & Scanning" : "Diagnóstico y Escaneo en Taller", "labor", "", 1, 50);
  toggleInvPagoMixtoBox(); $("invoiceModalBackdrop").classList.add("open");
}

function abrirModalFactura(orderId) {
  if (!canUseFactura()) return;
  const o = ordenesAdmin.find(x => x.id === orderId);
  cargarDatosEnModalFactura(parseJsonSafe(o?.factura_json, null), o, null);
}

function editarFacturaExistente(facturaId) {
  if (!canUseFactura()) return;
  const row = facturasAdmin.find(x => x.factura_id === facturaId); if (!row) return;
  cargarDatosEnModalFactura(parseJsonSafe(row.factura_json, null) || row, row.orden_id ? ordenesAdmin.find(x => x.id === row.orden_id) : null, row.factura_id);
}

const abrirModalFacturaLibre = () => abrirModalFactura("");
const cerrarModalFactura = () => {
  invoiceSourcePrefacturaId = "";
  if ($("btnVolverAPrefactura")) $("btnVolverAPrefactura").style.display = "none";
  $("invoiceModalBackdrop")?.classList.remove("open");
};

function agregarLineaFactura(desc, type, _cond, qty, unit) {
  const row = Object.assign(document.createElement("div"), { className: "akad-inv-line-row" });
  row.innerHTML = `<input type="text" class="inv-desc" placeholder="Descripción..." value="${esc(desc || "")}" oninput="recalcularTotalesFactura()" /><select class="inv-type" onchange="recalcularTotalesFactura()">${optsHtml([["part", "Part / Repuesto"], ["labor", "Labor / Mano Obra"]], type)}</select><input type="number" class="inv-qty" min="1" step="1" value="${Number(qty) || 1}" oninput="recalcularTotalesFactura()" /><input type="number" class="inv-unit" min="0" step="0.01" value="${Number(unit) || 0}" oninput="recalcularTotalesFactura()" /><button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove();recalcularTotalesFactura()">✕</button>`;
  $("invLinesContainer").appendChild(row); recalcularTotalesFactura();
}

async function traducirFacturaActual() {
  const descEls = Array.from(document.querySelectorAll("#invLinesContainer .inv-desc"));
  const out = await traducirTextosGAS([...descEls.map(e => e.value), $("invGarantia").value, $("invNotas").value], akadDocLang, "btnTraducirInv");
  if (!out) return;
  descEls.forEach((e, i) => { if (out[i] !== undefined) e.value = out[i]; });
  if (out[descEls.length] !== undefined) $("invGarantia").value = out[descEls.length];
  if (out[descEls.length + 1] !== undefined) $("invNotas").value = out[descEls.length + 1];
  recalcularTotalesFactura();
}

function calcularDatosFacturaActual() {
  const lines = Array.from(document.querySelectorAll("#invLinesContainer .akad-inv-line-row")).map(r => {
    const qty = Math.max(1, parseFloat(r.querySelector(".inv-qty").value) || 1), unit = Math.max(0, parseFloat(r.querySelector(".inv-unit").value) || 0), type = r.querySelector(".inv-type").value;
    return { desc: r.querySelector(".inv-desc").value.trim(), type, cond: type === "labor" ? "N/A" : "New", qty, unit, total: qty * unit };
  }).filter(l => l.desc || l.total > 0);
  const shopFee = Math.max(0, parseFloat($("invShopFee")?.value) || 0), rawSum = lines.reduce((s, l) => s + l.total, 0) + shopFee;
  const taxExempt = Boolean($("invTaxExempt")?.checked), taxExemptRef = ($("invTaxExemptRef")?.value || "").trim();
  const applyTax = !taxExempt && lines.some(l => l.type === "part"), taxMode = $("invTaxMode")?.value || "exclusive";
  let subtotal = Number(rawSum.toFixed(2)), tax = 0, total = subtotal;
  if (applyTax) {
    if (taxMode === "inclusive") {
      const base = resolverBaseDesdeTotalInclusivo(rawSum, true, false);
      subtotal = base.subtotal; tax = base.tax; total = Number(rawSum.toFixed(2));
    } else {
      tax = calcularFlSalesTax(subtotal);
      total = Number((subtotal + tax).toFixed(2));
    }
  }
  const metodo_pago = $("invMetodoPago")?.value || "Cash";
  const estatus = ($("invEstatus")?.value || "PAGADA").toUpperCase();
  return { factura_id: $("invNumberLabel").textContent.trim(), orden_id: invoiceOrderId || "", fecha: $("invFecha")?.value || formatIsoDate(new Date()), cliente_nombre: $("invClienteNombre").value.trim(), cliente_telefono: $("invClienteTel").value.trim(), cliente_dir: ($("invClienteDir")?.value || "").trim(), vehiculo: $("invVehiculo").value.trim(), placa: $("invPlaca").value.trim().toUpperCase(), millaje: $("invMillaje").value.trim(), shopFee, taxMode, taxExempt, taxExemptRef, applyTax, lines, subtotal, tax, total, metodo_pago, pago_desglose: metodo_pago === "Mixto" ? getMixtoObj("invMixto") : null, estatus, garantia: ($("invGarantia")?.value || "").trim(), notas: ($("invNotas")?.value || "").trim(), costo_repuestos: parseFloat($("invCostoInterno")?.value) || 0 };
}

const buildDocBrandHeader = (logoSrc, rightHtml, subLine) => `${logoSrc ? `<img class="akad-inv-wm" src="${esc(logoSrc)}" alt="" />` : `<div class="akad-inv-wm-txt">AKAD MOBILE MECHANICS</div>`}<div class="akad-inv-content"><div class="akad-inv-head"><div style="display:flex;align-items:center;gap:12px;">${logoSrc ? `<img class="akad-inv-logo" src="${esc(logoSrc)}" alt="AKAD" />` : `<div class="akad-inv-logo" style="display:flex;align-items:center;justify-content:center;font-size:24px;">🔧</div>`}<div><div style="font-size:18px;font-weight:900;letter-spacing:.3px;">AKAD MOBILE MECHANICS</div>${subLine}</div></div><div style="text-align:right;font-size:11px;">${rightHtml}</div></div>`;

function buildInvoiceInnerHtml(d) {
  const isVoid = d.estatus === "ANULADA", isPending = d.estatus === "PENDIENTE", isEn = akadDocLang === "en";
  const T = isEn
    ? { title: "REPAIR INVOICE", inv: "INVOICE #", ord: "ORDER #", paid: "✓ PAID", pending: "⏳ PENDING / CREDIT", void: "✕ VOID", client: "BILL TO", tel: "PHONE", pay: "PAYMENT METHOD", dir: "ADDRESS", date: "DATE", veh: "VEHICLE", plate: "LICENSE PLATE", odo: "ODOMETER", qty: "QTY", desc: "DESCRIPTION / TYPE", unit: "UNIT PRICE", total: "TOTAL", sub: "SUBTOTAL:", grand: isVoid ? "VOID INVOICE:" : (isPending ? "BALANCE DUE (USD):" : "TOTAL PAID (USD):"), war: "WARRANTY:", obs: "NOTES:", authSig: "Authorized Signature", custSig: "Customer Signature / Received" }
    : { title: "FACTURA DE SERVICIO", inv: "FACTURA #", ord: "ORDEN #", paid: "✓ PAGADO", pending: "⏳ PENDIENTE / CRÉDITO", void: "✕ ANULADA", client: "CLIENTE", tel: "TELÉFONO", pay: "MÉTODO DE PAGO", dir: "DIRECCIÓN", date: "FECHA", veh: "VEHÍCULO", plate: "PLACA", odo: "ODÓMETRO", qty: "CANT", desc: "DESCRIPCIÓN / TIPO", unit: "PRECIO UNIT.", total: "TOTAL", sub: "SUBTOTAL:", grand: isVoid ? "FACTURA ANULADA:" : (isPending ? "SALDO PENDIENTE (USD):" : "TOTAL PAGADO (USD):"), war: "GARANTÍA:", obs: "OBSERVACIONES:", authSig: "Firma Autorizada", custSig: "Recibe Cliente / Firma" };
  const logoSrc = akadLogoConfig ? imgUrl(akadLogoConfig, 420) : "";
  const subLine = `<div style="font-size:11px;color:#F26522;font-weight:800;letter-spacing:.3px;">www.akad.repair</div><div style="font-size:10.5px;color:#E2E8F0;margin-top:3px;line-height:1.4;">549 N Goldenrod Rd Ste 5, Orlando, FL 32807-8219<br>Tel / WhatsApp: +1 321-914-6552 · ${esc(akadEmailConfig)}</div>`;
  const badgeHtml = isVoid ? `<span class="akad-inv-status-void">${T.void}</span>` : (isPending ? `<span class="akad-inv-status-quote">${T.pending}</span>` : `<span class="akad-inv-status-paid">${T.paid}</span>`);
  const rightHtml = `<div><b>FL Sales Tax #:</b> 58-8020199366-3</div><div><b>FL LLC Doc #:</b> L25000086994</div>${badgeHtml}`;
  const rowsHtml = d.lines.length ? d.lines.map(l => `<tr><td style="text-align:center;">${l.qty}</td><td><b>${esc(l.desc || "Service").toUpperCase()}</b> <span style="color:#64748B;font-size:10px;">(${l.type === "part" ? (isEn ? "Parts" : "Repuestos") : (isEn ? "Labor" : "Mano de obra")})</span></td><td style="text-align:right;">${formatUsd(l.unit)}</td><td style="text-align:right;"><b>${formatUsd(l.total)}</b></td></tr>`).join("") : `<tr><td colspan="4" style="text-align:center;color:#64748B;">Agrega ítems para ver el desglose</td></tr>`;
  const mix = mixtoEntriesText(d.pago_desglose);
  const payText = d.metodo_pago === "Mixto" && d.pago_desglose ? `MIXTO (${mix.join(" · ") || "Por detallar"})` : d.metodo_pago.toUpperCase();
  const taxNote = d.taxExempt
    ? (isEn ? `0% — Tax Exempt${d.taxExemptRef ? ` (${d.taxExemptRef})` : ""}:` : `0% — Exento por Certificado${d.taxExemptRef ? ` (${d.taxExemptRef})` : ""}:`)
    : !d.applyTax ? (isEn ? "0% — Labor Only Exempt (FL):" : "0% — Exento Solo Mano de Obra (FL):") : `6.5% FL Sales Tax${d.taxMode === "inclusive" ? (isEn ? " (Included)" : " (Incluido)") : ""}:`;
  return `${buildDocBrandHeader(logoSrc, rightHtml, subLine)}<div class="akad-inv-body"><div class="akad-inv-banner"><span>${T.title}</span><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><span>${T.inv} <span class="akad-inv-pill">${esc(d.factura_id)}</span></span>${d.orden_id ? `<span>${T.ord} <span class="akad-inv-pill">${esc(d.orden_id)}</span></span>` : ""}</div></div><div class="akad-inv-info-grid"><div class="akad-inv-info-col"><div class="akad-inv-info-row"><b>${T.client}:</b> ${esc(d.cliente_nombre || "—")}</div><div class="akad-inv-info-row"><b>${T.tel}:</b> ${esc(d.cliente_telefono || "—")}</div><div class="akad-inv-info-row"><b>${T.pay}:</b> ${esc(payText)}</div>${d.cliente_dir ? `<div class="akad-inv-info-row"><b>${T.dir}:</b> ${esc(d.cliente_dir)}</div>` : ""}</div><div class="akad-inv-info-col"><div class="akad-inv-info-row"><b>${T.date}:</b> ${esc(d.fecha)}</div><div class="akad-inv-info-row"><b>${T.veh}:</b> ${esc(d.vehiculo || "—")}</div><div class="akad-inv-info-row"><b>${T.plate}:</b> ${esc(d.placa || "—")}</div><div class="akad-inv-info-row"><b>${T.odo}:</b> ${esc(d.millaje || "—")}</div></div></div><div class="akad-inv-table-wrap"><table class="akad-inv-table"><thead><tr><th style="width:62px;text-align:center;">${T.qty}</th><th>${T.desc}</th><th style="width:98px;text-align:right;">${T.unit}</th><th style="width:92px;text-align:right;">${T.total}</th></tr></thead><tbody>${rowsHtml}${d.shopFee > 0 ? `<tr><td style="text-align:center;">1</td><td><b>SHOP SUPPLIES / WASTE DISPOSAL FEE</b></td><td style="text-align:right;">${formatUsd(d.shopFee)}</td><td style="text-align:right;"><b>${formatUsd(d.shopFee)}</b></td></tr>` : ""}</tbody></table></div><div class="akad-inv-totals-wrap"><table class="akad-inv-totals-tbl"><tr><td style="text-align:right;font-weight:700;">${T.sub}</td><td style="text-align:right;font-weight:800;width:94px;">${formatUsd(d.subtotal)}</td></tr><tr><td style="text-align:right;font-weight:700;">${esc(taxNote)}</td><td style="text-align:right;font-weight:800;">${formatUsd(d.tax)}</td></tr><tr class="akad-inv-totals-grand"><td style="text-align:right;">${T.grand}</td><td style="text-align:right;">${formatUsd(d.total)}</td></tr></table></div>${d.garantia ? `<div class="akad-inv-box akad-inv-warranty"><span class="akad-inv-w-icon">🔧</span><div><b>${T.war}</b><br>${esc(d.garantia)}</div></div>` : ""}${d.notas ? `<div class="akad-inv-box"><b>${T.obs}</b> ${esc(d.notas)}</div>` : ""}<div class="akad-inv-sigs"><div class="akad-inv-sig-line"><b>AKAD Mobile Mechanics</b><br><span style="color:#64748B;">${T.authSig}</span></div><div class="akad-inv-sig-line"><b>${esc(d.cliente_nombre || (isEn ? "Customer" : "Cliente"))}</b><br><span style="color:#64748B;">${T.custSig}</span></div></div><div style="text-align:center;font-size:9.5px;color:#64748B;margin-top:14px;">Keep this slip for reference · Florida Motor Vehicle Repair Act (F.S. § 559.911)</div></div></div>`;
}

function recalcularTotalesFactura() {
  const d = calcularDatosFacturaActual(), g = d.subtotal - d.costo_repuestos;
  if ($("invPreviewSheet")) $("invPreviewSheet").innerHTML = buildInvoiceInnerHtml(d);
  if ($("invProfitBox")) $("invProfitBox").innerHTML = `<span>Subtotal: ${formatUsd(d.subtotal)} · Costo Rep: ${formatUsd(d.costo_repuestos)}</span><span style="color:${g >= 0 ? "#065F46" : "#B91C1C"};">Ganancia Neta Est.: ${formatUsd(g)}</span>`;
  if (d.metodo_pago === "Mixto" && d.pago_desglose && $("invMixtoSumaInfo")) {
    const sum = Object.values(d.pago_desglose).reduce((a, b) => a + b, 0), diff = Number((d.total - sum).toFixed(2));
    $("invMixtoSumaInfo").textContent = `Suma desglose: ${formatUsd(sum)} / Total factura: ${formatUsd(d.total)}${Math.abs(diff) > 0.01 ? ` (Diferencia: ${formatUsd(diff)})` : " ✅ Cuadra exacto"}`;
  }
}

const buildDocPrintHtml = (lang, title, inner) => `<!DOCTYPE html><html lang="${lang}"><head><meta charset="UTF-8"><title>${esc(title)}</title><style>@page{size:letter portrait;margin:8mm;}body{font-family:Arial,sans-serif;color:#1E293B;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}${ADMIN_EXTRA_CSS}.akad-inv-sheet{border:none;box-shadow:none;min-height:auto;}</style></head><body><div class="akad-inv-sheet">${inner}</div></body></html>`;
const openPrintWindow = (lang, title, inner) => { const w = window.open("", "_blank"); if (!w) return showToast("Habilita ventanas emergentes para imprimir.", "error"); w.document.write(buildDocPrintHtml(lang, title, inner)); w.document.close(); w.focus(); setTimeout(() => w.print(), 250); };
const imprimirFacturaPDF = () => { const d = calcularDatosFacturaActual(); openPrintWindow(akadDocLang, d.factura_id, buildInvoiceInnerHtml(d)); };
const openWhatsAppText = (telRaw, lines) => { const t10 = normalizarTel(telRaw); window.open(`https://wa.me/${t10.length === 10 ? "1" + t10 : ""}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`, "_blank", "noopener,noreferrer"); };

function enviarFacturaWhatsApp() {
  const d = calcularDatosFacturaActual(), pay = d.metodo_pago === "Mixto" && d.pago_desglose ? mixtoEntriesText(d.pago_desglose).join(" + ") : d.metodo_pago;
  openWhatsAppText(d.cliente_telefono, [`*INVOICE / FACTURA #${d.factura_id} — AKAD Mobile Mechanics*`, `Estatus: ${d.estatus}`, `Fecha: ${d.fecha}`, d.cliente_nombre && `Cliente: ${d.cliente_nombre}`, d.vehiculo && `Vehículo: ${d.vehiculo}${d.placa ? ` (${d.placa})` : ""}`, `Total: ${formatUsd(d.total)} (${pay})`, d.garantia && `Garantía: ${d.garantia}`, "", "www.akad.repair · 549 N Goldenrod Rd Ste 5, Orlando, FL · +1 321-914-6552"]);
}

async function guardarFacturaEnOrden() {
  const d = calcularDatosFacturaActual();
  await runAdminAction({
    btnId: "btnGuardarFacturaOrden", toastMsg: `Factura #${d.factura_id} (${d.estatus}) guardada en Google Drive.`, errFallback: "Error al guardar factura.",
    payload: { action: "saveFacturaDrive", factura_id: d.factura_id, orden_id: d.orden_id, fecha: d.fecha, cliente_nombre: d.cliente_nombre, cliente_telefono: d.cliente_telefono, vehiculo: d.vehiculo, placa: d.placa, subtotal: d.subtotal, tax: d.tax, total: d.total, costo_repuestos: d.costo_repuestos, estatus: d.estatus, factura_json: JSON.stringify(d), html_factura: buildDocPrintHtml(akadDocLang, d.factura_id, buildInvoiceInnerHtml(d)) },
    onOk: async () => {
      if (d.orden_id) try { await postApi({ action: "updateTurno", pin: currentAdminPin, id: d.orden_id, metodo_pago: d.metodo_pago, pago_desglose_json: d.pago_desglose ? JSON.stringify(d.pago_desglose) : "", pagado: d.estatus === "PAGADA" }, { allowGetFallback: false }); } catch (_) {}
      cerrarModalFactura(); await cargarPanelTaller();
    }
  });
}

function renderTablaPrefacturasAdmin() {
  const body = $("adminPrefacturasBody"); if (!body) return;
  body.innerHTML = prefacturasAdmin.length
    ? prefacturasAdmin.map((p, idx) => `<tr><td><b>${esc(p.id)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(p.fecha)} ${p.orden_id ? `· ${esc(p.orden_id)}` : ""}</div></td><td><b>${esc(p.cliente || "—")}</b><div style="font-size:11.5px;color:var(--muted);">${esc(p.vehiculo || "")} ${esc(p.placa || "")}</div></td><td><b>${formatUsd(p.total)}</b></td><td><div class="action-btns"><button type="button" class="btn btn-soft btn-sm" onclick="abrirModalPrefactura(prefacturasAdmin[${idx}])">✏️ Abrir</button><button type="button" class="btn btn-primary btn-sm" onclick="prefacturaActivaId=prefacturasAdmin[${idx}].id;prefacturaOrdenId=prefacturasAdmin[${idx}].orden_id||'';convertirPrefacturaAFactura()">🧾 Generar Factura</button></div></td></tr>`).join("")
    : emptyRow(4, "No hay pre-facturas guardadas en esta sesión.");
}

function renderTablaFacturasAdmin() {
  renderTablaPrefacturasAdmin();
  const body = $("adminFacturasBody"); if (!body) return;
  const q = ($("filtroFacturasTexto")?.value || "").trim().toLowerCase(), fDate = ($("filtroFacturasFecha")?.value || "").trim(), m = isMasterAdmin();
  const rows = facturasAdmin.filter(f => (!fDate || f.fecha === fDate) && (!q || `${f.factura_id} ${f.orden_id} ${f.cliente_nombre} ${f.placa}`.toLowerCase().includes(q)));
  body.innerHTML = rows.length ? rows.map(f => {
    const st = String(f.estatus || "PAGADA").toUpperCase(), an = st === "ANULADA", pend = st === "PENDIENTE";
    const badgeCls = an ? "st-en-reparacion" : (pend ? "st-en-curso" : "st-completada");
    return `<tr style="${an ? "opacity:.65;" : ""}"><td><b>${esc(f.factura_id)}</b><span class="badge ${badgeCls}" style="margin-left:4px;">${esc(st)}</span><div style="font-size:11.5px;color:var(--muted);">${esc(f.fecha)} ${f.orden_id ? `· ${esc(f.orden_id)}` : ""}</div></td><td><b>${esc(f.cliente_nombre)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(f.vehiculo)} ${esc(f.placa)}</div></td><td>${formatUsd(f.subtotal)}<div style="font-size:11px;color:var(--muted);">Tax: ${formatUsd(f.tax)}</div></td><td><b>${formatUsd(f.total)}</b></td><td><div class="action-btns"><button type="button" class="btn btn-soft btn-sm" onclick="editarFacturaExistente('${esc(f.factura_id)}')">👁️ Ver / Editar</button>${f.drive_url ? `<a class="btn btn-dark btn-sm" href="${esc(f.drive_url)}" target="_blank" rel="noopener noreferrer">📄 PDF</a>` : ""}${m && !an ? `<button type="button" class="btn btn-danger btn-sm" onclick="anularFacturaAdmin('${esc(f.factura_id)}')">Anular</button>` : ""}</div></td></tr>`;
  }).join("") : emptyRow(5, "No hay facturas registradas.");
}

async function anularFacturaAdmin(id) {
  if (!isMasterAdmin() || !(await openConfirmModal("Anular factura", `¿Seguro que deseas ANULAR la factura ${id}? Quedará marcada como ANULADA y se descontará del Balance.`, "Sí, anular"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "anularFactura", factura_id: id }, toastMsg: `Factura ${id} anulada.`, errFallback: "Error al anular factura.", onOk: cargarPanelTaller });
}

// ==================== PRESUPUESTO / PRE-FACTURA MANUAL ====================
const poblarSelectCatalogoPrefactura = () => {
  const el = $("preCatalogSelect"); if (!el) return;
  el.innerHTML = `<option value="">— Elegir servicio de AKAD —</option>` + servicesCatalog.map(s => `<option value="${esc(s.id)}">${esc(akadDocLang === "en" ? s.enTitle : s.esTitle)} ${typeof s.price === "number" ? `($${s.price})` : "(Variable)"}</option>`).join("");
};

function agregarServicioCatalogoAPrefactura() {
  const s = servicesCatalog.find(x => x.id === $("preCatalogSelect")?.value); if (!s) return;
  const isDiag = /diag|scan|escan/i.test(s.id + " " + s.esTitle);
  agregarLineaPrefactura(akadDocLang === "en" ? s.enTitle : s.esTitle, isDiag ? "labor" : "part", 1, typeof s.price === "number" ? s.price : 0);
  $("preCatalogSelect").value = "";
}

function agregarLineaPrefactura(desc = "", type = "part", qty = 1, unit = 0) {
  const row = document.createElement("div");
  row.className = "akad-inv-line-row";
  row.innerHTML = `<input type="text" class="pre-desc" placeholder="Concepto..." value="${esc(desc)}" oninput="renderPrefacturaPreview()" /><select class="pre-type" onchange="renderPrefacturaPreview()">${optsHtml([["part", "Part"], ["labor", "Labor"]], type)}</select><input type="number" class="pre-qty" min="1" value="${Number(qty) || 1}" oninput="renderPrefacturaPreview()" /><input type="number" class="pre-unit" min="0" step="0.01" value="${Number(unit) || 0}" oninput="renderPrefacturaPreview()" /><button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove();renderPrefacturaPreview()">✕</button>`;
  $("preLinesBox")?.appendChild(row);
  renderPrefacturaPreview();
}

async function traducirPrefacturaActual() {
  const descEls = Array.from(document.querySelectorAll("#preLinesBox .pre-desc"));
  const out = await traducirTextosGAS([...descEls.map(e => e.value), $("preNotas")?.value || ""], akadDocLang, "btnTraducirPre");
  if (!out) return;
  descEls.forEach((e, i) => { if (out[i] !== undefined) e.value = out[i]; });
  if (out[descEls.length] !== undefined && $("preNotas")) $("preNotas").value = out[descEls.length];
  renderPrefacturaPreview();
}

function guardarPrefacturaLocal() {
  const p = calcularDatosPrefactura();
  prefacturasAdmin = [p, ...prefacturasAdmin.filter(x => x.id !== p.id)];
  renderTablaPrefacturasAdmin();
  showToast(`Pre-factura ${p.id} guardada en la bandeja.`, "success");
}

function enviarPrefacturaWhatsApp() {
  const p = calcularDatosPrefactura();
  openWhatsAppText(p.tel, [
    `*PRE-FACTURA / PRESUPUESTO — AKAD Mobile Mechanics*`,
    `Fecha: ${p.fecha}`,
    p.cliente && `Cliente: ${p.cliente}`,
    p.vehiculo && `Vehículo: ${p.vehiculo}${p.placa ? ` (${p.placa})` : ""}`,
    `Subtotal: ${formatUsd(p.subtotal)}`,
    p.applyTax ? `Tax est. (6.5%): ${formatUsd(p.tax)}` : `Tax: $0.00 (Exento)`,
    `Estimado: ${formatUsd(p.total)}`,
    p.notas && `Notas: ${p.notas}`,
    "",
    "www.akad.repair · +1 321-914-6552"
  ]);
}

function limpiarLineasPrefactura() {
  if ($("preLinesBox")) $("preLinesBox").innerHTML = "";
  setFields({ preExtraDiag: "0", preSubidaEst: "0", preNotas: "" });
  agregarLineaPrefactura("", "part", 1, 0);
  renderPrefacturaPreview();
}

function abrirModalPrefactura(baseObj = null) {
  if (!isMasterAdmin()) return showToast("Solo Admin Mayor puede editar pre-facturas o presupuestos.", "error");
  montarDomAdmin(); poblarSelectCatalogoPrefactura();
  if ($("preLangSelect")) $("preLangSelect").value = akadDocLang;
  prefacturaActivaId = baseObj?.id || ("PRE-" + Date.now().toString().slice(-5));
  prefacturaOrdenId = baseObj?.orden_id || "";
  setFields({ preFecha: baseObj?.fecha || formatIsoDate(new Date()), preTaxExempt: baseObj?.taxExempt || "no", preCliente: baseObj?.cliente || "", preTel: baseObj?.tel || "", preVehiculo: baseObj?.vehiculo || "", prePlaca: baseObj?.placa || "", preExtraDiag: baseObj?.extraDiag ?? "0", preSubidaEst: baseObj?.subidaEst ?? "0", preNotas: baseObj?.notas || "" });
  if ($("preLinesBox")) $("preLinesBox").innerHTML = "";
  const lines = Array.isArray(baseObj?.lines) && baseObj.lines.length ? baseObj.lines : [{ desc: "Diagnóstico y Escaneo", type: "labor", qty: 1, unit: 50 }];
  lines.forEach(l => agregarLineaPrefactura(l.desc, l.type, l.qty, l.unit));
  renderPrefacturaPreview();
  $("prefacturaModalBackdrop")?.classList.add("open");
}

function abrirModalPrefacturaDesdeOrden(orderId) {
  if (!isMasterAdmin()) return showToast("Solo Admin Mayor puede editar pre-facturas.", "error");
  const o = ordenesAdmin.find(x => x.id === orderId);
  if (!o) return abrirModalPrefactura(null);
  const lines = String(o.servicios || "").split(",").map(s => s.trim()).filter(Boolean).map(desc => {
    const match = servicesCatalog.find(s => desc.toLowerCase().includes(s.esTitle.toLowerCase()) || desc.toLowerCase().includes(s.enTitle.toLowerCase()));
    const isLabor = /diag|scan|escan/i.test(desc);
    return { desc, type: isLabor ? "labor" : "part", qty: 1, unit: match && typeof match.price === "number" ? match.price : parseMoneyAmount(o.precio_final) };
  });
  abrirModalPrefactura({ orden_id: o.id, fecha: String(o.hora_aproximada || "").split("|")[0].trim() || formatIsoDate(new Date()), cliente: o.cliente_nombre, tel: o.cliente_telefono, vehiculo: o.modelo, placa: o.placa, notas: o.direccion_referencia ? `Ref: ${o.direccion_referencia}` : "", lines: lines.length ? lines : [{ desc: o.servicios || "Servicio", type: "labor", qty: 1, unit: 0 }] });
}

function abrirPrefacturaDesdeDvi() {
  if (!isMasterAdmin()) return showToast("Solo Admin Mayor puede crear pre-facturas.", "error");
  const d = getDviDataActual();
  const lines = (d.items || []).filter(it => it.status === "urgent" || it.status === "warn").map(it => ({ desc: `${it.title}${it.note ? " — " + it.note : ""}`, type: "part", qty: 1, unit: 0 }));
  cerrarModalDvi();
  abrirModalPrefactura({ orden_id: d.orden_id || "", fecha: d.fecha, cliente: d.cliente_nombre, tel: d.cliente_telefono, vehiculo: d.vehiculo, placa: d.placa, notas: d.recomendacion || d.obd_codes || "", lines: lines.length ? lines : [{ desc: "Diagnóstico / Revisión DVI", type: "labor", qty: 1, unit: 50 }] });
}

const cerrarModalPrefactura = () => $("prefacturaModalBackdrop")?.classList.remove("open");

function calcularDatosPrefactura() {
  const lines = Array.from(document.querySelectorAll("#preLinesBox .akad-inv-line-row")).map(r => {
    const qty = Math.max(1, parseFloat(r.querySelector(".pre-qty").value) || 1), unit = Math.max(0, parseFloat(r.querySelector(".pre-unit").value) || 0), type = r.querySelector(".pre-type").value;
    return { desc: r.querySelector(".pre-desc").value.trim(), type, qty, unit, total: qty * unit };
  }).filter(l => l.desc || l.total > 0);
  const linesSum = Number(lines.reduce((s, l) => s + l.total, 0).toFixed(2));
  const extraDiag = Math.max(0, parseFloat($("preExtraDiag")?.value) || 0);
  const subidaEst = Math.max(0, parseFloat($("preSubidaEst")?.value) || 0);
  const subtotal = Number((linesSum + extraDiag + subidaEst).toFixed(2));
  const exempt = $("preTaxExempt")?.value === "yes", applyTax = !exempt && lines.some(l => l.type === "part");
  const tax = applyTax ? calcularFlSalesTax(subtotal) : 0;
  return { id: prefacturaActivaId, orden_id: prefacturaOrdenId, fecha: $("preFecha")?.value || formatIsoDate(new Date()), taxExempt: exempt ? "yes" : "no", applyTax, cliente: ($("preCliente")?.value || "").trim(), tel: ($("preTel")?.value || "").trim(), vehiculo: ($("preVehiculo")?.value || "").trim(), placa: ($("prePlaca")?.value || "").trim().toUpperCase(), extraDiag, subidaEst, notas: ($("preNotas")?.value || "").trim(), lines, subtotal, tax, total: Number((subtotal + tax).toFixed(2)) };
}

function buildPrefacturaHtml(p) {
  const logoSrc = akadLogoConfig ? imgUrl(akadLogoConfig, 420) : "";
  const subLine = `<div style="font-size:11px;color:#F26522;font-weight:800;">www.akad.repair</div><div style="font-size:10.5px;color:#E2E8F0;margin-top:3px;">549 N Goldenrod Rd Ste 5, Orlando, FL 32807-8219<br>Tel / WhatsApp: +1 321-914-6552 · ${esc(akadEmailConfig)}</div>`;
  const rightHtml = `<div><b>FL Sales Tax #:</b> 58-8020199366-3</div><div><b>FL LLC Doc #:</b> L25000086994</div><span class="akad-inv-status-quote">PRE-FACTURA</span>`;
  const extraRows = `${p.extraDiag > 0 ? `<tr><td style="text-align:center;">1</td><td><b>DIAGNÓSTICO / EXTRA INICIAL</b></td><td style="text-align:right;">${formatUsd(p.extraDiag)}</td><td style="text-align:right;"><b>${formatUsd(p.extraDiag)}</b></td></tr>` : ""}${p.subidaEst > 0 ? `<tr><td style="text-align:center;">1</td><td><b>SUBIDA / AJUSTE DE PRESUPUESTO</b></td><td style="text-align:right;">${formatUsd(p.subidaEst)}</td><td style="text-align:right;"><b>${formatUsd(p.subidaEst)}</b></td></tr>` : ""}`;
  const rows = (p.lines.length ? p.lines.map(l => `<tr><td style="text-align:center;">${l.qty}</td><td><b>${esc(l.desc || "Diagnóstico").toUpperCase()}</b></td><td style="text-align:right;">${formatUsd(l.unit)}</td><td style="text-align:right;"><b>${formatUsd(l.total)}</b></td></tr>`).join("") : "") + extraRows;
  const bodyRows = rows || `<tr><td colspan="4" style="text-align:center;color:#64748B;">Sin conceptos</td></tr>`;
  return `${buildDocBrandHeader(logoSrc, rightHtml, subLine)}<div class="akad-inv-body"><div class="akad-inv-banner"><span>PRE-FACTURA / PRESUPUESTO</span><span>SIN NÚMERO DE FACTURA</span></div><div class="akad-inv-info-grid"><div class="akad-inv-info-col"><div class="akad-inv-info-row"><b>CLIENTE:</b> ${esc(p.cliente || "—")}</div><div class="akad-inv-info-row"><b>TELÉFONO:</b> ${esc(p.tel || "—")}</div></div><div class="akad-inv-info-col"><div class="akad-inv-info-row"><b>FECHA:</b> ${esc(p.fecha)}</div><div class="akad-inv-info-row"><b>VEHÍCULO / PLACA:</b> ${esc(p.vehiculo || "—")} ${p.placa ? `(${esc(p.placa)})` : ""}</div></div></div><div class="akad-inv-table-wrap"><table class="akad-inv-table"><thead><tr><th style="width:62px;text-align:center;">CANT</th><th>DESCRIPCIÓN</th><th style="width:98px;text-align:right;">UNIT.</th><th style="width:92px;text-align:right;">TOTAL</th></tr></thead><tbody>${bodyRows}</tbody></table></div><div class="akad-inv-totals-wrap"><table class="akad-inv-totals-tbl"><tr><td style="text-align:right;font-weight:700;">SUBTOTAL:</td><td style="text-align:right;font-weight:800;">${formatUsd(p.subtotal)}</td></tr><tr><td style="text-align:right;font-weight:700;">${p.applyTax ? "6.5% FL TAX (EST.):" : "0% TAX (EXENTO):"}</td><td style="text-align:right;font-weight:800;">${formatUsd(p.tax)}</td></tr><tr class="akad-inv-totals-grand"><td style="text-align:right;">ESTIMADO (USD):</td><td style="text-align:right;">${formatUsd(p.total)}</td></tr></table></div>${p.notas ? `<div class="akad-inv-box"><b>DIAGNÓSTICO / NOTAS:</b> ${esc(p.notas)}</div>` : ""}</div></div>`;
}

const renderPrefacturaPreview = () => { if ($("prePreviewSheet")) $("prePreviewSheet").innerHTML = buildPrefacturaHtml(calcularDatosPrefactura()); };
const imprimirPrefacturaPDF = () => { const p = calcularDatosPrefactura(); openPrintWindow(akadDocLang, "PRE-FACTURA", buildPrefacturaHtml(p)); };

function convertirPrefacturaAFactura() {
  if (!isMasterAdmin()) return showToast("Solo Admin Mayor puede generar factura.", "error");
  const p = calcularDatosPrefactura();
  prefacturasAdmin = [p, ...prefacturasAdmin.filter(x => x.id !== p.id)];
  cerrarModalPrefactura(); cerrarModalDvi(); abrirModalFacturaLibre();
  invoiceOrderId = p.orden_id || "";
  invoiceSourcePrefacturaId = p.id;
  if ($("btnVolverAPrefactura")) $("btnVolverAPrefactura").style.display = "inline-flex";
  setFields({ invFecha: p.fecha, invClienteNombre: p.cliente, invClienteTel: p.tel, invVehiculo: p.vehiculo, invPlaca: p.placa, invNotas: p.notas, invEstatus: "PENDIENTE" });
  if ($("invTaxExempt")) $("invTaxExempt").checked = p.taxExempt === "yes";
  toggleInvTaxExempt();
  if ($("invLinesContainer")) $("invLinesContainer").innerHTML = "";
  const linesToAdd = p.lines.length ? p.lines.slice() : [{ desc: "Servicio", type: "labor", qty: 1, unit: 0 }];
  if (p.extraDiag > 0) linesToAdd.push({ desc: "Diagnóstico / extra inicial", type: "labor", qty: 1, unit: p.extraDiag });
  if (p.subidaEst > 0) linesToAdd.push({ desc: "Subida / ajuste de presupuesto", type: "part", qty: 1, unit: p.subidaEst });
  linesToAdd.forEach(l => agregarLineaFactura(l.desc, l.type, "", l.qty, l.unit));
  recalcularTotalesFactura();
  renderTablaPrefacturasAdmin();
  showToast(`Factura #${$("invNumberLabel")?.textContent || ""} generada desde Pre-factura en estado PENDIENTE.`, "success");
}

function volverAPrefacturaDesdeFactura() {
  if (!isMasterAdmin() || !invoiceSourcePrefacturaId) return cerrarModalFactura();
  const d = calcularDatosFacturaActual(), prev = prefacturasAdmin.find(x => x.id === invoiceSourcePrefacturaId);
  const base = { id: invoiceSourcePrefacturaId, orden_id: d.orden_id || prev?.orden_id || "", fecha: d.fecha, cliente: d.cliente_nombre, tel: d.cliente_telefono, vehiculo: d.vehiculo, placa: d.placa, taxExempt: d.taxExempt ? "yes" : "no", extraDiag: prev?.extraDiag ?? "0", subidaEst: prev?.subidaEst ?? "0", notas: d.notas, lines: d.lines.map(l => ({ desc: l.desc, type: l.type, qty: l.qty, unit: l.unit })) };
  prefacturasAdmin = [base, ...prefacturasAdmin.filter(x => x.id !== base.id)];
  renderTablaPrefacturasAdmin(); cerrarModalFactura(); abrirModalPrefactura(base);
}

// ==================== INSPECCIÓN DIGITAL (DVI) ====================
const poblarPresetsDvi = () => { if ($("dviPresetSelect")) $("dviPresetSelect").innerHTML = `<option value="">— SELECCIONAR PUNTO —</option>` + getDviPresetsAll().map((p, i) => `<option value="${i}">[${esc(p.sysEs)}] ${esc(p.es)}</option>`).join(""); };

function poblarCatalogoDvi() {
  const el = $("dviCatalogSelect"); if (!el) return;
  el.innerHTML = `<option value="">— SERVICIO AKAD —</option>` + servicesCatalog.map(s => `<option value="${esc(s.id)}">${esc(akadDocLang === "en" ? s.enTitle : s.esTitle)}</option>`).join("");
}

function agregarPuntoDviDesdeCatalogo() {
  const s = servicesCatalog.find(x => x.id === $("dviCatalogSelect")?.value); if (!s) return;
  const sys = /freno|brake/i.test(s.id) ? "FRENOS" : (/susp/i.test(s.id) ? "SUSPENSIÓN" : (/elec/i.test(s.id) ? "ELÉCTRICO" : "DIAGNÓSTICO"));
  agregarPuntoDvi(sys, akadDocLang === "en" ? s.enTitle : s.esTitle, "warn", "", []);
  $("dviCatalogSelect").value = "";
}

function abrirModalDvi(dviObj, orderObj) {
  poblarPresetsDvi(); poblarCatalogoDvi();
  dviActiveOrderId = dviObj?.orden_id || orderObj?.id || ""; dviActiveDriveUrl = dviObj?.drive_url || "";
  $("dviIdLabel").textContent = dviObj?.dvi_id || (orderObj ? `DVI-${orderObj.id}` : `DVI-${Date.now().toString().slice(-6)}`);
  setFields({ dviFecha: dviObj?.fecha || formatIsoDate(new Date()), dviIdioma: dviObj?.idioma || akadDocLang || "es", dviTecnico: dviObj?.tecnico || localStorage.getItem("akad_last_tech") || "AKAD Tech", dviClienteNombre: dviObj?.cliente_nombre || orderObj?.cliente_nombre || "", dviClienteTel: dviObj?.cliente_telefono || orderObj?.cliente_telefono || "", dviVehiculo: dviObj?.vehiculo || orderObj?.modelo || "", dviPlaca: dviObj?.placa || orderObj?.placa || "", dviMillaje: dviObj?.millaje || "", dviObdCodes: dviObj?.obd_codes || "", dviRecomendacion: dviObj?.recomendacion || "" });
  dviItemsState = Array.isArray(dviObj?.items) && dviObj.items.length ? JSON.parse(JSON.stringify(dviObj.items)) : [
    { sys: "FRENOS", sysEn: "BRAKES", title: "PASTILLAS DE FRENO DELANTERAS", titleEn: "FRONT BRAKE PADS", status: "ok", note: "", photos: [] },
    { sys: "MOTOR", sysEn: "ENGINE", title: "ACEITE DE MOTOR Y FUGAS", titleEn: "ENGINE OIL & LEAKS", status: "ok", note: "", photos: [] }
  ];
  renderDviItemsEditor(); renderDviPreview(); $("dviModalBackdrop").classList.add("open");
}

function abrirModalDviDesdeOrden(orderId) {
  const o = ordenesAdmin.find(x => x.id === orderId), ex = dvisAdmin.find(x => x.orden_id === orderId);
  abrirModalDvi(parseJsonSafe(ex?.dvi_json, null) || ex, o);
}

function editarDviExistente(dviId) {
  const row = dvisAdmin.find(x => x.dvi_id === dviId); if (!row) return;
  abrirModalDvi(parseJsonSafe(row.dvi_json, null) || row, null);
}

const cerrarModalDvi = () => $("dviModalBackdrop")?.classList.remove("open");

function agregarPuntoDviDesdePreset() {
  const idx = $("dviPresetSelect")?.value; if (idx === "") return;
  const p = getDviPresetsAll()[Number(idx)]; if (!p) return;
  agregarPuntoDvi(p.sysEs, p.es, "ok", "", [], p.sysEn, p.en); $("dviPresetSelect").value = "";
}

function agregarPuntoDvi(sys, title, status, note, photos, sysEn, titleEn) {
  dviItemsState.push({ sys: (sys || "").toUpperCase(), sysEn: (sysEn || "").toUpperCase(), title: (title || "").toUpperCase(), titleEn: (titleEn || "").toUpperCase(), status: status || "ok", note: (note || "").toUpperCase(), photos: photos || [] });
  renderDviItemsEditor(); renderDviPreview();
}

function guardarPuntoDviParaFuturo(idx) {
  const it = dviItemsState[idx]; if (!it?.title.trim()) return showToast("Escribe el nombre del punto antes de guardarlo.", "error");
  const custom = readCustomDviPresets();
  custom.push({ sysEs: (it.sys || "GENERAL").toUpperCase(), sysEn: (it.sysEn || it.sys || "GENERAL").toUpperCase(), es: it.title.toUpperCase(), en: (it.titleEn || it.title).toUpperCase() });
  localStorage.setItem("akad_custom_dvi_presets", JSON.stringify(custom));
  poblarPresetsDvi(); showToast(`Guardado "${it.title}" para futuros diagnósticos.`, "success");
}

const eliminarPuntoDvi = idx => { dviItemsState.splice(idx, 1); renderDviItemsEditor(); renderDviPreview(); };
const quitarFotoPuntoDvi = (idx, pIdx) => { dviItemsState[idx].photos.splice(pIdx, 1); renderDviItemsEditor(); renderDviPreview(); };

async function subirFotosPuntoDvi(idx, input) {
  for (const f of Array.from(input?.files || [])) { try { dviItemsState[idx].photos.push(await comprimirImagenFile(f, 1080, 0.8)); } catch (_) {} }
  if (input) input.value = ""; renderDviItemsEditor(); renderDviPreview();
}

async function traducirDviActual() {
  const target = $("dviIdioma")?.value || akadDocLang || "en";
  const out = await traducirTextosGAS([...dviItemsState.flatMap(it => [it.sys, it.title, it.note]), $("dviRecomendacion").value], target, "btnTraducirDvi");
  if (!out) return;
  dviItemsState.forEach((it, i) => {
    const [s, t, n] = [out[i * 3], out[i * 3 + 1], out[i * 3 + 2]];
    if (target === "en") { if (s) it.sysEn = s; if (t) it.titleEn = t; } else { if (s) it.sys = s; if (t) it.title = t; }
    if (n !== undefined) it.note = n;
  });
  if (out[dviItemsState.length * 3] !== undefined) $("dviRecomendacion").value = out[dviItemsState.length * 3];
  renderDviItemsEditor(); renderDviPreview();
}

function renderDviItemsEditor() {
  const box = $("dviItemsEditor"); if (!box) return;
  box.innerHTML = dviItemsState.map((it, idx) => `<div class="dvi-ed-item"><div style="display:grid;grid-template-columns:1.1fr 1.5fr 1fr auto auto;gap:5px;margin-bottom:6px;"><input class="admin-inline-input" style="padding:5px 7px;font-size:12px;" placeholder="SISTEMA (EJ. FRENOS)" value="${esc(it.sys)}" oninput="dviItemsState[${idx}].sys=this.value.toUpperCase();renderDviPreview()" /><input class="admin-inline-input" style="padding:5px 7px;font-size:12px;" placeholder="ESCRIBE EL PUNTO REVISADO..." value="${esc(it.title)}" oninput="dviItemsState[${idx}].title=this.value.toUpperCase();renderDviPreview()" /><select class="admin-inline-input" style="padding:5px 7px;font-size:12px;" onchange="dviItemsState[${idx}].status=this.value;renderDviPreview()">${optsHtml([["ok", "🟢 BUEN ESTADO"], ["warn", "🟡 ATENCIÓN FUTURA"], ["urgent", "🔴 URGENTE"]], it.status)}</select><button type="button" class="btn btn-soft btn-sm" title="Guardar punto para futuros diagnósticos" onclick="guardarPuntoDviParaFuturo(${idx})">💾</button><button type="button" class="btn btn-danger btn-sm" onclick="eliminarPuntoDvi(${idx})">✕</button></div><input class="admin-inline-input" style="padding:5px 7px;font-size:12px;margin-bottom:6px;" placeholder="OBSERVACIÓN / HALLAZGO..." value="${esc(it.note)}" oninput="dviItemsState[${idx}].note=this.value.toUpperCase();renderDviPreview()" /><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><input type="file" accept="image/*" multiple style="font-size:11px;max-width:220px;" onchange="subirFotosPuntoDvi(${idx}, this)" /><div class="dvi-photos-row">${(it.photos || []).map((ph, pIdx) => `<div style="position:relative;"><img class="dvi-photo-thumb" src="${esc(imgUrl(ph, 240))}" /><button type="button" style="position:absolute;top:2px;right:2px;background:#DC2626;color:#FFF;border:none;border-radius:50%;width:18px;height:18px;font-size:10px;cursor:pointer;" onclick="quitarFotoPuntoDvi(${idx},${pIdx})">✕</button></div>`).join("")}</div></div></div>`).join("");
}

function getDviDataActual() {
  const tecnico = ($("dviTecnico")?.value || "").trim();
  if (tecnico) try { localStorage.setItem("akad_last_tech", tecnico); } catch (_) {}
  return { dvi_id: $("dviIdLabel").textContent.trim(), orden_id: dviActiveOrderId, fecha: $("dviFecha").value || formatIsoDate(new Date()), idioma: $("dviIdioma").value || "es", tecnico, cliente_nombre: $("dviClienteNombre").value.trim(), cliente_telefono: $("dviClienteTel").value.trim(), vehiculo: $("dviVehiculo").value.trim(), placa: $("dviPlaca").value.trim().toUpperCase(), millaje: $("dviMillaje").value.trim(), obd_codes: $("dviObdCodes").value.trim(), recomendacion: $("dviRecomendacion").value.trim(), drive_url: dviActiveDriveUrl, items: dviItemsState };
}

function buildDviInnerHtml(d) {
  const isEn = d.idioma === "en", presets = getDviPresetsAll();
  const L = isEn
    ? { title: "DIGITAL VEHICLE INSPECTION REPORT", sub: "Multi-Point Inspection", date: "DATE", tech: "TECHNICIAN", client: "CUSTOMER", veh: "VEHICLE", plate: "PLATE", odo: "ODOMETER", ok: "Good Condition", warn: "Future Attention", urgent: "Immediate Attention", obd: "OBD-II SCANNER CODES", rec: "TECHNICIAN RECOMMENDATION & NOTES", pts: "Inspection Details" }
    : { title: "REPORTE DE INSPECCIÓN DIGITAL (DVI)", sub: "Inspección Multipunto", date: "FECHA", tech: "TÉCNICO", client: "CLIENTE", veh: "VEHÍCULO", plate: "PLACA", odo: "ODÓMETRO", ok: "En buen estado", warn: "Atención futura", urgent: "Atención inmediata", obd: "CÓDIGOS DE ESCÁNER OBD-II", rec: "OBSERVACIÓN / RECOMENDACIÓN DEL TÉCNICO", pts: "Detalles de la Inspección" };
  const cnt = s => d.items.filter(x => x.status === s).length;
  const stLabel = s => s === "urgent" ? `🔴 ${L.urgent.toUpperCase()}` : (s === "warn" ? `🟡 ${L.warn.toUpperCase()}` : `🟢 ${L.ok.toUpperCase()}`);
  const itemsHtml = d.items.filter(it => it.title || it.sys || it.note || it.photos?.length).map(it => {
    const m = presets.find(p => p.es === it.title);
    const tOut = isEn ? (it.titleEn || m?.en || it.title) : it.title, sOut = isEn ? (it.sysEn || m?.sysEn || it.sys) : it.sys;
    return `<div class="dvi-item-card ${esc(it.status)}"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;"><div><b style="font-size:12px;">${esc(tOut)}</b>${sOut ? ` <span style="font-size:10.5px;color:#64748B;">· ${esc(sOut)}</span>` : ""}</div><span style="font-size:10px;font-weight:900;">${stLabel(it.status)}</span></div>${it.note ? `<div style="font-size:11px;color:#334155;">${esc(it.note)}</div>` : ""}${it.photos?.length ? `<div class="dvi-photos-row">${it.photos.map(ph => `<img class="dvi-photo-thumb" src="${esc(imgUrl(ph, 480))}" />`).join("")}</div>` : ""}</div>`;
  }).join("");
  const subLineDvi = `<div style="font-size:11px;color:#F26522;font-weight:800;letter-spacing:.3px;">www.akad.repair</div><div style="font-size:10.5px;color:#E2E8F0;margin-top:3px;line-height:1.4;">549 N Goldenrod Rd Ste 5, Orlando, FL 32807-8219<br>Tel / WhatsApp: +1 321-914-6552 · ${esc(akadEmailConfig)}</div>`;
  const rightDvi = `<span class="akad-inv-pill">${esc(d.dvi_id)}</span><div style="margin-top:4px;">${L.date}: <b>${esc(d.fecha)}</b></div><div>${L.tech}: <b>${esc(d.tecnico || "AKAD")}</b></div>`;
  return `${buildDocBrandHeader(akadLogoConfig ? imgUrl(akadLogoConfig, 420) : "", rightDvi, subLineDvi)}<div class="akad-inv-body"><div class="akad-inv-banner"><span>${L.title}</span><span>${L.sub}</span></div><div class="akad-inv-info-grid"><div class="akad-inv-info-col"><div class="akad-inv-info-row"><b>${L.client}:</b> ${esc(d.cliente_nombre || "—")}</div><div class="akad-inv-info-row"><b>TEL:</b> ${esc(d.cliente_telefono || "—")}</div></div><div class="akad-inv-info-col"><div class="akad-inv-info-row"><b>${L.veh}:</b> ${esc(d.vehiculo || "—")}</div><div class="akad-inv-info-row"><b>${L.plate}:</b> ${esc(d.placa || "—")} · <b>${L.odo}:</b> ${esc(d.millaje || "—")}</div></div></div><div class="dvi-summary-grid"><div class="dvi-sum-card ok"><div style="font-size:18px;font-weight:900;">${cnt("ok")}</div><b>${L.ok}</b></div><div class="dvi-sum-card warn"><div style="font-size:18px;font-weight:900;">${cnt("warn")}</div><b>${L.warn}</b></div><div class="dvi-sum-card urgent"><div style="font-size:18px;font-weight:900;">${cnt("urgent")}</div><b>${L.urgent}</b></div></div>${d.obd_codes ? `<div class="akad-inv-box"><b>${L.obd}:</b> ${esc(d.obd_codes)}</div>` : ""}<div style="font-size:12px;font-weight:900;margin:8px 0 6px;">${L.pts} (${d.items.length})</div>${itemsHtml}${d.recomendacion ? `<div class="akad-inv-box" style="margin-top:8px;"><b>${L.rec}:</b><br>${esc(d.recomendacion)}</div>` : ""}<div style="text-align:center;font-size:9.5px;color:#64748B;margin-top:12px;">AKAD Mobile Mechanics Car Repair &amp; Maintenance LLC · Orlando, FL</div></div></div>`;
}

const renderDviPreview = () => { if ($("dviPreviewSheet")) $("dviPreviewSheet").innerHTML = buildDviInnerHtml(getDviDataActual()); };
const imprimirDviPDF = () => { const d = getDviDataActual(); openPrintWindow(d.idioma, d.dvi_id, buildDviInnerHtml(d)); };

function enviarDviWhatsApp() {
  const d = getDviDataActual(), isEn = d.idioma === "en", cnt = s => d.items.filter(x => x.status === s).length;
  openWhatsAppText(d.cliente_telefono, isEn
    ? [`*DIGITAL INSPECTION REPORT ${d.dvi_id} — AKAD Mobile Mechanics*`, `Vehicle: ${d.vehiculo || "—"} (${d.placa || "—"})`, `🟢 Good: ${cnt("ok")} | 🟡 Future: ${cnt("warn")} | 🔴 Urgent: ${cnt("urgent")}`, d.obd_codes && `OBD-II Codes: ${d.obd_codes}`, d.recomendacion && `Technician Note: ${d.recomendacion}`, d.drive_url && `📄 View Full Report PDF: ${d.drive_url}`]
    : [`*REPORTE DE INSPECCIÓN ${d.dvi_id} — AKAD Mobile Mechanics*`, `Vehículo: ${d.vehiculo || "—"} (${d.placa || "—"})`, `🟢 Buen estado: ${cnt("ok")} | 🟡 Futuro: ${cnt("warn")} | 🔴 Urgente: ${cnt("urgent")}`, d.obd_codes && `Códigos OBD-II: ${d.obd_codes}`, d.recomendacion && `Recomendación: ${d.recomendacion}`, d.drive_url && `📄 Ver Reporte PDF completo: ${d.drive_url}`]);
}

async function guardarDviAdmin() {
  const d = getDviDataActual();
  await runAdminAction({ btnId: "btnGuardarDvi", toastMsg: `Inspección ${d.dvi_id} guardada en Google Drive.`, errFallback: "Error al guardar inspección.", payload: { action: "saveDvi", dvi_json: JSON.stringify(d), html_dvi: buildDocPrintHtml(d.idioma, d.dvi_id, buildDviInnerHtml(d)) }, onOk: r => { dviActiveDriveUrl = r.drive_url || ""; dvisAdmin = r.dvis || []; renderTablaDviAdmin(); cerrarModalDvi(); } });
}

function renderTablaDviAdmin() {
  const body = $("adminDviBody"); if (!body) return;
  const q = ($("filtroDviTexto")?.value || "").trim().toLowerCase(), m = isMasterAdmin();
  const rows = dvisAdmin.filter(d => !q || `${d.dvi_id} ${d.orden_id} ${d.cliente_nombre} ${d.vehiculo} ${d.placa}`.toLowerCase().includes(q));
  body.innerHTML = rows.length ? rows.map(d => `<tr><td><b>${esc(d.dvi_id)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(d.fecha)} ${d.orden_id ? `· ${esc(d.orden_id)}` : ""}</div></td><td><b>${esc(d.cliente_nombre)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(d.vehiculo)} ${esc(d.placa)}</div></td><td>🟢 ${d.resumen_ok} · 🟡 ${d.resumen_warn} · 🔴 ${d.resumen_urgent}</td><td>${esc(d.tecnico || "AKAD")}<div style="font-size:11px;color:var(--muted);">${d.idioma === "en" ? "🇺🇸 EN" : "🇪🇸 ES"}</div></td><td><div class="action-btns"><button type="button" class="btn btn-soft btn-sm" onclick="editarDviExistente('${esc(d.dvi_id)}')">✏️ Editar</button>${d.drive_url ? `<a class="btn btn-dark btn-sm" href="${esc(d.drive_url)}" target="_blank" rel="noopener noreferrer">📄 PDF</a>` : ""}${m ? `<button type="button" class="btn btn-danger btn-sm" onclick="eliminarDviAdmin('${esc(d.dvi_id)}')">✕</button>` : ""}</div></td></tr>`).join("") : emptyRow(5, "No hay inspecciones registradas.");
}

async function eliminarDviAdmin(dvi_id) {
  if (!isMasterAdmin() || !(await openConfirmModal("Eliminar inspección", `¿Eliminar el reporte ${dvi_id}?`, "Sí, eliminar"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "deleteDvi", dvi_id }, toastMsg: "Inspección eliminada.", onOk: r => { dvisAdmin = r.dvis || []; renderTablaDviAdmin(); } });
}

// ==================== LOTES, FINANZAS, FIDELIDAD, SERVICIOS Y CONFIG ====================
async function guardarLoteInventarioAdmin(ev) {
  ev.preventDefault();
  await runAdminAction({ btnId: "btnGuardarLote", statusId: "loteStatusMsg", loadingMsg: "Guardando lote...", okMsg: "Lote registrado y cargado al balance.", toastMsg: "Lote registrado.", errFallback: "Error al guardar lote.", payload: { action: "saveInventarioLote", fecha: $("loteFecha").value, producto: $("loteProducto").value.trim(), lote_ref: $("loteRef").value.trim(), cantidad: $("loteCantidad").value, costo_total: $("loteCostoTotal").value, proveedor: $("loteProveedor").value.trim(), metodo_pago: $("loteMetodoPago").value, notas: $("loteNotas").value.trim(), registrar_gasto: true }, onOk: r => { $("formAdminLote").reset(); $("loteFecha").value = formatIsoDate(new Date()); inventarioAdmin = r.inventario || []; gastosAdmin = r.gastos || []; renderTablaLotesAdmin(); } });
}

async function eliminarLoteAdmin(id) {
  if (!(await openConfirmModal("Eliminar lote", `¿Eliminar el lote ${id} y su gasto asociado?`, "Sí, eliminar"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "deleteInventarioLote", id }, toastMsg: "Lote eliminado.", onOk: r => { inventarioAdmin = r.inventario || []; gastosAdmin = r.gastos || []; renderTablaLotesAdmin(); } });
}

function renderTablaLotesAdmin() {
  const body = $("adminLotesBody"); if (!body) return;
  const q = ($("filtroLotesAdmin")?.value || "").trim().toLowerCase();
  const rows = inventarioAdmin.filter(l => !q || `${l.producto} ${l.lote_ref} ${l.proveedor} ${l.notas} ${l.fecha}`.toLowerCase().includes(q));
  body.innerHTML = rows.length ? rows.map(l => `<tr><td><b>${esc(l.fecha)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(l.lote_ref || l.id)}</div></td><td><b>${esc(l.producto)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(l.proveedor || "—")} ${l.notas ? `· ${esc(l.notas)}` : ""}</div></td><td>${l.cantidad} u. · ${formatUsd(l.costo_unitario)}/u</td><td><b>${formatUsd(l.costo_total)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(l.metodo_pago)}</div></td><td><button type="button" class="btn btn-danger btn-sm" onclick="eliminarLoteAdmin('${esc(l.id)}')">✕</button></td></tr>`).join("") : emptyRow(5, "No hay lotes registrados.");
}

const seleccionarHoyFinanzas = () => { if ($("finFechaFiltro")) $("finFechaFiltro").value = formatIsoDate(new Date()); renderFinanzasPanel(); };
const inFinPeriod = (iso, p, ref) => p === "all" || (Boolean(iso) && (p === "day" ? iso === ref : p === "month" ? iso.slice(0, 7) === ref.slice(0, 7) : p === "week" ? ((new Date(ref + "T00:00:00") - new Date(iso + "T00:00:00")) / 86400000) >= 0 && ((new Date(ref + "T00:00:00") - new Date(iso + "T00:00:00")) / 86400000) <= 6 : true));

async function renderFinanzasPanel() {
  if (!isMasterAdmin()) return;
  const period = $("finPeriodoFiltro")?.value || "month", ref = $("finFechaFiltro")?.value || formatIsoDate(new Date());
  const paid = ordenesAdmin.filter(o => o.pagado && inFinPeriod(o.fecha_cobro || String(o.fecha_registro || "").slice(0, 10), period, ref));
  const fGastos = gastosAdmin.filter(g => inFinPeriod(g.fecha, period, ref)), fCruces = crucesAdmin.filter(c => inFinPeriod(c.fecha, period, ref));
  let brutos = 0, taxT = 0, repT = 0, gasT = 0;
  const cuentas = { POS: { in: 0, out: 0, xfer: 0 }, PayPal: { in: 0, out: 0, xfer: 0 }, "Cash App": { in: 0, out: 0, xfer: 0 }, Cash: { in: 0, out: 0, xfer: 0 } }, exCat = {}, sStat = {};

  paid.forEach(o => {
    const base = parseMoneyAmount(o.precio_final), extra = parseMoneyAmount(o.monto_extra), tax = parseMoneyAmount(o.tax_cobrado), rep = parseMoneyAmount(o.costo_repuestos), tot = base + extra + tax;
    brutos += tot; taxT += tax; repT += rep;
    if (extra > 0) { const c = o.categoria_extra || "Otro Extra"; (exCat[c] ||= { count: 0, total: 0 }).count++; exCat[c].total += extra; }
    const d = parseJsonSafe(o.pago_desglose_json, null); let mix = false;
    if (d) Object.keys(cuentas).forEach(k => { if (Number(d[k]) > 0) { cuentas[k].in += Number(d[k]); mix = true; } });
    if (!mix) cuentas[cuentas[o.metodo_pago] ? o.metodo_pago : "POS"].in += tot;
    const nm = (String(o.servicios || "General").split(",")[0] || "General").trim().slice(0, 26), st = (sStat[nm] ||= { count: 0, rev: 0, cost: 0, mins: 0, minCount: 0 });
    st.count++; st.rev += base + extra; st.cost += rep;
    const mn = parseFloat(o.minutos_trabajo); if (mn > 0) { st.mins += mn; st.minCount++; }
  });
  fGastos.forEach(g => { gasT += g.monto; cuentas[cuentas[g.metodo_pago] ? g.metodo_pago : "Cash"].out += g.monto; });
  fCruces.forEach(c => { if (cuentas[c.origen]) cuentas[c.origen].xfer -= c.monto; if (cuentas[c.destino]) cuentas[c.destino].xfer += c.monto; });

  const neta = brutos - taxT - repT - gasT;
  $("finKpiGrid").innerHTML = `<div class="finance-kpi-card highlight"><div class="finance-kpi-label">Ingresos Cobrados</div><div class="finance-kpi-val">${formatUsd(brutos)}</div><div class="finance-kpi-sub">${paid.length} orden(es) cobradas</div></div><div class="finance-kpi-card"><div class="finance-kpi-label">Gastos + Repuestos</div><div class="finance-kpi-val">${formatUsd(gasT + repT)}</div><div class="finance-kpi-sub">Operativos: ${formatUsd(gasT)}</div></div><div class="finance-kpi-card"><div class="finance-kpi-label">FL Sales Tax (6.5%)</div><div class="finance-kpi-val">${formatUsd(taxT)}</div><div class="finance-kpi-sub">Impuesto recaudado</div></div><div class="finance-kpi-card highlight"><div class="finance-kpi-label">Utilidad Neta Est.</div><div class="finance-kpi-val" style="color:${neta >= 0 ? "#15803D" : "#B91C1C"};">${formatUsd(neta)}</div><div class="finance-kpi-sub">Después de gastos y tax</div></div>`;
  const exRows = Object.entries(exCat);
  $("finExtrasCatBody").innerHTML = exRows.length ? exRows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.count}</td><td><b>${formatUsd(v.total)}</b></td></tr>`).join("") : emptyRow(3, "Sin extras en el periodo.");
  $("finCuentasBody").innerHTML = Object.entries(cuentas).map(([k, c]) => `<tr><td><b>${esc(k)}</b></td><td>${formatUsd(c.in)}</td><td>${formatUsd(c.out)}</td><td>${formatUsd(c.xfer)}</td><td><b>${formatUsd(c.in - c.out + c.xfer)}</b></td></tr>`).join("");
  $("finGastosBody").innerHTML = fGastos.length ? fGastos.map(g => `<tr><td><b>${esc(g.concepto)}</b><div style="font-size:11px;color:var(--muted);">${esc(g.fecha)} · ${esc(g.categoria)}</div></td><td>${esc(g.metodo_pago)}</td><td><b>${formatUsd(g.monto)}</b></td><td><button type="button" class="btn btn-danger btn-sm" onclick="eliminarGastoAdmin('${esc(g.id)}')">✕</button></td></tr>`).join("") : emptyRow(4, "Sin gastos en el periodo.");
  $("finCrucesBody").innerHTML = fCruces.length ? fCruces.map(c => `<tr><td><b>${esc(c.origen)} → ${esc(c.destino)}</b><div style="font-size:11px;color:var(--muted);">${esc(c.fecha)} ${c.nota ? `· ${esc(c.nota)}` : ""}</div></td><td><b>${formatUsd(c.monto)}</b></td><td><button type="button" class="btn btn-danger btn-sm" onclick="eliminarCruceAdmin('${esc(c.id)}')">✕</button></td></tr>`).join("") : emptyRow(3, "Sin cruces en el periodo.");

  try {
    await loadChartJs();
    const top = Object.entries(sStat).sort((a, b) => b[1].rev - a[1].rev).slice(0, 6), labels = top.map(([k]) => k), opt = { responsive: true, maintainAspectRatio: false };
    const draw = (id, cfg) => { chartInstances[id]?.destroy(); const ctx = $(id)?.getContext("2d"); if (ctx) chartInstances[id] = new Chart(ctx, cfg); };
    draw("chartServiciosTop", { type: "bar", data: { labels, datasets: [{ label: "Ventas ($)", data: top.map(([, v]) => v.rev), backgroundColor: "#F26522" }] }, options: opt });
    draw("chartRentabilidadSrv", { type: "bar", data: { labels, datasets: [{ label: "Neto ($)", data: top.map(([, v]) => v.rev - v.cost), backgroundColor: "#16A34A" }, { label: "Costo ($)", data: top.map(([, v]) => v.cost), backgroundColor: "#94A3B8" }] }, options: opt });
    draw("chartTiemposSrv", { type: "bar", data: { labels, datasets: [{ label: "Min promedio", data: top.map(([, v]) => v.minCount ? Math.round(v.mins / v.minCount) : 0), backgroundColor: "#2563EB" }] }, options: opt });
    draw("chartMetodosPago", { type: "doughnut", data: { labels: Object.keys(cuentas), datasets: [{ data: Object.values(cuentas).map(c => c.in), backgroundColor: ["#F26522", "#2563EB", "#16A34A", "#F59E0B"] }] }, options: opt });
  } catch (_) {}
}

const guardarGastoAdmin = ev => (ev.preventDefault(), runAdminAction({ btnId: "btnGuardarGasto", statusId: "gastoStatusMsg", toastMsg: "Gasto registrado.", payload: { action: "saveGasto", fecha: $("gastoFecha").value, monto: $("gastoMonto").value, categoria: $("gastoCategoria").value, metodo_pago: $("gastoMetodo").value, concepto: $("gastoConcepto").value.trim() }, onOk: r => { $("formAdminGasto").reset(); $("gastoFecha").value = formatIsoDate(new Date()); gastosAdmin = r.gastos || []; renderFinanzasPanel(); } }));
const eliminarGastoAdmin = async id => (await openConfirmModal("Eliminar gasto", "¿Eliminar este gasto operativo?", "Sí, eliminar")) && runAdminAction({ allowGet: true, payload: { action: "deleteGasto", id }, onOk: r => { gastosAdmin = r.gastos || []; renderFinanzasPanel(); } });
const guardarCruceAdmin = ev => (ev.preventDefault(), runAdminAction({ btnId: "btnGuardarCruce", statusId: "cruceStatusMsg", toastMsg: "Cruce de caja registrado.", payload: { action: "saveCruceCaja", fecha: $("cruceFecha").value, monto: $("cruceMonto").value, origen: $("cruceOrigen").value, destino: $("cruceDestino").value, nota: $("cruceNota").value.trim() }, onOk: r => { $("formAdminCruce").reset(); $("cruceFecha").value = formatIsoDate(new Date()); crucesAdmin = r.cruces || []; renderFinanzasPanel(); } }));
const eliminarCruceAdmin = async id => (await openConfirmModal("Eliminar cruce", "¿Eliminar este movimiento?", "Sí, eliminar")) && runAdminAction({ allowGet: true, payload: { action: "deleteCruceCaja", id }, onOk: r => { crucesAdmin = r.cruces || []; renderFinanzasPanel(); } });

function renderTablaClientesAdmin() {
  const body = $("adminClientesBody"); if (!body) return;
  const q = ($("filtroClientesAdmin")?.value || "").trim().toLowerCase();
  const rows = clientesAdmin.filter(c => !q || `${c.nombre} ${c.telefono} ${c.placa} ${c.vehiculo} ${c.id}`.toLowerCase().includes(q));
  body.innerHTML = rows.length ? rows.map(c => {
    const wa = buildGiftCardWhatsappInfo(c), stamps = [1, 2, 3, 4, 5, 6].map(n => `<button type="button" class="stamp-check-btn ${n === 6 ? "free-btn" : ""} ${n <= c.sellos_aceite ? "checked" : ""}" onclick="setSellosClienteAdmin('${esc(c.id)}',${n === c.sellos_aceite ? n - 1 : n})">${n === 6 ? "🎁" : n}</button>`).join("");
    return `<tr><td><b>${esc(c.nombre)}</b><div style="font-size:11.5px;color:var(--muted);">ID: <b>${esc(c.id)}</b> · ${esc(c.telefono || "Sin tel")} ${c.placa ? `· ${esc(c.placa)}` : ""}${c.vehiculo ? ` · ${esc(c.vehiculo)}` : ""}</div></td><td><label class="check-pill-label"><input type="checkbox" ${c.en_fidelidad_aceite ? "checked" : ""} onchange="toggleFidelidadClienteAdmin('${esc(c.id)}',this.checked)" /><span>${c.en_fidelidad_aceite ? "Activo" : "Inactivo"}</span></label><div style="font-size:11px;color:var(--muted);margin-top:3px;">Canjes: ${c.canjes_gratis || 0}</div></td><td><div class="admin-stamp-bar">${stamps}</div>${c.sellos_aceite >= 5 ? `<button type="button" class="btn btn-soft btn-sm" style="margin-top:5px;" onclick="resetCicloClienteAdmin('${esc(c.id)}')">🔄 Canjear y reiniciar</button>` : ""}</td><td><div class="action-btns"><button type="button" class="btn btn-primary btn-sm" onclick="descargarTarjetaClienteAdmin('${esc(c.id)}')">JPG</button><a class="btn btn-wa-mini" style="margin-top:0;" href="${esc(wa.waHref)}" target="_blank" rel="noopener noreferrer">💬</a><button type="button" class="btn btn-soft btn-sm" onclick="editarClienteAdmin('${esc(c.id)}')">✏️</button><button type="button" class="btn btn-danger btn-sm" onclick="borrarClienteAdmin('${esc(c.id)}')">✕</button></div></td></tr>`;
  }).join("") : emptyRow(4, "No hay clientes registrados.");
}

const syncClienteLocal = (id, ex) => {
  const idx = clientesAdmin.findIndex(x => x.id === id);
  if (idx !== -1) {
    clientesAdmin[idx] = Object.assign({}, clientesAdmin[idx], ex);
    renderTablaClientesAdmin();
  }
};
const guardarClienteAdmin = ev => (ev.preventDefault(), runAdminAction({ btnId: "btnGuardarCliAdmin", statusId: "admCliStatusMsg", toastMsg: "Cliente guardado.", payload: { action: "saveClienteFidelidad", id: $("admCliId").value.trim(), nombre: $("admCliNombre").value.trim(), telefono: $("admCliTel").value.trim(), vehiculo: $("admCliVehiculo").value.trim(), placa: $("admCliPlaca").value.trim().toUpperCase(), sellos_aceite: $("admCliSellos").value, en_fidelidad_aceite: $("admCliFidelidad").checked }, onOk: async r => { if (r?.client) { const i = clientesAdmin.findIndex(x => x.id === r.client.id); if (i !== -1) clientesAdmin[i] = r.client; else clientesAdmin.unshift(r.client); renderTablaClientesAdmin(); } limpiarFormClienteAdmin(); await cargarPanelTaller(false); } }));
function editarClienteAdmin(id) {
  const c = clientesAdmin.find(x => x.id === id); if (!c) return;
  setFields({ admCliId: c.id, admCliNombre: c.nombre, admCliTel: c.telefono || "", admCliVehiculo: c.vehiculo || "", admCliPlaca: c.placa || "", admCliSellos: c.sellos_aceite || 0 });
  $("admCliFidelidad").checked = Boolean(c.en_fidelidad_aceite); $("btnCancelarCliAdmin").style.display = "inline-flex";
}
const limpiarFormClienteAdmin = () => { $("formAdminCliente")?.reset(); $("admCliId").value = ""; $("admCliFidelidad").checked = true; if ($("btnCancelarCliAdmin")) $("btnCancelarCliAdmin").style.display = "none"; };
const updateClienteCampo = (id, ex) => {
  const c = clientesAdmin.find(x => x.id === id); if (!c || !canUseLoyalty()) return;
  const prev = Object.assign({}, c);
  syncClienteLocal(id, ex);
  return runAdminAction({ allowGet: true, payload: Object.assign({ action: "saveClienteFidelidad", id: c.id, nombre: c.nombre, telefono: c.telefono, placa: c.placa, vehiculo: c.vehiculo, en_fidelidad_aceite: c.en_fidelidad_aceite, sellos_aceite: c.sellos_aceite }, ex), onOk: async r => { if (r?.client) syncClienteLocal(id, r.client); await cargarPanelTaller(false); }, errFallback: "No se pudo actualizar el club." }).then(res => { if (!res) { const i = clientesAdmin.findIndex(x => x.id === id); if (i !== -1) { clientesAdmin[i] = prev; renderTablaClientesAdmin(); } } });
};
const setSellosClienteAdmin = (id, sellos_aceite) => updateClienteCampo(id, { en_fidelidad_aceite: true, sellos_aceite: Math.max(0, Math.min(6, Number(sellos_aceite) || 0)) });
const toggleFidelidadClienteAdmin = (id, en_fidelidad_aceite) => updateClienteCampo(id, { en_fidelidad_aceite });
const resetCicloClienteAdmin = async id => canUseLoyalty() && (await openConfirmModal("Canjear 6° cambio gratis", "¿Registrar canje gratis y reiniciar los sellos a 0?", "Sí, canjear")) && runAdminAction({ allowGet: true, payload: { action: "resetCicloFidelidad", id, sumar_canje: true }, toastMsg: "Ciclo reiniciado.", onOk: async r => { if (r?.client) syncClienteLocal(id, r.client); await cargarPanelTaller(false); } });
const borrarClienteAdmin = async id => canUseLoyalty() && (await openConfirmModal("Eliminar cliente", `¿Eliminar al cliente ${id} del club de fidelidad?`, "Sí, eliminar")) && runAdminAction({ allowGet: true, payload: { action: "deleteCliente", id }, toastMsg: "Cliente eliminado.", onOk: async () => { clientesAdmin = clientesAdmin.filter(x => x.id !== id); renderTablaClientesAdmin(); await cargarPanelTaller(false); } });
const descargarTarjetaClienteAdmin = id => { const c = clientesAdmin.find(x => x.id === id); if (c) generarTarjetaFidelidadJPG(c); };

async function guardarPinesAdmin() {
  const staff = ($("cfgPinStaff")?.value || "").trim(), master = ($("cfgPinMaster")?.value || "").trim();
  if (!staff && !master) return setStatus("pinConfigStatusMsg", "Escribe al menos un PIN nuevo.", true);
  setStatus("pinConfigStatusMsg", "Guardando en bóveda...");
  try {
    if (staff) await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "admin_pin_staff", valor: staff }, { allowGetFallback: false });
    if (master) { await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "admin_pin_master", valor: master }, { allowGetFallback: false }); currentAdminPin = master; }
    $("cfgPinStaff").value = $("cfgPinMaster").value = "";
    setStatus("pinConfigStatusMsg", "PIN(s) actualizados en la bóveda."); showToast("PINs actualizados.", "success");
  } catch (err) { setStatus("pinConfigStatusMsg", err.message || "Error", true); }
}

const guardarCorreoAkad = () => { const valor = ($("akadEmailInput")?.value || "").trim(); return valor && runAdminAction({ statusId: "emailStatusMsg", allowGet: true, loadingMsg: "Guardando...", okMsg: "Correo actualizado.", payload: { action: "saveConfig", clave: "akad_email", valor }, onOk: () => { akadEmailConfig = valor; renderCorreoAkad(); } }); };

function exportarCanvasOptimizado(c, q = 0.84) {
  for (const m of ["image/webp", "image/jpeg"]) { try { const u = c.toDataURL(m, q); if (u.startsWith("data:" + m)) return u; } catch (_) {} }
  return c.toDataURL("image/jpeg", q);
}

function comprimirImagenFile(file, maxSide = 1200, quality = 0.84) {
  return new Promise((res, rej) => {
    const r = new FileReader(); r.onerror = () => rej(new Error("No se pudo leer la imagen."));
    r.onload = () => {
      const img = new Image(); img.onerror = () => rej(new Error("Formato de imagen no soportado."));
      img.onload = () => {
        let { width: w, height: h } = img;
        if (w > maxSide || h > maxSide) { const sc = Math.min(maxSide / w, maxSide / h); w = Math.round(w * sc); h = Math.round(h * sc); }
        const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
        c.getContext("2d").drawImage(img, 0, 0, w, h); res(exportarCanvasOptimizado(c, quality));
      };
      img.src = r.result;
    };
    r.readAsDataURL(file);
  });
}

const uploadConfigImage = (ev, o) => { const f = ev.target?.files?.[0]; if (!f) return; setStatus(o.statusId, o.loadingMsg); comprimirImagenFile(f, o.maxSide, 0.88).then(u => runAdminAction({ statusId: o.statusId, okMsg: o.okMsg, payload: { action: "saveConfig", clave: o.key, valor: u }, onOk: r => o.onDone(r.valor || u) })).catch(e => setStatus(o.statusId, e.message || "Error", true)); };
const resetConfigImage = (statusId, clave, okMsg, onOk) => runAdminAction({ statusId, allowGet: true, okMsg, payload: { action: "saveConfig", clave, valor: "" }, onOk });
const subirLogoAdmin = ev => uploadConfigImage(ev, { statusId: "logoStatusMsg", loadingMsg: "Optimizando y subiendo logo a Drive...", okMsg: "Logo actualizado en Drive.", key: "akad_logo", maxSide: 480, onDone: v => { akadLogoConfig = v; applySavedLogo(v); } });
const resetearLogoAdmin = () => resetConfigImage("logoStatusMsg", "akad_logo", "Logo restaurado.", () => { akadLogoConfig = ""; applySavedLogo(""); });
const subirLoyaltyLogoAdmin = ev => uploadConfigImage(ev, { statusId: "loyaltyLogoStatusMsg", loadingMsg: "Subiendo logo a Drive...", okMsg: "Logo de fidelidad actualizado.", key: "akad_loyalty_logo", maxSide: 420, onDone: v => { akadLoyaltyLogoConfig = v; preloadLoyaltyLogoIfNeeded(); applyTranslations(); } });
const resetearLoyaltyLogoAdmin = () => resetConfigImage("loyaltyLogoStatusMsg", "akad_loyalty_logo", "Logo restaurado.", () => { akadLoyaltyLogoConfig = ""; preloadLoyaltyLogoIfNeeded(); applyTranslations(); });

function actualizarVistaPreviaPortada(src, pos) {
  const wrap = $("srvCoverPreviewWrap"), img = $("srvCoverPreviewImg"); if (!wrap || !img) return;
  if (!src) { wrap.classList.remove("visible"); img.removeAttribute("src"); return; }
  const [px, py] = String(pos || "50% 50%").split(/\s+/), x = Math.max(0, Math.min(100, parseInt(px, 10) || 50)), y = Math.max(0, Math.min(100, parseInt(py, 10) || 50));
  $("srvCropX").value = x; $("srvCropY").value = y; $("cropXVal").textContent = x + "%"; $("cropYVal").textContent = y + "%";
  $("srvImagePos").value = `${x}% ${y}%`; img.style.objectPosition = `${x}% ${y}%`; img.src = imgUrl(src, 480); wrap.classList.add("visible");
}

function actualizarEncuadreDesdeSliders() {
  const x = $("srvCropX").value, y = $("srvCropY").value;
  $("cropXVal").textContent = x + "%"; $("cropYVal").textContent = y + "%"; $("srvImagePos").value = `${x}% ${y}%`;
  if ($("srvCoverPreviewImg")) $("srvCoverPreviewImg").style.objectPosition = `${x}% ${y}%`;
}

function initCropDrag() {
  const st = $("srvCropStage"); if (!st || st.dataset.dragInit) return;
  st.dataset.dragInit = "1";
  let drag = false, sx = 0, sy = 0, ix = 50, iy = 50;
  st.addEventListener("pointerdown", e => { drag = true; sx = e.clientX; sy = e.clientY; ix = parseInt($("srvCropX").value, 10) || 50; iy = parseInt($("srvCropY").value, 10) || 50; st.setPointerCapture(e.pointerId); });
  st.addEventListener("pointermove", e => { if (!drag) return; $("srvCropX").value = Math.max(0, Math.min(100, Math.round(ix - (e.clientX - sx) * 0.6))); $("srvCropY").value = Math.max(0, Math.min(100, Math.round(iy - (e.clientY - sy) * 0.6))); actualizarEncuadreDesdeSliders(); });
  st.addEventListener("pointerup", () => { drag = false; }); st.addEventListener("pointercancel", () => { drag = false; });
}

async function subirFotoServicioAdmin(ev) {
  const f = ev.target?.files?.[0]; if (!f) return;
  setStatus("srvAdminStatusMsg", "Comprimiendo foto HD a WebP...");
  try { const u = await comprimirImagenFile(f, 1280, 0.84); $("srvImageData").value = u; $("srvImageUrl").value = ""; actualizarVistaPreviaPortada(u, $("srvImagePos").value || "50% 50%"); setStatus("srvAdminStatusMsg", "Foto lista en WebP. Haz clic en Guardar Servicio."); }
  catch (e) { setStatus("srvAdminStatusMsg", e.message || "Error al procesar foto.", true); }
}

const onSrvImageUrlChange = () => { const u = ($("srvImageUrl")?.value || "").trim(); if (u) { $("srvImageData").value = ""; actualizarVistaPreviaPortada(u, $("srvImagePos").value || "50% 50%"); } };
const quitarFotoPortadaAdmin = () => { $("srvImageData").value = $("srvImageUrl").value = $("srvImageFile").value = ""; actualizarVistaPreviaPortada("", "50% 50%"); };

function renderAdminServicesList() {
  const list = $("adminServicesList"); if (!list) return;
  list.innerHTML = servicesCatalog.map(s => `<div class="srv-admin-row"><div style="display:flex;align-items:center;gap:10px;flex:1;min-width:220px;"><img class="srv-admin-thumb" src="${esc(imgUrl(getServicePhotosList(s)[0], 160))}" alt="${esc(s.esTitle)}" style="object-position:${esc(s.imagePos || "50% 50%")};" loading="lazy" /><div><b>${esc(s.emoji)} ${esc(s.esTitle)}</b> <span style="color:var(--muted);">/ ${esc(s.enTitle)}</span><div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${typeof s.price === "number" ? `$${s.price}` : "Precio variado"} · ${s.mobileDelivery ? "A domicilio" : "En local"}</div></div></div><div class="action-btns"><button type="button" class="btn btn-soft btn-sm" onclick="editarServicioAdmin('${esc(s.id)}')">📷 Foto / Editar</button><button type="button" class="btn btn-danger btn-sm" onclick="eliminarServicioAdmin('${esc(s.id)}')">Eliminar</button></div></div>`).join("");
}

function editarServicioAdmin(id) {
  const s = servicesCatalog.find(x => x.id === id); if (!s) return;
  const img = String(s.image || "").trim();
  setFields({ srvEditId: s.id, srvEmoji: s.emoji || "🔧", srvPrice: typeof s.price === "number" ? s.price : "", srvEnTitle: s.enTitle || "", srvEsTitle: s.esTitle || "", srvEnDesc: s.enDesc || "", srvEsDesc: s.esDesc || "", srvImagePos: s.imagePos || "50% 50%", srvImageData: img.startsWith("data:") ? img : "", srvImageUrl: img.startsWith("data:") ? "" : img });
  $("srvMobileDelivery").checked = Boolean(s.mobileDelivery); actualizarVistaPreviaPortada(img, s.imagePos || "50% 50%");
  $("srvFormHeading").textContent = `Editando Servicio: ${s.esTitle}`; $("btnGuardarServicio").textContent = "Guardar Cambios del Servicio";
  $("btnCancelarEdicionSrv").style.display = "inline-flex"; $("adminServiciosBox").scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelarEdicionServicio() {
  $("formServicioAdmin")?.reset(); $("srvEditId").value = $("srvImageData").value = ""; $("srvImagePos").value = "50% 50%";
  actualizarVistaPreviaPortada("", "50% 50%"); $("srvFormHeading").textContent = "Crear o Editar Servicio / Foto HD en Catálogo";
  $("btnGuardarServicio").textContent = "+ Crear Servicio"; $("btnCancelarEdicionSrv").style.display = "none";
}

function guardarServicioAdmin(ev) {
  ev.preventDefault();
  const pr = ($("srvPrice").value || "").trim();
  return runAdminAction({ btnId: "btnGuardarServicio", statusId: "srvAdminStatusMsg", loadingMsg: "Guardando servicio...", okMsg: "Servicio guardado.", toastMsg: "Servicio guardado.", errFallback: "Error al guardar servicio.", payload: { action: "saveServicio", id: $("srvEditId").value.trim(), emoji: $("srvEmoji").value.trim() || "🔧", price: pr, badgeType: pr !== "" ? "price" : ($("srvEditId").value === "oil_loyalty" ? "loyalty" : "service"), mobileDelivery: $("srvMobileDelivery").checked, image: $("srvImageData").value || ($("srvImageUrl").value || "").trim(), imagePos: $("srvImagePos").value || "50% 50%", enTitle: $("srvEnTitle").value.trim(), esTitle: $("srvEsTitle").value.trim(), enDesc: $("srvEnDesc").value.trim(), esDesc: $("srvEsDesc").value.trim() }, onOk: async () => { cancelarEdicionServicio(); await cargarPanelTaller(); await sincronizarBootstrapNube(true); } });
}

const eliminarServicioAdmin = async id => (await openConfirmModal("Eliminar servicio", "¿Seguro que deseas eliminar este servicio del catálogo?", "Sí, eliminar")) && runAdminAction({ allowGet: true, payload: { action: "deleteServicio", id }, toastMsg: "Servicio eliminado.", onOk: async () => { await cargarPanelTaller(); await sincronizarBootstrapNube(true); } });

async function sincronizarCatalogoLocalANube() {
  if (!isMasterAdmin()) return;
  const btn = $("btnSubirCatalogoPendiente"); btn.disabled = true; setStatus("srvAdminStatusMsg", "Verificando servicios locales vs. nube...");
  try {
    const cloud = await apiGet({ action: "bootstrap" }); if (!cloud?.ok) throw new Error(cloud?.error || "Error");
    const cIds = new Set((cloud.services || []).map(s => String(s.id || "").trim())), map = new Map();
    [...localCachedServicesSnapshot, ...servicesCatalog].forEach(s => { const id = String(s?.id || "").trim(); if (id) map.set(id, s); });
    const pend = Array.from(map.values()).filter(s => !cIds.has(String(s.id || "").trim()));
    if (!pend.length) { setStatus("srvAdminStatusMsg", "Todo el catálogo ya está en la nube."); return showToast("Catálogo al día.", "success"); }
    if (!(await openConfirmModal("Subir catálogo pendiente", `¿Subir ${pend.length} servicio(s) pendiente(s) a Google Sheets?`, "Sí, subir"))) return setStatus("srvAdminStatusMsg", "");
    let sub = 0;
    for (const s of pend) { const r = await postApi({ action: "saveServicio", pin: getActiveAdminPin(), id: s.id, emoji: s.emoji || "🔧", price: typeof s.price === "number" ? s.price : "", badgeType: s.badgeType || "service", mobileDelivery: Boolean(s.mobileDelivery), image: s.image || "", imagePos: s.imagePos || "50% 50%", enTitle: s.enTitle || s.esTitle || "Service", esTitle: s.esTitle || s.enTitle || "Servicio", enDesc: s.enDesc || s.esDesc || "", esDesc: s.esDesc || s.enDesc || "" }, { allowGetFallback: false }); if (r?.ok) sub++; }
    await cargarPanelTaller(); await sincronizarBootstrapNube(true);
    setStatus("srvAdminStatusMsg", `¡Listo! ${sub} servicio(s) subidos.`); showToast(`${sub} servicio(s) subidos.`, "success");
  } catch (e) { setStatus("srvAdminStatusMsg", formatGasActionError(e, "Error."), true); }
  finally { btn.disabled = false; }
}

const sincronizarFotosADrive = async () => isMasterAdmin() && (await openConfirmModal("Sincronizar fotos a Google Drive", "Se revisará la carpeta AKAD_Imagenes en Google Drive para enlazar y ordenar tus fotos. ¿Continuar?", "Sí, sincronizar")) && runAdminAction({ btnId: "btnSyncFotosDrive", statusId: "srvAdminStatusMsg", allowGet: true, loadingMsg: "Sincronizando imágenes con AKAD_Imagenes...", errFallback: "Error al sincronizar fotos.", payload: { action: "syncFotosDrive" }, okMsg: r => `¡Listo! ${r.folder}: ${r.subidas} subida(s), ${r.reconectadas} reconectada(s), ${r.yaEnDrive} ya enlazada(s).`, toastMsg: r => `Fotos sincronizadas (${r.subidas} nuevas).`, onOk: async () => { await cargarPanelTaller(); await sincronizarBootstrapNube(true); } });

function aplicarPlantillaPushAkad(key) {
  const t = AKAD_PUSH_TEMPLATES[key]; if (!t) return;
  if ($("akadPushTitle")) $("akadPushTitle").value = t.title;
  if ($("akadPushBody")) $("akadPushBody").value = t.body;
  setStatus("akadPushStatusMsg", "");
  actualizarVistaPreviaPushAkad();
}

function toggleImagenPushAkad() {
  const on = Boolean($("akadPushUseImg")?.checked);
  if ($("akadPushImgWrap")) $("akadPushImgWrap").style.display = on ? "block" : "none";
  actualizarVistaPreviaPushAkad();
}

function actualizarVistaPreviaPushAkad() {
  const title = ($("akadPushTitle")?.value || "").trim() || "AKAD Mobile Mechanics";
  const body = ($("akadPushBody")?.value || "").trim() || "Your message will appear here.";
  const useImg = Boolean($("akadPushUseImg")?.checked);
  const img = useImg ? ($("akadPushImgUrl")?.value || "").trim() : "";
  if ($("akadPushPrevTitle")) $("akadPushPrevTitle").textContent = title;
  if ($("akadPushPrevBody")) $("akadPushPrevBody").textContent = body;
  const imgEl = $("akadPushPrevImg");
  if (imgEl) {
    if (img && img.startsWith("https://")) { imgEl.src = img; imgEl.style.display = "block"; }
    else { imgEl.removeAttribute("src"); imgEl.style.display = "none"; }
  }
}

async function enviarNotificacionPushAkad() {
  const title = ($("akadPushTitle")?.value || "").trim();
  const body = ($("akadPushBody")?.value || "").trim();
  const image = $("akadPushUseImg")?.checked ? ($("akadPushImgUrl")?.value || "").trim() : "";
  if (!title || !body) return setStatus("akadPushStatusMsg", "Completa el título y el mensaje antes de enviar.", true);
  await runAdminAction({
    btnId: "btnAkadSendPush",
    statusId: "akadPushStatusMsg",
    loadingMsg: "Enviando alertas a clientes suscritos...",
    errFallback: "No se pudo enviar la notificación.",
    payload: { action: "sendPushNotification", title, body, image },
    okMsg: r => r.total === 0 ? "Aún no hay clientes suscritos a las alertas." : `Notificación enviada a ${r.sent} de ${r.total} cliente(s)${r.pruned ? ` (${r.pruned} vencidas limpiadas)` : ""}.`,
    toastMsg: r => r.total === 0 ? "Sin suscriptores aún." : `Enviada a ${r.sent}/${r.total} clientes.`
  });
}
