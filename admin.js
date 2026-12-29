const SHEETS = {
  TURNOS: "TurnosTaller", OBS: "Observaciones", SERVICIOS: "Servicios", CONFIG: "Configuracion",
  CLIENTES: "ClientesFidelidad", DISPONIBILIDAD: "Disponibilidad", GASTOS: "GastosTaller",
  CRUCES: "CrucesCaja", IMAGENES: "ImagenesHD", FACTURAS: "Facturas", INVENTARIO: "InventarioLotes", DVI: "InspeccionesDVI"
};
const GAS_VERSION = "2026.12.10", DRIVE_INVOICES_FOLDER = "AKAD_Facturas", DRIVE_IMAGES_FOLDER = "AKAD_Imagenes", DRIVE_DVI_FOLDER = "AKAD_Inspecciones";
const MAX_LOGIN_FAILS = 3, LOCK_DURATION_MS = 3600000;

const HEADERS = {
  TURNOS: ["id", "fecha_registro", "cliente_nombre", "cliente_telefono", "hora_aproximada", "modelo", "placa", "estatus", "modalidad", "direccion_referencia", "metodo_pago", "servicios", "precio_final", "monto_extra", "categoria_extra", "detalle_extra", "pagado", "fecha_cobro", "costo_repuestos", "tax_cobrado", "minutos_trabajo", "factura_json", "pago_desglose_json", "factura_drive_url"],
  OBS: ["orden_id", "fecha_hora", "mecanico", "texto"],
  SERVICIOS: ["id", "emoji", "price", "badgeType", "mobileDelivery", "image", "enTitle", "esTitle", "enDesc", "esDesc", "imagePos"],
  CONFIG: ["clave", "valor"],
  CLIENTES: ["id", "fecha_registro", "nombre", "telefono", "email", "vehiculo", "placa", "en_fidelidad_aceite", "sellos_aceite", "canjes_gratis", "ultima_visita"],
  DISPONIBILIDAD: ["fecha", "franja", "walkins", "ocupado_manual", "actualizado"],
  GASTOS: ["id", "fecha", "concepto", "categoria", "metodo_pago", "monto", "registrado_por", "fecha_registro"],
  CRUCES: ["id", "fecha", "origen", "destino", "monto", "nota", "registrado_por", "fecha_registro"],
  IMAGENES: ["id", "updated_at", "chunk_0"],
  FACTURAS: ["factura_id", "orden_id", "fecha", "cliente_nombre", "cliente_telefono", "vehiculo", "placa", "subtotal", "tax", "total", "drive_file_id", "drive_url", "factura_json", "estatus"],
  INVENTARIO: ["id", "fecha", "producto", "lote_ref", "cantidad", "costo_unitario", "costo_total", "proveedor", "metodo_pago", "notas", "gasto_id"],
  DVI: ["dvi_id", "orden_id", "fecha", "cliente_nombre", "cliente_telefono", "vehiculo", "placa", "millaje", "tecnico", "idioma", "resumen_ok", "resumen_warn", "resumen_urgent", "drive_url", "dvi_json"]
};

// ==================== ENTRADA Y ENRUTAMIENTO ====================
const doGet = e => routeRequest(Object.assign({}, e?.parameter));
function doPost(e) {
  const params = Object.assign({}, e?.parameter);
  if (e?.postData?.contents) { try { const b = JSON.parse(e.postData.contents); if (b && typeof b === "object") Object.assign(params, b); } catch (_) {} }
  return routeRequest(params);
}

function routeRequest(params) {
  const action = String(params.action || "").trim(), callback = String(params.callback || "").trim();
  const staff = () => checkPin(params.pin, "staff"), master = () => checkPin(params.pin, "master");
  const routes = {
    bootstrap: () => ({ ok: true, version: GAS_VERSION, queue: getQueueList(), services: getServicesList(), config: getConfigMap(), availability: getAvailabilityMap() }),
    queue: () => ({ ok: true, queue: getQueueList(), availability: getAvailabilityMap() }),
    orderDetail: () => handleOrderDetail(params), createTurno: () => handleCreateTurno(params),
    registerCliente: () => withLock(() => ({ ok: true, client: upsertClienteInternal(params, false) })),
    lookupCliente: () => handleLookupCliente(params), getDvi: () => handleGetDvi(params),
    authPin: () => ({ ok: true, role: staff() }),
    adminList: () => handleAdminList(staff(), params),
    updateTurno: () => handleUpdateTurno(params, staff()),
    deleteTurno: () => (master(), handleDeleteTurno(params)),
    addObservacion: () => (staff(), handleAddObservacion(params)),
    saveServicio: () => (master(), handleSaveServicio(params)),
    deleteServicio: () => (master(), handleDeleteServicio(params)),
    syncFotosDrive: () => (master(), handleSyncFotosDrive()),
    saveConfig: () => (master(), handleSaveConfig(params)),
    saveClienteFidelidad: () => (master(), withLock(() => ({ ok: true, client: upsertClienteInternal(params, true) }))),
    resetCicloFidelidad: () => (master(), handleResetCicloFidelidad(params)),
    deleteCliente: () => (master(), handleDeleteCliente(params)),
    saveDisponibilidad: () => handleSaveDisponibilidad(params, staff()),
    saveGasto: () => (master(), handleSaveLedger(SHEETS.GASTOS, HEADERS.GASTOS, "GAS-", params, () => ({ gastos: getGastosList() }))),
    deleteGasto: () => (master(), handleDeleteLedger(SHEETS.GASTOS, HEADERS.GASTOS, params.id, () => ({ gastos: getGastosList() }))),
    saveCruceCaja: () => (master(), handleSaveCruceCaja(params)),
    deleteCruceCaja: () => (master(), handleDeleteLedger(SHEETS.CRUCES, HEADERS.CRUCES, params.id, () => ({ cruces: getCrucesList() }))),
    saveFacturaDrive: () => (master(), handleSaveFacturaDrive(params)),
    anularFactura: () => (master(), handleAnularFactura(params)),
    saveInventarioLote: () => (master(), handleSaveInventarioLote(params)),
    deleteInventarioLote: () => (master(), handleDeleteInventarioLote(params)),
    saveDvi: () => (staff(), handleSaveDvi(params)),
    deleteDvi: () => (master(), handleDeleteDvi(params)),
    translateTexts: () => (staff(), handleTranslateTexts(params))
  };
  let result;
  try { result = routes[action] ? routes[action]() : { ok: false, error: "Acción no válida: " + action }; }
  catch (err) { result = { ok: false, error: err.message || "Error en servidor." }; }
  const json = JSON.stringify(result);
  return callback && /^[a-zA-Z0-9_$.]+$/.test(callback)
    ? ContentService.createTextOutput(`${callback}(${json});`).setMimeType(ContentService.MimeType.JAVASCRIPT)
    : ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

// ==================== SEGURIDAD: BÓVEDA Y BLOQUEO 1 HORA ====================
function desbloquearLoginAdmin() {
  PropertiesService.getScriptProperties().deleteProperty("ADMIN_LOGIN_FAILS");
  PropertiesService.getScriptProperties().deleteProperty("ADMIN_LOCK_UNTIL");
  Logger.log("Login admin desbloqueado correctamente.");
}

function getPinRole(pin) {
  const clean = String(pin || "").trim(); if (!clean) return null;
  const props = PropertiesService.getScriptProperties();
  const master = String(props.getProperty("ADMIN_PIN_MASTER") || props.getProperty("ADMIN_PIN") || "").trim();
  const staff = String(props.getProperty("ADMIN_PIN_STAFF") || "").trim();
  return (master && clean === master) ? "master" : ((staff && clean === staff) ? "staff" : null);
}

function checkPin(pin, requiredRole) {
  const props = PropertiesService.getScriptProperties(), now = Date.now(), lockUntil = Number(props.getProperty("ADMIN_LOCK_UNTIL") || "0");
  if (lockUntil > now) throw new Error(`Acceso bloqueado temporalmente por seguridad. Intenta nuevamente en ${Math.ceil((lockUntil - now) / 60000)} minuto(s).`);
  const role = getPinRole(pin);
  if (!role) {
    const fails = (parseInt(props.getProperty("ADMIN_LOGIN_FAILS") || "0", 10) || 0) + 1;
    if (fails >= MAX_LOGIN_FAILS) { props.setProperties({ ADMIN_LOGIN_FAILS: "0", ADMIN_LOCK_UNTIL: String(now + LOCK_DURATION_MS) }); throw new Error("Demasiados intentos fallidos. Acceso bloqueado por 1 hora."); }
    props.setProperty("ADMIN_LOGIN_FAILS", String(fails));
    throw new Error(`Clave incorrecta. Intentos restantes: ${MAX_LOGIN_FAILS - fails}.`);
  }
  if (props.getProperty("ADMIN_LOGIN_FAILS") || props.getProperty("ADMIN_LOCK_UNTIL")) { props.deleteProperty("ADMIN_LOGIN_FAILS"); props.deleteProperty("ADMIN_LOCK_UNTIL"); }
  if (requiredRole === "master" && role !== "master") throw new Error("Acceso restringido: esta acción requiere PIN de Admin Mayor.");
  return role;
}

// ==================== UTILIDADES Y DRIVE ====================
const nowStr = (fmt = "yyyy-MM-dd HH:mm") => Utilities.formatDate(new Date(), Session.getScriptTimeZone(), fmt);
const toBool = v => v === true || String(v || "").trim().toLowerCase() === "true";
const cleanPhoneDisplay = raw => { const s = String(raw || "").trim(); return (!s || s === "#ERROR!") ? "" : s.replace(/^'+/, ""); };
const phoneDigits = raw => cleanPhoneDisplay(raw).replace(/\D/g, "");
const phoneMatchKey = raw => { const d = phoneDigits(raw); return d.length === 11 && d[0] === "1" ? d.slice(1) : (d.length > 10 ? d.slice(-10) : d); };
const plateNorm = raw => String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
const toSheetPhone = tel => (tel && tel.startsWith("+") ? "'" + tel : tel);
const numVal = v => Number(String(v || "0").replace(/[^0-9.-]/g, "")) || 0;
const sanitizeFileTag = raw => String(raw || "item").trim().replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 42);
const padPos = n => String(n).padStart(2, "0");
const stripQuote = v => String(v || "").trim().replace(/^'+/, "");
const clamp6 = v => Math.max(0, Math.min(6, parseInt(String(v || "0"), 10) || 0));
const isImgDataUrl = s => s.startsWith("data:image/") && !s.startsWith("data:image/svg+xml");

function withLock(fn) { const lock = LockService.getScriptLock(); lock.waitLock(12000); try { return fn(); } finally { lock.releaseLock(); } }
function getOrCreateDriveFolder(name) { const it = DriveApp.getFoldersByName(name); return it.hasNext() ? it.next() : DriveApp.createFolder(name); }
const extractDriveFileId = url => (String(url || "").trim().match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)|[?&]id=([a-zA-Z0-9_-]+)/) || [])[1] || "";

function publishDriveFile(folder, blob, fileName, asPdf) {
  const file = folder.createFile(asPdf ? blob.getAs("application/pdf").setName(fileName) : blob);
  try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (_) {}
  return file;
}

function saveImageToDrive(baseName, dataUrl, replaceTag) {
  const raw = String(dataUrl || "").trim(), m = raw.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!m) return raw;
  const mime = m[1].toLowerCase(); if (mime === "image/svg+xml") return raw;
  const ext = ({ "image/webp": "webp", "image/avif": "avif", "image/png": "png", "image/jpeg": "jpg", "image/jpg": "jpg" })[mime] || "jpg";
  const folder = getOrCreateDriveFolder(DRIVE_IMAGES_FOLDER);
  if (replaceTag) {
    const files = folder.getFiles();
    while (files.hasNext()) { const f = files.next(); if (!f.isTrashed() && f.getName().includes(replaceTag)) { try { f.setTrashed(true); } catch (_) {} } }
  }
  const file = publishDriveFile(folder, Utilities.newBlob(Utilities.base64Decode(m[2]), mime, `${sanitizeFileTag(baseName)}.${ext}`), "", false);
  return "https://lh3.googleusercontent.com/d/" + file.getId();
}

