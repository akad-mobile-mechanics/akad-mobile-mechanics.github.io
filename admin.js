window.__AKAD_ADMIN_READY__ = true;

function loadChartJs() {
  if (typeof Chart !== "undefined") return Promise.resolve();
  if (chartJsPromise) return chartJsPromise;
  chartJsPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js";
    s.onload = () => resolve();
    s.onerror = () => { chartJsPromise = null; reject(new Error("No se pudo cargar Chart.js")); };
    document.body.appendChild(s);
  });
  return chartJsPromise;
}

window._abrirAccesoAdminReal = function () {
  switchTab("tabTaller");
  if ($("filtroEstatusTaller") && !$("filtroEstatusTaller").options.length) {
    $("filtroEstatusTaller").innerHTML = `<option value="">Todos los estatus</option>` + STATUS_KEYS.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
  }
  if ($("editEstatus") && !$("editEstatus").options.length) {
    $("editEstatus").innerHTML = STATUS_KEYS.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
  }
  const hoy = formatIsoDate(new Date());
  ["admCitaFecha", "admDispFecha", "loteFecha", "finFechaFiltro", "gastoFecha", "cruceFecha"].forEach(id => {
    if ($(id) && !$(id).value) $(id).value = hoy;
  });
  actualizarSelectFranjaAdmin();
  initCropDrag();
  if (currentAdminPin && currentAdminRole) {
    $("adminLoginBox").style.display = "none";
    $("tallerWorkspace").style.display = "block";
    aplicarPermisosRolAdmin();
    cargarPanelTaller();
  } else {
    $("adminLoginBox").style.display = "block";
    $("tallerWorkspace").style.display = "none";
    $("adminPinInput")?.focus();
  }
};

function aplicarPermisosRolAdmin() {
  const isMaster = currentAdminRole === "master";
  const badge = $("adminRoleBadge");
  if (badge) {
    badge.className = "admin-role-pill " + (isMaster ? "master" : "staff");
    badge.textContent = isMaster ? "👑 Admin Mayor (Acceso Total)" : "📋 Rango Citas (Operador)";
  }
  document.querySelectorAll("[data-master-only='true']").forEach(el => {
    el.style.display = isMaster ? "" : "none";
  });
  if (!isMaster && activeAdminSection !== "admSecCitas") {
    switchAdminSection("admSecCitas", $("admTabBtnCitas"));
  }
}

async function iniciarSesionAdmin(ev) {
  ev.preventDefault();
  const pin = ($("adminPinInput")?.value || "").trim();
  const btn = $("btnLoginAdmin");
  if (!pin) return;
  btn.disabled = true;
  setStatus("adminLoginMsg", "Verificando PIN en la bóveda...");
  try {
    const res = await postApi({ action: "authPin", pin }, { allowGetFallback: false });
    if (!res?.ok || !res.role) throw new Error(res?.error || "Clave incorrecta.");
    currentAdminPin = pin;
    currentAdminRole = res.role;
    $("adminPinInput").value = "";
    setStatus("adminLoginMsg", "");
    $("adminLoginBox").style.display = "none";
    $("tallerWorkspace").style.display = "block";
    aplicarPermisosRolAdmin();
    await cargarPanelTaller();
  } catch (err) {
    setStatus("adminLoginMsg", err.message || "Error de autenticación.", true);
  } finally {
    btn.disabled = false;
  }
}

function cerrarSesionAdmin() {
  currentAdminPin = "";
  currentAdminRole = "";
  ordenesAdmin = [];
  clientesAdmin = [];
  gastosAdmin = [];
  crucesAdmin = [];
  facturasAdmin = [];
  inventarioAdmin = [];
  cerrarEditor();
  $("tallerWorkspace").style.display = "none";
  $("adminLoginBox").style.display = "block";
  setStatus("tallerStatusMsg", "");
}

function switchAdminSection(secId, btn) {
  if (currentAdminRole !== "master" && secId !== "admSecCitas") return;
  activeAdminSection = secId;
  document.querySelectorAll(".admin-section").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".admin-subtab-btn").forEach(el => el.classList.remove("active"));
  $(secId)?.classList.add("active");
  btn?.classList.add("active");
  if (secId === "admSecFinanzas") renderFinanzasPanel();
  if (secId === "admSecFacturas") renderTablaFacturasAdmin();
  if (secId === "admSecLotes") renderTablaLotesAdmin();
  if (secId === "admSecFidelidad") renderTablaClientesAdmin();
  if (secId === "admSecInventario") renderAdminServicesList();
}

async function cargarPanelTaller() {
  if (!currentAdminPin) return;
  setStatus("tallerStatusMsg", "Cargando datos del taller desde Google Sheets...");
  try {
    const res = await postApi({ action: "adminList", pin: currentAdminPin }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "No se pudo cargar el panel.");
    currentAdminRole = res.role || currentAdminRole;
    aplicarPermisosRolAdmin();
    if ($("gasOutdatedBanner")) $("gasOutdatedBanner").classList.toggle("show", res.version !== EXPECTED_GAS_VERSION);

    ordenesAdmin = Array.isArray(res.orders) ? res.orders : [];
    if (Array.isArray(res.services)) {
      servicesCatalog = mergeServicesWithDefaults(res.services);
      renderServicesCatalog();
    }
    if (res.config) applyCloudConfig(res.config);
    if (res.availability) applyAvailabilityData(res.availability);

    if (currentAdminRole === "master") {
      clientesAdmin = Array.isArray(res.clients) ? res.clients : [];
      gastosAdmin = Array.isArray(res.gastos) ? res.gastos : [];
      crucesAdmin = Array.isArray(res.cruces) ? res.cruces : [];
      facturasAdmin = Array.isArray(res.facturas) ? res.facturas : [];
      inventarioAdmin = Array.isArray(res.inventario) ? res.inventario : [];
    }

    renderTablaTaller();
    renderAdminAvailabilityTable();
    if (currentAdminRole === "master") {
      renderAdminServicesList();
      renderTablaClientesAdmin();
      renderTablaFacturasAdmin();
      renderTablaLotesAdmin();
      if (activeAdminSection === "admSecFinanzas") renderFinanzasPanel();
    }
    setStatus("tallerStatusMsg", `Sincronizado (${ordenesAdmin.length} órdenes).`);
  } catch (err) {
    setStatus("tallerStatusMsg", formatGasActionError(err, "Error al cargar el panel."), true);
  }
}

// ==================== CITAS MANUALES Y DISPONIBILIDAD ====================
function actualizarSelectFranjaAdmin() {
  const sel = $("admCitaFranja"); if (!sel) return;
  sel.innerHTML = BUSINESS_TIME_SLOTS.map(s => `<option value="${esc(s.value)}">${esc(s.value)}</option>`).join("");
}

function toggleAdmCitaDireccion() {
  const wrap = $("admCitaDirWrap"), input = $("admCitaDir");
  const isDom = $("admCitaModalidad")?.value === "A domicilio";
  if (wrap) wrap.style.display = isDom ? "block" : "none";
  if (input) input.required = isDom;
}

