function loadChartJsOnDemand() {
  if (typeof Chart === "function") return Promise.resolve();
  if (chartJsPromise) return chartJsPromise;
  chartJsPromise = new Promise(resolve => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js";
    s.onload = () => resolve(); s.onerror = () => resolve();
    document.head.appendChild(s);
  });
  return chartJsPromise;
}

function syncColaDesdeAdmin() {
  colaPublica = ordenesAdmin.map(o => ({ id: o.id, hora_aproximada: o.hora_aproximada, estatus: o.estatus, modalidad: o.modalidad, servicios: o.servicios, precio_final: o.precio_final }));
  colaCargadaDesdeSheets = true; renderColaPublica();
}

function exportarCanvasOptimizado(canvas, quality = 0.82, maxChars = 420000) {
  let mimeElegido = "image/jpeg";
for (const mime of ["image/webp", "image/jpeg"]) {
      if (canvas.toDataURL(mime, 0.8).startsWith(`data:${mime};base64,`)) { mimeElegido = mime; break; }
  }
  let q = quality, out = canvas.toDataURL(mimeElegido, q);
  while (out.length > maxChars && q > 0.55) { q -= 0.06; out = canvas.toDataURL(mimeElegido, q); }
  return { dataUrl: out, mime: mimeElegido };
}

function convertirSrcAFormatoOptimizado(srcUrl, maxW = 1600, maxH = 1600, quality = 0.82, maxChars = 420000) {
  return new Promise((resolve, reject) => {
    const img = new Image(); img.crossOrigin = "anonymous";
    img.onload = () => {
      const ratio = Math.min(1, maxW / img.width, maxH / img.height), w = Math.round(img.width * ratio), h = Math.round(img.height * ratio);
      const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h }), ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"; ctx.drawImage(img, 0, 0, w, h);
      const { dataUrl, mime } = exportarCanvasOptimizado(canvas, quality, maxChars);
      resolve({ dataUrl, mime, width: w, height: h });
    };
    img.onerror = () => reject(new Error("No se pudo cargar la imagen para convertirla."));
    img.src = srcUrl;
  });
}

function comprimirImagenDataUrl(file, maxW, maxH, quality = 0.82, maxChars = 420000) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async () => {
      const rawDataUrl = String(reader.result || "");
      if (/^data:image\/avif;base64,/i.test(rawDataUrl) && rawDataUrl.length <= maxChars) {
        const img = new Image();
        img.onload = () => resolve({ dataUrl: rawDataUrl, mime: "image/avif", width: img.width, height: img.height });
        img.onerror = () => reject(new Error("Imagen AVIF no válida."));
        img.src = rawDataUrl; return;
      }
      try { resolve(await convertirSrcAFormatoOptimizado(rawDataUrl, maxW, maxH, quality, maxChars)); } catch (err) { reject(err); }
    };
    reader.onerror = () => reject(new Error("No se pudo leer el archivo."));
    reader.readAsDataURL(file);
  });
}

async function optimizarTodasLasFotosServicios() {
  if (currentAdminRole !== "master") return;
  const btn = $("btnOptimizarFotosAvif"), pendientes = servicesCatalog.filter(s => s.image && !s.image.startsWith("data:image/svg+xml") && !s.image.startsWith("data:image/avif"));
  if (!pendientes.length) return showToast("Todas las fotos de servicios ya están optimizadas en AVIF.", "success");
  if (!(await openConfirmModal("Convertir fotos a AVIF", `Se optimizarán ${pendientes.length} foto(s) de servicios a formato ligero de alta velocidad (AVIF/WebP) manteniendo su calidad HD. ¿Continuar?`, "Sí, convertir ahora"))) return;
  btn.disabled = true; let convertidas = 0, errores = 0, formatoUsado = "AVIF";
  for (let i = 0; i < pendientes.length; i++) {
    const srv = pendientes[i];
    setStatus("srvAdminStatusMsg", `Optimizando foto ${i + 1} de ${pendientes.length}: ${srv.esTitle || srv.id}...`);
    try {
      const resImg = await convertirSrcAFormatoOptimizado(srv.image, 1600, 1600, 0.82, 420000);
      formatoUsado = resImg.mime.split("/")[1].toUpperCase();
      const saveRes = await postApi({ action: "saveServicio", pin: getActiveAdminPin(), id: srv.id, emoji: srv.emoji || "🔧", price: typeof srv.price === "number" ? srv.price : "", badgeType: srv.badgeType || "service", mobileDelivery: Boolean(srv.mobileDelivery), image: resImg.dataUrl, imagePos: srv.imagePos || "50% 50%", enTitle: srv.enTitle, esTitle: srv.esTitle, enDesc: srv.enDesc, esDesc: srv.esDesc }, { allowGetFallback: false });
      if (!saveRes?.ok) throw new Error(saveRes?.error || "Error al guardar");
      convertidas++;
    } catch (_) { errores++; }
  }
  btn.disabled = false; await cargarPanelTaller();
  const resumen = errores ? `Listo: ${convertidas} foto(s) convertidas a ${formatoUsado}, ${errores} omitida(s) por restricción de origen.` : `¡Listo! ${convertidas} foto(s) actualizadas a ${formatoUsado} en HD.`;
  setStatus("srvAdminStatusMsg", resumen, errores > 0 && convertidas === 0); showToast(resumen, convertidas > 0 ? "success" : "error");
}

async function sincronizarCatalogoLocalANube() {
  if (currentAdminRole !== "master") return;
  const btn = $("btnSubirCatalogoPendiente"); btn.disabled = true;
  setStatus("srvAdminStatusMsg", "Verificando servicios locales vs. base de datos en la nube...");
  try {
    const cloudRes = await apiGet({ action: "bootstrap" });
    if (!cloudRes?.ok) throw new Error(cloudRes?.error || "No se pudo consultar la base de datos.");
    const cloudIds = new Set((Array.isArray(cloudRes.services) ? cloudRes.services : []).map(s => String(s.id || "").trim()));
    const localesMap = new Map();
    [...localCachedServicesSnapshot, ...servicesCatalog].forEach(s => { const id = String(s?.id || "").trim(); if (id) localesMap.set(id, s); });
    const pendientes = Array.from(localesMap.values()).filter(s => !cloudIds.has(String(s.id || "").trim()));
    if (!pendientes.length) { setStatus("srvAdminStatusMsg", "Todo el catálogo de este dispositivo ya está guardado en la nube."); return showToast("Catálogo al día: todos los servicios ya están en la nube.", "success"); }
    if (!(await openConfirmModal("Subir catálogo pendiente a la nube", `Se detectaron ${pendientes.length} servicio(s) en este dispositivo que no están guardados en Google Sheets (${pendientes.map(s => s.esTitle || s.enTitle || s.id).join(", ")}). ¿Subirlos ahora para que todos los usuarios los vean?`, "Sí, subir a la nube"))) { return setStatus("srvAdminStatusMsg", ""); }
    let subidos = 0, errores = 0;
    for (let i = 0; i < pendientes.length; i++) {
      const srv = pendientes[i];
      setStatus("srvAdminStatusMsg", `Subiendo ${i + 1} de ${pendientes.length}: ${srv.esTitle || srv.enTitle || srv.id}...`);
      try {
        const saveRes = await postApi({ action: "saveServicio", pin: getActiveAdminPin(), id: srv.id, emoji: srv.emoji || "🔧", price: typeof srv.price === "number" ? srv.price : "", badgeType: srv.badgeType || "service", mobileDelivery: Boolean(srv.mobileDelivery), image: srv.image || "", imagePos: srv.imagePos || "50% 50%", enTitle: srv.enTitle || srv.esTitle || "Service", esTitle: srv.esTitle || srv.enTitle || "Servicio", enDesc: srv.enDesc || srv.esDesc || "", esDesc: srv.esDesc || srv.enDesc || "" }, { allowGetFallback: false });
        if (!saveRes?.ok) throw new Error(saveRes?.error || "Error al guardar");
        subidos++;
      } catch (_) { errores++; }
    }
    await cargarPanelTaller(); await sincronizarBootstrapNube();
    const resumen = errores ? `Sincronización parcial: ${subidos} subido(s), ${errores} con error.` : `¡Listo! ${subidos} servicio(s) subidos a la nube. Ya son visibles en todos los dispositivos.`;
    setStatus("srvAdminStatusMsg", resumen, errores > 0 && subidos === 0); showToast(resumen, subidos > 0 ? "success" : "error");
  } catch (err) { const msg = formatGasActionError(err, "Error al sincronizar el catálogo."); setStatus("srvAdminStatusMsg", msg, true); showToast(msg, "error"); }
  finally { btn.disabled = false; }
}

async function sincronizarFotosADrive() {
  if (currentAdminRole !== "master") return;
  const btn = $("btnSyncFotosDrive");
  if (!(await openConfirmModal("Sincronizar fotos a Google Drive", "Se creará (o revisará) la carpeta AKAD_Imagenes en Google Drive. Cada producto se guardará con su posición + ID (ej. 01_diag_shop.webp) para que ninguna foto quede cruzada. ¿Continuar?", "Sí, sincronizar a Drive"))) return;
  if (btn) btn.disabled = true;
  setStatus("srvAdminStatusMsg", "Sincronizando imágenes con la carpeta AKAD_Imagenes en Google Drive...");
  try {
    const res = await postApi({ action: "syncFotosDrive", pin: getActiveAdminPin() }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "No se pudo sincronizar con Drive.");
    await cargarPanelTaller();
    await sincronizarBootstrapNube(true);
    const msg = `¡Listo! Carpeta ${res.folder}: ${res.subidas} subida(s), ${res.reconectadas} reconectada(s), ${res.yaEnDrive} ya enlazada(s).`;
    setStatus("srvAdminStatusMsg", msg);
    showToast(msg, "success");
  } catch (err) {
    const msg = formatGasActionError(err, "Error al sincronizar fotos con Drive.");
    setStatus("srvAdminStatusMsg", msg, true);
    showToast(msg, "error");
  } finally {
    if (btn) btn.disabled = false;
  }
}

function aplicarEncuadreAdmin(xPct, yPct) {
  const x = Math.max(0, Math.min(100, Math.round(xPct))), y = Math.max(0, Math.min(100, Math.round(yPct))), pos = `${x}% ${y}%`;
  if ($("srvImagePos")) $("srvImagePos").value = pos;
  if ($("srvCropX")) $("srvCropX").value = x; if ($("srvCropY")) $("srvCropY").value = y;
  if ($("cropXVal")) $("cropXVal").textContent = x + "%"; if ($("cropYVal")) $("cropYVal").textContent = y + "%";
  if ($("srvCoverPreviewImg")) $("srvCoverPreviewImg").style.objectPosition = pos;
}

function actualizarEncuadreDesdeSliders() { aplicarEncuadreAdmin(Number($("srvCropX")?.value || 50), Number($("srvCropY")?.value || 50)); }

(function initCropDrag() {
  const stage = $("srvCropStage"); if (!stage) return;
  let dragging = false, startX = 0, startY = 0, baseX = 50, baseY = 50;
  const getXY = ev => ev.touches ? [ev.touches[0].clientX, ev.touches[0].clientY] : [ev.clientX, ev.clientY];
  const onDown = ev => { dragging = true; [startX, startY] = getXY(ev); baseX = Number($("srvCropX")?.value || 50); baseY = Number($("srvCropY")?.value || 50); };
  const onMove = ev => { if (!dragging) return; const [cx, cy] = getXY(ev); aplicarEncuadreAdmin(baseX - (cx - startX) * 0.7, baseY - (cy - startY) * 0.7); };
  const onUp = () => { dragging = false; };
  stage.addEventListener("mousedown", onDown); stage.addEventListener("touchstart", onDown, { passive: true });
  window.addEventListener("mousemove", onMove); window.addEventListener("touchmove", onMove, { passive: true });
  window.addEventListener("mouseup", onUp); window.addEventListener("touchend", onUp);
})();

function agregarLineaFactura(desc = "", tipo = "labor", qty = 1, price = 0) {
  const wrap = $("invLinesContainer"); if (!wrap) return;
  const row = document.createElement("div"); row.className = "inv-item-row";
  row.innerHTML = `<input type="text" class="inv-desc" aria-label="Descripción" placeholder="Descripción (ej. Cambio de aceite 5W-30)" value="${esc(desc)}" /><select class="inv-type" aria-label="Tipo" onchange="onInvTypeChange()"><option value="labor" ${tipo === "labor" ? "selected" : ""}>Mano de Obra / Servicio</option><option value="parts" ${tipo === "parts" ? "selected" : ""}>Repuesto / Producto</option></select><input type="number" class="inv-qty" aria-label="Cantidad" min="1" step="1" value="${Number(qty) || 1}" oninput="recalcularTotalesFactura()" /><input type="number" class="inv-price" aria-label="Precio unitario" min="0" step="0.01" value="${Number(price) || 0}" oninput="recalcularTotalesFactura()" /><button type="button" class="btn btn-danger btn-sm" aria-label="Quitar línea" onclick="this.parentElement.remove();recalcularTotalesFactura();">✕</button>`;
  wrap.appendChild(row); recalcularTotalesFactura();
}