function handleSyncFotosDrive() {
  return withLock(() => {
    const folder = getOrCreateDriveFolder(DRIVE_IMAGES_FOLDER), hdMap = getHdImagesMap(), filesById = {}, filesByTag = {};
    const it = folder.getFiles();
    while (it.hasNext()) {
      const f = it.next(); if (f.isTrashed()) continue;
      filesById[f.getId()] = f;
      const name = f.getName(), tag = (name.match(/^\d+_(.+)\.[a-z0-9]+$/i) || name.match(/^(?:srv|cfg)_(.+?)(?:_\d+)?\.[a-z0-9]+$/i) || [])[1] || "";
      if (tag) filesByTag[tag] = f;
    }
    let subidas = 0, reconectadas = 0, yaEnDrive = 0;
    const renameAndLink = (file, posPrefix, safeTag) => {
      try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (_) {}
      const ext = (file.getName().split(".").pop() || "webp").toLowerCase(), target = `${posPrefix}_${safeTag}.${ext}`;
      if (file.getName() !== target) { try { file.setName(target); } catch (_) {} }
      return "https://lh3.googleusercontent.com/d/" + file.getId();
    };

    const shSrv = getOrCreateSheet(SHEETS.SERVICIOS, HEADERS.SERVICIOS), totalServicios = Math.max(0, shSrv.getLastRow() - 1);
    if (totalServicios > 0) {
      shSrv.getRange(2, 1, totalServicios, 6).getValues().forEach((r, idx) => {
        const id = String(r[0] || "").trim(); if (!id) return;
        const pos = padPos(idx + 1), safeId = sanitizeFileTag(id);
        let img = String(r[5] || "").trim(); if (img.startsWith("hdimg://")) img = hdMap[img.slice(8)] || "";
        const driveId = extractDriveFileId(img);
        if (driveId && filesById[driveId]) {
          const cleanUrl = renameAndLink(filesById[driveId], pos, safeId);
          if (String(r[5] || "").trim() !== cleanUrl) shSrv.getRange(idx + 2, 6).setValue(cleanUrl);
          yaEnDrive++; return;
        }
        if (isImgDataUrl(img)) { shSrv.getRange(idx + 2, 6).setValue(saveImageToDrive(`${pos}_${safeId}`, img, `_${safeId}.`)); deleteHdImageFromSheet(id); subidas++; return; }
        if (filesByTag[safeId]) { shSrv.getRange(idx + 2, 6).setValue(renameAndLink(filesByTag[safeId], pos, safeId)); reconectadas++; }
      });
    }

    const shCfg = getOrCreateSheet(SHEETS.CONFIG, HEADERS.CONFIG);
    if (shCfg.getLastRow() >= 2) {
      shCfg.getRange(2, 1, shCfg.getLastRow() - 1, 2).getValues().forEach((r, idx) => {
        const clave = String(r[0] || "").trim(); if (clave !== "akad_logo" && clave !== "akad_loyalty_logo") return;
        let val = String(r[1] || "").trim(); if (val.startsWith("hdimg://")) val = hdMap[val.slice(8)] || "";
        const safeTag = sanitizeFileTag("cfg_" + clave);
        if (isImgDataUrl(val)) { shCfg.getRange(idx + 2, 2).setValue(saveImageToDrive(`00_${safeTag}`, val, `_${safeTag}.`)); deleteHdImageFromSheet("cfg_" + clave); subidas++; }
      });
    }
    SpreadsheetApp.flush();
    return { ok: true, folder: DRIVE_IMAGES_FOLDER, folderUrl: folder.getUrl(), subidas, reconectadas, yaEnDrive, totalServicios };
  });
}