async function crearCitaDesdeAdmin(ev) {
  ev.preventDefault();
  const btn = $("btnAdmCrearCita");
  const tel10 = sanitizeUs10DigitsValue($("admCitaTel").value);
  if (tel10.length !== 10) return setStatus("admCitaStatusMsg", "El WhatsApp debe tener 10 dígitos de EE. UU.", true);
  const modalidad = $("admCitaModalidad").value;
  const dir = ($("admCitaDir")?.value || "").trim();
  if (modalidad === "A domicilio" && !dir) return setStatus("admCitaStatusMsg", "Indica la dirección para servicio a domicilio.", true);

  btn.disabled = true;
  setStatus("admCitaStatusMsg", "Registrando cita...");
  try {
    const res = await postApi({
      action: "createTurno",
      cliente_nombre: $("admCitaNombre").value.trim(),
      cliente_telefono: `+1 ${tel10}`,
      hora_aproximada: `${$("admCitaFecha").value} | ${$("admCitaFranja").value}`,
      modalidad,
      direccion_referencia: modalidad === "A domicilio" ? dir : "",
      metodo_pago: $("admCitaPago").value,
      modelo: $("admCitaVehiculo").value.trim(),
      placa: $("admCitaPlaca").value.trim().toUpperCase(),
      servicios: $("admCitaServicios").value.trim()
    }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error al crear cita.");
    $("formAdminCrearCita").reset();
    $("admCitaFecha").value = formatIsoDate(new Date());
    toggleAdmCitaDireccion();
    setStatus("admCitaStatusMsg", `Cita ${res.data?.id || ""} registrada.`);
    showToast(`Cita ${res.data?.id || ""} registrada.`, "success");
    await cargarPanelTaller();
  } catch (err) {
    setStatus("admCitaStatusMsg", err.message || "Error al registrar cita.", true);
  } finally {
    btn.disabled = false;
  }
}

function renderAdminAvailabilityTable() {
  const body = $("adminDisponibilidadBody"); if (!body) return;
  const fecha = $("admDispFecha")?.value || formatIsoDate(new Date());
  body.innerHTML = BUSINESS_TIME_SLOTS.map(slot => {
    const info = getSlotAvailability(fecha, slot.value);
    const badge = info.busy ? `<span class="badge st-en-reparacion">⛔ OCUPADO</span>` : `<span class="badge st-completada">✅ Libre</span>`;
    return `<tr>
      <td><b>${esc(slot.value)}</b></td>
      <td>${info.online}</td>
      <td>
        <div class="action-btns" style="align-items:center;">
          <button type="button" class="btn btn-soft btn-sm" onclick="cambiarWalkinsAdmin('${esc(fecha)}','${esc(slot.value)}',-1)">−</button>
          <b>${info.walkins}</b>
          <button type="button" class="btn btn-soft btn-sm" onclick="cambiarWalkinsAdmin('${esc(fecha)}','${esc(slot.value)}',1)">+</button>
        </div>
      </td>
      <td><b>${info.total} / ${info.maxPerSlot}</b></td>
      <td>${badge}</td>
      <td><button type="button" class="btn ${info.manualBusy ? "btn-soft" : "btn-danger"} btn-sm" onclick="toggleOcupadoManualAdmin('${esc(fecha)}','${esc(slot.value)}',${!info.manualBusy})">${info.manualBusy ? "Liberar hora" : "Marcar OCUPADO"}</button></td>
    </tr>`;
  }).join("");
}

async function cambiarWalkinsAdmin(fecha, franja, delta) {
  setStatus("admDispStatusMsg", "Actualizando walk-ins...");
  try {
    const res = await postApi({ action: "saveDisponibilidad", pin: currentAdminPin, fecha, franja, delta_walkins: delta }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error");
    if (res.availability) applyAvailabilityData(res.availability);
    setStatus("admDispStatusMsg", "Disponibilidad actualizada.");
  } catch (err) { setStatus("admDispStatusMsg", err.message || "Error", true); }
}

async function toggleOcupadoManualAdmin(fecha, franja, ocupado) {
  setStatus("admDispStatusMsg", "Actualizando estado...");
  try {
    const res = await postApi({ action: "saveDisponibilidad", pin: currentAdminPin, fecha, franja, ocupado_manual: ocupado }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error");
    if (res.availability) applyAvailabilityData(res.availability);
    setStatus("admDispStatusMsg", ocupado ? "Franja marcada como OCUPADO." : "Franja liberada.");
  } catch (err) { setStatus("admDispStatusMsg", err.message || "Error", true); }
}

async function guardarMaxClientesHoraAdmin() {
  if (currentAdminRole !== "master") return;
  const maxVal = parseInt($("admDispMaxClientes")?.value || "3", 10) || 3;
  setStatus("admDispStatusMsg", "Guardando límite...");
  try {
    const res = await postApi({ action: "saveDisponibilidad", pin: currentAdminPin, max_clientes_hora: maxVal }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error");
    if (res.availability) applyAvailabilityData(res.availability);
    setStatus("admDispStatusMsg", `Límite guardado: ${maxVal} clientes/hora.`);
    showToast("Límite por hora actualizado.", "success");
  } catch (err) { setStatus("admDispStatusMsg", err.message || "Error", true); }
}

// ==================== TABLA Y EDITOR DE ÓRDENES ====================
function renderTablaTaller() {
  const body = $("tallerBody"); if (!body) return;
  const q = ($("filtroTaller")?.value || "").trim().toLowerCase();
  const stFilter = ($("filtroEstatusTaller")?.value || "").trim();
  const isMaster = currentAdminRole === "master";

  const visitCounts = {};
  ordenesAdmin.forEach(o => {
    const k = normalizarTel(o.cliente_telefono) || normalizarPlaca(o.placa);
    if (k) visitCounts[k] = (visitCounts[k] || 0) + 1;
  });

  const rows = ordenesAdmin.filter(o => {
    if (stFilter && o.estatus !== stFilter) return false;
    if (!q) return true;
    const hay = `${o.id} ${o.cliente_nombre} ${o.cliente_telefono} ${o.modelo} ${o.placa} ${o.direccion_referencia} ${o.servicios}`.toLowerCase();
    return hay.includes(q);
  });

  if (!rows.length) {
    body.innerHTML = `<tr><td colspan="6" style="color:var(--muted);">No hay órdenes que coincidan con el filtro.</td></tr>`;
    return;
  }

  body.innerHTML = rows.map(o => {
    const tel10 = normalizarTel(o.cliente_telefono);
    const key = tel10 || normalizarPlaca(o.placa);
    const visits = key ? (visitCounts[key] || 1) : 1;
    const waLink = tel10.length === 10 ? `<a class="btn-wa-mini" href="https://wa.me/1${tel10}?text=${encodeURIComponent(`Hola ${o.cliente_nombre}, te escribimos de AKAD Mobile Mechanics sobre tu orden ${o.id} (${o.estatus}).`)}" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>` : "";
    const paidBadge = isMaster && o.pagado ? `<span class="badge st-completada" style="margin-top:4px;">💵 Cobrada</span>` : "";
    const extraPill = isMaster && parseMoneyAmount(o.monto_extra) > 0 ? `<div class="extra-cat-pill">+Extra: ${formatUsd(parseMoneyAmount(o.monto_extra))}</div>` : "";
    return `<tr>
      <td><b>${esc(o.id)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(o.hora_aproximada)}</div>${paidBadge}</td>
      <td><b>${esc(o.cliente_nombre)}</b>${visits > 1 ? `<span class="visits-pill">${visits} visitas</span>` : ""}<div style="font-size:12px;">${esc(o.cliente_telefono)}</div>${waLink}</td>
      <td><div>${esc(o.servicios || "—")}</div><div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${esc(o.metodo_pago)} · ${esc(o.modalidad)}${o.precio_final ? ` · <b>${esc(o.precio_final)}</b>` : ""}</div>${o.direccion_referencia ? `<div style="font-size:11px;color:#9A3412;">📍 ${esc(o.direccion_referencia)}</div>` : ""}${extraPill}</td>
      <td><div>${esc(o.modelo || "—")}</div><div style="font-size:12px;font-weight:700;">${esc(o.placa || "—")}</div></td>
      <td><span class="${badgeClass(o.estatus)}">${esc(o.estatus)}</span></td>
      <td><div class="action-btns">
        <button type="button" class="btn btn-primary btn-sm" onclick="editarOrden('${esc(o.id)}')">Editar</button>
        ${isMaster ? `<button type="button" class="btn btn-dark btn-sm" onclick="abrirModalFactura('${esc(o.id)}')">🧾</button>` : ""}
        ${visits > 1 ? `<button type="button" class="btn btn-soft btn-sm" onclick="verHistorialCliente('${esc(o.id)}')">Historial</button>` : ""}
      </div></td>
    </tr>`;
  }).join("");
}

function editarOrden(orderId) {
  const o = ordenesAdmin.find(x => x.id === orderId); if (!o) return;
  ordenActivaId = o.id;
  $("editOrdenId").textContent = o.id;
  $("editTelefono").value = o.cliente_telefono || "";
  $("editModelo").value = o.modelo || "";
  $("editPlaca").value = o.placa || "";
  $("editEstatus").value = STATUS_KEYS.includes(o.estatus) ? o.estatus : "En fila";
  $("editHora").value = o.hora_aproximada || "";
  $("editMinutosTrabajo").value = o.minutos_trabajo || "";

  if (currentAdminRole === "master") {
    $("editPrecioFinal").value = o.precio_final || "";
    $("editMontoExtra").value = o.monto_extra || "";
    $("editCostoRepuestos").value = o.costo_repuestos || "";
    $("editTaxCobrado").value = o.tax_cobrado || "";
    $("editCategoriaExtra").value = o.categoria_extra || "";
    $("editDetalleExtra").value = o.detalle_extra || "";
    $("editMetodoPago").value = ["POS", "PayPal", "Cash App", "Cash", "Mixto"].includes(o.metodo_pago) ? o.metodo_pago : (String(o.metodo_pago || "").startsWith("Mixto") ? "Mixto" : "POS");
    $("editFechaCobro").value = o.fecha_cobro || formatIsoDate(new Date());
    $("editPagado").checked = Boolean(o.pagado);

    let desglose = {};
    try { if (o.pago_desglose_json) desglose = JSON.parse(o.pago_desglose_json); } catch (_) {}
    $("mixtoPOS").value = desglose.POS || "";
    $("mixtoPayPal").value = desglose.PayPal || "";
    $("mixtoCashApp").value = desglose["Cash App"] || "";
    $("mixtoCash").value = desglose.Cash || "";
    toggleEditPagoMixtoBox();
    actualizarTotalEditorPreview();
  }

  renderObservacionesEditor(o);
  setStatus("editorStatusMsg", "");
  $("editorOrdenBox").style.display = "block";
  $("editorOrdenBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function cerrarEditor() { ordenActivaId = null; if ($("editorOrdenBox")) $("editorOrdenBox").style.display = "none"; }

function onEditEstatusChange() {
  if (currentAdminRole === "master" && $("editEstatus").value === "Completada" && !$("editPagado").checked) {
    $("editPagado").checked = true;
    onEditPagadoToggle();
  }
}

function onEditPagadoToggle() {
  if ($("editPagado").checked && !$("editFechaCobro").value) $("editFechaCobro").value = formatIsoDate(new Date());
  actualizarTotalEditorPreview();
}

function toggleEditPagoMixtoBox() {
  const box = $("editPagoMixtoBox");
  if (box) box.style.display = $("editMetodoPago")?.value === "Mixto" ? "block" : "none";
  actualizarTotalEditorPreview();
}

function actualizarTotalEditorPreview() {
  const base = parseMoneyAmount($("editPrecioFinal")?.value), extra = parseMoneyAmount($("editMontoExtra")?.value), tax = parseMoneyAmount($("editTaxCobrado")?.value);
  const total = base + extra + tax;
  if ($("editTotalCobroPreview")) $("editTotalCobroPreview").textContent = `Total cobro: ${formatUsd(total)}`;
  if ($("editMetodoPago")?.value === "Mixto" && $("mixtoSumaInfo")) {
    const sum = parseMoneyAmount($("mixtoPOS").value) + parseMoneyAmount($("mixtoPayPal").value) + parseMoneyAmount($("mixtoCashApp").value) + parseMoneyAmount($("mixtoCash").value);
    $("mixtoSumaInfo").textContent = `Suma desglose: ${formatUsd(sum)} (Total orden: ${formatUsd(total)})`;
  }
}

async function guardarCambiosOrden() {
  if (!ordenActivaId) return;
  const btn = $("btnGuardarOrden"); btn.disabled = true;
  setStatus("editorStatusMsg", "Guardando cambios...");
  const payload = {
    action: "updateTurno", pin: currentAdminPin, id: ordenActivaId,
    cliente_telefono: $("editTelefono").value.trim(),
    modelo: $("editModelo").value.trim(),
    placa: $("editPlaca").value.trim().toUpperCase(),
    estatus: $("editEstatus").value,
    hora_aproximada: $("editHora").value.trim(),
    minutos_trabajo: $("editMinutosTrabajo").value.trim()
  };
  if (currentAdminRole === "master") {
    Object.assign(payload, {
      precio_final: $("editPrecioFinal").value.trim(),
      monto_extra: $("editMontoExtra").value.trim(),
      costo_repuestos: $("editCostoRepuestos").value.trim(),
      tax_cobrado: $("editTaxCobrado").value.trim(),
      categoria_extra: $("editCategoriaExtra").value,
      detalle_extra: $("editDetalleExtra").value.trim(),
      metodo_pago: $("editMetodoPago").value,
      pagado: $("editPagado").checked,
      fecha_cobro: $("editPagado").checked ? ($("editFechaCobro").value || formatIsoDate(new Date())) : ""
    });
    if ($("editMetodoPago").value === "Mixto") {
      payload.pago_desglose_json = JSON.stringify({
        POS: parseMoneyAmount($("mixtoPOS").value),
        PayPal: parseMoneyAmount($("mixtoPayPal").value),
        "Cash App": parseMoneyAmount($("mixtoCashApp").value),
        Cash: parseMoneyAmount($("mixtoCash").value)
      });
    } else {
      payload.pago_desglose_json = "";
    }
  }
  try {
    const res = await postApi(payload, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error al guardar.");
    setStatus("editorStatusMsg", "Orden actualizada.");
    showToast(`Orden ${ordenActivaId} guardada.`, "success");
    await cargarPanelTaller();
  } catch (err) {
    setStatus("editorStatusMsg", err.message || "Error al guardar.", true);
  } finally { btn.disabled = false; }
}

async function borrarOrdenPermanente(orderId) {
  if (currentAdminRole !== "master" || !orderId) return;
  if (!(await openConfirmModal("Borrar orden permanentemente", `¿Seguro que deseas eliminar la orden ${orderId} y sus observaciones? Esta acción no se puede deshacer.`, "Sí, borrar"))) return;
  try {
    const res = await postApi({ action: "deleteTurno", pin: currentAdminPin, id: orderId }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "No se pudo borrar.");
    cerrarEditor();
    showToast(`Orden ${orderId} eliminada.`, "success");
    await cargarPanelTaller();
  } catch (err) { showToast(err.message || "Error al borrar orden.", "error"); }
}

function renderObservacionesEditor(o) {
  const list = $("obsLista"); if (!list) return;
  const obs = Array.isArray(o?.observaciones) ? o.observaciones : [];
  list.innerHTML = obs.length ? obs.map(x => `<div class="obs-item"><div class="obs-meta">${esc(x.fecha_hora)} • ${esc(x.mecanico)}</div><div>${esc(x.texto)}</div></div>`).join("") : `<div style="font-size:12px;color:var(--muted);">Sin observaciones registradas.</div>`;
}

async function agregarObservacion() {
  if (!ordenActivaId) return;
  const texto = ($("obsTexto")?.value || "").trim(); if (!texto) return;
  const btn = $("btnAgregarObs"); btn.disabled = true;
  try {
    const res = await postApi({ action: "addObservacion", pin: currentAdminPin, orden_id: ordenActivaId, mecanico: ($("obsMecanico")?.value || "").trim() || "Taller", texto }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error");
    $("obsTexto").value = "";
    await cargarPanelTaller();
    const updated = ordenesAdmin.find(x => x.id === ordenActivaId);
    if (updated) renderObservacionesEditor(updated);
    showToast("Observación agregada.", "success");
  } catch (err) { showToast(err.message || "Error al agregar observación.", "error"); }
  finally { btn.disabled = false; }
}

function verHistorialCliente(orderId) {
  const o = ordenesAdmin.find(x => x.id === orderId); if (!o) return;
  const tel = normalizarTel(o.cliente_telefono), placa = normalizarPlaca(o.placa);
  const matches = ordenesAdmin.filter(x => (tel && normalizarTel(x.cliente_telefono) === tel) || (placa && normalizarPlaca(x.placa) === placa));
  $("historialTitulo").textContent = `${o.cliente_nombre} (${matches.length} visitas)`;
  $("historialContenido").innerHTML = matches.map(m => `<div style="padding:6px 0;border-bottom:1px solid #E2E8F0;"><b>${esc(m.id)}</b> · ${esc(m.hora_aproximada)} · <span class="${badgeClass(m.estatus)}">${esc(m.estatus)}</span><br>${esc(m.servicios)} ${m.precio_final ? `— <b>${esc(m.precio_final)}</b>` : ""}</div>`).join("");
  $("historialBox").style.display = "block";
}

// ==================== FACTURAS (DRIVE) ====================
function abrirModalFactura(orderId) {
  if (currentAdminRole !== "master") return;
  const o = ordenesAdmin.find(x => x.id === orderId);
  invoiceOrderId = o ? o.id : "";
  $("invNumberLabel").textContent = o ? `INV-${o.id}` : `INV-${Date.now().toString().slice(-6)}`;
  $("invClienteNombre").value = o?.cliente_nombre || "";
  $("invClienteTel").value = o?.cliente_telefono || "";
  $("invVehiculo").value = o?.modelo || "";
  $("invPlaca").value = o?.placa || "";
  $("invMillaje").value = "";
  $("invVin").value = "";
  $("invShopFee").value = "0";
  $("invCostoInterno").value = o?.costo_repuestos || "0";
  $("invApplyTax").checked = true;
  $("invLinesContainer").innerHTML = "";

  let loaded = false;
  if (o?.factura_json) {
    try {
      const f = JSON.parse(o.factura_json);
      if (f.millaje) $("invMillaje").value = f.millaje;
      if (f.vin) $("invVin").value = f.vin;
      if (f.shopFee !== undefined) $("invShopFee").value = f.shopFee;
      if (f.applyTax !== undefined) $("invApplyTax").checked = Boolean(f.applyTax);
      if (Array.isArray(f.lines) && f.lines.length) {
        f.lines.forEach(l => agregarLineaFactura(l.desc, l.type, l.qty, l.unit));
        loaded = true;
      }
    } catch (_) {}
  }
  if (!loaded) {
    agregarLineaFactura(o?.servicios || "Diagnostic & Repair Service", "labor", 1, parseMoneyAmount(o?.precio_final));
    if (parseMoneyAmount(o?.monto_extra) > 0) agregarLineaFactura(o.detalle_extra || o.categoria_extra || "Extra Service / Parts", "part", 1, parseMoneyAmount(o.monto_extra));
  }
  recalcularTotalesFactura();
  $("invoiceModalBackdrop").classList.add("open");
}

function abrirModalFacturaLibre() { abrirModalFactura(""); }
function cerrarModalFactura() { $("invoiceModalBackdrop")?.classList.remove("open"); }

function agregarLineaFactura(desc, type, qty, unit) {
  const row = document.createElement("div");
  row.className = "inv-item-row";
  row.innerHTML = `<input type="text" class="inv-desc" placeholder="Descripción..." value="${esc(desc || "")}" oninput="recalcularTotalesFactura()" />
    <select class="inv-type" onchange="recalcularTotalesFactura()"><option value="labor" ${type === "labor" ? "selected" : ""}>Labor / Mano Obra</option><option value="part" ${type === "part" ? "selected" : ""}>Part / Repuesto</option></select>
    <input type="number" class="inv-qty" min="1" step="1" value="${Number(qty) || 1}" oninput="recalcularTotalesFactura()" />
    <input type="number" class="inv-unit" min="0" step="0.01" value="${Number(unit) || 0}" oninput="recalcularTotalesFactura()" />
    <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove();recalcularTotalesFactura()">✕</button>`;
  $("invLinesContainer").appendChild(row);
  recalcularTotalesFactura();
}

function calcularDatosFacturaActual() {
  const lines = Array.from(document.querySelectorAll("#invLinesContainer .inv-item-row")).map(r => {
    const qty = Math.max(1, parseFloat(r.querySelector(".inv-qty").value) || 1);
    const unit = Math.max(0, parseFloat(r.querySelector(".inv-unit").value) || 0);
    return { desc: r.querySelector(".inv-desc").value.trim(), type: r.querySelector(".inv-type").value, qty, unit, total: qty * unit };
  }).filter(l => l.desc || l.total > 0);
  const shopFee = Math.max(0, parseFloat($("invShopFee").value) || 0);
  const subtotal = lines.reduce((s, l) => s + l.total, 0) + shopFee;
  const applyTax = Boolean($("invApplyTax").checked);
  const tax = applyTax ? Number((subtotal * FL_TAX_RATE).toFixed(2)) : 0;
  const total = Number((subtotal + tax).toFixed(2));
  return {
    factura_id: $("invNumberLabel").textContent.trim(),
    orden_id: invoiceOrderId || "",
    fecha: formatIsoDate(new Date()),
    cliente_nombre: $("invClienteNombre").value.trim(),
    cliente_telefono: $("invClienteTel").value.trim(),
    vehiculo: $("invVehiculo").value.trim(),
    placa: $("invPlaca").value.trim().toUpperCase(),
    millaje: $("invMillaje").value.trim(),
    vin: $("invVin").value.trim().toUpperCase(),
    shopFee, applyTax, lines, subtotal, tax, total,
    costo_repuestos: parseFloat($("invCostoInterno").value) || 0
  };
}

function recalcularTotalesFactura() {
  const d = calcularDatosFacturaActual();
  $("invTotalsBox").innerHTML = `<div class="inv-totals-line"><span>Subtotal:</span><b>${formatUsd(d.subtotal)}</b></div><div class="inv-totals-line"><span>FL Sales Tax (${d.applyTax ? "6.5%" : "0%"}):</span><b>${formatUsd(d.tax)}</b></div><div class="inv-totals-grand"><span>TOTAL USD:</span><span>${formatUsd(d.total)}</span></div>`;
}

function buildInvoicePrintHtml(d) {
  const rowsHtml = d.lines.map(l => `<tr><td style="padding:8px;border-bottom:1px solid #ddd;">${esc(l.desc)} <small style="color:#666;">(${l.type === "part" ? "Part" : "Labor"})</small></td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:center;">${l.qty}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right;">${formatUsd(l.unit)}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right;">${formatUsd(l.total)}</td></tr>`).join("");
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${esc(d.factura_id)}</title></head><body style="font-family:Arial,sans-serif;color:#141417;padding:24px;max-width:780px;margin:auto;">
    <div style="background:#141417;color:#fff;padding:18px;border-radius:10px;display:flex;justify-content:space-between;align-items:flex-start;">
      <div><h2 style="margin:0;color:#F26522;">AKAD Mobile Mechanics Car LLC</h2><div style="font-size:12px;margin-top:4px;">549 N Goldenrod Rd Ste 5, Orlando, FL 32807-8219<br>+1 321-914-6552 · ${esc(akadEmailConfig)}</div></div>
      <div style="text-align:right;font-size:12px;"><b>INVOICE #${esc(d.factura_id)}</b><br>Date: ${esc(d.fecha)}<br>FL Tax Cert #: 58-8020199366-3</div>
    </div>
    <div style="margin:16px 0;font-size:13px;display:flex;justify-content:space-between;gap:12px;">
      <div><b>Bill To:</b><br>${esc(d.cliente_nombre)}<br>${esc(d.cliente_telefono)}</div>
      <div style="text-align:right;"><b>Vehicle:</b> ${esc(d.vehiculo || "—")}<br><b>Plate:</b> ${esc(d.placa || "—")} ${d.millaje ? `· <b>Odometer:</b> ${esc(d.millaje)}` : ""}${d.vin ? `<br><b>VIN:</b> ${esc(d.vin)}` : ""}</div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:12px;"><thead><tr style="background:#f4f0ea;"><th style="padding:8px;text-align:left;">Description</th><th style="padding:8px;">Qty</th><th style="padding:8px;text-align:right;">Unit</th><th style="padding:8px;text-align:right;">Total</th></tr></thead><tbody>${rowsHtml}${d.shopFee > 0 ? `<tr><td colspan="3" style="padding:8px;text-align:right;">Shop Supplies / Waste Disposal Fee:</td><td style="padding:8px;text-align:right;">${formatUsd(d.shopFee)}</td></tr>` : ""}</tbody></table>
    <div style="margin-top:16px;text-align:right;font-size:14px;"><div>Subtotal: <b>${formatUsd(d.subtotal)}</b></div><div>FL Sales Tax (${d.applyTax ? "6.5%" : "0%"}): <b>${formatUsd(d.tax)}</b></div><div style="font-size:18px;margin-top:6px;">TOTAL: <b>${formatUsd(d.total)}</b></div></div>
    <p style="margin-top:26px;font-size:11px;color:#666;border-top:1px solid #ddd;padding-top:10px;">Thank you for trusting AKAD Mobile Mechanics Car Repair & Maintenance LLC.</p>
  </body></html>`;
}

async function guardarFacturaEnOrden() {
  const btn = $("btnGuardarFacturaOrden"); btn.disabled = true;
  const d = calcularDatosFacturaActual();
  try {
    const res = await postApi({
      action: "saveFacturaDrive", pin: currentAdminPin,
      factura_id: d.factura_id, orden_id: d.orden_id, fecha: d.fecha,
      cliente_nombre: d.cliente_nombre, cliente_telefono: d.cliente_telefono,
      vehiculo: d.vehiculo, placa: d.placa, subtotal: d.subtotal, tax: d.tax, total: d.total,
      costo_repuestos: d.costo_repuestos, factura_json: JSON.stringify(d), html_factura: buildInvoicePrintHtml(d)
    }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error al guardar factura.");
    showToast(`Factura ${d.factura_id} guardada en Google Drive.`, "success");
    cerrarModalFactura();
    await cargarPanelTaller();
  } catch (err) { showToast(formatGasActionError(err, "Error al guardar factura."), "error"); }
  finally { btn.disabled = false; }
}

function imprimirFacturaPDF() {
  const w = window.open("", "_blank");
  if (!w) return showToast("Habilita ventanas emergentes para imprimir.", "error");
  w.document.write(buildInvoicePrintHtml(calcularDatosFacturaActual()));
  w.document.close();
  w.focus();
  setTimeout(() => w.print(), 250);
}

function renderTablaFacturasAdmin() {
  const body = $("adminFacturasBody"); if (!body) return;
  const q = ($("filtroFacturasTexto")?.value || "").trim().toLowerCase();
  const fDate = ($("filtroFacturasFecha")?.value || "").trim();
  const rows = facturasAdmin.filter(f => (!fDate || f.fecha === fDate) && (!q || `${f.factura_id} ${f.orden_id} ${f.cliente_nombre} ${f.placa}`.toLowerCase().includes(q)));
  if (!rows.length) { body.innerHTML = `<tr><td colspan="5" style="color:var(--muted);">No hay facturas registradas.</td></tr>`; return; }
  body.innerHTML = rows.map(f => `<tr>
    <td><b>${esc(f.factura_id)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(f.fecha)} ${f.orden_id ? `· ${esc(f.orden_id)}` : ""}</div></td>
    <td><b>${esc(f.cliente_nombre)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(f.vehiculo)} ${esc(f.placa)}</div></td>
    <td>${formatUsd(f.subtotal)}<div style="font-size:11px;color:var(--muted);">Tax: ${formatUsd(f.tax)}</div></td>
    <td><b>${formatUsd(f.total)}</b></td>
    <td>${f.drive_url ? `<a class="btn btn-dark btn-sm" href="${esc(f.drive_url)}" target="_blank" rel="noopener noreferrer">📄 Ver PDF</a>` : "—"}</td>
  </tr>`).join("");
}

// ==================== LOTES / INVENTARIO ====================
async function guardarLoteInventarioAdmin(ev) {
  ev.preventDefault();
  const btn = $("btnGuardarLote"); btn.disabled = true;
  setStatus("loteStatusMsg", "Guardando lote...");
  try {
    const res = await postApi({
      action: "saveInventarioLote", pin: currentAdminPin,
      fecha: $("loteFecha").value, producto: $("loteProducto").value.trim(),
      lote_ref: $("loteRef").value.trim(), cantidad: $("loteCantidad").value,
      costo_total: $("loteCostoTotal").value, proveedor: $("loteProveedor").value.trim(),
      metodo_pago: $("loteMetodoPago").value, notas: $("loteNotas").value.trim(), registrar_gasto: true
    }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error al guardar lote.");
    $("formAdminLote").reset();
    $("loteFecha").value = formatIsoDate(new Date());
    inventarioAdmin = res.inventario || []; gastosAdmin = res.gastos || [];
    renderTablaLotesAdmin();
    setStatus("loteStatusMsg", "Lote registrado y cargado al balance.");
    showToast("Lote registrado.", "success");
  } catch (err) { setStatus("loteStatusMsg", err.message || "Error.", true); }
  finally { btn.disabled = false; }
}

async function eliminarLoteAdmin(id) {
  if (!(await openConfirmModal("Eliminar lote", `¿Eliminar el lote ${id} y su gasto asociado?`, "Sí, eliminar"))) return;
  try {
    const res = await postApi({ action: "deleteInventarioLote", pin: currentAdminPin, id }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error");
    inventarioAdmin = res.inventario || []; gastosAdmin = res.gastos || [];
    renderTablaLotesAdmin();
    showToast("Lote eliminado.", "success");
  } catch (err) { showToast(err.message || "Error", "error"); }
}

function renderTablaLotesAdmin() {
  const body = $("adminLotesBody"); if (!body) return;
  const q = ($("filtroLotesAdmin")?.value || "").trim().toLowerCase();
  const rows = inventarioAdmin.filter(l => !q || `${l.producto} ${l.lote_ref} ${l.proveedor} ${l.fecha}`.toLowerCase().includes(q));
  if (!rows.length) { body.innerHTML = `<tr><td colspan="5" style="color:var(--muted);">No hay lotes registrados.</td></tr>`; return; }
  body.innerHTML = rows.map(l => `<tr>
    <td><b>${esc(l.fecha)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(l.lote_ref || l.id)}</div></td>
    <td><b>${esc(l.producto)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(l.proveedor || "—")} ${l.notas ? `· ${esc(l.notas)}` : ""}</div></td>
    <td>${l.cantidad} u. · ${formatUsd(l.costo_unitario)}/u</td>
    <td><b>${formatUsd(l.costo_total)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(l.metodo_pago)}</div></td>
    <td><button type="button" class="btn btn-danger btn-sm" onclick="eliminarLoteAdmin('${esc(l.id)}')">✕</button></td>
  </tr>`).join("");
}

// ==================== FINANZAS, GASTOS Y CRUCES ====================
function seleccionarHoyFinanzas() {
  if ($("finFechaFiltro")) $("finFechaFiltro").value = formatIsoDate(new Date());
  renderFinanzasPanel();
}

function inFinPeriod(isoDate, period, refIso) {
  if (period === "all") return true;
  if (!isoDate) return false;
  if (period === "day") return isoDate === refIso;
  if (period === "month") return isoDate.slice(0, 7) === refIso.slice(0, 7);
  if (period === "week") {
    const d1 = new Date(isoDate + "T00:00:00"), d2 = new Date(refIso + "T00:00:00");
    const diff = (d2 - d1) / 86400000;
    return diff >= 0 && diff <= 6;
  }
  return true;
}

async function renderFinanzasPanel() {
  if (currentAdminRole !== "master") return;
  const period = $("finPeriodoFiltro")?.value || "month";
  const refDate = $("finFechaFiltro")?.value || formatIsoDate(new Date());

  const paidOrders = ordenesAdmin.filter(o => o.pagado && inFinPeriod(o.fecha_cobro || String(o.fecha_registro || "").slice(0, 10), period, refDate));
  const fGastos = gastosAdmin.filter(g => inFinPeriod(g.fecha, period, refDate));
  const fCruces = crucesAdmin.filter(c => inFinPeriod(c.fecha, period, refDate));

  let ingresosBrutos = 0, totalTax = 0, totalRepuestos = 0, totalGastos = 0;
  const cuentas = { POS: { in: 0, out: 0, xfer: 0 }, PayPal: { in: 0, out: 0, xfer: 0 }, "Cash App": { in: 0, out: 0, xfer: 0 }, Cash: { in: 0, out: 0, xfer: 0 } };
  const extrasByCat = {}, srvStats = {};

  paidOrders.forEach(o => {
    const base = parseMoneyAmount(o.precio_final), extra = parseMoneyAmount(o.monto_extra), tax = parseMoneyAmount(o.tax_cobrado), rep = parseMoneyAmount(o.costo_repuestos);
    const total = base + extra + tax;
    ingresosBrutos += total; totalTax += tax; totalRepuestos += rep;

    if (extra > 0) {
      const cat = o.categoria_extra || "Otro Extra";
      extrasByCat[cat] = extrasByCat[cat] || { count: 0, total: 0 };
      extrasByCat[cat].count += 1; extrasByCat[cat].total += extra;
    }

    let usedMixto = false;
    if (o.pago_desglose_json) {
      try {
        const d = JSON.parse(o.pago_desglose_json);
        Object.keys(cuentas).forEach(k => { if (Number(d[k]) > 0) { cuentas[k].in += Number(d[k]); usedMixto = true; } });
      } catch (_) {}
    }
    if (!usedMixto) {
      const m = cuentas[o.metodo_pago] ? o.metodo_pago : "POS";
      cuentas[m].in += total;
    }

    const srvName = (String(o.servicios || "General").split(",")[0] || "General").trim().slice(0, 26);
    srvStats[srvName] = srvStats[srvName] || { count: 0, rev: 0, cost: 0, mins: 0, minCount: 0 };
    srvStats[srvName].count += 1; srvStats[srvName].rev += (base + extra); srvStats[srvName].cost += rep;
    const mins = parseFloat(o.minutos_trabajo);
    if (mins > 0) { srvStats[srvName].mins += mins; srvStats[srvName].minCount += 1; }
  });

  fGastos.forEach(g => {
    totalGastos += g.monto;
    const m = cuentas[g.metodo_pago] ? g.metodo_pago : "Cash";
    cuentas[m].out += g.monto;
  });

  fCruces.forEach(c => {
    if (cuentas[c.origen]) cuentas[c.origen].xfer -= c.monto;
    if (cuentas[c.destino]) cuentas[c.destino].xfer += c.monto;
  });

  const utilidadNeta = ingresosBrutos - totalTax - totalRepuestos - totalGastos;
  $("finKpiGrid").innerHTML = `
    <div class="finance-kpi-card highlight"><div class="finance-kpi-label">Ingresos Cobrados</div><div class="finance-kpi-val">${formatUsd(ingresosBrutos)}</div><div class="finance-kpi-sub">${paidOrders.length} orden(es) cobradas</div></div>
    <div class="finance-kpi-card"><div class="finance-kpi-label">Gastos + Repuestos</div><div class="finance-kpi-val">${formatUsd(totalGastos + totalRepuestos)}</div><div class="finance-kpi-sub">Operativos: ${formatUsd(totalGastos)}</div></div>
    <div class="finance-kpi-card"><div class="finance-kpi-label">FL Sales Tax (6.5%)</div><div class="finance-kpi-val">${formatUsd(totalTax)}</div><div class="finance-kpi-sub">Impuesto recaudado</div></div>
    <div class="finance-kpi-card highlight"><div class="finance-kpi-label">Utilidad Neta Est.</div><div class="finance-kpi-val" style="color:${utilidadNeta >= 0 ? "#15803D" : "#B91C1C"};">${formatUsd(utilidadNeta)}</div><div class="finance-kpi-sub">Después de gastos y tax</div></div>`;

  const extrasRows = Object.entries(extrasByCat);
  $("finExtrasCatBody").innerHTML = extrasRows.length ? extrasRows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.count}</td><td><b>${formatUsd(v.total)}</b></td></tr>`).join("") : `<tr><td colspan="3" style="color:var(--muted);">Sin extras en el periodo.</td></tr>`;

  $("finCuentasBody").innerHTML = Object.entries(cuentas).map(([k, c]) => `<tr><td><b>${esc(k)}</b></td><td>${formatUsd(c.in)}</td><td>${formatUsd(c.out)}</td><td>${formatUsd(c.xfer)}</td><td><b>${formatUsd(c.in - c.out + c.xfer)}</b></td></tr>`).join("");

  $("finGastosBody").innerHTML = fGastos.length ? fGastos.map(g => `<tr><td><b>${esc(g.concepto)}</b><div style="font-size:11px;color:var(--muted);">${esc(g.fecha)} · ${esc(g.categoria)}</div></td><td>${esc(g.metodo_pago)}</td><td><b>${formatUsd(g.monto)}</b></td><td><button type="button" class="btn btn-danger btn-sm" onclick="eliminarGastoAdmin('${esc(g.id)}')">✕</button></td></tr>`).join("") : `<tr><td colspan="4" style="color:var(--muted);">Sin gastos en el periodo.</td></tr>`;

  $("finCrucesBody").innerHTML = fCruces.length ? fCruces.map(c => `<tr><td><b>${esc(c.origen)} → ${esc(c.destino)}</b><div style="font-size:11px;color:var(--muted);">${esc(c.fecha)} ${c.nota ? `· ${esc(c.nota)}` : ""}</div></td><td><b>${formatUsd(c.monto)}</b></td><td><button type="button" class="btn btn-danger btn-sm" onclick="eliminarCruceAdmin('${esc(c.id)}')">✕</button></td></tr>`).join("") : `<tr><td colspan="3" style="color:var(--muted);">Sin cruces en el periodo.</td></tr>`;

  try {
    await loadChartJs();
    const topEntries = Object.entries(srvStats).sort((a, b) => b[1].rev - a[1].rev).slice(0, 6);
    const labels = topEntries.map(([k]) => k);
    const drawChart = (id, cfg) => {
      if (chartInstances[id]) chartInstances[id].destroy();
      const ctx = $(id)?.getContext("2d");
      if (ctx) chartInstances[id] = new Chart(ctx, cfg);
    };
    drawChart("chartServiciosTop", { type: "bar", data: { labels, datasets: [{ label: "Ventas ($)", data: topEntries.map(([, v]) => v.rev), backgroundColor: "#F26522" }] }, options: { responsive: true, maintainAspectRatio: false } });
    drawChart("chartRentabilidadSrv", { type: "bar", data: { labels, datasets: [{ label: "Neto ($)", data: topEntries.map(([, v]) => v.rev - v.cost), backgroundColor: "#16A34A" }, { label: "Costo ($)", data: topEntries.map(([, v]) => v.cost), backgroundColor: "#94A3B8" }] }, options: { responsive: true, maintainAspectRatio: false } });
    drawChart("chartTiemposSrv", { type: "bar", data: { labels, datasets: [{ label: "Min promedio", data: topEntries.map(([, v]) => v.minCount ? Math.round(v.mins / v.minCount) : 0), backgroundColor: "#2563EB" }] }, options: { responsive: true, maintainAspectRatio: false } });
    drawChart("chartMetodosPago", { type: "doughnut", data: { labels: Object.keys(cuentas), datasets: [{ data: Object.values(cuentas).map(c => c.in), backgroundColor: ["#F26522", "#2563EB", "#16A34A", "#F59E0B"] }] }, options: { responsive: true, maintainAspectRatio: false } });
  } catch (_) {}
}

async function guardarGastoAdmin(ev) {
  ev.preventDefault();
  const btn = $("btnGuardarGasto"); btn.disabled = true;
  try {
    const res = await postApi({ action: "saveGasto", pin: currentAdminPin, fecha: $("gastoFecha").value, monto: $("gastoMonto").value, categoria: $("gastoCategoria").value, metodo_pago: $("gastoMetodo").value, concepto: $("gastoConcepto").value.trim() }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error");
    $("formAdminGasto").reset(); $("gastoFecha").value = formatIsoDate(new Date());
    gastosAdmin = res.gastos || []; renderFinanzasPanel();
    showToast("Gasto registrado.", "success");
  } catch (err) { setStatus("gastoStatusMsg", err.message || "Error", true); }
  finally { btn.disabled = false; }
}

async function eliminarGastoAdmin(id) {
  if (!(await openConfirmModal("Eliminar gasto", "¿Eliminar este gasto operativo?", "Sí, eliminar"))) return;
  try {
    const res = await postApi({ action: "deleteGasto", pin: currentAdminPin, id }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error");
    gastosAdmin = res.gastos || []; renderFinanzasPanel();
  } catch (err) { showToast(err.message || "Error", "error"); }
}

async function guardarCruceAdmin(ev) {
  ev.preventDefault();
  const btn = $("btnGuardarCruce"); btn.disabled = true;
  try {
    const res = await postApi({ action: "saveCruceCaja", pin: currentAdminPin, fecha: $("cruceFecha").value, monto: $("cruceMonto").value, origen: $("cruceOrigen").value, destino: $("cruceDestino").value, nota: $("cruceNota").value.trim() }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error");
    $("formAdminCruce").reset(); $("cruceFecha").value = formatIsoDate(new Date());
    crucesAdmin = res.cruces || []; renderFinanzasPanel();
    showToast("Cruce de caja registrado.", "success");
  } catch (err) { setStatus("cruceStatusMsg", err.message || "Error", true); }
  finally { btn.disabled = false; }
}

async function eliminarCruceAdmin(id) {
  if (!(await openConfirmModal("Eliminar cruce", "¿Eliminar este movimiento?", "Sí, eliminar"))) return;
  try {
    const res = await postApi({ action: "deleteCruceCaja", pin: currentAdminPin, id }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error");
    crucesAdmin = res.cruces || []; renderFinanzasPanel();
  } catch (err) { showToast(err.message || "Error", "error"); }
}

// ==================== CLUB FIDELIDAD ACEITE ====================
function renderTablaClientesAdmin() {
  const body = $("adminClientesBody"); if (!body) return;
  const q = ($("filtroClientesAdmin")?.value || "").trim().toLowerCase();
  const rows = clientesAdmin.filter(c => !q || `${c.nombre} ${c.telefono} ${c.placa} ${c.id}`.toLowerCase().includes(q));
  if (!rows.length) { body.innerHTML = `<tr><td colspan="4" style="color:var(--muted);">No hay clientes registrados.</td></tr>`; return; }

  body.innerHTML = rows.map(c => {
    const waInfo = buildGiftCardWhatsappInfo(c);
    const stamps = [1, 2, 3, 4, 5, 6].map(n => `<button type="button" class="stamp-check-btn ${n === 6 ? "free-btn" : ""} ${n <= c.sellos_aceite ? "checked" : ""}" onclick="setSellosClienteAdmin('${esc(c.id)}',${n === c.sellos_aceite ? n - 1 : n})">${n === 6 ? "🎁" : n}</button>`).join("");
    return `<tr>
      <td><b>${esc(c.nombre)}</b><div style="font-size:11.5px;color:var(--muted);">ID: <b>${esc(c.id)}</b> · ${esc(c.telefono || "Sin tel")} ${c.placa ? `· ${esc(c.placa)}` : ""}</div></td>
      <td><label class="check-pill-label"><input type="checkbox" ${c.en_fidelidad_aceite ? "checked" : ""} onchange="toggleFidelidadClienteAdmin('${esc(c.id)}',this.checked)" /><span>${c.en_fidelidad_aceite ? "Activo" : "Inactivo"}</span></label><div style="font-size:11px;color:var(--muted);margin-top:3px;">Canjes: ${c.canjes_gratis || 0}</div></td>
      <td><div class="admin-stamp-bar">${stamps}</div>${c.sellos_aceite >= 5 ? `<button type="button" class="btn btn-soft btn-sm" style="margin-top:5px;" onclick="resetCicloClienteAdmin('${esc(c.id)}')">🔄 Canjear y reiniciar</button>` : ""}</td>
      <td><div class="action-btns">
        <button type="button" class="btn btn-primary btn-sm" onclick="descargarTarjetaClienteAdmin('${esc(c.id)}')">JPG</button>
        <a class="btn btn-wa-mini" style="margin-top:0;" href="${esc(waInfo.waHref)}" target="_blank" rel="noopener noreferrer">💬</a>
        <button type="button" class="btn btn-soft btn-sm" onclick="editarClienteAdmin('${esc(c.id)}')">✏️</button>
        <button type="button" class="btn btn-danger btn-sm" onclick="borrarClienteAdmin('${esc(c.id)}')">✕</button>
      </div></td>
    </tr>`;
  }).join("");
}

async function guardarClienteAdmin(ev) {
  ev.preventDefault();
  const btn = $("btnGuardarCliAdmin"); btn.disabled = true;
  try {
    const res = await postApi({
      action: "saveClienteFidelidad", pin: currentAdminPin,
      id: $("admCliId").value.trim(), nombre: $("admCliNombre").value.trim(),
      telefono: $("admCliTel").value.trim(), vehiculo: $("admCliVehiculo").value.trim(),
      placa: $("admCliPlaca").value.trim().toUpperCase(),
      sellos_aceite: $("admCliSellos").value, en_fidelidad_aceite: $("admCliFidelidad").checked
    }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error");
    limpiarFormClienteAdmin();
    await cargarPanelTaller();
    showToast("Cliente guardado.", "success");
  } catch (err) { setStatus("admCliStatusMsg", err.message || "Error", true); }
  finally { btn.disabled = false; }
}

function editarClienteAdmin(id) {
  const c = clientesAdmin.find(x => x.id === id); if (!c) return;
  $("admCliId").value = c.id; $("admCliNombre").value = c.nombre; $("admCliTel").value = c.telefono || "";
  $("admCliVehiculo").value = c.vehiculo || ""; $("admCliPlaca").value = c.placa || "";
  $("admCliSellos").value = c.sellos_aceite || 0; $("admCliFidelidad").checked = Boolean(c.en_fidelidad_aceite);
  $("btnCancelarCliAdmin").style.display = "inline-flex";
}

function limpiarFormClienteAdmin() {
  $("formAdminCliente")?.reset(); $("admCliId").value = ""; $("admCliFidelidad").checked = true;
  if ($("btnCancelarCliAdmin")) $("btnCancelarCliAdmin").style.display = "none";
}

async function setSellosClienteAdmin(id, sellos) {
  const c = clientesAdmin.find(x => x.id === id); if (!c) return;
  try {
    const res = await postApi({ action: "saveClienteFidelidad", pin: currentAdminPin, id: c.id, nombre: c.nombre, telefono: c.telefono, placa: c.placa, vehiculo: c.vehiculo, en_fidelidad_aceite: true, sellos_aceite: sellos }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error");
    await cargarPanelTaller();
  } catch (err) { showToast(err.message || "Error", "error"); }
}

async function toggleFidelidadClienteAdmin(id, activo) {
  const c = clientesAdmin.find(x => x.id === id); if (!c) return;
  try {
    await postApi({ action: "saveClienteFidelidad", pin: currentAdminPin, id: c.id, nombre: c.nombre, telefono: c.telefono, placa: c.placa, vehiculo: c.vehiculo, en_fidelidad_aceite: activo, sellos_aceite: c.sellos_aceite }, { allowGetFallback: true });
    await cargarPanelTaller();
  } catch (err) { showToast(err.message || "Error", "error"); }
}

async function resetCicloClienteAdmin(id) {
  if (!(await openConfirmModal("Canjear 6° cambio gratis", "¿Registrar canje gratis y reiniciar los sellos a 0?", "Sí, canjear"))) return;
  try {
    await postApi({ action: "resetCicloFidelidad", pin: currentAdminPin, id, sumar_canje: true }, { allowGetFallback: true });
    await cargarPanelTaller();
    showToast("Ciclo reiniciado.", "success");
  } catch (err) { showToast(err.message || "Error", "error"); }
}

async function borrarClienteAdmin(id) {
  if (!(await openConfirmModal("Eliminar cliente", `¿Eliminar al cliente ${id} del club de fidelidad?`, "Sí, eliminar"))) return;
  try {
    await postApi({ action: "deleteCliente", pin: currentAdminPin, id }, { allowGetFallback: true });
    await cargarPanelTaller();
    showToast("Cliente eliminado.", "success");
  } catch (err) { showToast(err.message || "Error", "error"); }
}

function descargarTarjetaClienteAdmin(id) {
  const c = clientesAdmin.find(x => x.id === id);
  if (c) generarTarjetaFidelidadJPG(c);
}

// ==================== CONFIGURACIÓN Y SERVICIOS / FOTOS HD WEBP ====================
async function guardarPinesAdmin() {
  const staff = ($("cfgPinStaff")?.value || "").trim(), master = ($("cfgPinMaster")?.value || "").trim();
  if (!staff && !master) return setStatus("pinConfigStatusMsg", "Escribe al menos un PIN nuevo.", true);
  setStatus("pinConfigStatusMsg", "Guardando en bóveda...");
  try {
    if (staff) await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "admin_pin_staff", valor: staff }, { allowGetFallback: false });
    if (master) {
      await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "admin_pin_master", valor: master }, { allowGetFallback: false });
      currentAdminPin = master;
    }
    $("cfgPinStaff").value = ""; $("cfgPinMaster").value = "";
    setStatus("pinConfigStatusMsg", "PIN(s) actualizados en la bóveda.");
    showToast("PINs actualizados.", "success");
  } catch (err) { setStatus("pinConfigStatusMsg", err.message || "Error", true); }
}

async function guardarCorreoAkad() {
  const email = ($("akadEmailInput")?.value || "").trim(); if (!email) return;
  setStatus("emailStatusMsg", "Guardando...");
  try {
    const res = await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "akad_email", valor: email }, { allowGetFallback: true });
    if (!res?.ok) throw new Error(res?.error || "Error");
    akadEmailConfig = email; renderCorreoAkad();
    setStatus("emailStatusMsg", "Correo actualizado.");
  } catch (err) { setStatus("emailStatusMsg", err.message || "Error", true); }
}

function exportarCanvasOptimizado(canvas, quality = 0.84) {
  for (const mime of ["image/webp", "image/jpeg"]) {
    try {
      const dataUrl = canvas.toDataURL(mime, quality);
      if (dataUrl.startsWith("data:" + mime)) return dataUrl;
    } catch (_) {}
  }
  return canvas.toDataURL("image/jpeg", quality);
}

function comprimirImagenFile(file, maxSide = 1200, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Formato de imagen no soportado."));
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxSide || h > maxSide) {
          const ratio = Math.min(maxSide / w, maxSide / h);
          w = Math.round(w * ratio); h = Math.round(h * ratio);
        }
        const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(exportarCanvasOptimizado(c, quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function subirLogoAdmin(ev) {
  const file = ev.target?.files?.[0]; if (!file) return;
  setStatus("logoStatusMsg", "Optimizando y subiendo logo a Drive...");
  try {
    const dataUrl = await comprimirImagenFile(file, 480, 0.88);
    const res = await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "akad_logo", valor: dataUrl }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error");
    akadLogoConfig = res.valor || dataUrl; applySavedLogo(akadLogoConfig);
    setStatus("logoStatusMsg", "Logo actualizado en Drive.");
  } catch (err) { setStatus("logoStatusMsg", err.message || "Error", true); }
}

async function resetearLogoAdmin() {
  try {
    await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "akad_logo", valor: "" }, { allowGetFallback: true });
    akadLogoConfig = ""; applySavedLogo(""); setStatus("logoStatusMsg", "Logo restaurado.");
  } catch (err) { setStatus("logoStatusMsg", err.message || "Error", true); }
}

async function subirLoyaltyLogoAdmin(ev) {
  const file = ev.target?.files?.[0]; if (!file) return;
  setStatus("loyaltyLogoStatusMsg", "Subiendo logo a Drive...");
  try {
    const dataUrl = await comprimirImagenFile(file, 420, 0.88);
    const res = await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "akad_loyalty_logo", valor: dataUrl }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error");
    akadLoyaltyLogoConfig = res.valor || dataUrl; preloadLoyaltyLogoIfNeeded(); applyTranslations();
    setStatus("loyaltyLogoStatusMsg", "Logo de fidelidad actualizado.");
  } catch (err) { setStatus("loyaltyLogoStatusMsg", err.message || "Error", true); }
}

async function resetearLoyaltyLogoAdmin() {
  try {
    await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "akad_loyalty_logo", valor: "" }, { allowGetFallback: true });
    akadLoyaltyLogoConfig = ""; preloadLoyaltyLogoIfNeeded(); applyTranslations();
    setStatus("loyaltyLogoStatusMsg", "Logo restaurado.");
  } catch (err) { setStatus("loyaltyLogoStatusMsg", err.message || "Error", true); }
}

function actualizarVistaPreviaPortada(src, pos) {
  const wrap = $("srvCoverPreviewWrap"), img = $("srvCoverPreviewImg");
  if (!wrap || !img) return;
  if (!src) { wrap.classList.remove("visible"); img.removeAttribute("src"); return; }
  const parts = String(pos || "50% 50%").split(/\s+/);
  const x = Math.max(0, Math.min(100, parseInt(parts[0], 10) || 50));
  const y = Math.max(0, Math.min(100, parseInt(parts[1], 10) || 50));
  $("srvCropX").value = x; $("srvCropY").value = y;
  $("cropXVal").textContent = x + "%"; $("cropYVal").textContent = y + "%";
  $("srvImagePos").value = `${x}% ${y}%`;
  img.style.objectPosition = `${x}% ${y}%`;
  img.src = imgUrl(src, 480);
  wrap.classList.add("visible");
}

function actualizarEncuadreDesdeSliders() {
  const x = $("srvCropX").value, y = $("srvCropY").value;
  $("cropXVal").textContent = x + "%"; $("cropYVal").textContent = y + "%";
  $("srvImagePos").value = `${x}% ${y}%`;
  if ($("srvCoverPreviewImg")) $("srvCoverPreviewImg").style.objectPosition = `${x}% ${y}%`;
}

function initCropDrag() {
  const stage = $("srvCropStage");
  if (!stage || stage.dataset.dragInit) return;
  stage.dataset.dragInit = "1";
  let dragging = false, startX = 0, startY = 0, initX = 50, initY = 50;
  stage.addEventListener("pointerdown", e => {
    dragging = true; startX = e.clientX; startY = e.clientY;
    initX = parseInt($("srvCropX").value, 10) || 50; initY = parseInt($("srvCropY").value, 10) || 50;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", e => {
    if (!dragging) return;
    $("srvCropX").value = Math.max(0, Math.min(100, Math.round(initX - (e.clientX - startX) * 0.6)));
    $("srvCropY").value = Math.max(0, Math.min(100, Math.round(initY - (e.clientY - startY) * 0.6)));
    actualizarEncuadreDesdeSliders();
  });
  const stop = () => { dragging = false; };
  stage.addEventListener("pointerup", stop); stage.addEventListener("pointercancel", stop);
}

async function subirFotoServicioAdmin(ev) {
  const file = ev.target?.files?.[0]; if (!file) return;
  setStatus("srvAdminStatusMsg", "Comprimiendo foto HD a WebP...");
  try {
    const dataUrl = await comprimirImagenFile(file, 1280, 0.84);
    $("srvImageData").value = dataUrl; $("srvImageUrl").value = "";
    actualizarVistaPreviaPortada(dataUrl, $("srvImagePos").value || "50% 50%");
    setStatus("srvAdminStatusMsg", "Foto lista en WebP. Haz clic en Guardar Servicio para subirla a Drive.");
  } catch (err) { setStatus("srvAdminStatusMsg", err.message || "Error al procesar foto.", true); }
}

function onSrvImageUrlChange() {
  const url = ($("srvImageUrl")?.value || "").trim();
  if (url) { $("srvImageData").value = ""; actualizarVistaPreviaPortada(url, $("srvImagePos").value || "50% 50%"); }
}

function quitarFotoPortadaAdmin() {
  $("srvImageData").value = ""; $("srvImageUrl").value = ""; $("srvImageFile").value = "";
  actualizarVistaPreviaPortada("", "50% 50%");
}

function renderAdminServicesList() {
  const list = $("adminServicesList"); if (!list) return;
  list.innerHTML = servicesCatalog.map(s => `
    <div class="srv-admin-row">
      <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:220px;">
        <img class="srv-admin-thumb" src="${esc(imgUrl(getServicePhotosList(s)[0], 160))}" alt="${esc(s.esTitle)}" style="object-position:${esc(s.imagePos || "50% 50%")};" loading="lazy" />
        <div>
          <b>${esc(s.emoji)} ${esc(s.esTitle)}</b> <span style="color:var(--muted);">/ ${esc(s.enTitle)}</span>
          <div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${typeof s.price === "number" ? `$${s.price}` : "Precio variado"} · ${s.mobileDelivery ? "A domicilio" : "En local"}</div>
        </div>
      </div>
      <div class="action-btns">
        <button type="button" class="btn btn-soft btn-sm" onclick="editarServicioAdmin('${esc(s.id)}')">📷 Foto / Editar</button>
        <button type="button" class="btn btn-danger btn-sm" onclick="eliminarServicioAdmin('${esc(s.id)}')">Eliminar</button>
      </div>
    </div>`).join("");
}

function editarServicioAdmin(id) {
  const s = servicesCatalog.find(x => x.id === id); if (!s) return;
  $("srvEditId").value = s.id; $("srvEmoji").value = s.emoji || "🔧";
  $("srvPrice").value = typeof s.price === "number" ? s.price : "";
  $("srvEnTitle").value = s.enTitle || ""; $("srvEsTitle").value = s.esTitle || "";
  $("srvEnDesc").value = s.enDesc || ""; $("srvEsDesc").value = s.esDesc || "";
  $("srvMobileDelivery").checked = Boolean(s.mobileDelivery);
  $("srvImagePos").value = s.imagePos || "50% 50%";
  const img = String(s.image || "").trim();
  if (img.startsWith("data:")) { $("srvImageData").value = img; $("srvImageUrl").value = ""; }
  else { $("srvImageData").value = ""; $("srvImageUrl").value = img; }
  actualizarVistaPreviaPortada(img, s.imagePos || "50% 50%");
  $("srvFormHeading").textContent = `Editando Servicio: ${s.esTitle}`;
  $("btnGuardarServicio").textContent = "Guardar Cambios del Servicio";
  $("btnCancelarEdicionSrv").style.display = "inline-flex";
  $("adminServiciosBox").scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelarEdicionServicio() {
  $("formServicioAdmin")?.reset(); $("srvEditId").value = ""; $("srvImageData").value = ""; $("srvImagePos").value = "50% 50%";
  actualizarVistaPreviaPortada("", "50% 50%");
  $("srvFormHeading").textContent = "Crear o Editar Servicio / Foto HD en Catálogo";
  $("btnGuardarServicio").textContent = "+ Crear Servicio";
  $("btnCancelarEdicionSrv").style.display = "none";
}

async function guardarServicioAdmin(ev) {
  ev.preventDefault();
  const btn = $("btnGuardarServicio"); btn.disabled = true;
  setStatus("srvAdminStatusMsg", "Guardando servicio y subiendo foto a Drive...");
  const priceRaw = ($("srvPrice").value || "").trim();
  const imgFinal = $("srvImageData").value || ($("srvImageUrl").value || "").trim();
  try {
    const res = await postApi({
      action: "saveServicio", pin: currentAdminPin,
      id: $("srvEditId").value.trim(), emoji: $("srvEmoji").value.trim() || "🔧",
      price: priceRaw, badgeType: priceRaw !== "" ? "price" : ($("srvEditId").value === "oil_loyalty" ? "loyalty" : "service"),
      mobileDelivery: $("srvMobileDelivery").checked, image: imgFinal, imagePos: $("srvImagePos").value || "50% 50%",
      enTitle: $("srvEnTitle").value.trim(), esTitle: $("srvEsTitle").value.trim(),
      enDesc: $("srvEnDesc").value.trim(), esDesc: $("srvEsDesc").value.trim()
    }, { allowGetFallback: false });
    if (!res?.ok) throw new Error(res?.error || "Error al guardar servicio.");
    cancelarEdicionServicio();
    await cargarPanelTaller();
    await sincronizarBootstrapNube(true);
    setStatus("srvAdminStatusMsg", "Servicio guardado y enlazado con Drive.");
    showToast("Servicio guardado.", "success");
  } catch (err) { setStatus("srvAdminStatusMsg", err.message || "Error al guardar.", true); }
  finally { btn.disabled = false; }
}

async function eliminarServicioAdmin(id) {
  if (!(await openConfirmModal("Eliminar servicio", "¿Seguro que deseas eliminar este servicio del catálogo?", "Sí, eliminar"))) return;
  try {
    await postApi({ action: "deleteServicio", pin: currentAdminPin, id }, { allowGetFallback: true });
    await cargarPanelTaller(); await sincronizarBootstrapNube(true);
    showToast("Servicio eliminado.", "success");
  } catch (err) { showToast(err.message || "Error", "error"); }
}

async function optimizarTodasLasFotosServicios() {
  if (currentAdminRole !== "master") return;
  showToast("Usa '📁 Sincronizar Fotos a Drive' para migrar y servir tus fotos en WebP desde Google Drive.", "success");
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
    if (!(await openConfirmModal("Subir catálogo pendiente a la nube", `Se detectaron ${pendientes.length} servicio(s) en este dispositivo que no están guardados en Google Sheets (${pendientes.map(s => s.esTitle || s.enTitle || s.id).join(", ")}). ¿Subirlos ahora?`, "Sí, subir a la nube"))) { return setStatus("srvAdminStatusMsg", ""); }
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
    await cargarPanelTaller(); await sincronizarBootstrapNube(true);
    const resumen = errores ? `Sincronización parcial: ${subidos} subido(s), ${errores} con error.` : `¡Listo! ${subidos} servicio(s) subidos a la nube.`;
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