function leerLineasFactura() {
  return Array.from(document.querySelectorAll("#invLinesContainer .inv-item-row")).map(r => ({
    desc: r.querySelector(".inv-desc")?.value.trim() || "", type: r.querySelector(".inv-type")?.value || "labor",
    qty: Math.max(1, Number(r.querySelector(".inv-qty")?.value) || 1), price: Math.max(0, Number(r.querySelector(".inv-price")?.value) || 0)
  })).filter(x => x.desc || x.price > 0);
}

function onInvTypeChange() { if ($("invApplyTax")) $("invApplyTax").checked = leerLineasFactura().some(i => i.type === "parts"); recalcularTotalesFactura(); }

function calcularResumenFactura() {
  const items = leerLineasFactura(); let laborSub = 0, partsSub = 0;
  items.forEach(i => { if (i.type === "parts") partsSub += i.qty * i.price; else laborSub += i.qty * i.price; });
  const shopFee = Math.max(0, Number($("invShopFee")?.value) || 0), subtotal = laborSub + partsSub + shopFee;
  const applyTax = Boolean($("invApplyTax")?.checked), tax = applyTax ? Number((subtotal * FL_TAX_RATE).toFixed(2)) : 0;
  return { items, laborSub, partsSub, shopFee, subtotal, applyTax, tax, grandTotal: Number((subtotal + tax).toFixed(2)) };
}

function recalcularTotalesFactura() {
  const s = calcularResumenFactura();
  if ($("invTotalsBox")) $("invTotalsBox").innerHTML = `<div class="inv-totals-line"><span>Subtotal Mano de Obra / Servicios:</span><b>${formatUsd(s.laborSub)}</b></div><div class="inv-totals-line"><span>Subtotal Repuestos / Productos:</span><b>${formatUsd(s.partsSub)}</b></div><div class="inv-totals-line"><span>Shop Supplies / Waste Disposal Fee:</span><b>${formatUsd(s.shopFee)}</b></div><div class="inv-totals-line"><span>FL Sales Tax (${s.applyTax ? "6.5% Orlando" : "0% Exento — Mano de Obra Pura"}):</span><b>${formatUsd(s.tax)}</b></div><div class="inv-totals-grand"><span>TOTAL FACTURA:</span><span>${formatUsd(s.grandTotal)}</span></div>`;
}

function abrirModalFactura(orderId) {
  const o = ordenesAdmin.find(x => x.id === orderId); if (!o) return;
  invoiceOrderId = o.id; $("invNumberLabel").textContent = `INV-${o.id}`;
  $("invClienteNombre").value = o.cliente_nombre || ""; $("invClienteTel").value = limpiarTelefonoValido(o.cliente_telefono);
  $("invVehiculo").value = o.modelo || ""; $("invPlaca").value = o.placa || "";
  $("invMillaje").value = ""; $("invVin").value = ""; $("invShopFee").value = "0"; $("invCostoInterno").value = o.costo_repuestos || "0"; $("invLinesContainer").innerHTML = "";
  let saved = null; if (o.factura_json) { try { saved = JSON.parse(o.factura_json); } catch (_) {} }
  if (saved?.items?.length) {
    $("invMillaje").value = saved.millaje || ""; $("invVin").value = saved.vin || ""; $("invShopFee").value = String(saved.shopFee || 0); $("invApplyTax").checked = Boolean(saved.applyTax);
    saved.items.forEach(it => agregarLineaFactura(it.desc, it.type, it.qty, it.price));
  } else {
    const basePrice = parseMoneyAmount(o.precio_final), extraPrice = parseMoneyAmount(o.monto_extra);
    agregarLineaFactura(o.servicios || "Servicio mecánico", "labor", 1, basePrice);
    if (extraPrice > 0) agregarLineaFactura(o.detalle_extra || o.categoria_extra || "Servicio / Repuesto extra", "parts", 1, extraPrice);
    $("invApplyTax").checked = extraPrice > 0 || /aceite|oil|freno|brake|bater/i.test(o.servicios || ""); recalcularTotalesFactura();
  }
  $("invoiceModalBackdrop").classList.add("open");
}

function abrirModalFacturaLibre() {
  invoiceOrderId = ""; $("invNumberLabel").textContent = `INV-${Date.now().toString().slice(-6)}`;
  ["invClienteNombre", "invClienteTel", "invVehiculo", "invPlaca", "invMillaje", "invVin"].forEach(id => $(id).value = "");
  $("invShopFee").value = "0"; $("invCostoInterno").value = "0"; $("invLinesContainer").innerHTML = ""; $("invApplyTax").checked = true;
  agregarLineaFactura("", "labor", 1, 0); $("invoiceModalBackdrop").classList.add("open");
}

function abrirModalFacturaDesdeRegistro(facturaId) {
  const f = facturasAdmin.find(x => x.factura_id === facturaId); if (!f) return;
  invoiceOrderId = f.orden_id || ""; $("invNumberLabel").textContent = f.factura_id;
  $("invClienteNombre").value = f.cliente_nombre || ""; $("invClienteTel").value = f.cliente_telefono || "";
  $("invVehiculo").value = f.vehiculo || ""; $("invPlaca").value = f.placa || "";
  $("invMillaje").value = ""; $("invVin").value = ""; $("invShopFee").value = "0"; $("invCostoInterno").value = "0"; $("invLinesContainer").innerHTML = "";
  let saved = null; if (f.factura_json) { try { saved = JSON.parse(f.factura_json); } catch (_) {} }
  if (saved?.items?.length) { $("invMillaje").value = saved.millaje || ""; $("invVin").value = saved.vin || ""; $("invShopFee").value = String(saved.shopFee || 0); $("invApplyTax").checked = Boolean(saved.applyTax); saved.items.forEach(it => agregarLineaFactura(it.desc, it.type, it.qty, it.price)); }
  else agregarLineaFactura("Servicio mecánico", "labor", 1, f.subtotal || 0);
  $("invoiceModalBackdrop").classList.add("open");
}

const cerrarModalFactura = () => { invoiceOrderId = null; $("invoiceModalBackdrop").classList.remove("open"); };