function migrarImagenesHDaDrive() { Logger.log(JSON.stringify(handleSyncFotosDrive())); }

function generateAkad12Code(existingIdsSet) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
  for (let attempt = 0; attempt < 60; attempt++) {
    const arr = ["A", "K", "A", "D"];
    for (let i = 0; i < 8; i++) arr.push(chars.charAt(Math.floor(Math.random() * chars.length)));
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    const code = arr.join("");
    if (!code.includes("AKAD") && (!existingIdsSet || !existingIdsSet.has(code))) return code;
  }
  return "AK" + Date.now().toString(36).toUpperCase().slice(-6).padStart(6, "0") + "AD12";
}

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet(); let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); if (headers?.length) sh.appendRow(headers); }
  else if (headers?.length && sh.getLastRow() === 0) sh.appendRow(headers);
  else if (headers?.length && sh.getLastColumn() < headers.length) {
    const missing = headers.slice(sh.getLastColumn());
    sh.getRange(1, sh.getLastColumn() + 1, 1, missing.length).setValues([missing]);
  }
  return sh;
}

function getSheetRows(name, headers, cols) {
  const sh = getOrCreateSheet(name, headers);
  if (sh.getLastRow() < 2) return { sh, rows: [] };
  const width = cols ? Math.max(sh.getLastColumn(), cols) : sh.getLastColumn();
  return { sh, rows: sh.getRange(2, 1, sh.getLastRow() - 1, width).getDisplayValues() };
}

function deleteRowsByCol1(sh, target, caseInsensitive) {
  const norm = caseInsensitive ? String(target || "").trim().toUpperCase() : String(target || "").trim();
  if (!norm || !sh || sh.getLastRow() < 2) return 0;
  const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getDisplayValues().flat();
  let deleted = 0;
  for (let i = ids.length - 1; i >= 0; i--) {
    const val = caseInsensitive ? String(ids[i] || "").trim().toUpperCase() : String(ids[i] || "").trim();
    if (val === norm) { sh.deleteRow(i + 2); deleted++; }
  }
  return deleted;
}

function setTextRows(sh, rowNum, col, val) { const c = sh.getRange(rowNum, col); c.setNumberFormat("@"); c.setValue(val); }
function getMaxClientsPerSlot() { const n = parseInt(String(getConfigMap().max_clientes_hora || "3"), 10); return isNaN(n) || n < 1 ? 3 : Math.min(50, n); }

function splitAgendaDateSlot(rawAgenda) {
  const raw = String(rawAgenda || "").trim(); if (!raw || !raw.includes("|")) return null;
  const [fechaRaw, ...rest] = raw.split("|"), fecha = String(fechaRaw || "").trim(), franja = rest.join("|").trim();
  return (/^\d{4}-\d{2}-\d{2}$/.test(fecha) && franja) ? { fecha, franja, key: `${fecha}|${franja}` } : null;
}

// ==================== DISPONIBILIDAD Y COLA ====================
function getAvailabilityMap() {
  const maxPerSlot = getMaxClientsPerSlot(), slots = {};
  const ensureSlot = (fecha, franja) => slots[`${fecha}|${franja}`] || (slots[`${fecha}|${franja}`] = { fecha, franja, online: 0, walkins: 0, total: 0, manualBusy: false, busy: false });
  getSheetRows(SHEETS.TURNOS, HEADERS.TURNOS, 13).rows.forEach(r => {
    const st = String(r[7] || "Recibida").trim();
    if (!String(r[0] || "").trim() || st === "Rechazada" || st === "Cancelada") return;
    const parsed = splitAgendaDateSlot(r[4]); if (parsed) ensureSlot(parsed.fecha, parsed.franja).online += 1;
  });
  getSheetRows(SHEETS.DISPONIBILIDAD, HEADERS.DISPONIBILIDAD, 5).rows.forEach(r => {
    const fecha = stripQuote(r[0]), franja = String(r[1] || "").trim(); if (!fecha || !franja) return;
    const entry = ensureSlot(fecha, franja);
    entry.walkins = Math.max(0, parseInt(String(r[2] || "0"), 10) || 0);
    entry.manualBusy = toBool(r[3]);
  });
  Object.values(slots).forEach(s => { s.total = s.online + s.walkins; s.busy = Boolean(s.manualBusy || s.total >= maxPerSlot); });
  return { maxPerSlot, slots };
}

function getQueueList() {
  return getSheetRows(SHEETS.TURNOS, HEADERS.TURNOS, 13).rows.filter(r => String(r[0] || "").trim() !== "")
    .map(r => ({ id: String(r[0]).trim(), hora_aproximada: String(r[4] || "").trim(), estatus: String(r[7] || "Recibida").trim(), modalidad: String(r[8] || "En taller").trim(), servicios: String(r[11] || "").trim() })).reverse();
}

function handleOrderDetail(p) {
  const idTarget = String(p.id || "").trim().toUpperCase(); if (!idTarget) throw new Error("Código de orden requerido.");
  const row = getSheetRows(SHEETS.TURNOS, HEADERS.TURNOS, HEADERS.TURNOS.length).rows.find(r => String(r[0] || "").trim().toUpperCase() === idTarget);
  if (!row) return { ok: false, error: "Orden no encontrada." };
  const observaciones = getSheetRows(SHEETS.OBS, HEADERS.OBS, 4).rows.filter(r => String(r[0] || "").trim().toUpperCase() === idTarget)
    .map(r => ({ fecha_hora: String(r[1] || ""), mecanico: String(r[2] || "Taller"), texto: String(r[3] || "") }));
  return { ok: true, order: { id: String(row[0]).trim(), fecha_registro: String(row[1] || ""), cliente_nombre: String(row[2] || ""), hora_aproximada: String(row[4] || ""), modelo: String(row[5] || ""), placa: String(row[6] || ""), estatus: String(row[7] || "Recibida"), modalidad: String(row[8] || "En taller"), metodo_pago: String(row[10] || "POS"), servicios: String(row[11] || ""), precio_final: String(row[12] || "").trim(), factura_drive_url: String(row[23] || "").trim(), observaciones } };
}

// ==================== IMÁGENES, SERVICIOS Y CONFIG ====================
const deleteHdImageFromSheet = id => deleteRowsByCol1(SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.IMAGENES), id, false);

function getHdImagesMap() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.IMAGENES), map = {};
  if (!sh || sh.getLastRow() < 2) return map;
  sh.getRange(2, 1, sh.getLastRow() - 1, Math.max(sh.getLastColumn(), 3)).getValues().forEach(r => {
    const key = String(r[0] || "").trim(), joined = key ? r.slice(2).filter(Boolean).join("") : "";
    if (joined) map[key] = joined;
  });
  return map;
}

function getServicesList() {
  const sh = getOrCreateSheet(SHEETS.SERVICIOS, HEADERS.SERVICIOS); if (sh.getLastRow() < 2) return [];
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, Math.max(sh.getLastColumn(), 11)).getValues();
  const hdMap = rows.some(r => String(r[5] || "").trim().startsWith("hdimg://")) ? getHdImagesMap() : {};
  return rows.filter(r => String(r[0] || "").trim() !== "").map(r => {
    const rawPrice = String(r[2] ?? "").trim(), numPrice = rawPrice === "" ? null : Number(rawPrice);
    let imgVal = String(r[5] || "").trim(); if (imgVal.startsWith("hdimg://")) imgVal = hdMap[imgVal.slice(8)] || "";
    return { id: String(r[0]).trim(), emoji: String(r[1] || "🔧").trim(), price: typeof numPrice === "number" && !isNaN(numPrice) ? numPrice : null, badgeType: String(r[3] || "service").trim(), mobileDelivery: toBool(r[4]), image: imgVal, enTitle: String(r[6] || "").trim(), esTitle: String(r[7] || "").trim(), enDesc: String(r[8] || "").trim(), esDesc: String(r[9] || "").trim(), imagePos: String(r[10] || "50% 50%").trim() };
  });
}

function getConfigMap() {
  const sh = getOrCreateSheet(SHEETS.CONFIG, HEADERS.CONFIG), cfg = {}; if (sh.getLastRow() < 2) return cfg;
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues();
  const hdMap = rows.some(r => String(r[1] || "").trim().startsWith("hdimg://")) ? getHdImagesMap() : {};
  rows.forEach(r => {
    const k = String(r[0] || "").trim(); if (!k || k === "admin_pin_master" || k === "admin_pin_staff") return;
    let v = String(r[1] || ""); if (v.startsWith("hdimg://")) v = hdMap[v.slice(8)] || "";
    cfg[k] = v;
  });
  return cfg;
}

// ==================== CLIENTES Y FIDELIDAD ====================
const mapClienteRow = r => ({ id: String(r[0]).trim(), fecha_registro: String(r[1] || ""), nombre: String(r[2] || ""), telefono: cleanPhoneDisplay(r[3]), email: String(r[4] || ""), vehiculo: String(r[5] || ""), placa: String(r[6] || ""), en_fidelidad_aceite: toBool(r[7]), sellos_aceite: clamp6(r[8]), canjes_gratis: clamp6(r[9]), ultima_visita: String(r[10] || "") });
const getClientsList = () => getSheetRows(SHEETS.CLIENTES, HEADERS.CLIENTES, 11).rows.filter(r => String(r[0] || "").trim() !== "").map(mapClienteRow).reverse();

function upsertClienteInternal(p, isAdminEdit) {
  const sh = getOrCreateSheet(SHEETS.CLIENTES, HEADERS.CLIENTES), now = nowStr(), reqId = String(p.id || "").trim(), nombre = String(p.nombre || "").trim();
  const telRaw = cleanPhoneDisplay(p.telefono), telDig = phoneDigits(telRaw), telKey = phoneMatchKey(telRaw);
  const email = String(p.email || "").trim(), vehiculo = String(p.vehiculo || "").trim(), placa = String(p.placa || "").trim().toUpperCase(), placaKey = plateNorm(placa), enFidelidad = toBool(p.en_fidelidad_aceite);
  if (!nombre) throw new Error("El nombre es obligatorio para registrar al cliente.");
  if (!telDig && placaKey.length < 3) throw new Error("Para unirte al club de cambio de aceite debes ingresar tu número de WhatsApp o tu Placa.");

  let matchIdx = -1, existingRow = null;
  const existingIds = new Set();
  if (sh.getLastRow() >= 2) {
    sh.getRange(2, 1, sh.getLastRow() - 1, 11).getDisplayValues().forEach((r, idx) => {
      const rId = String(r[0] || "").trim().toUpperCase(); if (rId) existingIds.add(rId);
      if (matchIdx === -1 && ((reqId && rId === reqId.toUpperCase()) || (telKey && phoneMatchKey(r[3]) === telKey) || (placaKey.length >= 3 && plateNorm(r[6]) === placaKey))) { matchIdx = idx; existingRow = r; }
    });
  }
  const telForSheet = toSheetPhone(telRaw);
  if (matchIdx !== -1 && existingRow) {
    const rowNum = matchIdx + 2, prevId = String(existingRow[0] || "").trim().toUpperCase();
    const updated = [
      (/^[A-Z0-9]{12}$/.test(prevId) && !/^CLI-/i.test(prevId)) ? prevId : generateAkad12Code(existingIds),
      String(existingRow[1] || now), nombre || String(existingRow[2] || ""), telForSheet, email || String(existingRow[4] || ""), vehiculo || String(existingRow[5] || ""), placa || String(existingRow[6] || ""),
      isAdminEdit ? enFidelidad : (enFidelidad || toBool(existingRow[7])),
      isAdminEdit && p.sellos_aceite !== undefined ? clamp6(p.sellos_aceite) : (parseInt(String(existingRow[8] || "0"), 10) || 0),
      isAdminEdit && p.canjes_gratis !== undefined ? clamp6(p.canjes_gratis) : (parseInt(String(existingRow[9] || "0"), 10) || 0),
      isAdminEdit && p.ultima_visita !== undefined ? String(p.ultima_visita || now) : (String(existingRow[10] || "") || now)
    ];
    setTextRows(sh, rowNum, 4, telForSheet); sh.getRange(rowNum, 1, 1, 11).setValues([updated]); SpreadsheetApp.flush();
    return mapClienteRow(updated);
  }
  const row = [generateAkad12Code(existingIds), now, nombre, telForSheet, email, vehiculo, placa, enFidelidad, isAdminEdit && p.sellos_aceite !== undefined ? clamp6(p.sellos_aceite) : 0, isAdminEdit && p.canjes_gratis !== undefined ? clamp6(p.canjes_gratis) : 0, now];
  sh.appendRow(row); setTextRows(sh, sh.getLastRow(), 4, telForSheet); SpreadsheetApp.flush();
  return mapClienteRow(row);
}

function handleLookupCliente(p) {
  const query = String(p.query || "").trim(); if (!query) throw new Error("Ingresa nombre, teléfono, placa, vehículo o código de 12 caracteres.");
  const qDigits = phoneDigits(query), qKey = phoneMatchKey(query), qPlate = plateNorm(query), qUpper = query.toUpperCase();
  const found = getClientsList().find(c => c.id.toUpperCase() === qUpper || (qUpper.length >= 3 && (c.nombre.trim().toUpperCase().includes(qUpper) || c.vehiculo.trim().toUpperCase().includes(qUpper))) || (qDigits.length >= 10 && (phoneMatchKey(c.telefono) === qKey || phoneDigits(c.telefono) === qDigits)) || (qPlate.length >= 4 && plateNorm(c.placa) === qPlate));
  return found ? { ok: true, found: true, client: found } : { ok: true, found: false };
}

function handleResetCicloFidelidad(p) {
  return withLock(() => {
    const idTarget = String(p.id || "").trim().toUpperCase(); if (!idTarget) throw new Error("ID de cliente requerido.");
    const { sh, rows } = getSheetRows(SHEETS.CLIENTES, HEADERS.CLIENTES, 11), idx = rows.findIndex(r => String(r[0] || "").trim().toUpperCase() === idTarget);
    if (idx === -1) throw new Error("Cliente no encontrado: " + idTarget);
    const row = rows[idx], now = nowStr(), telForSheet = toSheetPhone(cleanPhoneDisplay(row[3]));
    const updated = [String(row[0]).trim(), String(row[1] || now), String(row[2] || ""), telForSheet, String(row[4] || ""), String(row[5] || ""), String(row[6] || ""), true, 0, (parseInt(String(row[9] || "0"), 10) || 0) + (toBool(p.sumar_canje) ? 1 : 0), now];
    setTextRows(sh, idx + 2, 4, telForSheet); sh.getRange(idx + 2, 1, 1, 11).setValues([updated]); SpreadsheetApp.flush();
    return { ok: true, client: mapClienteRow(updated) };
  });
}

function handleDeleteCliente(p) {
  return withLock(() => {
    const idTarget = String(p.id || "").trim().toUpperCase(); if (!idTarget) throw new Error("ID de cliente requerido.");
    const deleted = deleteRowsByCol1(getOrCreateSheet(SHEETS.CLIENTES, HEADERS.CLIENTES), idTarget, true); SpreadsheetApp.flush();
    return deleted ? { ok: true, id: idTarget } : { ok: false, error: "No se encontró el cliente " + idTarget };
  });
}