function construirHtmlFacturaParaPdf(forPrint) {
  const s = calcularResumenFactura(), invNum = $("invNumberLabel").textContent, fechaHoy = formatIsoDate(new Date());
  const rowsHtml = s.items.map(i => `<tr><td>${esc(i.desc)}</td><td>${i.type === "parts" ? "Parts / Product" : "Labor / Service"}</td><td style="text-align:center;">${i.qty}</td><td style="text-align:right;">${formatUsd(i.price)}</td><td style="text-align:right;"><b>${formatUsd(i.qty * i.price)}</b></td></tr>`).join("");
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${esc(invNum)} — AKAD Mobile Mechanics</title><style>body{font-family:-apple-system,Segoe UI,Roboto,sans-serif;color:#141417;padding:28px;max-width:820px;margin:0 auto}.head{display:flex;justify-content:space-between;border-bottom:3px solid #F26522;padding-bottom:14px;margin-bottom:18px}.head h1{font-size:22px;margin:0;color:#141417}.head p{margin:3px 0;font-size:12px;color:#475569}.box-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:18px;font-size:12.5px}.box{background:#FAF8F5;border:1px solid #E4DDD4;border-radius:8px;padding:10px 12px}table{width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px}th,td{padding:8px 10px;border-bottom:1px solid #E4DDD4;text-align:left}th{background:#F4F0EA;font-size:11.5px;text-transform:uppercase;color:#5E5954}.totals{width:320px;margin-left:auto;font-size:13px}.t-row{display:flex;justify-content:space-between;padding:4px 0}.t-grand{display:flex;justify-content:space-between;padding-top:8px;margin-top:6px;border-top:2px solid #141417;font-size:16px;font-weight:900}.legal{margin-top:28px;font-size:11px;color:#5E5954;border-top:1px solid #E4DDD4;padding-top:10px;line-height:1.45}.sign{margin-top:34px;display:flex;justify-content:space-between;gap:30px;font-size:12px}.sign div{flex:1;border-top:1px solid #141417;padding-top:6px;text-align:center}</style></head><body><div class="head"><div><h1>AKAD Mobile Mechanics Car LLC</h1><p>AKAD Mobile Mechanics Car Repair &amp; Maintenance LLC (FL Doc # L25000086994)</p><p>549 N Goldenrod Rd Ste 5, Orlando, FL 32807-8219 · +1 (321) 914-6552 · ${esc(akadEmailConfig || DEFAULT_AKAD_EMAIL)}</p></div><div style="text-align:right;"><div style="font-size:20px;font-weight:900;color:#F26522;">INVOICE</div><p><b>${esc(invNum)}</b> · Date: ${fechaHoy}</p><p>FL Sales &amp; Use Tax Cert #: <b>58-8020199366-3</b></p><p>FL Solid Waste Cert #: <b>58-8020199366-3</b></p></div></div><div class="box-grid"><div class="box"><b>BILL TO:</b><br>${esc($("invClienteNombre").value)}<br>Phone: ${esc($("invClienteTel").value || "—")}</div><div class="box"><b>VEHICLE INFO:</b><br>${esc($("invVehiculo").value || "—")} · Plate: ${esc($("invPlaca").value || "—")}<br>Odometer: ${esc($("invMillaje").value || "—")} · VIN: ${esc($("invVin").value || "—")}</div></div><table><thead><tr><th>Description</th><th>Category</th><th style="text-align:center;">Qty</th><th style="text-align:right;">Unit Price</th><th style="text-align:right;">Total</th></tr></thead><tbody>${rowsHtml}</tbody></table><div class="totals"><div class="t-row"><span>Labor &amp; Diagnostics Subtotal:</span><span>${formatUsd(s.laborSub)}</span></div><div class="t-row"><span>Parts &amp; Fluids Subtotal:</span><span>${formatUsd(s.partsSub)}</span></div><div class="t-row"><span>Shop Supplies / Waste Fee:</span><span>${formatUsd(s.shopFee)}</span></div><div class="t-row"><span>FL Sales Tax (${s.applyTax ? "6.5%" : "0% Exempt"}):</span><span>${formatUsd(s.tax)}</span></div><div class="t-grand"><span>TOTAL DUE / PAID:</span><span>${formatUsd(s.grandTotal)}</span></div></div><div class="legal"><b>Terms &amp; Florida Notice:</b> Thank you for trusting AKAD Mobile Mechanics Car LLC. Parts and labor warranties apply only to parts supplied by AKAD. Customer-supplied parts carry no warranty. Florida Sales Tax (6.5% Orange County) applies to repair orders including parts/fluids pursuant to Florida Dept. of Revenue regulations.</div><div class="sign"><div>Customer Signature / Authorization</div><div>AKAD Authorized Representative</div></div>${forPrint ? "<script>window.onload=function(){window.print();};<\/script>" : ""}</body></html>`;
}

async function guardarFacturaEnOrden() {
  if (currentAdminRole !== "master") return;
  const btn = $("btnGuardarFacturaOrden"), s = calcularResumenFactura(), invNum = $("invNumberLabel").textContent.trim(), costoInt = Math.max(0, Number($("invCostoInterno")?.value) || 0);
  const facturaObj = { invNum, millaje: $("invMillaje").value.trim(), vin: $("invVin").value.trim().toUpperCase(), shopFee: s.shopFee, applyTax: s.applyTax, items: s.items };
  btn.disabled = true; showToast("Generando PDF y guardando en Google Drive...", "");
  try {
    const res = await postApi({ action: "saveFacturaDrive", pin: getActiveAdminPin(), factura_id: invNum, orden_id: invoiceOrderId || "", fecha: formatIsoDate(new Date()), cliente_nombre: $("invClienteNombre").value.trim() || "Cliente", cliente_telefono: $("invClienteTel").value.trim(), vehiculo: $("invVehiculo").value.trim(), placa: $("invPlaca").value.trim().toUpperCase(), subtotal: s.subtotal.toFixed(2), tax: s.tax.toFixed(2), total: s.grandTotal.toFixed(2), costo_repuestos: costoInt.toFixed(2), factura_json: JSON.stringify(facturaObj), html_factura: construirHtmlFacturaParaPdf(false) }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error al guardar factura en Drive.");
    await cargarPanelTaller(); showToast(`Factura ${invNum} guardada en Google Drive (AKAD_Facturas).`, "success");
  } catch (err) { showToast(formatGasActionError(err, "Error al guardar factura."), "error"); }
  finally { btn.disabled = false; }
}

function imprimirFacturaPDF() {
  const win = window.open("", "_blank", "width=880,height=720");
  if (win) { win.document.open(); win.document.write(construirHtmlFacturaParaPdf(true)); win.document.close(); }
  else showToast("Permite las ventanas emergentes para imprimir o guardar el PDF.", "error");
}

function renderTablaFacturasAdmin() {
  const body = $("adminFacturasBody"); if (!body) return;
  const q = ($("filtroFacturasTexto")?.value || "").trim().toLowerCase(), fDate = ($("filtroFacturasFecha")?.value || "").trim();
  const rows = facturasAdmin.filter(f => (!fDate || f.fecha === fDate) && (!q || `${f.factura_id} ${f.orden_id} ${f.cliente_nombre} ${f.cliente_telefono} ${f.vehiculo} ${f.placa}`.toLowerCase().includes(q)));
  if (!rows.length) return (body.innerHTML = `<tr><td colspan="5" style="color:var(--muted);">No hay facturas archivadas para este filtro.</td></tr>`);
  body.innerHTML = rows.map(f => `<tr><td><b>${esc(f.factura_id)}</b><br><small>${esc(f.fecha)}</small>${f.orden_id ? `<br><span class="shop-pill">${esc(f.orden_id)}</span>` : ""}</td><td><b>${esc(f.cliente_nombre)}</b><br><small>${esc(f.cliente_telefono || "—")}</small><br><small>${esc(f.vehiculo || "—")} ${f.placa ? `[${esc(f.placa)}]` : ""}</small></td><td>Sub: ${esc(formatUsd(f.subtotal))}<br><small>Tax: ${esc(formatUsd(f.tax))}</small></td><td><b>${esc(formatUsd(f.total))}</b></td><td><div class="action-btns">${f.drive_url ? `<a class="btn btn-primary btn-sm" href="${esc(f.drive_url)}" target="_blank" rel="noopener noreferrer">📄 Ver PDF Drive</a>` : ""}<button type="button" class="btn btn-soft btn-sm" onclick="abrirModalFacturaDesdeRegistro('${esc(f.factura_id)}')">Editar / Imprimir</button></div></td></tr>`).join("");
}

function renderTablaLotesAdmin() {
  const body = $("adminLotesBody"); if (!body) return;
  const q = ($("filtroLotesAdmin")?.value || "").trim().toLowerCase();
  const rows = inventarioAdmin.filter(i => !q || `${i.id} ${i.fecha} ${i.producto} ${i.lote_ref} ${i.proveedor} ${i.notas}`.toLowerCase().includes(q));
  if (!rows.length) return (body.innerHTML = `<tr><td colspan="5" style="color:var(--muted);">Sin lotes o piezas registradas aún.</td></tr>`);
  body.innerHTML = rows.map(i => `<tr><td><b>${esc(i.fecha)}</b><br><code style="font-size:11px;">${esc(i.lote_ref || i.id)}</code></td><td><b>${esc(i.producto)}</b>${i.proveedor ? `<br><small>Prov: ${esc(i.proveedor)}</small>` : ""}${i.notas ? `<br><small style="color:var(--muted);">${esc(i.notas)}</small>` : ""}</td><td><b>x${i.cantidad}</b><br><small>${esc(formatUsd(i.costo_unitario))} c/u</small></td><td><b style="color:#B91C1C;">-${esc(formatUsd(i.costo_total))}</b><br><small>${esc(formatPaymentLabel(i.metodo_pago, "es"))}</small></td><td><button type="button" class="btn btn-danger btn-sm" aria-label="Eliminar lote" onclick="eliminarLoteInventarioAdmin('${esc(i.id)}')">✕</button></td></tr>`).join("");
}

async function guardarLoteInventarioAdmin(ev) {
  ev.preventDefault(); if (currentAdminRole !== "master") return;
  const btn = $("btnGuardarLote"); btn.disabled = true; setStatus("loteStatusMsg", "Guardando lote y cargando gasto operativo...");
  try {
    const res = await postApi({ action: "saveInventarioLote", pin: getActiveAdminPin(), fecha: $("loteFecha").value || formatIsoDate(new Date()), producto: $("loteProducto").value.trim(), lote_ref: $("loteRef").value.trim(), cantidad: $("loteCantidad").value, costo_total: $("loteCostoTotal").value, proveedor: $("loteProveedor").value.trim(), metodo_pago: $("loteMetodoPago").value, notas: $("loteNotas").value.trim(), registrar_gasto: true }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error al registrar lote.");
    inventarioAdmin = Array.isArray(res.inventario) ? res.inventario : inventarioAdmin; gastosAdmin = Array.isArray(res.gastos) ? res.gastos : gastosAdmin;
    $("formAdminLote").reset(); $("loteFecha").value = formatIsoDate(new Date()); $("loteCantidad").value = "1";
    renderTablaLotesAdmin(); renderFinanzasPanel(); setStatus("loteStatusMsg", "Lote guardado y descontado en Gastos Operativos."); showToast("Lote registrado y cargado al Balance.", "success");
  } catch (err) { setStatus("loteStatusMsg", formatGasActionError(err, "Error al guardar lote."), true); }
  finally { btn.disabled = false; }
}

async function eliminarLoteInventarioAdmin(id) {
  if (currentAdminRole !== "master" || !(await openConfirmModal("Eliminar lote", "¿Eliminar este registro de inventario y su gasto operativo asociado?", "Eliminar"))) return;
  try {
    const res = await postApi({ action: "deleteInventarioLote", pin: getActiveAdminPin(), id }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error al eliminar lote.");
    inventarioAdmin = Array.isArray(res.inventario) ? res.inventario : inventarioAdmin.filter(x => x.id !== id); gastosAdmin = Array.isArray(res.gastos) ? res.gastos : gastosAdmin;
    renderTablaLotesAdmin(); renderFinanzasPanel(); showToast("Lote y gasto asociado eliminados.", "success");
  } catch (err) { showToast(formatGasActionError(err, "Error al eliminar lote."), "error"); }
}

window._abrirAccesoAdminReal = function() {
  populateAdminStatusSelects();
  cerrarVentanaCarrito(); cerrarModalServicio(); cerrarModalOrden(); cerrarModalFactura();
  document.querySelectorAll(".panel, .tab-btn").forEach(el => el.classList.remove("active"));
  $("tabTaller").classList.add("active");
  const logged = Boolean(currentAdminPin && currentAdminRole);
  $("adminLoginBox").style.display = logged ? "none" : "block"; $("tallerWorkspace").style.display = logged ? "block" : "none";
  if (logged) cargarPanelTaller(); else { setStatus("adminLoginMsg", ""); setTimeout(() => $("adminPinInput")?.focus(), 40); }
};

async function iniciarSesionAdmin(ev) {
  ev.preventDefault();
  const pinVal = ($("adminPinInput")?.value || "").trim(), btn = $("btnLoginAdmin"); if (!pinVal) return;
  btn.disabled = true; setStatus("adminLoginMsg", "Verificando clave en la bóveda...");
  try {
    const res = await apiGet({ action: "adminList", pin: pinVal }); if (!res?.ok) throw new Error(res?.error || "Clave incorrecta.");
    currentAdminPin = pinVal; currentAdminRole = res.role || (Array.isArray(res.clients) ? "master" : "staff");
    $("adminPinInput").value = ""; setStatus("adminLoginMsg", ""); $("adminLoginBox").style.display = "none"; $("tallerWorkspace").style.display = "block";
    aplicarPermisosRolAdmin(); procesarRespuestaAdminList(res);
  } catch (err) { setStatus("adminLoginMsg", formatGasActionError(err, "Clave incorrecta."), true); }
  finally { btn.disabled = false; }
}

function cerrarSesionAdmin() {
  currentAdminPin = currentAdminRole = ""; ordenesAdmin = []; clientesAdmin = []; gastosAdmin = []; crucesAdmin = []; facturasAdmin = []; inventarioAdmin = [];
  cerrarEditor(); cerrarModalFactura(); $("tallerWorkspace").style.display = "none"; $("adminLoginBox").style.display = "block";
  setStatus("adminLoginMsg", ""); $("gasOutdatedBanner")?.classList.remove("show");
}

function aplicarPermisosRolAdmin() {
  const isMaster = currentAdminRole === "master";
  if ($("adminRoleBadge")) { $("adminRoleBadge").className = "admin-role-pill " + (isMaster ? "master" : "staff"); $("adminRoleBadge").textContent = isMaster ? "👑 Admin Mayor (Acceso Total)" : "📋 Rango Citas (Añadir citas y disponibilidad)"; }
  document.querySelectorAll("[data-master-only='true']").forEach(el => { el.style.display = isMaster ? "" : "none"; });
  if (!isMaster) switchAdminSection("admSecCitas", $("admTabBtnCitas"));
}

function switchAdminSection(secId, btn) {
  if (currentAdminRole !== "master" && secId !== "admSecCitas") { secId = "admSecCitas"; btn = $("admTabBtnCitas"); }
  activeAdminSection = secId;
  document.querySelectorAll(".admin-section, .admin-subtab-btn").forEach(el => el.classList.remove("active"));
  $(secId)?.classList.add("active"); (btn || document.querySelector(`.admin-subtab-btn[onclick*="${secId}"]`))?.classList.add("active");
  if (secId === "admSecFinanzas" && currentAdminRole === "master") renderFinanzasPanel();
  if (secId === "admSecFacturas" && currentAdminRole === "master") renderTablaFacturasAdmin();
  if (secId === "admSecLotes" && currentAdminRole === "master") renderTablaLotesAdmin();
}

async function guardarCorreoAkad() {
  const val = ($("akadEmailInput").value || "").trim() || DEFAULT_AKAD_EMAIL;
  setStatus("emailStatusMsg", "Guardando correo en la base de datos...");
  try {
    const res = await postApi({ action: "saveConfig", pin: getActiveAdminPin(), clave: "akad_email", valor: val }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "No se pudo guardar en la base de datos.");
    akadEmailConfig = val; renderCorreoAkad(); setStatus("emailStatusMsg", "Correo guardado en la base de datos.");
  } catch (err) { setStatus("emailStatusMsg", err.message || "Error al guardar correo.", true); }
}

async function subirImagenConfigAdmin(ev, { clave, maxDim, quality, maxChars, msgId, onSuccess }) {
  const file = ev.target.files?.[0]; if (!file) return;
  setStatus(msgId, "Guardando imagen en la base de datos...");
  try {
    const resImg = await comprimirImagenDataUrl(file, maxDim, maxDim, quality, maxChars);
    const res = await postApi({ action: "saveConfig", pin: getActiveAdminPin(), clave, valor: resImg.dataUrl }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "No se pudo guardar en la base de datos.");
    onSuccess(resImg.dataUrl);
  } catch (err) { setStatus(msgId, formatGasActionError(err, "No se pudo cargar la imagen."), true); }
}

async function resetearImagenConfigAdmin({ inputId, clave, msgId, okMsg, onSuccess }) {
  if ($(inputId)) $(inputId).value = ""; setStatus(msgId, "Restaurando en la base de datos...");
  try {
    const res = await postApi({ action: "saveConfig", pin: getActiveAdminPin(), clave, valor: "" }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "No se pudo actualizar en la base de datos.");
    onSuccess(); setStatus(msgId, okMsg);
  } catch (err) { setStatus(msgId, formatGasActionError(err, "Error al restaurar logo."), true); }
}

const subirLogoAdmin = ev => subirImagenConfigAdmin(ev, { clave: "akad_logo", maxDim: 512, quality: 0.85, maxChars: 120000, msgId: "logoStatusMsg", onSuccess: url => { akadLogoConfig = url; applySavedLogo(url); setStatus("logoStatusMsg", "Logo actualizado en la base de datos."); } });
const resetearLogoAdmin = () => resetearImagenConfigAdmin({ inputId: "adminLogoFile", clave: "akad_logo", msgId: "logoStatusMsg", okMsg: "Logo por defecto restaurado en la base de datos.", onSuccess: () => { akadLogoConfig = ""; applySavedLogo(""); } });
const subirLoyaltyLogoAdmin = ev => subirImagenConfigAdmin(ev, { clave: "akad_loyalty_logo", maxDim: 600, quality: 0.85, maxChars: 180000, msgId: "loyaltyLogoStatusMsg", onSuccess: url => { akadLoyaltyLogoConfig = url; preloadLoyaltyLogoIfNeeded(); applyTranslations(); renderAdminServicesList(); renderTablaTaller(); setStatus("loyaltyLogoStatusMsg", "Logo de tickera guardado en la base de datos."); showToast("Logo de tickera actualizado.", "success"); } });
const resetearLoyaltyLogoAdmin = () => resetearImagenConfigAdmin({ inputId: "adminLoyaltyLogoFile", clave: "akad_loyalty_logo", msgId: "loyaltyLogoStatusMsg", okMsg: "Logo por defecto (lámpara naranja + motor) activado.", onSuccess: () => { akadLoyaltyLogoConfig = ""; preloadLoyaltyLogoIfNeeded(); applyTranslations(); renderAdminServicesList(); renderTablaTaller(); } });

async function guardarPinesAdmin() {
  if (currentAdminRole !== "master") return;
  const staffPin = ($("cfgPinStaff")?.value || "").trim(), masterPin = ($("cfgPinMaster")?.value || "").trim();
  if (!staffPin && !masterPin) return setStatus("pinConfigStatusMsg", "Ingresa al menos un PIN.", true);
  setStatus("pinConfigStatusMsg", "Guardando PINs en bóveda...");
  try {
    if (staffPin) { const r1 = await postApi({ action: "saveConfig", pin: getActiveAdminPin(), clave: "admin_pin_staff", valor: staffPin }, { allowGetFallback: false }); if (!r1?.ok) throw new Error(r1?.error || "Error guardando PIN de Citas."); }
    if (masterPin) { const r2 = await postApi({ action: "saveConfig", pin: getActiveAdminPin(), clave: "admin_pin_master", valor: masterPin }, { allowGetFallback: false }); if (!r2?.ok) throw new Error(r2?.error || "Error guardando PIN Master."); currentAdminPin = masterPin; }
    $("cfgPinStaff").value = ""; $("cfgPinMaster").value = "";
    setStatus("pinConfigStatusMsg", "PINs actualizados en Script Properties."); showToast("PINs actualizados en bóveda.", "success");
  } catch (err) { setStatus("pinConfigStatusMsg", formatGasActionError(err, "Error al guardar PINs."), true); }
}

function actualizarVistaPreviaPortada(src, dimText) {
  const wrap = $("srvCoverPreviewWrap"), img = $("srvCoverPreviewImg"), infoEl = $("srvCoverPreviewInfo"); if (!wrap || !img) return;
  if (src) { img.src = imgUrl(src, 360); wrap.classList.add("visible"); if (infoEl) infoEl.textContent = dimText ? `Resolución lista: ${dimText} · Arrastra la cuadrícula para elegir qué pedazo se ve en la tarjeta.` : "Elige qué zona se verá en la tarjeta. Al hacer clic, el cliente verá la foto completa expandida a los lados."; }
  else { img.removeAttribute("src"); wrap.classList.remove("visible"); if (infoEl) infoEl.textContent = "Elige qué zona se verá en la tarjeta. Al hacer clic, el cliente verá la foto completa expandida a los lados."; }
}

function quitarFotoPortadaAdmin() { $("srvImageData").value = $("srvImageUrl").value = ""; if ($("srvImageFile")) $("srvImageFile").value = ""; aplicarEncuadreAdmin(50, 50); actualizarVistaPreviaPortada(""); }

async function subirFotoServicioAdmin(ev) {
  const file = ev.target.files?.[0]; if (!file) return;
  setStatus("srvAdminStatusMsg", "Convirtiendo foto a formato AVIF HD...");
  try {
    const resImg = await comprimirImagenDataUrl(file, 1600, 1600, 0.82, 420000), fmt = (resImg.mime || "image/avif").split("/")[1].toUpperCase();
    $("srvImageData").value = resImg.dataUrl; $("srvImageUrl").value = ""; aplicarEncuadreAdmin(50, 50);
    actualizarVistaPreviaPortada(resImg.dataUrl, `${resImg.width}×${resImg.height} px (${fmt} HD)`);
    setStatus("srvAdminStatusMsg", `Foto ${fmt} (${resImg.width}×${resImg.height} px) lista. Ajusta el encuadre y haz clic en Guardar Cambios.`);
  } catch (_) { setStatus("srvAdminStatusMsg", "No se pudo procesar la foto HD.", true); }
}

function onSrvImageUrlChange() {
  const urlVal = ($("srvImageUrl").value || "").trim();
  if (urlVal) { $("srvImageData").value = urlVal; if ($("srvImageFile")) $("srvImageFile").value = ""; actualizarVistaPreviaPortada(urlVal); }
  else actualizarVistaPreviaPortada($("srvImageData").value || "");
}

function cancelarEdicionServicio() {
  $("srvEditId").value = $("srvImageData").value = ""; $("formServicioAdmin").reset(); $("srvEmoji").value = "🔧"; $("srvMobileDelivery").checked = false;
  aplicarEncuadreAdmin(50, 50); actualizarVistaPreviaPortada("");
  $("srvFormHeading").textContent = "Crear o Editar Servicio / Foto HD en Catálogo"; $("btnGuardarServicio").textContent = "+ Crear Servicio"; $("btnCancelarEdicionSrv").style.display = "none";
}

function prepararEdicionServicio(serviceId) {
  const srv = servicesCatalog.find(s => s.id === serviceId); if (!srv) return;
  $("srvEditId").value = srv.id; $("srvEmoji").value = srv.emoji || "🔧"; $("srvPrice").value = typeof srv.price === "number" ? String(srv.price) : "";
  $("srvImageData").value = srv.image || ""; $("srvImageUrl").value = srv.image && !srv.image.startsWith("data:") ? srv.image : "";
  if ($("srvImageFile")) $("srvImageFile").value = "";
  const [px, py] = String(srv.imagePos || "50% 50%").replace(/%/g, "").split(/\s+/).map(Number);
  aplicarEncuadreAdmin(isNaN(px) ? 50 : px, isNaN(py) ? 50 : py); actualizarVistaPreviaPortada(getServicePhotosList(srv)[0] || "");
  $("srvEnTitle").value = srv.enTitle || ""; $("srvEsTitle").value = srv.esTitle || ""; $("srvEnDesc").value = srv.enDesc || ""; $("srvEsDesc").value = srv.esDesc || "";
  $("srvMobileDelivery").checked = Boolean(srv.mobileDelivery); $("srvFormHeading").textContent = "Editando Servicio / Foto: " + (srv.esTitle || srv.enTitle || srv.id);
  $("btnGuardarServicio").textContent = "Guardar Cambios del Servicio"; $("btnCancelarEdicionSrv").style.display = "inline-flex";
  $("adminServiciosBox")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function eliminarServicioAdmin(serviceId) {
  const srv = servicesCatalog.find(s => s.id === serviceId);
  if (!srv || !(await openConfirmModal("Eliminar servicio", `¿Eliminar el servicio "${srv.esTitle || srv.enTitle || serviceId}" de la base de datos?`, "Eliminar servicio"))) return;
  setStatus("srvAdminStatusMsg", "Eliminando servicio en la base de datos...");
  try {
    const res = await postApi({ action: "deleteServicio", pin: getActiveAdminPin(), id: serviceId }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "No se pudo eliminar de la base de datos.");
    if ($("srvEditId").value === serviceId) cancelarEdicionServicio();
    await cargarPanelTaller(); setStatus("srvAdminStatusMsg", "Servicio eliminado de la base de datos."); showToast("Servicio eliminado de la base de datos.", "success");
  } catch (err) { setStatus("srvAdminStatusMsg", err.message || "Error al eliminar servicio.", true); showToast(err.message || "Error al eliminar servicio.", "error"); }
}

async function guardarServicioAdmin(ev) {
  ev.preventDefault();
  const btn = $("btnGuardarServicio"), editId = $("srvEditId").value.trim(), emoji = ($("srvEmoji").value || "🔧").trim(), rawPrice = $("srvPrice").value.trim();
  const parsedPrice = rawPrice === "" ? null : Number(rawPrice), hasValidPrice = typeof parsedPrice === "number" && !isNaN(parsedPrice) && parsedPrice >= 0;
  const enTitle = $("srvEnTitle").value.trim(), esTitle = $("srvEsTitle").value.trim(), enDesc = $("srvEnDesc").value.trim(), esDesc = $("srvEsDesc").value.trim();
  if (!enTitle || !esTitle || !enDesc || !esDesc) return;
  const esDom = Boolean($("srvMobileDelivery")?.checked) || /domicilio|mobile|móvil|a domicilio/i.test(`${enTitle} ${esTitle} ${enDesc} ${esDesc}`);
  const prev = editId ? servicesCatalog.find(s => s.id === editId) : null;
  const chosenImg = ($("srvImageUrl").value || "").trim() || ($("srvImageData").value || "").trim() || makeServiceSvg(emoji, esDom ? "#7C2D12" : "#1E293B", esDom ? "#C84D12" : "#334155");
  btn.disabled = true; setStatus("srvAdminStatusMsg", "Guardando servicio en la base de datos...");
  try {
    const res = await postApi({ action: "saveServicio", pin: getActiveAdminPin(), id: editId || ("srv_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6)), emoji, price: hasValidPrice ? parsedPrice : "", badgeType: prev?.badgeType === "loyalty" && !hasValidPrice ? "loyalty" : (hasValidPrice ? "price" : "service"), mobileDelivery: esDom, image: chosenImg, imagePos: $("srvImagePos")?.value || "50% 50%", enTitle, esTitle, enDesc, esDesc }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "No se pudo guardar en la base de datos.");
    cancelarEdicionServicio(); await cargarPanelTaller();
    const msg = editId ? "Servicio, foto y encuadre actualizados en la base de datos." : "Servicio creado en la base de datos.";
    setStatus("srvAdminStatusMsg", msg); showToast(msg, "success");
  } catch (err) { setStatus("srvAdminStatusMsg", err.message || "Error al guardar el servicio.", true); showToast(err.message || "Error al guardar el servicio.", "error"); }
  finally { btn.disabled = false; }
}

function renderAdminServicesList() {
  const box = $("adminServicesList"); if (!box) return;
  if (!servicesCatalog.length) return (box.innerHTML = `<div style="font-size:12.5px;color:var(--muted);">No hay servicios registrados en la base de datos.</div>`);
  box.innerHTML = servicesCatalog.map(srv => {
    const thumb = imgUrl(getServicePhotosList(srv)[0], 140), iconHtml = (srv.id === "oil_loyalty" || srv.badgeType === "loyalty" || srv.emoji === "🛢️") ? getLoyaltyEmblemHtml(18) : esc(srv.emoji || "🔧");
    return `<div class="srv-admin-row"><div style="display:flex;align-items:center;gap:10px;flex:1;"><img class="srv-admin-thumb" width="64" height="64" src="${esc(thumb)}" alt="${esc(srv.esTitle)}" style="object-position:${esc(srv.imagePos || "50% 50%")};" loading="lazy" decoding="async" /><div><b>${iconHtml} ${esc(srv.esTitle)}</b> / <span>${esc(srv.enTitle)}</span><span class="visits-pill">${esc(typeof srv.price === "number" ? `$${srv.price}` : "Precio variado")}</span>${srv.mobileDelivery ? `<span class="mode-pill">A domicilio · Requiere dirección</span>` : `<span class="shop-pill">En local</span>`}<div style="color:var(--muted);margin-top:2px;">${esc(srv.esDesc)}</div></div></div><div style="display:flex;gap:6px;"><button class="btn btn-soft btn-sm" type="button" onclick="prepararEdicionServicio('${esc(srv.id)}')">📷 Foto / Editar</button><button class="btn btn-danger btn-sm" type="button" onclick="eliminarServicioAdmin('${esc(srv.id)}')">Eliminar</button></div></div>`;
  }).join("");
}

function renderTablaClientesAdmin() {
  const body = $("adminClientesBody"); if (!body) return;
  const q = ($("filtroClientesAdmin")?.value || "").trim().toLowerCase();
  const rows = clientesAdmin.filter(c => !q || `${c.id} ${c.nombre} ${c.telefono} ${c.email || ""} ${c.vehiculo || ""} ${c.placa || ""}`.toLowerCase().includes(q));
  if (!rows.length) return (body.innerHTML = `<tr><td colspan="4" style="color:var(--muted);">No hay clientes registrados todavía.</td></tr>`);
  body.innerHTML = rows.map(c => {
    const sellos = Math.max(0, Math.min(6, Number(c.sellos_aceite) || 0)), canjes = Math.max(0, Number(c.canjes_gratis) || 0), enrolled = Boolean(c.en_fidelidad_aceite), waInfo = buildGiftCardWhatsappInfo(c);
    const stampsButtons = [1, 2, 3, 4, 5, 6].map(n => `<button type="button" class="stamp-check-btn ${n <= sellos ? "checked" : ""} ${n === 6 ? "free-btn" : ""}" title="Marcar hasta ${n}/6" onclick="actualizarSellosClienteAdmin('${esc(c.id)}', ${n <= sellos && sellos === n ? n - 1 : n})">${n === 6 ? "6°" : n}</button>`).join("");
    return `<tr><td><b>${esc(c.nombre)}</b> <br><code style="font-size:11px;background:#F1F5F9;padding:2px 5px;border-radius:4px;">${esc(c.id)}</code><br><small>${esc(c.telefono || "—")}</small>${c.vehiculo || c.placa ? `<br><small>${esc(c.vehiculo || "")} ${c.placa ? `[${esc(c.placa)}]` : ""}</small>` : ""}<br><span class="shop-pill">Ciclo #${canjes + 1}</span>${canjes > 0 ? ` <span class="visits-pill">${canjes} canje(s) gratis</span>` : ""}</td><td><label class="check-pill-label"><input type="checkbox" ${enrolled ? "checked" : ""} onchange="toggleFidelidadClienteAdmin('${esc(c.id)}', this.checked)" /><span>${enrolled ? "En Fidelidad ✓" : "Inscribir"}</span></label></td><td><div><b>${sellos} / 6</b> ${sellos === 5 ? `<span class="visits-pill">¡6° GRATIS LISTO!</span>` : ""} ${sellos >= 6 ? `<span class="mode-pill">¡6/6 COMPLETO!</span>` : ""}</div><div class="admin-stamp-bar">${stampsButtons}${sellos >= 5 ? `<button type="button" class="btn btn-primary btn-sm" onclick="canjearYReiniciarCiclo('${esc(c.id)}', true)">🎁 Canjear 6° y Nuevo Ciclo</button>` : ""}${sellos > 0 ? `<button type="button" class="btn btn-soft btn-sm" onclick="canjearYReiniciarCiclo('${esc(c.id)}', false)">🔄 Reiniciar 0/6</button>` : ""}</div></td><td><div class="action-btns"><button type="button" class="btn btn-primary btn-sm" onclick="descargarTarjetaClienteAdmin('${esc(c.id)}')">🖼️ Tarjeta JPG</button><a class="btn btn-wa-mini" style="padding:6px 10px;font-size:12px;margin-top:0;" href="${esc(waInfo.waHref)}" target="_blank" rel="noopener noreferrer">💬 Enlace WA</a><button type="button" class="btn btn-soft btn-sm" onclick="editarClienteAdmin('${esc(c.id)}')">Editar</button><button type="button" class="btn btn-danger btn-sm" onclick="eliminarClienteAdmin('${esc(c.id)}')">Borrar</button></div></td></tr>`;
  }).join("");
}

function limpiarFormClienteAdmin() { $("admCliId").value = ""; $("formAdminCliente").reset(); $("admCliSellos").value = "0"; $("admCliFidelidad").checked = true; $("btnGuardarCliAdmin").textContent = "+ Registrar / Actualizar Cliente"; $("btnCancelarCliAdmin").style.display = "none"; }

function editarClienteAdmin(cliId) {
  const c = clientesAdmin.find(x => x.id === cliId); if (!c) return;
  $("admCliId").value = c.id; $("admCliNombre").value = c.nombre || ""; $("admCliTel").value = c.telefono || ""; $("admCliVehiculo").value = c.vehiculo || ""; $("admCliPlaca").value = c.placa || "";
  $("admCliSellos").value = String(c.sellos_aceite || 0); $("admCliFidelidad").checked = Boolean(c.en_fidelidad_aceite);
  $("btnGuardarCliAdmin").textContent = "Guardar Cambios Cliente"; $("btnCancelarCliAdmin").style.display = "inline-flex"; $("adminLoyaltyBox")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function prellenarFidelidadDesdeOrden(orderId) {
  const o = ordenesAdmin.find(x => x.id === orderId); if (!o) return;
  switchAdminSection("admSecFidelidad", $("admTabBtnFidelidad"));
  $("admCliId").value = ""; $("admCliNombre").value = o.cliente_nombre || ""; $("admCliTel").value = limpiarTelefonoValido(o.cliente_telefono);
  $("admCliVehiculo").value = o.modelo || ""; $("admCliPlaca").value = o.placa || ""; $("admCliSellos").value = "1"; $("admCliFidelidad").checked = true;
  $("btnGuardarCliAdmin").textContent = "+ Guardar en Fidelidad Aceite"; $("btnCancelarCliAdmin").style.display = "inline-flex"; $("adminLoyaltyBox")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function guardarClienteAdmin(ev) {
  ev.preventDefault();
  const btn = $("btnGuardarCliAdmin"), digitsTel = sanitizeUs10DigitsValue($("admCliTel").value);
  const telefono = digitsTel.length === 10 ? `+1 ${digitsTel}` : limpiarTelefonoValido($("admCliTel").value), placa = $("admCliPlaca").value.trim().toUpperCase();
  if (!telefono && normalizarPlaca(placa).length < 3) return setStatus("admCliStatusMsg", "Para ser miembro del Club de Aceite debes ingresar WhatsApp o Placa.", true);
  btn.disabled = true; setStatus("admCliStatusMsg", "Guardando cliente en la base de datos...");
  try {
    const res = await postApi({ action: "saveClienteFidelidad", pin: getActiveAdminPin(), id: $("admCliId").value.trim(), nombre: $("admCliNombre").value.trim(), telefono, vehiculo: $("admCliVehiculo").value.trim(), placa, sellos_aceite: Math.max(0, Math.min(6, parseInt($("admCliSellos").value || "0", 10) || 0)), en_fidelidad_aceite: Boolean($("admCliFidelidad").checked) }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error al guardar cliente.");
    limpiarFormClienteAdmin(); await cargarPanelTaller(); setStatus("admCliStatusMsg", "Cliente guardado en la base de datos."); showToast("Cliente de fidelidad guardado.", "success");
  } catch (err) { setStatus("admCliStatusMsg", formatGasActionError(err, "Error al guardar cliente."), true); }
  finally { btn.disabled = false; }
}

async function syncClienteFidelidadRow(c, okMsg) {
  renderTablaClientesAdmin();
  try {
    const res = await postApi({ action: "saveClienteFidelidad", pin: getActiveAdminPin(), id: c.id, nombre: c.nombre, telefono: c.telefono, email: c.email || "", vehiculo: c.vehiculo || "", placa: c.placa || "", en_fidelidad_aceite: c.en_fidelidad_aceite, sellos_aceite: c.sellos_aceite, canjes_gratis: c.canjes_gratis || 0 }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "No se pudo actualizar.");
    showToast(okMsg, "success");
  } catch (err) { showToast(err.message || "Error al actualizar.", "error"); await cargarPanelTaller(); }
}

function toggleFidelidadClienteAdmin(cliId, checked) { const c = clientesAdmin.find(x => x.id === cliId); if (!c) return; c.en_fidelidad_aceite = Boolean(checked); syncClienteFidelidadRow(c, checked ? `${c.nombre} inscrito en Fidelidad Aceite.` : `Check de fidelidad desactivado para ${c.nombre}.`); }
function actualizarSellosClienteAdmin(cliId, newCount) { const c = clientesAdmin.find(x => x.id === cliId); if (!c) return; c.sellos_aceite = Math.max(0, Math.min(6, Number(newCount) || 0)); if (c.sellos_aceite > 0) c.en_fidelidad_aceite = true; syncClienteFidelidadRow(c, `${c.nombre}: ${c.sellos_aceite}/6 sellos guardados.`); }

async function canjearYReiniciarCiclo(cliId, sumarCanje) {
  const c = clientesAdmin.find(x => x.id === cliId); if (!c) return;
  const isRedeem = sumarCanje !== false, nextCycle = (Number(c.canjes_gratis) || 0) + (isRedeem ? 2 : 1);
  if (!(await openConfirmModal(isRedeem ? "Canjear 6° cambio gratis" : "Reiniciar ciclo de fidelidad", isRedeem ? `¿Registrar el canje del 6° cambio de aceite gratis para ${c.nombre} e iniciar su Ciclo #${nextCycle} en 0/6?` : `¿Reiniciar la tarjeta de ${c.nombre} a 0/6 para comenzar de nuevo el club de fidelidad?`, isRedeem ? "Sí, canjear y nuevo ciclo" : "Sí, reiniciar a 0/6"))) return;
  try {
    const res = await postApi({ action: "resetCicloFidelidad", pin: getActiveAdminPin(), id: c.id, sumar_canje: isRedeem }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error al reiniciar ciclo.");
    await cargarPanelTaller(); showToast(isRedeem ? `Canje registrado para ${c.nombre}. Ciclo #${nextCycle} iniciado (0/6).` : `Tarjeta de ${c.nombre} reiniciada a 0/6.`, "success");
  } catch (err) { showToast(formatGasActionError(err, "Error al reiniciar ciclo."), "error"); }
}

const descargarTarjetaClienteAdmin = id => { const c = clientesAdmin.find(x => x.id === id); if (c) generarTarjetaFidelidadJPG(c); };

async function eliminarClienteAdmin(cliId) {
  const c = clientesAdmin.find(x => x.id === cliId);
  if (!c || !(await openConfirmModal("Eliminar cliente", `¿Eliminar a ${c.nombre} (${c.id}) del registro de fidelidad en la base de datos?`, "Eliminar cliente"))) return;
  try {
    const res = await postApi({ action: "deleteCliente", pin: getActiveAdminPin(), id: cliId }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "No se pudo eliminar.");
    await cargarPanelTaller(); showToast("Cliente eliminado de la base de datos.", "success");
  } catch (err) { showToast(err.message || "Error al eliminar cliente.", "error"); }
}

function populateAdminStatusSelects() {
  const fSel = $("filtroEstatusTaller"), eSel = $("editEstatus"), prevF = fSel.value || "TODOS", prevE = eSel.value || "En fila";
  fSel.innerHTML = `<option value="TODOS">Todos</option>` + STATUS_KEYS.map(k => `<option value="${esc(k)}">${esc(k)}</option>`).join(""); fSel.value = prevF;
  eSel.innerHTML = STATUS_KEYS.map(k => `<option value="${esc(k)}">${esc(k)}</option>`).join(""); eSel.value = STATUS_KEYS.includes(prevE) ? prevE : "En fila";
}

function getTicketShareUrl(orderId) {
  const base = (window.location.origin && window.location.origin.startsWith("http")) ? `${window.location.origin}${window.location.pathname}` : PUBLIC_PORTAL_URL;
  return `${base}?ticket=${encodeURIComponent(String(orderId || "").trim())}`;
}

function construirMensajeEstatusWhatsApp(o) {
  const cli = String(o.cliente_nombre || "").trim();
  return [`Hola${cli ? " " + cli : ""}, te escribimos de *AKAD Mobile Mechanics*.`, `📋 *Orden:* ${o.id}`, `📌 *Estatus actual:* ${o.estatus || "En fila"}`, `🕒 *Agenda:* ${o.hora_aproximada || "Por confirmar"}`, `🔎 Consulta tu ficha en vivo aquí (sin llenar ningún dato):`, getTicketShareUrl(o.id)].join("\n");
}

const verVistaPreviaFichaAdmin = orderId => { const o = ordenesAdmin.find(x => x.id === orderId); if (o) mostrarModalOrden(o); };

function procesarRespuestaAdminList(res) {
  $("gasOutdatedBanner")?.classList.toggle("show", !res.role || !res.availability || res.version !== EXPECTED_GAS_VERSION);
  ordenesAdmin = (Array.isArray(res.orders) ? res.orders : []).map(o => Object.assign({}, o, { cliente_telefono: limpiarTelefonoValido(o.cliente_telefono) }));
  clientesAdmin = Array.isArray(res.clients) ? res.clients : []; gastosAdmin = Array.isArray(res.gastos) ? res.gastos : [];
  crucesAdmin = Array.isArray(res.cruces) ? res.cruces : []; facturasAdmin = Array.isArray(res.facturas) ? res.facturas : []; inventarioAdmin = Array.isArray(res.inventario) ? res.inventario : [];
  servicesCatalog = mergeServicesWithDefaults(res.services); renderServicesCatalog(); applyCloudConfig(res.config);
  if (res.availability) applyAvailabilityData(res.availability); else renderAdminAvailabilityTable();
  inicializarFormCitaAdmin(); renderAdminServicesList(); renderTablaClientesAdmin(); renderTablaTaller(); renderAdminAvailabilityTable(); syncColaDesdeAdmin();
  if (currentAdminRole === "master") { renderTablaFacturasAdmin(); renderTablaLotesAdmin(); if (activeAdminSection === "admSecFinanzas") renderFinanzasPanel(); }
  if (ordenActivaId) { const updated = ordenesAdmin.find(x => x.id === ordenActivaId); if (updated) renderObservaciones(updated); else cerrarEditor(); }
}

async function cargarPanelTaller() {
  if (!currentAdminPin) return;
  setStatus("tallerStatusMsg", "Cargando datos desde la base de datos...");
  try {
    const res = await apiGet({ action: "adminList", pin: getActiveAdminPin() }); if (!res?.ok) throw new Error(res?.error || "No se pudieron cargar las órdenes.");
    currentAdminRole = res.role || currentAdminRole || (Array.isArray(res.clients) ? "master" : "staff");
    aplicarPermisosRolAdmin(); procesarRespuestaAdminList(res); setStatus("tallerStatusMsg", "");
  } catch (err) { setStatus("tallerStatusMsg", formatGasActionError(err, "Error al cargar el panel."), true); }
}

async function borrarOrdenPermanente(id) {
  if (currentAdminRole !== "master" || !id) return;
  const targetId = String(id).trim();
  if (!(await openConfirmModal("Borrar pedido permanentemente", `¿Borrar permanentemente el pedido ${targetId} de la base de datos? Esta acción no se puede deshacer.`, "Sí, borrar pedido"))) return;
  setStatus("tallerStatusMsg", `Eliminando ${targetId} en la base de datos...`); setStatus("editorStatusMsg", `Eliminando ${targetId}...`);
  try {
    const res = await postApi({ action: "deleteTurno", pin: getActiveAdminPin(), id: targetId }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "No se pudo borrar el pedido en la base de datos.");
    ordenesAdmin = ordenesAdmin.filter(o => String(o.id || "").trim().toUpperCase() !== targetId.toUpperCase());
    if (ordenActivaId?.toUpperCase() === targetId.toUpperCase()) cerrarEditor();
    renderTablaTaller(); syncColaDesdeAdmin(); await cargarPanelTaller();
    const okMsg = `Pedido ${targetId} eliminado permanentemente de la base de datos.`; setStatus("tallerStatusMsg", okMsg); showToast(okMsg, "success");
  } catch (err) { const msg = err.message || "Error al borrar el pedido."; setStatus("tallerStatusMsg", msg, true); setStatus("editorStatusMsg", msg, true); showToast(msg, "error"); }
}

function renderAdminAvailabilityTable() {
  const body = $("adminDisponibilidadBody"), fechaEl = $("admDispFecha"); if (!body || !fechaEl) return;
  if (!fechaEl.value) fechaEl.value = formatIsoDate(new Date());
  const fecha = fechaEl.value;
  if (esDomingo(fecha)) return (body.innerHTML = `<tr><td colspan="6" style="color:var(--muted);">Domingo cerrado. Elige una fecha de lunes a sábado.</td></tr>`);
  body.innerHTML = BUSINESS_TIME_SLOTS.map(slot => {
    const past = isSlotPastForDate(fecha, slot), info = getSlotAvailability(fecha, slot.value);
    const badge = info.busy ? `<span class="badge st-en-reparacion">OCUPADO</span>` : `<span class="badge st-completada">DISPONIBLE (${info.remaining} libre${info.remaining === 1 ? "" : "s"})</span>`;
    return `<tr><td><b>${esc(slot.value)}</b>${past ? `<br><small style="color:var(--muted);">Hora ya pasó hoy</small>` : ""}</td><td><b>${info.online}</b></td><td><div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;"><button type="button" class="btn btn-soft btn-sm" onclick="actualizarDisponibilidadAdmin('${esc(fecha)}', '${esc(slot.value)}', ${Math.max(0, info.walkins - 1)}, undefined)" ${info.walkins <= 0 ? "disabled" : ""}>-1</button><b style="min-width:20px;text-align:center;">${info.walkins}</b><button type="button" class="btn btn-primary btn-sm" onclick="actualizarDisponibilidadAdmin('${esc(fecha)}', '${esc(slot.value)}', ${info.walkins + 1}, undefined)">+1 sin cita</button></div></td><td><b>${info.total} / ${info.maxPerSlot}</b></td><td>${badge}${info.manualBusy ? `<br><small style="color:#991B1B;font-weight:700;">Bloqueo manual activo</small>` : ""}</td><td><button type="button" class="${info.manualBusy ? "btn btn-soft btn-sm" : "btn btn-danger btn-sm"}" onclick="actualizarDisponibilidadAdmin('${esc(fecha)}', '${esc(slot.value)}', undefined, ${!info.manualBusy})">${info.manualBusy ? "🔓 Liberar horario" : "⛔ Marcar OCUPADO"}</button></td></tr>`;
  }).join("");
}

async function guardarMaxClientesHoraAdmin() {
  const cap = Math.max(1, Math.min(50, parseInt($("admDispMaxClientes")?.value || "3", 10) || 3)), btn = $("btnGuardarMaxCap");
  if ($("admDispMaxClientes")) $("admDispMaxClientes").value = String(cap); setStatus("admDispStatusMsg", "Guardando límite por hora..."); if (btn) btn.disabled = true;
  try {
    const res = await postApi({ action: "saveDisponibilidad", pin: getActiveAdminPin(), max_clientes_hora: cap }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "No se pudo guardar el límite.");
    if (res.availability) applyAvailabilityData(res.availability);
    setStatus("admDispStatusMsg", `Límite guardado: ${cap} clientes por hora.`); showToast(`Límite actualizado a ${cap} clientes por hora.`, "success");
  } catch (err) { setStatus("admDispStatusMsg", formatGasActionError(err, "Error al guardar límite."), true); }
  finally { if (btn) btn.disabled = false; }
}

async function actualizarDisponibilidadAdmin(fecha, franja, walkinsVal, manualBusyVal) {
  setStatus("admDispStatusMsg", "Actualizando disponibilidad...");
  const payload = { action: "saveDisponibilidad", pin: getActiveAdminPin(), fecha, franja };
  if (walkinsVal !== undefined) payload.walkins = walkinsVal; if (manualBusyVal !== undefined) payload.ocupado_manual = manualBusyVal;
  try {
    const res = await postApi(payload, { allowGetFallback: true }); if (!res?.ok) throw new Error(res?.error || "No se pudo actualizar disponibilidad.");
    if (res.availability) applyAvailabilityData(res.availability);
    setStatus("admDispStatusMsg", `Disponibilidad actualizada (${franja}).`); showToast(`Disponibilidad actualizada: ${franja}.`, "success");
  } catch (err) { const msg = formatGasActionError(err, "Error al actualizar disponibilidad."); setStatus("admDispStatusMsg", msg, true); showToast(msg, "error"); }
}

function inicializarFormCitaAdmin() {
  const fechaEl = $("admCitaFecha");
  if (fechaEl && !fechaEl.value) { const now = new Date(); fechaEl.value = formatIsoDate(ajustarSiEsDomingo(new Date(now.getFullYear(), now.getMonth(), now.getDate()))); }
  actualizarSelectFranjaAdmin(); toggleAdmCitaDireccion();
}

function actualizarSelectFranjaAdmin() {
  const fechaEl = $("admCitaFecha"), selEl = $("admCitaFranja"); if (!fechaEl || !selEl) return;
  const fecha = fechaEl.value || formatIsoDate(new Date());
  if (esDomingo(fecha)) return (selEl.innerHTML = `<option value="">Domingo cerrado</option>`);
  const prev = selEl.value;
  selEl.innerHTML = BUSINESS_TIME_SLOTS.map(s => { const info = getSlotAvailability(fecha, s.value); return `<option value="${esc(s.value)}" ${info.busy ? "disabled" : ""}>${esc(s.value)} ${esc(info.busy ? `⛔ OCUPADO (${info.total}/${info.maxPerSlot})` : `(${info.remaining}/${info.maxPerSlot} libres)`)}</option>`; }).join("");
  const firstOpen = BUSINESS_TIME_SLOTS.find(s => !getSlotAvailability(fecha, s.value).busy);
  selEl.value = prev && !getSlotAvailability(fecha, prev).busy ? prev : (firstOpen ? firstOpen.value : "");
}

function toggleAdmCitaDireccion() { const isDom = $("admCitaModalidad")?.value === "A domicilio"; if ($("admCitaDirWrap")) $("admCitaDirWrap").style.display = isDom ? "block" : "none"; if ($("admCitaDir")) $("admCitaDir").required = isDom; }

async function crearCitaDesdeAdmin(ev) {
  ev.preventDefault();
  const btn = $("btnAdmCrearCita"), digitsTel = sanitizeUs10DigitsValue($("admCitaTel").value), fecha = $("admCitaFecha").value, franja = $("admCitaFranja").value, modalidad = $("admCitaModalidad").value, direccion = $("admCitaDir").value.trim();
  if (digitsTel.length !== 10) return setStatus("admCitaStatusMsg", "Ingresa exactamente 10 dígitos de WhatsApp (sin 1).", true);
  if (!fecha || esDomingo(fecha) || !franja) return setStatus("admCitaStatusMsg", "Selecciona una fecha (Lun–Sáb) y franja disponible.", true);
  if (modalidad === "A domicilio" && !direccion) return setStatus("admCitaStatusMsg", "Indica la dirección para servicio a domicilio.", true);
  btn.disabled = true; setStatus("admCitaStatusMsg", "Registrando cita en la base de datos...");
  try {
    const res = await postApi({ action: "createTurno", cliente_nombre: $("admCitaNombre").value.trim(), cliente_telefono: `+1 ${digitsTel}`, hora_aproximada: `${fecha} | ${franja}`, modelo: $("admCitaVehiculo").value.trim(), placa: $("admCitaPlaca").value.trim().toUpperCase(), modalidad, direccion_referencia: modalidad === "A domicilio" ? direccion : "", metodo_pago: $("admCitaPago").value, servicios: $("admCitaServicios").value.trim() }, { allowGetFallback: false });
    if (!res?.ok || !res.data) throw new Error(res?.error || "No se pudo crear la cita.");
    if (res.availability) applyAvailabilityData(res.availability);
    $("formAdminCrearCita").reset(); inicializarFormCitaAdmin(); await cargarPanelTaller();
    setStatus("admCitaStatusMsg", `Cita ${res.data.id} creada en la base de datos.`); showToast(`Cita ${res.data.id} añadida.`, "success");
  } catch (err) { setStatus("admCitaStatusMsg", formatGasActionError(err, "Error al crear cita."), true); }
  finally { btn.disabled = false; }
}

function contarVisitas(orden) {
  const tel = normalizarTel(orden.cliente_telefono), placa = normalizarPlaca(orden.placa);
  return ordenesAdmin.filter(o => (tel && normalizarTel(o.cliente_telefono) === tel) || (placa && normalizarPlaca(o.placa) === placa)).length;
}

function construirMensajeCliente(o) {
  const raw = String(o.hora_aproximada || "").trim(), [fecha, horario] = raw.includes("|") ? raw.split("|").map(s => s.trim()) : ["", raw];
  const saludo = o.cliente_nombre ? `Hola ${o.cliente_nombre.trim()}, te escribimos de AKAD Mobile Mechanics` : "Hola, te escribimos de AKAD Mobile Mechanics";
  const franjaTxt = horario ? `en el horario de ${horario}${fecha ? ` (${fecha})` : ""}` : (fecha ? `para la fecha ${fecha}` : "según lo programado");
  return `${saludo}${o.id ? ` respecto a tu orden ${o.id.trim()}.` : "."} Te atendemos ${franjaTxt} con el servicio: ${String(o.servicios || "Servicio de taller").trim()}${o.modalidad === "A domicilio" && o.direccion_referencia ? `, en la dirección que nos indicaste: ${o.direccion_referencia}` : ""}.`;
}

function renderTablaTaller() {
  const q = ($("filtroTaller").value || "").trim().toLowerCase(), est = $("filtroEstatusTaller").value, isMaster = currentAdminRole === "master";
  const rows = ordenesAdmin.filter(o => (est === "TODOS" || o.estatus === est) && (!q || `${o.id} ${o.cliente_nombre} ${limpiarTelefonoValido(o.cliente_telefono)} ${o.modelo} ${o.placa} ${o.modalidad || ""} ${o.direccion_referencia || ""} ${o.servicios || ""} ${o.metodo_pago || ""}`.toLowerCase().includes(q)));
  const body = $("tallerBody");
  if (!rows.length) return (body.innerHTML = `<tr><td colspan="6" style="color:var(--muted);">Sin órdenes en la base de datos.</td></tr>`);
  body.innerHTML = rows.map(o => {
    const visitas = contarVisitas(o), telMostrar = limpiarTelefonoValido(o.cliente_telefono), tel10 = normalizarTel(telMostrar), waNum = tel10.length === 10 ? "1" + tel10 : tel10;
    const modalidad = o.modalidad || "En taller", msgEnc = encodeURIComponent(construirMensajeCliente(o)), extraAmt = parseMoneyAmount(o.monto_extra), taxAmt = parseMoneyAmount(o.tax_cobrado), mins = parseInt(o.minutos_trabajo || "0", 10) || 0;
    return `<tr><td><b>${esc(o.id)}</b><br><small>${esc(o.hora_aproximada)}</small>${mins > 0 ? `<br><small style="color:var(--muted);">⏱️ ${mins} min</small>` : ""}</td><td><b>${esc(o.cliente_nombre)}</b>${visitas > 1 ? `<span class="visits-pill">${visitas} visitas</span>` : ""}<br><small>${esc(telMostrar || "Sin teléfono (clic en Editar)")}</small>${waNum ? `<br><a class="btn-wa-mini" href="https://wa.me/${waNum}?text=${msgEnc}" target="_blank" rel="noopener noreferrer">WhatsApp (+${waNum})</a>` : ""}</td><td><div><b>Pago:</b> <b>${esc(formatPaymentLabel(o.metodo_pago || "POS", "es"))}</b></div>${o.precio_final ? `<div><b>Precio:</b> <span class="visits-pill">${esc(o.precio_final)}</span></div>` : ""}${isMaster && extraAmt > 0 ? `<div><span class="extra-cat-pill">+ Extra ${esc(formatUsd(extraAmt))}${o.categoria_extra ? ` (${esc(o.categoria_extra)})` : ""}</span></div>` : ""}${isMaster && taxAmt > 0 ? `<div><small style="color:#1E40AF;font-weight:700;">Tax FL: ${esc(formatUsd(taxAmt))}</small></div>` : ""}${isMaster && o.pagado ? `<div><span class="badge st-completada" style="font-size:10.5px;padding:2px 7px;margin-top:2px;">Cobrado ${esc(o.fecha_cobro || "")}</span></div>` : ""}<div><span class="${modalidad === "A domicilio" ? "mode-pill" : "shop-pill"}">${esc(modalidad)}</span></div>${modalidad === "A domicilio" && o.direccion_referencia ? `<div><small><b>Dirección:</b> ${esc(o.direccion_referencia)}</small></div>` : ""}<small>${esc(o.servicios || "Por definir en taller")}</small></td><td><b>${esc(o.modelo || "Sin modelo")}</b><br><small>Placa: ${esc(o.placa || "—")}</small></td><td><span class="${badgeClass(o.estatus)}">${esc(o.estatus)}</span></td><td><div class="action-btns"><button class="btn btn-dark btn-sm" type="button" onclick="verVistaPreviaFichaAdmin('${esc(o.id)}')">👁️ Vista previa</button>${waNum ? `<a class="btn btn-wa-mini" style="margin-top:0;padding:6px 10px;font-size:12px;" href="https://wa.me/${waNum}?text=${encodeURIComponent(construirMensajeEstatusWhatsApp(o))}" target="_blank" rel="noopener noreferrer">💬 Estatus WA</a>` : ""}${isMaster ? `<button class="btn btn-dark btn-sm" type="button" onclick="abrirModalFactura('${esc(o.id)}')">🧾 Factura</button>` : ""}<button class="btn btn-primary btn-sm" type="button" onclick="abrirEditor('${esc(o.id)}')">Editar</button><button class="btn btn-soft btn-sm" type="button" onclick="verHistorial('${esc(o.id)}')">Historial</button>${isMaster ? `<button class="btn btn-soft btn-sm" type="button" onclick="prellenarFidelidadDesdeOrden('${esc(o.id)}')">${getLoyaltyEmblemHtml(16)} Fidelidad</button>` : ""}<a class="btn btn-sms btn-sm" href="sms:+1${AKAD_SMS_NUMBER}?body=${msgEnc}">SMS</a>${isMaster ? `<button class="btn btn-danger btn-sm" type="button" onclick="borrarOrdenPermanente('${esc(o.id)}')">Borrar</button>` : ""}</div></td></tr>`;
  }).join("");
}

function toggleEditPagoMixtoBox() { if ($("editPagoMixtoBox")) $("editPagoMixtoBox").style.display = $("editMetodoPago")?.value === "Mixto" ? "block" : "none"; actualizarTotalEditorPreview(); }

function leerDesgloseMixtoEditor() {
  const obj = {};
  [["POS", "mixtoPOS"], ["PayPal", "mixtoPayPal"], ["Cash App", "mixtoCashApp"], ["Cash", "mixtoCash"]].forEach(([k, id]) => { const v = Number($(id)?.value) || 0; if (v > 0) obj[k] = Number(v.toFixed(2)); });
  return obj;
}

function actualizarTotalEditorPreview() {
  const baseVal = parseMoneyAmount($("editPrecioFinal")?.value), extraVal = parseMoneyAmount($("editMontoExtra")?.value), taxVal = parseMoneyAmount($("editTaxCobrado")?.value), costoVal = parseMoneyAmount($("editCostoRepuestos")?.value);
  const cobroTotal = baseVal + extraVal + taxVal;
  if ($("editTotalCobroPreview")) $("editTotalCobroPreview").textContent = `Cobro total: ${formatUsd(cobroTotal)} · Ganancia bruta: ${formatUsd((baseVal + extraVal) - costoVal)}`;
  const mixInfo = $("mixtoSumaInfo");
  if (mixInfo && $("editMetodoPago")?.value === "Mixto") {
    const suma = Object.values(leerDesgloseMixtoEditor()).reduce((a, b) => a + b, 0), diff = Number((cobroTotal - suma).toFixed(2));
    mixInfo.textContent = `Suma desglose: ${formatUsd(suma)} de ${formatUsd(cobroTotal)}${Math.abs(diff) > 0.01 ? ` (Diferencia: ${formatUsd(diff)})` : " ✓ Cuadrado"}`;
  }
}

function onEditEstatusChange() { if (currentAdminRole === "master" && $("editEstatus")?.value === "Completada" && $("editPagado") && !$("editPagado").checked) { $("editPagado").checked = true; onEditPagadoToggle(); } }
function onEditPagadoToggle() { if ($("editPagado")?.checked && $("editFechaCobro") && !$("editFechaCobro").value) $("editFechaCobro").value = formatIsoDate(new Date()); }

function abrirEditor(id) {
  const o = ordenesAdmin.find(x => x.id === id); if (!o) return;
  ordenActivaId = id; $("editOrdenId").textContent = o.id; $("editTelefono").value = limpiarTelefonoValido(o.cliente_telefono);
  $("editModelo").value = o.modelo || ""; $("editPlaca").value = o.placa || ""; $("editEstatus").value = STATUS_KEYS.includes(o.estatus) ? o.estatus : "En fila";
  $("editHora").value = o.hora_aproximada || ""; if ($("editMinutosTrabajo")) $("editMinutosTrabajo").value = o.minutos_trabajo || "";
  if (currentAdminRole === "master") {
    $("editPrecioFinal").value = o.precio_final || ""; $("editMontoExtra").value = o.monto_extra || ""; $("editCostoRepuestos").value = o.costo_repuestos || ""; $("editTaxCobrado").value = o.tax_cobrado || "";
    $("editCategoriaExtra").value = o.categoria_extra || ""; $("editDetalleExtra").value = o.detalle_extra || "";
    $("editMetodoPago").value = String(o.metodo_pago || "POS").startsWith("Mixto") ? "Mixto" : (o.metodo_pago || "POS");
    $("editPagado").checked = Boolean(o.pagado); $("editFechaCobro").value = o.fecha_cobro || formatIsoDate(new Date());
    let desglose = {}; if (o.pago_desglose_json) { try { desglose = JSON.parse(o.pago_desglose_json) || {}; } catch (_) {} }
    $("mixtoPOS").value = desglose.POS || ""; $("mixtoPayPal").value = desglose.PayPal || ""; $("mixtoCashApp").value = desglose["Cash App"] || ""; $("mixtoCash").value = desglose.Cash || "";
    toggleEditPagoMixtoBox();
  }
  setStatus("editorStatusMsg", ""); $("editorOrdenBox").style.display = "block"; renderObservaciones(o); $("editorOrdenBox")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function cerrarEditor() { ordenActivaId = null; $("editorOrdenBox").style.display = "none"; }

async function guardarCambiosOrden() {
  if (!ordenActivaId) return;
  const btn = $("btnGuardarOrden");
  const payload = { action: "updateTurno", pin: getActiveAdminPin(), id: ordenActivaId, cliente_telefono: limpiarTelefonoValido($("editTelefono").value), modelo: $("editModelo").value.trim(), placa: $("editPlaca").value.trim().toUpperCase(), estatus: $("editEstatus").value, hora_aproximada: $("editHora").value.trim(), minutos_trabajo: $("editMinutosTrabajo")?.value.trim() || "" };
  if (currentAdminRole === "master") {
    const metodoSel = $("editMetodoPago").value, desgloseObj = metodoSel === "Mixto" ? leerDesgloseMixtoEditor() : {}, metodosUsados = Object.keys(desgloseObj);
    Object.assign(payload, { precio_final: $("editPrecioFinal").value.trim(), monto_extra: $("editMontoExtra").value.trim(), costo_repuestos: $("editCostoRepuestos").value.trim(), tax_cobrado: $("editTaxCobrado").value.trim(), categoria_extra: $("editCategoriaExtra").value, detalle_extra: $("editDetalleExtra").value.trim(), metodo_pago: metodoSel === "Mixto" && metodosUsados.length ? `Mixto (${metodosUsados.join(" + ")})` : metodoSel, pago_desglose_json: metodoSel === "Mixto" && metodosUsados.length ? JSON.stringify(desgloseObj) : "", pagado: Boolean($("editPagado").checked), fecha_cobro: $("editFechaCobro").value || formatIsoDate(new Date()) });
  }
  btn.disabled = true; setStatus("editorStatusMsg", "Guardando en la base de datos...");
  try {
    const res = await postApi(payload, { allowGetFallback: true }); if (!res?.ok) throw new Error(res?.error || "Error al guardar.");
    setStatus("editorStatusMsg", "Guardado en la base de datos."); await cargarPanelTaller(); showToast("Orden actualizada en la base de datos.", "success");
  } catch (err) { const msg = formatGasActionError(err, "Error al guardar."); setStatus("editorStatusMsg", msg, true); showToast(msg, "error"); }
  finally { btn.disabled = false; }
}

async function agregarObservacion() {
  if (!ordenActivaId) return;
  const texto = $("obsTexto").value.trim(), btn = $("btnAgregarObs"); if (!texto) return;
  btn.disabled = true; setStatus("editorStatusMsg", "Guardando observación en la base de datos...");
  try {
    const res = await postApi({ action: "addObservacion", pin: getActiveAdminPin(), orden_id: ordenActivaId, mecanico: $("obsMecanico").value.trim(), texto }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error al agregar observación.");
    $("obsTexto").value = ""; setStatus("editorStatusMsg", "Observación guardada en la base de datos."); await cargarPanelTaller();
  } catch (err) { setStatus("editorStatusMsg", err.message || "Error al agregar observación.", true); }
  finally { btn.disabled = false; }
}

function renderObservaciones(o) {
  const list = o.observaciones || [];
  $("obsLista").innerHTML = list.length ? list.map(i => `<div class="obs-item"><div class="obs-meta">${esc(i.fecha_hora)} • ${esc(i.mecanico)}</div><div>${esc(i.texto)}</div></div>`).join("") : `<div style="font-size:12px;color:var(--muted);">Sin observaciones registradas aún.</div>`;
}

function verHistorial(id) {
  const base = ordenesAdmin.find(x => x.id === id); if (!base) return;
  const baseTel = limpiarTelefonoValido(base.cliente_telefono), tel = normalizarTel(baseTel), placa = normalizarPlaca(base.placa);
  const matches = ordenesAdmin.filter(o => (tel && normalizarTel(o.cliente_telefono) === tel) || (placa && normalizarPlaca(o.placa) === placa) || o.id === id);
  $("historialTitulo").textContent = `${base.cliente_nombre}${baseTel ? ` (${baseTel})` : ""}`;
  $("historialContenido").innerHTML = matches.map(m => `<div style="padding:8px 0;border-bottom:1px solid #E2E8F0;"><b>${esc(m.id)}</b> — Estatus: <b>${esc(m.estatus)}</b> — Agenda: ${esc(m.hora_aproximada)}<br>Modalidad: <b>${esc(m.modalidad || "En taller")}</b>${m.direccion_referencia ? ` (Dirección: ${esc(m.direccion_referencia)})` : ""} | Vehículo: <b>${esc(m.modelo || "—")}</b> | Placa: <b>${esc(m.placa || "—")}</b>${(m.observaciones || []).length ? `<div style="margin-top:4px;color:#334155;">${m.observaciones.map(x => `<div>• [${esc(x.fecha_hora)} - ${esc(x.mecanico)}] ${esc(x.texto)}</div>`).join("")}</div>` : ""}</div>`).join("");
  $("historialBox").style.display = "block";
}

function seleccionarHoyFinanzas() { if ($("finFechaFiltro")) { $("finFechaFiltro").value = formatIsoDate(new Date()); renderFinanzasPanel(); } }
function obtenerFechaOrdenParaCaja(o) { if (o.fecha_cobro) return String(o.fecha_cobro).slice(0, 10); const m = String(o.hora_aproximada || "").match(/^(\d{4}-\d{2}-\d{2})/); return m ? m[1] : String(o.fecha_registro || "").slice(0, 10); }

function fechaEnPeriodo(isoFecha, baseFecha, periodo) {
  const f = String(isoFecha || "").slice(0, 10); if (!f) return false;
  if (periodo === "all") return true; if (periodo === "day") return f === baseFecha; if (periodo === "month") return f.slice(0, 7) === baseFecha.slice(0, 7);
  if (periodo === "week") { const diff = (new Date(baseFecha + "T12:00:00") - new Date(f + "T12:00:00")) / 86400000; return diff >= 0 && diff <= 6; }
  return f === baseFecha;
}

function drawOrUpdateChart(canvasId, config) {
  if (typeof Chart !== "function" || !$(canvasId)) return;
  if (chartInstances[canvasId]) chartInstances[canvasId].destroy();
  chartInstances[canvasId] = new Chart($(canvasId).getContext("2d"), config);
}

async function renderFinanzasPanel() {
  if (currentAdminRole !== "master") return;
  const todayIso = formatIsoDate(new Date());
  if ($("finFechaFiltro") && !$("finFechaFiltro").value) $("finFechaFiltro").value = todayIso;
  const fecha = $("finFechaFiltro")?.value || todayIso, periodo = $("finPeriodoFiltro")?.value || "month";
  if ($("gastoFecha") && !$("gastoFecha").value) $("gastoFecha").value = fecha;
  if ($("cruceFecha") && !$("cruceFecha").value) $("cruceFecha").value = fecha;

  const cuentas = { POS: { ingresos: 0, gastos: 0, cruceIn: 0, cruceOut: 0 }, PayPal: { ingresos: 0, gastos: 0, cruceIn: 0, cruceOut: 0 }, "Cash App": { ingresos: 0, gastos: 0, cruceIn: 0, cruceOut: 0 }, Cash: { ingresos: 0, gastos: 0, cruceIn: 0, cruceOut: 0 }, Mixto: { ingresos: 0, gastos: 0, cruceIn: 0, cruceOut: 0 } };
  const normCta = m => { const s = String(m || "POS").trim(); return s.startsWith("Mixto") ? "Mixto" : (s === "Efectivo" ? "Cash" : (cuentas[s] ? s : "POS")); };

  const ordenesPeriodo = ordenesAdmin.filter(o => (Boolean(o.pagado) || o.estatus === "Completada") && fechaEnPeriodo(obtenerFechaOrdenParaCaja(o), fecha, periodo));
  let totalBase = 0, totalExtras = 0, totalTax = 0, totalCostos = 0, totalGastos = 0, sumaMinutos = 0, ordenesConMinutos = 0;
  const extrasPorCat = {}, srvStats = {};

  ordenesPeriodo.forEach(o => {
    const base = parseMoneyAmount(o.precio_final), extra = parseMoneyAmount(o.monto_extra), tax = parseMoneyAmount(o.tax_cobrado), costo = parseMoneyAmount(o.costo_repuestos), mins = parseInt(o.minutos_trabajo || "0", 10) || 0;
    const ingresoSinTax = base + extra, totalCobrado = ingresoSinTax + tax;
    totalBase += base; totalExtras += extra; totalTax += tax; totalCostos += costo;
    if (mins > 0) { sumaMinutos += mins; ordenesConMinutos += 1; }
    let aplicadoDesglose = false;
    if (o.pago_desglose_json) {
      try { const entries = Object.entries(JSON.parse(o.pago_desglose_json) || {}).filter(([, val]) => Number(val) > 0); if (entries.length) { entries.forEach(([cta, val]) => { cuentas[normCta(cta)].ingresos += Number(val) || 0; }); aplicadoDesglose = true; } } catch (_) {}
    }
    if (!aplicadoDesglose) cuentas[normCta(o.metodo_pago)].ingresos += totalCobrado;
    if (extra > 0) { const cat = String(o.categoria_extra || "Sin categoría").trim() || "Sin categoría"; (extrasPorCat[cat] = extrasPorCat[cat] || { count: 0, total: 0 }).count += 1; extrasPorCat[cat].total += extra; }
    const srvName = String(o.servicios || "Servicio general").split(",")[0].replace(/^[^\w\sáéíóúñ]+\s*/i, "").trim().slice(0, 26) || "Servicio general";
    const st = srvStats[srvName] || (srvStats[srvName] = { count: 0, sales: 0, cost: 0, mins: 0, minsCount: 0 });
    st.count += 1; st.sales += ingresoSinTax; st.cost += costo; if (mins > 0) { st.mins += mins; st.minsCount += 1; }
  });

  const gastosPeriodo = gastosAdmin.filter(g => fechaEnPeriodo(g.fecha, fecha, periodo));
  gastosPeriodo.forEach(g => { const m = Number(g.monto) || 0; totalGastos += m; cuentas[normCta(g.metodo_pago)].gastos += m; });
  const crucesPeriodo = crucesAdmin.filter(c => fechaEnPeriodo(c.fecha, fecha, periodo));
  crucesPeriodo.forEach(c => { const m = Number(c.monto) || 0; cuentas[normCta(c.origen)].cruceOut += m; cuentas[normCta(c.destino)].cruceIn += m; });

  const ventasNetas = totalBase + totalExtras, utilidadNeta = ventasNetas - totalCostos - totalGastos;
  const margenPct = ventasNetas > 0 ? Math.round((utilidadNeta / ventasNetas) * 100) : 0, ticketProm = ordenesPeriodo.length ? ventasNetas / ordenesPeriodo.length : 0, promMin = ordenesConMinutos ? Math.round(sumaMinutos / ordenesConMinutos) : 0;

  if ($("finKpiGrid")) $("finKpiGrid").innerHTML = `<div class="finance-kpi-card highlight"><div class="finance-kpi-label">💵 Ventas Netas (sin Tax)</div><div class="finance-kpi-val">${esc(formatUsd(ventasNetas))}</div><div class="finance-kpi-sub">${ordenesPeriodo.length} orden(es) · Ticket prom: ${esc(formatUsd(ticketProm))}</div></div><div class="finance-kpi-card"><div class="finance-kpi-label">🏛️ FL Sales Tax (6.5%)</div><div class="finance-kpi-val" style="color:#1E40AF;">${esc(formatUsd(totalTax))}</div><div class="finance-kpi-sub">Fondo reservado para Dept. of Revenue</div></div><div class="finance-kpi-card"><div class="finance-kpi-label">🔩 Costos Repuestos + Gastos</div><div class="finance-kpi-val" style="color:#B91C1C;">-${esc(formatUsd(totalCostos + totalGastos))}</div><div class="finance-kpi-sub">Repuestos: ${esc(formatUsd(totalCostos))} · Gastos/Lotes: ${esc(formatUsd(totalGastos))}</div></div><div class="finance-kpi-card"><div class="finance-kpi-label">📈 Utilidad Neta Real</div><div class="finance-kpi-val" style="color:${utilidadNeta >= 0 ? "#166534" : "#B91C1C"};">${esc(formatUsd(utilidadNeta))}</div><div class="finance-kpi-sub">Margen: <b>${margenPct}%</b> · Prom: <b>${promMin} min</b></div></div>`;

  const cats = Object.keys(extrasPorCat);
  if ($("finExtrasCatBody")) $("finExtrasCatBody").innerHTML = cats.length ? cats.map(cat => `<tr><td><b>${esc(cat)}</b></td><td>${extrasPorCat[cat].count}</td><td><b>${esc(formatUsd(extrasPorCat[cat].total))}</b></td></tr>`).join("") : `<tr><td colspan="3" style="color:var(--muted);">Sin servicios extras cobrados en este periodo.</td></tr>`;
  if ($("finCuentasBody")) $("finCuentasBody").innerHTML = Object.entries(cuentas).map(([nombre, c]) => { const netoCruces = c.cruceIn - c.cruceOut; return `<tr><td><b>${esc(formatPaymentLabel(nombre, "es"))}</b></td><td style="color:#166534;font-weight:700;">+${esc(formatUsd(c.ingresos))}</td><td style="color:#B91C1C;">-${esc(formatUsd(c.gastos))}</td><td style="color:${netoCruces >= 0 ? "#1D4ED8" : "#9A3412"};font-weight:700;">${esc(netoCruces === 0 ? "$0.00" : `${netoCruces > 0 ? "+" : "-"}${formatUsd(Math.abs(netoCruces))}`)}</td><td><b>${esc(formatUsd(c.ingresos - c.gastos + netoCruces))}</b></td></tr>`; }).join("");
  if ($("finGastosBody")) $("finGastosBody").innerHTML = gastosPeriodo.length ? gastosPeriodo.map(g => `<tr><td><b>${esc(g.concepto)}</b><br><small style="color:var(--muted);">${esc(g.categoria)} · ${esc(g.fecha)}</small></td><td>${esc(formatPaymentLabel(g.metodo_pago, "es"))}</td><td style="color:#B91C1C;font-weight:800;">-${esc(formatUsd(g.monto))}</td><td><button type="button" class="btn btn-danger btn-sm" aria-label="Eliminar gasto" onclick="eliminarGastoAdmin('${esc(g.id)}')">✕</button></td></tr>`).join("") : `<tr><td colspan="4" style="color:var(--muted);">Sin gastos registrados en este periodo.</td></tr>`;
  if ($("finCrucesBody")) $("finCrucesBody").innerHTML = crucesPeriodo.length ? crucesPeriodo.map(c => `<tr><td><b>${esc(c.origen)} → ${esc(c.destino)}</b>${c.nota ? `<br><small style="color:var(--muted);">${esc(c.nota)}</small>` : ""}</td><td style="color:#1D4ED8;font-weight:800;">${esc(formatUsd(c.monto))}</td><td><button type="button" class="btn btn-danger btn-sm" aria-label="Eliminar cruce" onclick="eliminarCruceAdmin('${esc(c.id)}')">✕</button></td></tr>`).join("") : `<tr><td colspan="3" style="color:var(--muted);">Sin cruces de efectivo/cuentas en este periodo.</td></tr>`;

  await loadChartJsOnDemand();
  const topSrv = Object.entries(srvStats).sort((a, b) => b[1].sales - a[1].sales).slice(0, 6), srvLabels = topSrv.length ? topSrv.map(x => x[0]) : ["Sin datos"];
  drawOrUpdateChart("chartServiciosTop", { type: "bar", data: { labels: srvLabels, datasets: [{ label: "Ventas ($)", data: topSrv.length ? topSrv.map(x => x[1].sales) : [0], backgroundColor: "#F26522", borderRadius: 6 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } } });
  drawOrUpdateChart("chartRentabilidadSrv", { type: "bar", data: { labels: srvLabels, datasets: [{ label: "Ganancia ($)", data: topSrv.length ? topSrv.map(x => Math.max(0, x[1].sales - x[1].cost)) : [0], backgroundColor: "#16A34A", borderRadius: 5 }, { label: "Costo Repuestos ($)", data: topSrv.length ? topSrv.map(x => x[1].cost) : [0], backgroundColor: "#DC2626", borderRadius: 5 }] }, options: { responsive: true, maintainAspectRatio: false } });
  drawOrUpdateChart("chartTiemposSrv", { type: "bar", data: { labels: srvLabels, datasets: [{ label: "Minutos promedio", data: topSrv.length ? topSrv.map(x => x[1].minsCount ? Math.round(x[1].mins / x[1].minsCount) : 0) : [0], backgroundColor: "#2563EB", borderRadius: 6 }] }, options: { indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } } });
  const payEntries = Object.entries(cuentas).filter(([, c]) => c.ingresos > 0);
  drawOrUpdateChart("chartMetodosPago", { type: "doughnut", data: { labels: payEntries.length ? payEntries.map(x => x[0]) : ["Sin ingresos"], datasets: [{ data: payEntries.length ? payEntries.map(x => x[1].ingresos) : [1], backgroundColor: ["#F26522", "#2563EB", "#16A34A", "#F59E0B", "#7C3AED"] }] }, options: { responsive: true, maintainAspectRatio: false } });
}

async function guardarGastoAdmin(ev) {
  ev.preventDefault(); if (currentAdminRole !== "master") return;
  const btn = $("btnGuardarGasto"), fecha = $("gastoFecha").value || formatIsoDate(new Date());
  btn.disabled = true; setStatus("gastoStatusMsg", "Guardando gasto...");
  try {
    const res = await postApi({ action: "saveGasto", pin: getActiveAdminPin(), fecha, monto: $("gastoMonto").value, categoria: $("gastoCategoria").value, metodo_pago: $("gastoMetodo").value, concepto: $("gastoConcepto").value.trim() }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error al guardar gasto.");
    gastosAdmin = Array.isArray(res.gastos) ? res.gastos : gastosAdmin; $("gastoConcepto").value = $("gastoMonto").value = "";
    if ($("finFechaFiltro")) $("finFechaFiltro").value = fecha; renderFinanzasPanel(); setStatus("gastoStatusMsg", "Gasto guardado."); showToast("Gasto registrado.", "success");
  } catch (err) { setStatus("gastoStatusMsg", formatGasActionError(err, "Error al guardar gasto."), true); }
  finally { btn.disabled = false; }
}

async function eliminarGastoAdmin(id) {
  if (currentAdminRole !== "master") return;
  try { const res = await postApi({ action: "deleteGasto", pin: getActiveAdminPin(), id }, { allowGetFallback: true }); if (!res?.ok) throw new Error(res?.error || "Error al eliminar gasto."); gastosAdmin = Array.isArray(res.gastos) ? res.gastos : gastosAdmin.filter(g => g.id !== id); renderFinanzasPanel(); showToast("Gasto eliminado.", "success"); }
  catch (err) { showToast(formatGasActionError(err, "Error al eliminar gasto."), "error"); }
}

async function guardarCruceAdmin(ev) {
  ev.preventDefault(); if (currentAdminRole !== "master") return;
  const btn = $("btnGuardarCruce"), fecha = $("cruceFecha").value || formatIsoDate(new Date()), origen = $("cruceOrigen").value, destino = $("cruceDestino").value;
  if (origen === destino) return setStatus("cruceStatusMsg", "El origen y el destino deben ser cuentas distintas.", true);
  btn.disabled = true; setStatus("cruceStatusMsg", "Registrando cruce...");
  try {
    const res = await postApi({ action: "saveCruceCaja", pin: getActiveAdminPin(), fecha, monto: $("cruceMonto").value, origen, destino, nota: $("cruceNota").value.trim() }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error al guardar cruce.");
    crucesAdmin = Array.isArray(res.cruces) ? res.cruces : crucesAdmin; $("cruceMonto").value = $("cruceNota").value = "";
    if ($("finFechaFiltro")) $("finFechaFiltro").value = fecha; renderFinanzasPanel(); setStatus("cruceStatusMsg", "Cruce registrado."); showToast(`Cruce ${origen} → ${destino} guardado.`, "success");
  } catch (err) { setStatus("cruceStatusMsg", formatGasActionError(err, "Error al guardar cruce."), true); }
  finally { btn.disabled = false; }
}

async function eliminarCruceAdmin(id) {
  if (currentAdminRole !== "master") return;
  try { const res = await postApi({ action: "deleteCruceCaja", pin: getActiveAdminPin(), id }, { allowGetFallback: true }); if (!res?.ok) throw new Error(res?.error || "Error al eliminar cruce."); crucesAdmin = Array.isArray(res.cruces) ? res.cruces : crucesAdmin.filter(c => c.id !== id); renderFinanzasPanel(); showToast("Cruce eliminado.", "success"); }
  catch (err) { showToast(formatGasActionError(err, "Error al eliminar cruce."), "error"); }
}

window.__AKAD_ADMIN_READY__ = true;