// ==================== DISPONIBILIDAD Y TURNOS ====================
function handleSaveDisponibilidad(p, role) {
  return withLock(() => {
    if (p.max_clientes_hora !== undefined && String(p.max_clientes_hora).trim() !== "") {
      if (role !== "master") throw new Error("Solo el Admin Mayor puede cambiar el límite global por hora.");
      handleSaveConfig({ clave: "max_clientes_hora", valor: String(Math.max(1, Math.min(50, parseInt(String(p.max_clientes_hora), 10) || 3))) });
    }
    const fecha = stripQuote(p.fecha), franja = String(p.franja || "").trim();
    if (fecha && franja) {
      const { sh, rows } = getSheetRows(SHEETS.DISPONIBILIDAD, HEADERS.DISPONIBILIDAD, 5);
      let idx = -1, prevWalkins = 0, prevManual = false;
      rows.forEach((r, i) => { if (idx === -1 && stripQuote(r[0]) === fecha && String(r[1] || "").trim() === franja) { idx = i; prevWalkins = parseInt(String(r[2] || "0"), 10) || 0; prevManual = toBool(r[3]); } });
      const nextWalkins = (p.walkins !== undefined && String(p.walkins).trim() !== "") ? Math.max(0, parseInt(String(p.walkins), 10) || 0) : ((p.delta_walkins !== undefined && String(p.delta_walkins).trim() !== "") ? Math.max(0, prevWalkins + (parseInt(String(p.delta_walkins), 10) || 0)) : prevWalkins);
      const targetRow = idx !== -1 ? idx + 2 : Math.max(2, sh.getLastRow() + 1);
      sh.getRange(targetRow, 1, 1, 2).setNumberFormat("@");
      sh.getRange(targetRow, 1, 1, 5).setValues([[fecha, franja, nextWalkins, p.ocupado_manual !== undefined ? toBool(p.ocupado_manual) : prevManual, nowStr()]]);
      SpreadsheetApp.flush();
    }
    return { ok: true, availability: getAvailabilityMap() };
  });
}

function handleCreateTurno(p) {
  return withLock(() => {
    const sh = getOrCreateSheet(SHEETS.TURNOS, HEADERS.TURNOS);
    let maxNum = 1000;
    if (sh.getLastRow() >= 2) sh.getRange(2, 1, sh.getLastRow() - 1, 1).getDisplayValues().flat().forEach(val => { const m = String(val || "").match(/ORD-(\d+)/i); if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10)); });
    const nextId = `ORD-${maxNum + 1}`, now = nowStr("yyyy-MM-dd HH:mm:ss"), nombre = String(p.cliente_nombre || "").trim(), telRaw = cleanPhoneDisplay(p.cliente_telefono);
    const hora = String(p.hora_aproximada || "").trim(), modelo = String(p.modelo || "").trim(), placa = String(p.placa || "").trim().toUpperCase();
    const modalidad = String(p.modalidad || "En taller").trim(), direccion = String(p.direccion_referencia || "").trim(), pago = String(p.metodo_pago || "POS").trim();
    const servicios = String(p.servicios || "").trim(), precioFinal = String(p.precio_final || "").trim();
    if (!nombre || !telRaw) throw new Error("Nombre y teléfono son obligatorios.");
    if (modalidad === "A domicilio" && !direccion) throw new Error("La dirección es obligatoria para servicio a domicilio.");
    const parsedAgenda = splitAgendaDateSlot(hora);
    if (parsedAgenda && getAvailabilityMap().slots[parsedAgenda.key]?.busy) throw new Error(`El horario ${parsedAgenda.franja} (${parsedAgenda.fecha}) está OCUPADO. Por favor elige otro horario.`);
    const pagado = toBool(p.pagado), fechaCobro = pagado ? (String(p.fecha_cobro || "").trim() || nowStr("yyyy-MM-dd")) : "";
    sh.appendRow([nextId, now, nombre, toSheetPhone(telRaw), hora, modelo, placa, "Recibida", modalidad, direccion, pago, servicios, precioFinal, String(p.monto_extra || "").trim(), String(p.categoria_extra || "").trim(), String(p.detalle_extra || "").trim(), pagado, fechaCobro, "", "", "", "", "", ""]);
    const newRowIdx = sh.getLastRow(); setTextRows(sh, newRowIdx, 4, toSheetPhone(telRaw)); setTextRows(sh, newRowIdx, 13, precioFinal); SpreadsheetApp.flush();
    let registeredClient = null;
    if (toBool(p.inscribir_fidelidad)) { try { registeredClient = upsertClienteInternal({ nombre, telefono: telRaw, email: p.cliente_email || "", vehiculo: modelo, placa, en_fidelidad_aceite: true }, false); } catch (_) {} }
    return { ok: true, data: { id: nextId, fecha_registro: now, cliente_nombre: nombre, hora_aproximada: hora, modelo, placa, estatus: "Recibida", modalidad, metodo_pago: pago, servicios, precio_final: precioFinal, client: registeredClient }, availability: getAvailabilityMap() };
  });
}

// ==================== FACTURAS, INVENTARIO, GASTOS Y CRUCES ====================
function getFacturasList() {
  return getSheetRows(SHEETS.FACTURAS, HEADERS.FACTURAS, 14).rows.filter(r => String(r[0] || "").trim() !== "").map(r => ({
    factura_id: String(r[0]).trim(), orden_id: String(r[1] || "").trim(), fecha: stripQuote(r[2]), cliente_nombre: String(r[3] || "").trim(),
    cliente_telefono: cleanPhoneDisplay(r[4]), vehiculo: String(r[5] || "").trim(), placa: String(r[6] || "").trim(), subtotal: numVal(r[7]),
    tax: numVal(r[8]), total: numVal(r[9]), drive_file_id: String(r[10] || "").trim(), drive_url: String(r[11] || "").trim(),
    factura_json: String(r[12] || "").trim(), estatus: String(r[13] || "PAGADA").trim()
  })).reverse();
}

function handleSaveFacturaDrive(p) {
  return withLock(() => {
    const ordenId = String(p.orden_id || "").trim().toUpperCase(), facturaId = String(p.factura_id || Date.now().toString().slice(-4)).trim().toUpperCase();
    const fecha = stripQuote(p.fecha) || nowStr("yyyy-MM-dd"), clienteNombre = String(p.cliente_nombre || "").trim() || "Cliente", clienteTel = cleanPhoneDisplay(p.cliente_telefono);
    const vehiculo = String(p.vehiculo || "").trim(), placa = String(p.placa || "").trim().toUpperCase(), subtotal = numVal(p.subtotal), tax = numVal(p.tax), total = numVal(p.total);
    const costoRepuestos = String(p.costo_repuestos || "").trim(), facturaJson = String(p.factura_json || "").trim(), htmlFactura = String(p.html_factura || "").trim(), estatus = String(p.estatus || "PAGADA").trim().toUpperCase();
    const { sh: shFac, rows: existing } = getSheetRows(SHEETS.FACTURAS, HEADERS.FACTURAS, 14), idx = existing.findIndex(r => String(r[0] || "").trim().toUpperCase() === facturaId);
    let driveFileId = idx !== -1 ? String(existing[idx][10] || "").trim() : "", driveUrl = idx !== -1 ? String(existing[idx][11] || "").trim() : "";
    if (htmlFactura) {
      if (driveFileId) { try { DriveApp.getFileById(driveFileId).setTrashed(true); } catch (_) {} }
      const fileName = `${fecha}_${facturaId}_${sanitizeFileTag(clienteNombre).slice(0, 28) || "Cliente"}.pdf`;
      const file = publishDriveFile(getOrCreateDriveFolder(DRIVE_INVOICES_FOLDER), Utilities.newBlob(htmlFactura, "text/html", fileName), fileName, true);
      driveFileId = file.getId(); driveUrl = file.getUrl();
    }
    const rowData = [facturaId, ordenId, "'" + fecha, clienteNombre, toSheetPhone(clienteTel), vehiculo, placa, subtotal.toFixed(2), tax.toFixed(2), total.toFixed(2), driveFileId, driveUrl, facturaJson, estatus];
    if (idx !== -1) shFac.getRange(idx + 2, 1, 1, 14).setValues([rowData]); else shFac.appendRow(rowData);
    SpreadsheetApp.flush();
    if (ordenId) { const isPaid = estatus === "PAGADA"; try { handleUpdateTurno({ id: ordenId, precio_final: subtotal.toFixed(2), tax_cobrado: tax.toFixed(2), costo_repuestos: costoRepuestos, pagado: isPaid, fecha_cobro: isPaid ? fecha : "", factura_json: facturaJson, factura_drive_url: driveUrl }, "master"); } catch (_) {} }
    return { ok: true, factura_id: facturaId, drive_url: driveUrl, drive_file_id: driveFileId, facturas: getFacturasList() };
  });
}

function handleAnularFactura(p) {
  return withLock(() => {
    const facturaId = String(p.factura_id || "").trim().toUpperCase(), motivo = String(p.motivo || "Anulada por administración").trim();
    if (!facturaId) throw new Error("ID de factura requerido.");
    const { sh, rows } = getSheetRows(SHEETS.FACTURAS, HEADERS.FACTURAS, 14), idx = rows.findIndex(r => String(r[0] || "").trim().toUpperCase() === facturaId);
    if (idx === -1) throw new Error("Factura no encontrada: " + facturaId);
    const ordenId = String(rows[idx][1] || "").trim().toUpperCase();
    sh.getRange(idx + 2, 14).setValue("ANULADA");
    try { const fObj = JSON.parse(rows[idx][12] || "{}"); fObj.estatus = "ANULADA"; fObj.motivo_anulacion = motivo; sh.getRange(idx + 2, 13).setValue(JSON.stringify(fObj)); } catch (_) {}
    SpreadsheetApp.flush();
    if (ordenId) { try { handleUpdateTurno({ id: ordenId, pagado: false, fecha_cobro: "" }, "master"); } catch (_) {} }
    return { ok: true, factura_id: facturaId, facturas: getFacturasList() };
  });
}

function appendLedgerRow(sheetName, headers, prefix, fecha, cols) {
  const sh = getOrCreateSheet(sheetName, headers), id = prefix + Date.now().toString().slice(-6);
  sh.appendRow([id, "'" + fecha, ...cols]); setTextRows(sh, sh.getLastRow(), 2, "'" + fecha);
  return id;
}

function handleSaveLedger(sheetName, headers, prefix, p, getPayload) {
  return withLock(() => {
    const fecha = stripQuote(p.fecha) || nowStr("yyyy-MM-dd"), concepto = String(p.concepto || "").trim(), monto = numVal(p.monto);
    if (!concepto || monto <= 0) throw new Error("Concepto y monto válido mayor a 0 son obligatorios.");
    appendLedgerRow(sheetName, headers, prefix, fecha, [concepto, String(p.categoria || "Repuestos / Insumos").trim(), String(p.metodo_pago || "Cash").trim(), monto, "Admin Mayor", nowStr()]);
    SpreadsheetApp.flush();
    return Object.assign({ ok: true }, getPayload());
  });
}

function handleDeleteLedger(sheetName, headers, id, getPayload) {
  return withLock(() => { deleteRowsByCol1(getOrCreateSheet(sheetName, headers), id, true); SpreadsheetApp.flush(); return Object.assign({ ok: true }, getPayload()); });
}

function handleSaveCruceCaja(p) {
  return withLock(() => {
    const fecha = stripQuote(p.fecha) || nowStr("yyyy-MM-dd"), origen = String(p.origen || "Cash").trim(), destino = String(p.destino || "Cash App").trim(), monto = numVal(p.monto);
    if (!origen || !destino || origen === destino || monto <= 0) throw new Error("El origen, destino distinto y monto válido mayor a 0 son obligatorios.");
    appendLedgerRow(SHEETS.CRUCES, HEADERS.CRUCES, "CRU-", fecha, [origen, destino, monto, String(p.nota || "").trim(), "Admin Mayor", nowStr()]);
    SpreadsheetApp.flush();
    return { ok: true, cruces: getCrucesList() };
  });
}

function getInventarioList() {
  return getSheetRows(SHEETS.INVENTARIO, HEADERS.INVENTARIO, 11).rows.filter(r => String(r[0] || "").trim() !== "").map(r => ({
    id: String(r[0]).trim(), fecha: stripQuote(r[1]), producto: String(r[2] || "").trim(), lote_ref: String(r[3] || "").trim(), cantidad: numVal(r[4]),
    costo_unitario: numVal(r[5]), costo_total: numVal(r[6]), proveedor: String(r[7] || "").trim(), metodo_pago: String(r[8] || "Cash").trim(), notas: String(r[9] || "").trim(), gasto_id: String(r[10] || "").trim()
  })).reverse();
}

function handleSaveInventarioLote(p) {
  return withLock(() => {
    const sh = getOrCreateSheet(SHEETS.INVENTARIO, HEADERS.INVENTARIO), fecha = stripQuote(p.fecha) || nowStr("yyyy-MM-dd"), producto = String(p.producto || "").trim();
    const loteRef = String(p.lote_ref || "").trim(), cantidad = Math.max(1, numVal(p.cantidad) || 1), costoTotal = numVal(p.costo_total);
    const costoUnit = Number((costoTotal / cantidad).toFixed(2)), proveedor = String(p.proveedor || "").trim(), metodoPago = String(p.metodo_pago || "Cash").trim(), notas = String(p.notas || "").trim();
    if (!producto || costoTotal <= 0) throw new Error("Producto y costo total mayor a 0 son obligatorios.");
    const loteId = "LOT-" + Date.now().toString().slice(-6);
    let gastoId = "";
    if (p.registrar_gasto !== false && String(p.registrar_gasto || "true").toLowerCase() !== "false") {
      gastoId = appendLedgerRow(SHEETS.GASTOS, HEADERS.GASTOS, "GAS-", fecha, [`Lote/Pieza: ${producto} (x${cantidad})${loteRef ? " [" + loteRef + "]" : ""}${proveedor ? " - " + proveedor : ""}`, "Repuestos / Piezas", metodoPago, costoTotal, "Inventario Admin", nowStr()]);
    }
    sh.appendRow([loteId, "'" + fecha, producto, loteRef, cantidad, costoUnit, costoTotal, proveedor, metodoPago, notas, gastoId]);
    setTextRows(sh, sh.getLastRow(), 2, "'" + fecha); SpreadsheetApp.flush();
    return { ok: true, id: loteId, inventario: getInventarioList(), gastos: getGastosList() };
  });
}

function handleDeleteInventarioLote(p) {
  return withLock(() => {
    const idTarget = String(p.id || "").trim().toUpperCase(), { sh, rows } = getSheetRows(SHEETS.INVENTARIO, HEADERS.INVENTARIO, 11);
    const gastoId = rows.find(r => String(r[0] || "").trim().toUpperCase() === idTarget)?.[10]?.trim() || "";
    deleteRowsByCol1(sh, idTarget, true);
    if (gastoId) deleteRowsByCol1(getOrCreateSheet(SHEETS.GASTOS, HEADERS.GASTOS), gastoId, true);
    SpreadsheetApp.flush();
    return { ok: true, inventario: getInventarioList(), gastos: getGastosList() };
  });
}

const getGastosList = () => getSheetRows(SHEETS.GASTOS, HEADERS.GASTOS, 8).rows.filter(r => String(r[0] || "").trim() !== "").map(r => ({ id: String(r[0]).trim(), fecha: stripQuote(r[1]), concepto: String(r[2] || "").trim(), categoria: String(r[3] || "Otros").trim(), metodo_pago: String(r[4] || "Cash").trim(), monto: numVal(r[5]), registrado_por: String(r[6] || "Admin Mayor").trim(), fecha_registro: String(r[7] || "").trim() })).reverse();
const getCrucesList = () => getSheetRows(SHEETS.CRUCES, HEADERS.CRUCES, 8).rows.filter(r => String(r[0] || "").trim() !== "").map(r => ({ id: String(r[0]).trim(), fecha: stripQuote(r[1]), origen: String(r[2] || "Cash").trim(), destino: String(r[3] || "Cash App").trim(), monto: numVal(r[4]), nota: String(r[5] || "").trim(), registrado_por: String(r[6] || "Admin Mayor").trim(), fecha_registro: String(r[7] || "").trim() })).reverse();

// ==================== INSPECCIÓN DIGITAL (DVI) ====================
function saveDviPhotoToDrive(baseName, dataUrl) {
  const raw = String(dataUrl || "").trim(), m = raw.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/); if (!m) return raw;
  const mime = m[1].toLowerCase(), ext = mime.includes("webp") ? "webp" : (mime.includes("png") ? "png" : "jpg"), fileName = `${sanitizeFileTag(baseName)}_${Date.now().toString().slice(-5)}.${ext}`;
  const file = publishDriveFile(getOrCreateDriveFolder(DRIVE_DVI_FOLDER), Utilities.newBlob(Utilities.base64Decode(m[2]), mime, fileName), fileName, false);
  return "https://lh3.googleusercontent.com/d/" + file.getId();
}

function getDviList() {
  return getSheetRows(SHEETS.DVI, HEADERS.DVI, 15).rows.filter(r => String(r[0] || "").trim() !== "").map(r => ({
    dvi_id: String(r[0]).trim(), orden_id: String(r[1] || "").trim(), fecha: stripQuote(r[2]), cliente_nombre: String(r[3] || "").trim(),
    cliente_telefono: cleanPhoneDisplay(r[4]), vehiculo: String(r[5] || "").trim(), placa: String(r[6] || "").trim(), millaje: String(r[7] || "").trim(),
    tecnico: String(r[8] || "").trim(), idioma: String(r[9] || "es").trim(), resumen_ok: parseInt(r[10] || "0", 10) || 0,
    resumen_warn: parseInt(r[11] || "0", 10) || 0, resumen_urgent: parseInt(r[12] || "0", 10) || 0, drive_url: String(r[13] || "").trim(), dvi_json: String(r[14] || "").trim()
  })).reverse();
}

function handleGetDvi(p) {
  const idTarget = String(p.id || p.dvi_id || "").trim().toUpperCase(); if (!idTarget) throw new Error("Código de inspección requerido.");
  const found = getDviList().find(x => x.dvi_id.toUpperCase() === idTarget);
  return found ? { ok: true, dvi: found, config: getConfigMap() } : { ok: false, error: "Reporte de inspección no encontrado." };
}

function handleSaveDvi(p) {
  return withLock(() => {
    const rawJson = String(p.dvi_json || "").trim(); if (!rawJson) throw new Error("Datos de inspección requeridos.");
    const dvi = JSON.parse(rawJson), ordenId = String(dvi.orden_id || "").trim().toUpperCase();
    const dviId = String(dvi.dvi_id || (ordenId ? "DVI-" + ordenId : "DVI-" + Date.now().toString().slice(-6))).trim().toUpperCase();
    const fecha = stripQuote(dvi.fecha) || nowStr("yyyy-MM-dd"), cliente = String(dvi.cliente_nombre || "").trim() || "Cliente", tel = cleanPhoneDisplay(dvi.cliente_telefono);
    if (Array.isArray(dvi.items)) dvi.items.forEach((it, idx) => { if (Array.isArray(it.photos)) it.photos = it.photos.map((ph, pIdx) => String(ph || "").startsWith("data:image/") ? saveDviPhotoToDrive(`${dviId}_p${idx + 1}_${pIdx + 1}`, ph) : ph); });
    dvi.dvi_id = dviId;
    let driveUrl = String(dvi.drive_url || "").trim();
    const htmlDvi = String(p.html_dvi || "").trim();
    if (htmlDvi) { const fileName = `${fecha}_${dviId}_${sanitizeFileTag(cliente)}.pdf`; driveUrl = publishDriveFile(getOrCreateDriveFolder(DRIVE_DVI_FOLDER), Utilities.newBlob(htmlDvi, "text/html", fileName), fileName, true).getUrl(); dvi.drive_url = driveUrl; }
    const count = st => (dvi.items || []).filter(x => x.status === st).length;
    const { sh, rows } = getSheetRows(SHEETS.DVI, HEADERS.DVI, 15);
    const rowData = [dviId, ordenId, "'" + fecha, cliente, toSheetPhone(tel), String(dvi.vehiculo || "").trim(), String(dvi.placa || "").trim().toUpperCase(), String(dvi.millaje || "").trim(), String(dvi.tecnico || "").trim(), String(dvi.idioma || "es").trim(), count("ok"), count("warn"), count("urgent"), driveUrl, JSON.stringify(dvi)];
    const idx = rows.findIndex(r => String(r[0] || "").trim().toUpperCase() === dviId);
    if (idx !== -1) sh.getRange(idx + 2, 1, 1, 15).setValues([rowData]); else sh.appendRow(rowData);
    SpreadsheetApp.flush();
    return { ok: true, dvi_id: dviId, drive_url: driveUrl, dvi, dvis: getDviList() };
  });
}

function handleDeleteDvi(p) {
  return withLock(() => { const idTarget = String(p.id || p.dvi_id || "").trim().toUpperCase(); if (!idTarget) throw new Error("ID de inspección requerido."); deleteRowsByCol1(getOrCreateSheet(SHEETS.DVI, HEADERS.DVI), idTarget, true); SpreadsheetApp.flush(); return { ok: true, dvis: getDviList() }; });
}

// ==================== ADMIN PANEL ====================
function handleAdminList(role, p) {
  const isMaster = role === "master", lite = p?.lite === "1", shTurnos = getOrCreateSheet(SHEETS.TURNOS, HEADERS.TURNOS), obsByOrder = {};
  getSheetRows(SHEETS.OBS, HEADERS.OBS, 4).rows.forEach(r => { const oid = String(r[0] || "").trim().toUpperCase(); if (oid) (obsByOrder[oid] = obsByOrder[oid] || []).push({ fecha_hora: String(r[1] || ""), mecanico: String(r[2] || "Taller"), texto: String(r[3] || "") }); });
  const orders = shTurnos.getLastRow() < 2 ? [] : shTurnos.getRange(2, 1, shTurnos.getLastRow() - 1, Math.max(shTurnos.getLastColumn(), HEADERS.TURNOS.length)).getDisplayValues()
    .filter(r => String(r[0] || "").trim() !== "").map(r => {
      const id = String(r[0]).trim(), base = { id, fecha_registro: String(r[1] || ""), cliente_nombre: String(r[2] || ""), cliente_telefono: cleanPhoneDisplay(r[3]), hora_aproximada: String(r[4] || ""), modelo: String(r[5] || ""), placa: String(r[6] || ""), estatus: String(r[7] || "Recibida"), modalidad: String(r[8] || "En taller"), direccion_referencia: String(r[9] || ""), metodo_pago: String(r[10] || "POS"), servicios: String(r[11] || ""), precio_final: String(r[12] || "").trim(), minutos_trabajo: String(r[20] || "").trim(), observaciones: obsByOrder[id.toUpperCase()] || [] };
      if (isMaster) Object.assign(base, { monto_extra: String(r[13] || "").trim(), categoria_extra: String(r[14] || "").trim(), detalle_extra: String(r[15] || "").trim(), pagado: toBool(r[16]), fecha_cobro: stripQuote(r[17]), costo_repuestos: String(r[18] || "").trim(), tax_cobrado: String(r[19] || "").trim(), factura_json: String(r[21] || "").trim(), pago_desglose_json: String(r[22] || "").trim(), factura_drive_url: String(r[23] || "").trim() });
      return base;
    }).reverse();
  const out = { ok: true, version: GAS_VERSION, role: role || "staff", orders, availability: getAvailabilityMap() };
  if (!lite) { Object.assign(out, { services: getServicesList(), config: getConfigMap(), dvis: getDviList() }); if (isMaster) Object.assign(out, { clients: getClientsList(), gastos: getGastosList(), cruces: getCrucesList(), facturas: getFacturasList(), inventario: getInventarioList() }); }
  return out;
}

function handleUpdateTurno(p, role) {
  const sh = getOrCreateSheet(SHEETS.TURNOS, HEADERS.TURNOS), idTarget = String(p.id || "").trim().toUpperCase();
  if (!idTarget || sh.getLastRow() < 2) throw new Error("Orden no encontrada.");
  const idx = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getDisplayValues().flat().findIndex(v => String(v || "").trim().toUpperCase() === idTarget);
  if (idx === -1) throw new Error("Orden no encontrada.");
  const rowNum = idx + 2, setCell = (col, val, asText) => asText ? setTextRows(sh, rowNum, col, val) : sh.getRange(rowNum, col).setValue(val);
  if (p.cliente_telefono !== undefined) setCell(4, toSheetPhone(cleanPhoneDisplay(p.cliente_telefono)), true);
  if (p.hora_aproximada !== undefined) setCell(5, String(p.hora_aproximada).trim());
  if (p.modelo !== undefined) setCell(6, String(p.modelo).trim());
  if (p.placa !== undefined) setCell(7, String(p.placa).trim().toUpperCase());
  if (p.estatus !== undefined) setCell(8, String(p.estatus).trim());
  if (p.minutos_trabajo !== undefined) setCell(21, String(p.minutos_trabajo || "").trim(), true);
  if (role === "master") {
    if (p.metodo_pago !== undefined) setCell(11, String(p.metodo_pago).trim());
    [[13, "precio_final"], [14, "monto_extra"], [19, "costo_repuestos"], [20, "tax_cobrado"], [22, "factura_json"], [23, "pago_desglose_json"], [24, "factura_drive_url"]].forEach(([col, k]) => { if (p[k] !== undefined) setCell(col, String(p[k] || "").trim(), true); });
    if (p.categoria_extra !== undefined) setCell(15, String(p.categoria_extra).trim());
    if (p.detalle_extra !== undefined) setCell(16, String(p.detalle_extra).trim());
    if (p.pagado !== undefined) { const isPaid = toBool(p.pagado); setCell(17, isPaid); if (isPaid) setCell(18, "'" + (stripQuote(p.fecha_cobro) || nowStr("yyyy-MM-dd")), true); else if (p.fecha_cobro !== undefined) setCell(18, ""); }
  }
  SpreadsheetApp.flush();
  return { ok: true, availability: getAvailabilityMap() };
}

function handleDeleteTurno(p) {
  return withLock(() => {
    const idTarget = String(p.id || "").trim(); if (!idTarget) throw new Error("ID de orden requerido.");
    const deletedTurnos = deleteRowsByCol1(getOrCreateSheet(SHEETS.TURNOS, HEADERS.TURNOS), idTarget, true);
    deleteRowsByCol1(getOrCreateSheet(SHEETS.OBS, HEADERS.OBS), idTarget, true); SpreadsheetApp.flush();
    return deletedTurnos ? { ok: true, id: idTarget, deleted: deletedTurnos, queue: getQueueList(), availability: getAvailabilityMap() } : { ok: false, error: "No se encontró la orden " + idTarget + " en TurnosTaller." };
  });
}

function handleAddObservacion(p) {
  const ordenId = String(p.orden_id || "").trim(), texto = String(p.texto || "").trim();
  if (!ordenId || !texto) throw new Error("Faltan datos de observación.");
  getOrCreateSheet(SHEETS.OBS, HEADERS.OBS).appendRow([ordenId, nowStr(), String(p.mecanico || "Taller").trim() || "Taller", texto]); SpreadsheetApp.flush();
  return { ok: true };
}

function handleSaveServicio(p) {
  const sh = getOrCreateSheet(SHEETS.SERVICIOS, HEADERS.SERVICIOS), id = String(p.id || "").trim() || ("srv_" + Date.now());
  const rawPrice = String(p.price ?? "").trim(), priceVal = rawPrice === "" ? "" : Number(rawPrice), rawImage = String(p.image || "").trim(), safeId = sanitizeFileTag(id);
  const matchIdx = sh.getLastRow() >= 2 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getDisplayValues().flat().findIndex(v => String(v || "").trim() === id) : -1;
  const pos = padPos(matchIdx !== -1 ? matchIdx + 1 : Math.max(1, sh.getLastRow()));
  deleteHdImageFromSheet(id);
  const storedImage = isImgDataUrl(rawImage) ? saveImageToDrive(`${pos}_${safeId}`, rawImage, `_${safeId}.`) : rawImage;
  const rowData = [id, String(p.emoji || "🔧").trim(), (priceVal === "" || isNaN(priceVal)) ? "" : priceVal, String(p.badgeType || "service").trim(), toBool(p.mobileDelivery), storedImage, String(p.enTitle || "").trim(), String(p.esTitle || "").trim(), String(p.enDesc || "").trim(), String(p.esDesc || "").trim(), String(p.imagePos || "50% 50%").trim()];
  if (matchIdx !== -1) sh.getRange(matchIdx + 2, 1, 1, 11).setValues([rowData]); else sh.appendRow(rowData);
  SpreadsheetApp.flush();
  return { ok: true, id, image: storedImage };
}

function handleDeleteServicio(p) {
  const id = String(p.id || "").trim();
  if (id) { deleteRowsByCol1(getOrCreateSheet(SHEETS.SERVICIOS, HEADERS.SERVICIOS), id, false); deleteHdImageFromSheet(id); SpreadsheetApp.flush(); }
  return { ok: true };
}

function handleSaveConfig(p) {
  const clave = String(p.clave || "").trim(), rawValor = String(p.valor || ""); if (!clave) throw new Error("Clave requerida.");
  if (clave === "admin_pin_master" || clave === "admin_pin_staff") {
    const cleanPin = rawValor.trim(); if (!cleanPin) throw new Error("El PIN no puede estar vacío.");
    const props = PropertiesService.getScriptProperties();
    if (clave === "admin_pin_master") props.setProperties({ ADMIN_PIN_MASTER: cleanPin, ADMIN_PIN: cleanPin }); else props.setProperty("ADMIN_PIN_STAFF", cleanPin);
    return { ok: true };
  }
  const sh = getOrCreateSheet(SHEETS.CONFIG, HEADERS.CONFIG), safeTag = sanitizeFileTag("cfg_" + clave);
  let valor = rawValor;
  if (isImgDataUrl(rawValor)) { deleteHdImageFromSheet("cfg_" + clave); valor = saveImageToDrive(`00_${safeTag}`, rawValor, `_${safeTag}.`); }
  else if (clave === "akad_logo" || clave === "akad_loyalty_logo") deleteHdImageFromSheet("cfg_" + clave);
  if (sh.getLastRow() >= 2) {
    const idx = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getDisplayValues().flat().findIndex(v => String(v || "").trim() === clave);
    if (idx !== -1) { sh.getRange(idx + 2, 2).setValue(valor); SpreadsheetApp.flush(); return { ok: true, valor }; }
  }
  sh.appendRow([clave, valor]); SpreadsheetApp.flush();
  return { ok: true, valor };
}

function handleTranslateTexts(p) {
  const target = String(p.target || "en").trim().toLowerCase() === "es" ? "es" : "en", source = target === "en" ? "es" : "en";
  let texts = []; try { texts = JSON.parse(String(p.texts || "[]")); } catch (_) { throw new Error("Formato de textos inválido."); }
  if (!Array.isArray(texts)) throw new Error("Se esperaba un arreglo de textos.");
  return { ok: true, target, translated: texts.map(t => { const clean = String(t || "").trim(); if (!clean) return ""; try { return LanguageApp.translate(clean, source, target).toUpperCase(); } catch (_) { return clean.toUpperCase(); } }) };
}
