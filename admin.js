window.__AKAD_ADMIN_READY__ = true;

const ADMIN_INVOICE_CSS = `
.modal-card-invoice{max-width:1160px;width:100%}
.akad-inv-layout{display:grid;grid-template-columns:1.05fr 1fr;gap:16px;align-items:start}
.akad-inv-tax-box{background:#FFF7ED;border:1.5px solid #FDBA74;border-radius:12px;padding:11px 13px;margin-bottom:12px}
.akad-inv-tax-opts{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.akad-inv-radio{display:inline-flex;align-items:center;gap:6px;background:#FFF;border:1.5px solid #E4DDD4;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:800;cursor:pointer}
.akad-inv-radio input{width:auto;cursor:pointer}
.akad-inv-line-row{display:grid;grid-template-columns:1.7fr .95fr .95fr .55fr .75fr auto;gap:5px;align-items:center;margin-bottom:6px}
.akad-inv-line-row input,.akad-inv-line-row select{padding:6px 8px;border-radius:8px;border:1px solid var(--border);font-size:12px;background:#FFF;width:100%}
.akad-inv-profit-box{background:#ECFDF5;border:1.5px solid #6EE7B7;color:#065F46;border-radius:10px;padding:9px 12px;font-size:12.5px;font-weight:800;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:8px}
.akad-inv-sheet{position:relative;background:#FFF;color:#141417;width:100%;max-width:215.9mm;min-height:252mm;margin:0 auto;padding:9mm 11mm;border:1px solid #D6CFC7;border-radius:6px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.12)}
.akad-inv-wm{position:absolute;top:52%;left:50%;width:64%;max-width:420px;transform:translate(-50%,-48%);opacity:.09;pointer-events:none;z-index:0;object-fit:contain}
.akad-inv-content{position:relative;z-index:1;font-family:Arial,sans-serif}
.akad-inv-head{background:#141417;color:#FFF;border-top:4px solid #F26522;padding:12px 14px;border-radius:6px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px}
.akad-inv-logo{height:54px;width:auto;max-width:150px;object-fit:contain;display:block;border-radius:6px}
.akad-inv-table{width:100%;border-collapse:collapse;font-size:11px;margin-bottom:8px;background:transparent}
.akad-inv-table th,.akad-inv-table td{border:1px solid #2A2624;padding:5px 7px;background:rgba(255,255,255,.86);vertical-align:middle}
.akad-inv-table th{background:rgba(244,240,234,.95);font-weight:800;text-align:center;color:#141417}
.akad-inv-num{color:#C84D12;font-family:"Courier New",monospace;font-weight:900;font-size:13.5px;text-align:center}
.akad-inv-box{border:1px solid #2A2624;padding:7px 9px;font-size:10.5px;line-height:1.4;margin-bottom:7px;background:rgba(255,255,255,.88)}
.akad-inv-paid-stamp{display:inline-block;border:2px solid #16A34A;color:#15803D;font-weight:900;font-size:11px;padding:2px 8px;border-radius:6px;letter-spacing:.6px}
@media(max-width:960px){.akad-inv-layout{grid-template-columns:1fr}.akad-inv-sheet{min-height:auto;padding:14px}}
@media(max-width:640px){.akad-inv-line-row{grid-template-columns:1fr 1fr}}
`;

const ADMIN_PANEL_HTML = `
<section id="tabTaller" class="panel">
  <div class="card-light">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
      <h2 style="margin-bottom:0;">Panel de Administración AKAD</h2>
      <button class="btn btn-soft btn-sm" type="button" onclick="volverAFormulario()">Volver a servicios</button>
    </div>

    <div id="adminLoginBox" class="admin-login-box">
      <h3 style="font-size:16px;font-weight:900;margin-bottom:6px;">🔐 Acceso por Rango de Administrador</h3>
      <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px;line-height:1.45;">Ingresa tu clave según tu nivel de acceso:<br>- <b>Rango Citas (Operador):</b> añadir citas, walk-ins y actualizar agenda/estatus.<br>- <b>Admin Mayor:</b> acceso total, facturas en Drive, inventario de lotes, balance y caja.</p>
      <form onsubmit="iniciarSesionAdmin(event)">
        <div class="field"><label for="adminPinInput">Clave / PIN de Acceso *</label><input type="password" id="adminPinInput" required placeholder="Ingresa tu PIN..." autocomplete="current-password" /></div>
        <button type="submit" class="btn btn-primary" id="btnLoginAdmin" style="width:100%;">🔓 Entrar al Panel</button>
        <div class="status-msg" id="adminLoginMsg"></div>
      </form>
    </div>

    <div id="tallerWorkspace" style="display:none;">
      <div class="admin-role-bar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;"><span class="admin-role-pill staff" id="adminRoleBadge">📋 Rango Citas</span><span style="font-size:12px;color:#E5DDD5;">Conectado a la base de datos</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-soft btn-sm" type="button" onclick="cargarPanelTaller()">🔄 Refrescar</button><button class="btn btn-danger btn-sm" type="button" onclick="cerrarSesionAdmin()">🔒 Cerrar sesión</button></div>
      </div>
      <div class="gas-outdated-banner" id="gasOutdatedBanner">⚠️ <b>Actualización pendiente en la base de datos:</b> publica la nueva versión de tu <code>Codigo.gs</code> para habilitar Facturas en Drive, Lotes/Piezas y desglose de Pago Mixto.</div>
      <div class="admin-subtabs" id="adminSubTabs">
        <button type="button" class="admin-subtab-btn active" id="admTabBtnCitas" onclick="switchAdminSection('admSecCitas', this)">📋 Citas y Órdenes</button>
        <button type="button" class="admin-subtab-btn" id="admTabBtnFacturas" data-master-only="true" onclick="switchAdminSection('admSecFacturas', this)">🧾 Facturas (Drive)</button>
        <button type="button" class="admin-subtab-btn" id="admTabBtnLotes" data-master-only="true" onclick="switchAdminSection('admSecLotes', this)">📦 Lotes / Piezas</button>
        <button type="button" class="admin-subtab-btn" id="admTabBtnFinanzas" data-master-only="true" onclick="switchAdminSection('admSecFinanzas', this)">📊 Balance y Gráficas</button>
        <button type="button" class="admin-subtab-btn" id="admTabBtnFidelidad" data-master-only="true" onclick="switchAdminSection('admSecFidelidad', this)">Club Fidelidad Aceite</button>
        <button type="button" class="admin-subtab-btn" id="admTabBtnInventario" data-master-only="true" onclick="switchAdminSection('admSecInventario', this)">🛠️ Servicios y Config</button>
      </div>
      <div class="status-msg" id="tallerStatusMsg" style="margin-bottom:10px;"></div>

      <div id="admSecCitas" class="admin-section active">
        <div class="logo-admin-box" id="adminAddCitaBox" style="margin-top:0;margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;"><h3 style="font-size:15px;font-weight:800;margin-bottom:0;">➕ Añadir Nueva Cita / Turno Manual</h3><span style="font-size:12px;color:var(--muted);">Registra citas telefónicas o de clientes en el taller</span></div>
          <form id="formAdminCrearCita" onsubmit="crearCitaDesdeAdmin(event)">
            <div class="grid-2">
              <div class="field" style="margin-bottom:8px;"><label for="admCitaNombre">Nombre del cliente *</label><input type="text" id="admCitaNombre" required placeholder="Ej. Luis Martínez" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCitaTel">WhatsApp (10 dígitos EE. UU., sin 1) *</label><input type="tel" id="admCitaTel" required maxlength="10" placeholder="3219146552" inputmode="numeric" oninput="this.value=sanitizeUs10DigitsValue(this.value)" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCitaFecha">Fecha (Lun – Sáb) *</label><input type="date" id="admCitaFecha" required onchange="actualizarSelectFranjaAdmin()" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCitaFranja">Franja horaria *</label><select id="admCitaFranja" required></select></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCitaModalidad">Modalidad *</label><select id="admCitaModalidad" onchange="toggleAdmCitaDireccion()"><option value="En taller">En taller</option><option value="A domicilio">A domicilio</option></select></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCitaPago">Método de pago *</label><select id="admCitaPago"><option value="POS">POS / Tarjeta</option><option value="PayPal">PayPal</option><option value="Cash App">Cash App</option><option value="Cash">Cash (Efectivo)</option><option value="Mixto">Mixto (2+ métodos)</option></select></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCitaVehiculo">Vehículo</label><input type="text" id="admCitaVehiculo" placeholder="Ej. 2018 Ford F-150" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCitaPlaca">Placa</label><input type="text" id="admCitaPlaca" placeholder="ABC1234" /></div>
            </div>
            <div class="field" id="admCitaDirWrap" style="display:none;margin-bottom:8px;"><label for="admCitaDir">Dirección del servicio a domicilio *</label><input type="text" id="admCitaDir" placeholder="Calle, número, referencia o ZIP..." /></div>
            <div class="field" style="margin-bottom:8px;"><label for="admCitaServicios">Servicios solicitados *</label><input type="text" id="admCitaServicios" required placeholder="Ej. Diagnóstico y Escaneo en Taller, Cambio de Aceite" /></div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;"><button type="submit" class="btn btn-primary btn-sm" id="btnAdmCrearCita">+ Registrar Cita en la Base de Datos</button><span class="status-msg" id="admCitaStatusMsg" style="margin-top:0;"></span></div>
          </form>
        </div>

        <div class="logo-admin-box" id="adminDisponibilidadBox" style="margin-top:0;margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <div><h3 style="font-size:15px;font-weight:800;margin-bottom:2px;">📅 Disponibilidad del Taller &amp; Clientes sin Cita (Ocupado / Libre)</h3><span style="font-size:12px;color:var(--muted);">Suma clientes que llegan sin cita al local o marca una hora como <b>OCUPADO</b>.</span></div>
            <button class="btn btn-soft btn-sm" type="button" onclick="cargarPanelTaller()">🔄 Actualizar</button>
          </div>
          <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:10px;">
            <div class="field" style="margin-bottom:0;min-width:170px;"><label for="admDispFecha">Fecha a gestionar</label><input type="date" id="admDispFecha" onchange="renderAdminAvailabilityTable()" /></div>
            <div id="admCapMasterWrap" data-master-only="true" style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;">
              <div class="field" style="margin-bottom:0;width:155px;"><label for="admDispMaxClientes">Máx. clientes / hora</label><input type="number" id="admDispMaxClientes" min="1" max="50" value="3" /></div>
              <button class="btn btn-primary btn-sm" type="button" id="btnGuardarMaxCap" onclick="guardarMaxClientesHoraAdmin()">Guardar límite</button>
            </div>
            <span class="status-msg" id="admDispStatusMsg" style="margin-top:0;"></span>
          </div>
          <div class="table-wrap"><table><thead><tr><th>Franja Horaria</th><th>Citas Web</th><th>Sin Cita (Walk-in)</th><th>Total / Cupo</th><th>Estado en Web</th><th>Control Rápido</th></tr></thead><tbody id="adminDisponibilidadBody"></tbody></table></div>
        </div>

        <div class="grid-2" style="margin-top:16px;margin-bottom:12px;">
          <div class="field" style="margin-bottom:0;"><label for="filtroTaller">Filtrar órdenes por Código, Cliente, Teléfono, Modelo, Placa o Dirección</label><input type="text" id="filtroTaller" placeholder="Placa, teléfono, nombre, dirección o código..." oninput="renderTablaTaller()" /></div>
          <div class="field" style="margin-bottom:0;"><label for="filtroEstatusTaller">Filtrar por estatus</label><select id="filtroEstatusTaller" onchange="renderTablaTaller()"></select></div>
        </div>
        <div class="table-wrap"><table><thead><tr><th>Orden / Agenda</th><th>Cliente / WhatsApp</th><th>Servicios / Pago / Modalidad</th><th>Modelo / Placa</th><th>Estatus</th><th>Acciones</th></tr></thead><tbody id="tallerBody"></tbody></table></div>

        <div class="editor-box" id="editorOrdenBox">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
            <h3 style="font-size:15px;font-weight:800;">Editando Orden: <span id="editOrdenId"></span></h3>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-dark btn-sm" data-master-only="true" type="button" onclick="abrirModalFactura(ordenActivaId)">🧾 Abrir Factura</button>
              <button class="btn btn-danger btn-sm" id="btnBorrarOrdenEditor" data-master-only="true" type="button" onclick="borrarOrdenPermanente(ordenActivaId)">Borrar permanentemente</button>
              <button class="btn btn-soft btn-sm" type="button" onclick="cerrarEditor()">Cerrar</button>
            </div>
          </div>
          <div class="grid-2">
            <div class="field"><label for="editTelefono">Teléfono / WhatsApp del cliente</label><input type="text" id="editTelefono" placeholder="+1 3219146552" /></div>
            <div class="field"><label for="editModelo">Modelo del vehículo</label><input type="text" id="editModelo" /></div>
            <div class="field"><label for="editPlaca">Placa</label><input type="text" id="editPlaca" /></div>
            <div class="field"><label for="editEstatus">Estatus</label><select id="editEstatus" onchange="onEditEstatusChange()"></select></div>
            <div class="field"><label for="editHora">Fecha y franja (ajustable si se reprograma)</label><input type="text" id="editHora" /></div>
            <div class="field"><label for="editMinutosTrabajo">⏱️ Duración del trabajo (minutos)</label><input type="number" id="editMinutosTrabajo" min="0" step="1" placeholder="Ej. 45" /></div>
          </div>
          <div id="masterPricingFields" data-master-only="true" style="background:#FFF;border:1.5px solid var(--accent);border-radius:12px;padding:12px;margin-bottom:12px;">
            <h4 style="font-size:13.5px;font-weight:900;color:var(--accent-dark);margin-bottom:8px;">💵 Cobro Final, Método(s) de Pago Reales e Impuestos (Solo Admin Mayor)</h4>
            <div class="grid-2">
              <div class="field" style="margin-bottom:8px;"><label for="editPrecioFinal">Monto base / orden ($)</label><input type="text" id="editPrecioFinal" placeholder="Ej. 100" oninput="actualizarTotalEditorPreview()" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="editMontoExtra">Servicio extra cobrado ($)</label><input type="number" id="editMontoExtra" min="0" step="0.01" placeholder="Ej. 45" oninput="actualizarTotalEditorPreview()" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="editCostoRepuestos">Costo de repuestos / aceite comprados ($)</label><input type="number" id="editCostoRepuestos" min="0" step="0.01" placeholder="Ej. 28.50" oninput="actualizarTotalEditorPreview()" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="editTaxCobrado">FL Sales Tax cobrado ($ — 6.5%)</label><input type="number" id="editTaxCobrado" min="0" step="0.01" placeholder="Ej. 6.50" oninput="actualizarTotalEditorPreview()" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="editCategoriaExtra">Categoría del servicio extra</label><select id="editCategoriaExtra"><option value="">— Sin extra / Seleccionar —</option><option value="Repuestos / Piezas">Repuestos / Piezas</option><option value="Mano de Obra Extra">Mano de Obra Extra</option><option value="Diagnóstico Especial">Diagnóstico Especial</option><option value="Servicio Móvil / Urgencia">Servicio Móvil / Urgencia</option><option value="Fluidos / Aditivos">Fluidos / Aditivos</option><option value="Otro Extra">Otro Extra</option></select></div>
              <div class="field" style="margin-bottom:8px;"><label for="editDetalleExtra">Detalle del servicio extra</label><input type="text" id="editDetalleExtra" placeholder="Ej. Cambio de sensor O2 adicional" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="editMetodoPago">Método de pago final utilizado</label><select id="editMetodoPago" onchange="toggleEditPagoMixtoBox()"><option value="POS">POS / Tarjeta</option><option value="PayPal">PayPal</option><option value="Cash App">Cash App</option><option value="Cash">Cash (Efectivo)</option><option value="Mixto">Mixto (Desglose por método)</option></select></div>
              <div class="field" style="margin-bottom:8px;"><label for="editFechaCobro">Fecha de cobro (para balance)</label><input type="date" id="editFechaCobro" /></div>
            </div>
            <div id="editPagoMixtoBox" style="display:none;background:#FFF7ED;border:1.5px solid #FDBA74;border-radius:10px;padding:10px;margin:6px 0 10px;">
              <div style="font-size:12px;font-weight:800;color:#7C2D12;margin-bottom:6px;">💳 Desglose de Pago Mixto (indica cuánto entró a cada cuenta para el Balance):</div>
              <div class="grid-2" style="gap:8px;">
                <div class="field" style="margin-bottom:0;"><label for="mixtoPOS">POS / Tarjeta ($)</label><input type="number" id="mixtoPOS" min="0" step="0.01" placeholder="0.00" oninput="actualizarTotalEditorPreview()" /></div>
                <div class="field" style="margin-bottom:0;"><label for="mixtoPayPal">PayPal ($)</label><input type="number" id="mixtoPayPal" min="0" step="0.01" placeholder="0.00" oninput="actualizarTotalEditorPreview()" /></div>
                <div class="field" style="margin-bottom:0;"><label for="mixtoCashApp">Cash App ($)</label><input type="number" id="mixtoCashApp" min="0" step="0.01" placeholder="0.00" oninput="actualizarTotalEditorPreview()" /></div>
                <div class="field" style="margin-bottom:0;"><label for="mixtoCash">Cash / Efectivo ($)</label><input type="number" id="mixtoCash" min="0" step="0.01" placeholder="0.00" oninput="actualizarTotalEditorPreview()" /></div>
              </div>
              <div id="mixtoSumaInfo" style="font-size:11.5px;font-weight:800;color:#9A3412;margin-top:6px;"></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px;">
              <label class="check-pill-label" for="editPagado"><input type="checkbox" id="editPagado" onchange="onEditPagadoToggle()" /><span>Orden Cobrada / Pagada (incluir en Balance)</span></label>
              <span id="editTotalCobroPreview" style="font-size:13px;font-weight:900;color:#065F46;"></span>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="btnGuardarOrden" type="button" onclick="guardarCambiosOrden()">Guardar Cambios de la Orden</button>
          <span class="status-msg" id="editorStatusMsg" style="margin-left:8px;"></span>
          <hr style="margin:14px 0;border:none;border-top:1px solid var(--border);" />
          <h4 style="font-size:13.5px;font-weight:800;margin-bottom:8px;">Observaciones del taller (registro interno)</h4>
          <div class="grid-2">
            <div class="field" style="margin-bottom:6px;"><label for="obsMecanico">Mecánico (opcional)</label><input type="text" id="obsMecanico" /></div>
            <div class="field" style="margin-bottom:6px;"><label for="obsTexto">Nueva observación</label><input type="text" id="obsTexto" /></div>
          </div>
          <button class="btn btn-soft btn-sm" id="btnAgregarObs" type="button" onclick="agregarObservacion()">+ Agregar Observación</button>
          <div class="obs-list" id="obsLista"></div>
        </div>

        <div class="history-box" id="historialBox">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="font-size:14.5px;font-weight:800;color:#0F172A;">Historial de Visitas: <span id="historialTitulo"></span></h3><button class="btn btn-soft btn-sm" type="button" onclick="document.getElementById('historialBox').style.display='none'">Cerrar</button></div>
          <div id="historialContenido" style="font-size:12.5px;color:#1E293B;"></div>
        </div>
      </div>

      <div id="admSecFacturas" class="admin-section" data-master-only="true">
        <div class="logo-admin-box" style="margin-top:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <div><h3 style="font-size:16px;font-weight:900;margin-bottom:2px;">🧾 Archivo de Facturas en Google Drive</h3><span style="font-size:12px;color:var(--muted);">Todas las facturas guardadas se archivan automáticamente como PDF en tu carpeta <b>AKAD_Facturas</b> de Google Drive.</span></div>
            <button type="button" class="btn btn-primary btn-sm" onclick="abrirModalFacturaLibre()">+ Nueva Factura Manual</button>
          </div>
          <div class="grid-2" style="margin-bottom:10px;">
            <div class="field" style="margin-bottom:0;"><label for="filtroFacturasTexto">Buscar por Cliente, N° Factura, Orden o Placa</label><input type="text" id="filtroFacturasTexto" placeholder="Ej. INV-ORD-1001, Carlos, ABC123..." oninput="renderTablaFacturasAdmin()" /></div>
            <div class="field" style="margin-bottom:0;"><label for="filtroFacturasFecha">Filtrar por fecha exacta (opcional)</label><input type="date" id="filtroFacturasFecha" onchange="renderTablaFacturasAdmin()" /></div>
          </div>
          <div class="table-wrap"><table><thead><tr><th>Factura / Fecha</th><th>Cliente / Vehículo</th><th>Subtotal / Tax</th><th>Total</th><th>Acciones / Drive</th></tr></thead><tbody id="adminFacturasBody"></tbody></table></div>
        </div>
      </div>

      <div id="admSecLotes" class="admin-section" data-master-only="true">
        <div class="logo-admin-box" style="margin-top:0;">
          <h3 style="font-size:16px;font-weight:900;margin-bottom:4px;">📦 Registro de Lotes, Piezas e Insumos (Gastos Operativos)</h3>
          <p style="font-size:12px;color:var(--muted);margin-bottom:12px;">Registra compras de lotes de aceite, filtros, pastillas o repuestos. Se guardan en tu inventario y se descuentan automáticamente como <b>Gasto Operativo</b> en el Balance.</p>
          <form id="formAdminLote" onsubmit="guardarLoteInventarioAdmin(event)" style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;margin-bottom:14px;">
            <div class="grid-2">
              <div class="field" style="margin-bottom:8px;"><label for="loteFecha">Fecha de compra *</label><input type="date" id="loteFecha" required /></div>
              <div class="field" style="margin-bottom:8px;"><label for="loteProducto">Producto / Pieza / Aceite *</label><input type="text" id="loteProducto" required placeholder="Ej. Caja 12qt Aceite 5W-30 Full Synthetic" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="loteRef">N° de Lote / Referencia / Parte</label><input type="text" id="loteRef" placeholder="Ej. LOTE-2026-A / SKU" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="loteCantidad">Cantidad (unidades) *</label><input type="number" id="loteCantidad" min="1" step="1" value="1" required /></div>
              <div class="field" style="margin-bottom:8px;"><label for="loteCostoTotal">Costo Total Pagado ($) *</label><input type="number" id="loteCostoTotal" min="0.01" step="0.01" required placeholder="Ej. 145.00" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="loteProveedor">Proveedor / Tienda</label><input type="text" id="loteProveedor" placeholder="Ej. AutoZone / Advance Auto / Costco" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="loteMetodoPago">Pagado con *</label><select id="loteMetodoPago"><option value="Cash">Cash (Efectivo)</option><option value="POS">POS / Tarjeta</option><option value="Cash App">Cash App</option><option value="PayPal">PayPal</option></select></div>
              <div class="field" style="margin-bottom:8px;"><label for="loteNotas">Notas</label><input type="text" id="loteNotas" placeholder="Ej. Para cambios de aceite del mes" /></div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;"><button type="submit" class="btn btn-primary btn-sm" id="btnGuardarLote">+ Registrar Lote y Cargar Gasto Operativo</button><span class="status-msg" id="loteStatusMsg" style="margin-top:0;"></span></div>
          </form>
          <div class="field" style="margin-bottom:10px;"><label for="filtroLotesAdmin">Buscar en inventario de lotes</label><input type="text" id="filtroLotesAdmin" placeholder="Producto, lote, proveedor o fecha..." oninput="renderTablaLotesAdmin()" /></div>
          <div class="table-wrap"><table><thead><tr><th>Fecha / Lote</th><th>Producto / Proveedor</th><th>Cant. / Costo Unit.</th><th>Costo Total / Cuenta</th><th></th></tr></thead><tbody id="adminLotesBody"></tbody></table></div>
        </div>
      </div>

      <div id="admSecFinanzas" class="admin-section" data-master-only="true">
        <div class="logo-admin-box" style="margin-top:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <div><h3 style="font-size:16px;font-weight:900;margin-bottom:2px;">📊 Balance General, Rentabilidad, Impuestos FL y Gráficas (Admin Mayor)</h3><span style="font-size:12px;color:var(--muted);">Analiza ventas, citas, desglose real de pagos (sencillo y mixto), lotes/gastos operativos, FL Sales Tax (6.5%) y rentabilidad.</span></div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <select id="finPeriodoFiltro" aria-label="Periodo financiero" class="admin-inline-input" style="width:auto;" onchange="renderFinanzasPanel()"><option value="day">Día seleccionado</option><option value="week">Últimos 7 días</option><option value="month" selected>Mes del filtro</option><option value="all">Histórico completo</option></select>
              <input type="date" id="finFechaFiltro" aria-label="Fecha filtro financiero" class="admin-inline-input" style="width:auto;" onchange="renderFinanzasPanel()" />
              <button type="button" class="btn btn-soft btn-sm" onclick="seleccionarHoyFinanzas()">Hoy</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="cargarPanelTaller()">🔄 Actualizar</button>
            </div>
          </div>
          <div class="finance-kpi-grid" id="finKpiGrid"></div>
          <div class="charts-grid">
            <div class="chart-card"><h4>🏆 Servicios Más Vendidos (Cantidad y Ventas $)</h4><div class="chart-wrap"><canvas id="chartServiciosTop"></canvas></div></div>
            <div class="chart-card"><h4>📈 Rentabilidad Neta vs. Costo por Servicio ($)</h4><div class="chart-wrap"><canvas id="chartRentabilidadSrv"></canvas></div></div>
            <div class="chart-card"><h4>⏱️ Tiempo Promedio por Servicio (Minutos)</h4><div class="chart-wrap"><canvas id="chartTiemposSrv"></canvas></div></div>
            <div class="chart-card"><h4>💳 Distribución por Método de Pago ($)</h4><div class="chart-wrap"><canvas id="chartMetodosPago"></canvas></div></div>
          </div>
          <div class="grid-2" style="margin-bottom:14px;">
            <div style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;"><h4 style="font-size:13.5px;font-weight:800;margin-bottom:8px;">⚡ Servicios Extras Cobrados por Categoría</h4><div class="table-wrap"><table><thead><tr><th>Categoría</th><th>Cant.</th><th>Total ($)</th></tr></thead><tbody id="finExtrasCatBody"></tbody></table></div></div>
            <div style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;"><h4 style="font-size:13.5px;font-weight:800;margin-bottom:8px;">🏦 Desglose de Cuentas por Método de Pago</h4><div class="table-wrap"><table><thead><tr><th>Cuenta</th><th>Ingresos</th><th>Gastos</th><th>Cruces</th><th>Saldo Neto</th></tr></thead><tbody id="finCuentasBody"></tbody></table></div></div>
          </div>
          <div class="grid-2">
            <div style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;">
              <h4 style="font-size:14px;font-weight:800;margin-bottom:8px;">🧾 Registrar Gasto Operativo / Compra</h4>
              <form id="formAdminGasto" onsubmit="guardarGastoAdmin(event)">
                <div class="grid-2">
                  <div class="field" style="margin-bottom:8px;"><label for="gastoFecha">Fecha *</label><input type="date" id="gastoFecha" required /></div>
                  <div class="field" style="margin-bottom:8px;"><label for="gastoMonto">Monto ($) *</label><input type="number" id="gastoMonto" min="0.01" step="0.01" required placeholder="Ej. 35.00" /></div>
                  <div class="field" style="margin-bottom:8px;"><label for="gastoCategoria">Categoría *</label><select id="gastoCategoria"><option value="Repuestos / Piezas">Repuestos / Piezas</option><option value="Insumos de Taller">Insumos de Taller</option><option value="Combustible / Traslado">Combustible / Traslado</option><option value="Herramientas">Herramientas</option><option value="Pago Técnico / Ayudante">Pago Técnico / Ayudante</option><option value="Impuestos / Licencias">Impuestos / Licencias</option><option value="Otros Gastos">Otros Gastos</option></select></div>
                  <div class="field" style="margin-bottom:8px;"><label for="gastoMetodo">Pagado con *</label><select id="gastoMetodo"><option value="Cash">Cash (Efectivo)</option><option value="Cash App">Cash App</option><option value="POS">POS / Tarjeta</option><option value="PayPal">PayPal</option></select></div>
                </div>
                <div class="field" style="margin-bottom:8px;"><label for="gastoConcepto">Concepto / Detalle *</label><input type="text" id="gastoConcepto" required placeholder="Ej. Filtro de aceite + limpiador de frenos" /></div>
                <button type="submit" class="btn btn-primary btn-sm" id="btnGuardarGasto">+ Registrar Gasto</button><span class="status-msg" id="gastoStatusMsg" style="margin-left:8px;"></span>
              </form>
              <div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>Detalle</th><th>Cuenta</th><th>Monto</th><th></th></tr></thead><tbody id="finGastosBody"></tbody></table></div>
            </div>
            <div style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;">
              <h4 style="font-size:14px;font-weight:800;margin-bottom:8px;">🔁 Cruce de Dinero (Efectivo → Depósito Cash App)</h4>
              <form id="formAdminCruce" onsubmit="guardarCruceAdmin(event)">
                <div class="grid-2">
                  <div class="field" style="margin-bottom:8px;"><label for="cruceFecha">Fecha *</label><input type="date" id="cruceFecha" required /></div>
                  <div class="field" style="margin-bottom:8px;"><label for="cruceMonto">Monto ($) *</label><input type="number" id="cruceMonto" min="0.01" step="0.01" required placeholder="Ej. 150.00" /></div>
                  <div class="field" style="margin-bottom:8px;"><label for="cruceOrigen">Sale de *</label><select id="cruceOrigen"><option value="Cash" selected>Cash (Efectivo)</option><option value="Cash App">Cash App</option><option value="PayPal">PayPal</option><option value="POS">POS / Tarjeta</option></select></div>
                  <div class="field" style="margin-bottom:8px;"><label for="cruceDestino">Entra a *</label><select id="cruceDestino"><option value="Cash App" selected>Cash App</option><option value="Cash">Cash (Efectivo)</option><option value="PayPal">PayPal</option><option value="POS">POS / Tarjeta</option></select></div>
                </div>
                <div class="field" style="margin-bottom:8px;"><label for="cruceNota">Nota / Referencia</label><input type="text" id="cruceNota" placeholder="Ej. Depósito de efectivo del día a Cash App" /></div>
                <button type="submit" class="btn btn-dark btn-sm" id="btnGuardarCruce">+ Registrar Cruce</button><span class="status-msg" id="cruceStatusMsg" style="margin-left:8px;"></span>
              </form>
              <div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>Movimiento</th><th>Monto</th><th></th></tr></thead><tbody id="finCrucesBody"></tbody></table></div>
            </div>
          </div>
        </div>
      </div>

      <div id="admSecFidelidad" class="admin-section" data-master-only="true">
        <div class="logo-admin-box" id="adminLoyaltyBox" style="margin-top:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <div><h3 style="font-size:15px;font-weight:800;margin-bottom:2px;display:flex;align-items:center;gap:7px;" id="admFidelidadTitle"><span class="oil-engine-slot" data-size="22"></span> Clientes &amp; Check Fidelidad Cambio de Aceite (5 + 6° Gratis)</h3><span style="font-size:12px;color:var(--muted);">Tiquera a nombre del cliente (multi-vehículo) con código único de 12 caracteres (siempre incluye A, K, A, D). Regla: el cliente no trae suministros; todo lo aporta el taller.</span></div>
          </div>
          <form id="formAdminCliente" onsubmit="guardarClienteAdmin(event)" style="background:#FFF;border:1px solid var(--border);border-radius:12px;padding:12px;margin-bottom:12px;">
            <input type="hidden" id="admCliId" value="" />
            <div class="grid-2">
              <div class="field" style="margin-bottom:8px;"><label for="admCliNombre">Nombre del cliente *</label><input type="text" id="admCliNombre" required placeholder="Ej. Carlos Pérez" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCliTel">WhatsApp (obligatorio si no hay Placa)</label><input type="text" id="admCliTel" placeholder="+1 3219146552" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCliVehiculo">Vehículo (opcional)</label><input type="text" id="admCliVehiculo" placeholder="Ej. 2020 Toyota Corolla" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCliPlaca">Placa de referencia (opcional si hay WhatsApp)</label><input type="text" id="admCliPlaca" placeholder="ABC1234" /></div>
              <div class="field" style="margin-bottom:8px;"><label for="admCliSellos">Sellos iniciales (0 a 6)</label><input type="number" id="admCliSellos" min="0" max="6" value="0" /></div>
              <div class="field" style="margin-bottom:8px;display:flex;align-items:flex-end;"><label class="check-pill-label" for="admCliFidelidad" style="width:100%;padding:9px 12px;"><input type="checkbox" id="admCliFidelidad" checked /><span>Activo en Fidelidad Cambio de Aceite</span></label></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><button type="submit" class="btn btn-primary btn-sm" id="btnGuardarCliAdmin">+ Registrar / Actualizar Cliente</button><button type="button" class="btn btn-soft btn-sm" id="btnCancelarCliAdmin" style="display:none;" onclick="limpiarFormClienteAdmin()">Cancelar</button><span class="status-msg" id="admCliStatusMsg" style="margin-top:0;"></span></div>
          </form>
          <div class="field" style="margin-bottom:10px;"><label for="filtroClientesAdmin">Buscar cliente por nombre, teléfono, placa o código</label><input type="text" id="filtroClientesAdmin" placeholder="Buscar cliente..." oninput="renderTablaClientesAdmin()" /></div>
          <div class="table-wrap"><table><thead><tr><th>Cliente / Código AKAD</th><th>Check Fidelidad Aceite</th><th>Sellos (1–5 + 6° Gratis)</th><th>Tarjeta .JPG / WhatsApp</th></tr></thead><tbody id="adminClientesBody"></tbody></table></div>
        </div>
      </div>

      <div id="admSecInventario" class="admin-section" data-master-only="true">
        <div class="logo-admin-box" style="margin-top:0;">
          <h3 style="font-size:14.5px;font-weight:800;margin-bottom:6px;">🔑 Claves de Acceso de Administradores (Bóveda Segura)</h3>
          <p style="font-size:12px;color:var(--muted);margin-bottom:10px;">Las claves se guardan exclusivamente en la bóveda privada de Apps Script (nunca en la hoja de cálculo):</p>
          <div class="grid-2">
            <div class="field" style="margin-bottom:8px;"><label for="cfgPinStaff">Nuevo PIN Rango Citas (Operador)</label><input type="password" id="cfgPinStaff" placeholder="Nuevo PIN Operador..." autocomplete="new-password" /></div>
            <div class="field" style="margin-bottom:8px;"><label for="cfgPinMaster">Nuevo PIN Admin Mayor (Acceso Total)</label><input type="password" id="cfgPinMaster" placeholder="Nuevo PIN Admin Mayor..." autocomplete="new-password" /></div>
          </div>
          <button class="btn btn-dark btn-sm" type="button" onclick="guardarPinesAdmin()">Guardar PINs en Bóveda</button><span class="status-msg" id="pinConfigStatusMsg" style="margin-left:8px;"></span>
        </div>
        <div class="logo-admin-box">
          <h3 style="font-size:14.5px;font-weight:800;margin-bottom:8px;">Correo Oficial de AKAD</h3>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><input class="admin-inline-input" type="email" id="akadEmailInput" aria-label="Correo oficial de AKAD" placeholder="akadmechanics@gmail.com" style="max-width:320px;" /><button class="btn btn-primary btn-sm" type="button" onclick="guardarCorreoAkad()">Guardar correo</button><span class="status-msg" id="emailStatusMsg" style="margin-top:0;"></span></div>
        </div>
        <div class="logo-admin-box">
          <h3 style="font-size:14.5px;font-weight:800;margin-bottom:8px;">Adjuntar Logo de Marca (Admin)</h3>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><input type="file" id="adminLogoFile" aria-label="Adjuntar logo de marca" accept="image/*" style="max-width:280px;" onchange="subirLogoAdmin(event)" /><button class="btn btn-soft btn-sm" type="button" onclick="resetearLogoAdmin()">Restaurar logo por defecto</button><span class="status-msg" id="logoStatusMsg" style="margin-top:0;"></span></div>
        </div>
        <div class="logo-admin-box">
          <h3 style="font-size:14.5px;font-weight:800;margin-bottom:4px;display:flex;align-items:center;gap:7px;"><span class="oil-engine-slot" data-size="20"></span> Logo de Tickera Cambio de Aceite (Fidelidad)</h3>
          <p style="font-size:12px;color:var(--muted);margin-bottom:8px;">Por defecto usa la lámpara naranja con aceite cayendo al motor. Cuando tengas tu logo definitivo en imagen, puedes subirlo aquí en HD:</p>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><input type="file" id="adminLoyaltyLogoFile" aria-label="Adjuntar logo de tickera" accept="image/*" style="max-width:280px;" onchange="subirLoyaltyLogoAdmin(event)" /><button class="btn btn-soft btn-sm" type="button" onclick="resetearLoyaltyLogoAdmin()">Usar lámpara naranja + motor</button><span class="status-msg" id="loyaltyLogoStatusMsg" style="margin-top:0;"></span></div>
        </div>
        <div class="logo-admin-box" id="adminServiciosBox">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <h3 style="font-size:14.5px;font-weight:800;margin-bottom:0;" id="srvFormHeading">Crear o Editar Servicio / Foto HD en Catálogo</h3>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" id="btnSyncFotosDrive" type="button" onclick="sincronizarFotosADrive()">📁 Sincronizar Fotos a Drive</button>
              <button class="btn btn-dark btn-sm" id="btnSubirCatalogoPendiente" type="button" onclick="sincronizarCatalogoLocalANube()">☁️ Subir catálogo pendiente</button>
              <button class="btn btn-soft btn-sm" id="btnCancelarEdicionSrv" type="button" style="display:none;" onclick="cancelarEdicionServicio()">Cancelar edición</button>
            </div>
          </div>
          <p style="font-size:12px;color:var(--muted);margin-bottom:10px;">Haz clic en <b>📷 Foto / Editar</b> en cualquier servicio existente del catálogo para subir su foto en <b>HD (conversión automática a WebP en Drive)</b>, encuadrar la zona visible o cambiar precio.</p>
          <form id="formServicioAdmin" onsubmit="guardarServicioAdmin(event)">
            <input type="hidden" id="srvEditId" value="" /><input type="hidden" id="srvImageData" value="" /><input type="hidden" id="srvImagePos" value="50% 50%" />
            <div class="grid-2">
              <div class="field"><label for="srvEmoji">Emoji del servicio *</label><input type="text" id="srvEmoji" value="🔧" maxlength="8" required /></div>
              <div class="field"><label for="srvPrice">Precio fijo opcional (vacío = precio variado)</label><input type="number" id="srvPrice" min="0" step="1" placeholder="Ej. 75" /></div>
              <div class="field"><label for="srvImageFile">Adjuntar foto en HD desde tu dispositivo (WebP en Drive)</label><input type="file" id="srvImageFile" accept="image/*" onchange="subirFotoServicioAdmin(event)" /></div>
              <div class="field"><label for="srvImageUrl">O pegar URL / ruta de foto HD (opcional)</label><input type="text" id="srvImageUrl" placeholder="https://... o assets/..." oninput="onSrvImageUrlChange()" /></div>
              <div class="field"><label for="srvEnTitle">Título (EN) *</label><input type="text" id="srvEnTitle" required /></div>
              <div class="field"><label for="srvEsTitle">Título (ES) *</label><input type="text" id="srvEsTitle" required /></div>
              <div class="field"><label for="srvEnDesc">Descripción (EN) *</label><textarea id="srvEnDesc" rows="3" required></textarea></div>
              <div class="field"><label for="srvEsDesc">Descripción (ES) *</label><textarea id="srvEsDesc" rows="3" required></textarea></div>
            </div>
            <div class="cover-preview-wrap" id="srvCoverPreviewWrap">
              <div class="crop-stage" id="srvCropStage" title="Arrastra para encuadrar la zona visible en la tarjeta"><img id="srvCoverPreviewImg" alt="Vista previa HD de portada" style="object-position:50% 50%;" /><div class="crop-grid"></div></div>
              <div style="flex:1;min-width:210px;font-size:12.5px;">
                <b id="srvCoverPreviewTitle">Encuadre de tarjeta (arrastra la cuadrícula)</b>
                <div style="color:var(--muted);margin-top:2px;" id="srvCoverPreviewInfo">Elige qué zona se verá en la tarjeta. Al hacer clic, el cliente verá la foto completa expandida a los lados.</div>
                <div class="crop-sliders">
                  <div><label for="srvCropX">Horizontal (Izq ↔ Der): <span id="cropXVal">50%</span></label><input type="range" id="srvCropX" min="0" max="100" value="50" oninput="actualizarEncuadreDesdeSliders()" /></div>
                  <div><label for="srvCropY">Vertical (Arr ↕ Aba): <span id="cropYVal">50%</span></label><input type="range" id="srvCropY" min="0" max="100" value="50" oninput="actualizarEncuadreDesdeSliders()" /></div>
                </div>
                <button type="button" class="btn btn-soft btn-sm" style="margin-top:8px;" onclick="quitarFotoPortadaAdmin()">Quitar foto</button>
              </div>
            </div>
            <div class="field"><label for="srvMobileDelivery" style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;color:var(--ink);"><input type="checkbox" id="srvMobileDelivery" style="width:auto;" /><span>Servicio a domicilio / móvil (abre la ventana de agenda al agregar y exige dirección)</span></label></div>
            <button class="btn btn-primary btn-sm" id="btnGuardarServicio" type="submit">+ Crear Servicio</button><span class="status-msg" id="srvAdminStatusMsg" style="margin-left:8px;"></span>
          </form>
          <div class="srv-admin-list" id="adminServicesList"></div>
        </div>
      </div>
    </div>
  </div>
</section>`;

const INVOICE_MODAL_HTML = `
<div class="modal-backdrop" id="invoiceModalBackdrop" onclick="if(event.target===this)cerrarModalFactura()">
  <div class="modal-card modal-card-invoice" role="dialog" aria-modal="true" aria-labelledby="invModalTitle">
    <div class="modal-content">
      <div class="modal-header">
        <div>
          <div class="modal-title" id="invModalTitle">🧾 Factura / Invoice — Florida (§ 559.911)</div>
          <div style="font-size:11.5px;color:var(--muted);margin-top:2px;">Invoice #: <b id="invNumberLabel">INV-0000</b> · Hoja Carta con marca de agua y respaldo PDF en Drive</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn btn-wa-mini" style="margin-top:0;padding:7px 11px;font-size:12px;" onclick="enviarFacturaWhatsApp()">💬 WhatsApp</button>
          <button type="button" class="btn btn-dark btn-sm" onclick="imprimirFacturaPDF()">🖨️ Imprimir / PDF</button>
          <button type="button" class="btn btn-primary btn-sm" id="btnGuardarFacturaOrden" onclick="guardarFacturaEnOrden()">☁️ Guardar en Drive</button>
          <button type="button" class="modal-close" onclick="cerrarModalFactura()" aria-label="Close">✕</button>
        </div>
      </div>

      <div class="akad-inv-tax-box">
        <div style="font-size:12px;font-weight:900;color:#7C2D12;">⚖️ Clasificación Fiscal de Florida (FL Sales Tax 6.5% — Orange County):</div>
        <div class="akad-inv-tax-opts">
          <label class="akad-inv-radio"><input type="radio" name="invTaxCase" value="parts_labor" checked onchange="recalcularTotalesFactura()" /> Repuestos + Mano de Obra (6.5%)</label>
          <label class="akad-inv-radio"><input type="radio" name="invTaxCase" value="parts_only" onchange="recalcularTotalesFactura()" /> Solo Repuestos (6.5%)</label>
          <label class="akad-inv-radio"><input type="radio" name="invTaxCase" value="labor_only" onchange="recalcularTotalesFactura()" /> Solo Mano de Obra (0% Exento)</label>
          <select id="invTaxMode" aria-label="Modo de impuesto" style="padding:6px 9px;border-radius:8px;border:1.5px solid #FDBA74;font-size:12px;font-weight:800;background:#FFF;" onchange="recalcularTotalesFactura()">
            <option value="exclusive">Tax aparte (+6.5%)</option>
            <option value="inclusive">Tax incluido (precio cerrado)</option>
          </select>
        </div>
      </div>

      <div class="akad-inv-layout">
        <div>
          <div class="grid-2" style="gap:8px;">
            <div class="field" style="margin-bottom:6px;"><label for="invFecha">Fecha de emisión *</label><input type="date" id="invFecha" oninput="recalcularTotalesFactura()" /></div>
            <div class="field" style="margin-bottom:6px;"><label for="invMvReg">FL MV Registration # (FDACS)</label><input type="text" id="invMvReg" placeholder="Ej. MV-109284 (opcional)" oninput="recalcularTotalesFactura()" /></div>
            <div class="field" style="margin-bottom:6px;"><label for="invClienteNombre">Nombre del cliente (editable)</label><input type="text" id="invClienteNombre" placeholder="Ej. Tere M." oninput="recalcularTotalesFactura()" /></div>
            <div class="field" style="margin-bottom:6px;"><label for="invClienteTel">Teléfono / WhatsApp</label><input type="text" id="invClienteTel" placeholder="+1 321..." oninput="recalcularTotalesFactura()" /></div>
            <div class="field" style="margin-bottom:6px;"><label for="invVehiculo">Vehículo (Año / Marca / Modelo)</label><input type="text" id="invVehiculo" placeholder="Ej. 2014 Nissan Rogue" oninput="recalcularTotalesFactura()" /></div>
            <div class="field" style="margin-bottom:6px;"><label for="invPlaca">Placa</label><input type="text" id="invPlaca" placeholder="ABC1234" oninput="recalcularTotalesFactura()" /></div>
            <div class="field" style="margin-bottom:6px;"><label for="invMillaje">Odómetro / Millaje (FL req.)</label><input type="text" id="invMillaje" placeholder="Ej. 112,450 mi" oninput="recalcularTotalesFactura()" /></div>
            <div class="field" style="margin-bottom:6px;"><label for="invVin">VIN (17 dígitos)</label><input type="text" id="invVin" placeholder="Opcional" oninput="recalcularTotalesFactura()" /></div>
          </div>
          <div class="field" style="margin-bottom:8px;"><label for="invClienteDir">Dirección del cliente (opcional)</label><input type="text" id="invClienteDir" placeholder="Calle, ciudad, ZIP..." oninput="recalcularTotalesFactura()" /></div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0 6px;flex-wrap:wrap;gap:6px;">
            <b style="font-size:12.5px;">Desglose (Descripción · Tipo · Condición · Cant · Unit $)</b>
            <button type="button" class="btn btn-soft btn-sm" onclick="agregarLineaFactura('', 'part', 'New', 1, 0)">+ Añadir línea</button>
          </div>
          <div id="invLinesContainer"></div>

          <div class="grid-2" style="gap:8px;margin-top:8px;">
            <div class="field" style="margin-bottom:6px;"><label for="invShopFee">Shop Supplies / Waste Fee ($)</label><input type="number" id="invShopFee" min="0" step="0.01" value="0" oninput="recalcularTotalesFactura()" /></div>
            <div class="field" style="margin-bottom:6px;"><label for="invMetodoPago">Método de pago</label><select id="invMetodoPago" onchange="toggleInvPagoMixtoBox()"><option value="Cash">Cash (Efectivo)</option><option value="POS">POS / Tarjeta</option><option value="PayPal">PayPal</option><option value="Cash App">Cash App</option><option value="Mixto">Mixto (Desglose por método)</option></select></div>
          </div>

          <div id="invPagoMixtoBox" style="display:none;background:#FFF7ED;border:1.5px solid #FDBA74;border-radius:10px;padding:9px;margin:4px 0 8px;">
            <div style="font-size:11.5px;font-weight:800;color:#7C2D12;margin-bottom:6px;">💳 Cantidad por cada método (Pago Mixto):</div>
            <div class="grid-2" style="gap:6px;">
              <div class="field" style="margin-bottom:0;"><label for="invMixtoPOS">POS / Tarjeta ($)</label><input type="number" id="invMixtoPOS" min="0" step="0.01" placeholder="0.00" oninput="recalcularTotalesFactura()" /></div>
              <div class="field" style="margin-bottom:0;"><label for="invMixtoPayPal">PayPal ($)</label><input type="number" id="invMixtoPayPal" min="0" step="0.01" placeholder="0.00" oninput="recalcularTotalesFactura()" /></div>
              <div class="field" style="margin-bottom:0;"><label for="invMixtoCashApp">Cash App ($)</label><input type="number" id="invMixtoCashApp" min="0" step="0.01" placeholder="0.00" oninput="recalcularTotalesFactura()" /></div>
              <div class="field" style="margin-bottom:0;"><label for="invMixtoCash">Cash / Efectivo ($)</label><input type="number" id="invMixtoCash" min="0" step="0.01" placeholder="0.00" oninput="recalcularTotalesFactura()" /></div>
            </div>
            <div id="invMixtoSumaInfo" style="font-size:11.5px;font-weight:800;color:#9A3412;margin-top:6px;"></div>
          </div>

          <div class="field" style="margin-bottom:6px;"><label for="invGarantia">Garantía (visible en factura)</label><input type="text" id="invGarantia" value="Repuestos: 1 año de garantía (Parts: 1-Year Warranty). Mano de obra: 30 días." oninput="recalcularTotalesFactura()" /></div>
          <div class="field" style="margin-bottom:6px;"><label for="invNotas">Observaciones adicionales (opcional)</label><input type="text" id="invNotas" placeholder="Notas técnicas o recomendaciones..." oninput="recalcularTotalesFactura()" /></div>

          <div class="field" style="margin-bottom:4px;"><label for="invCostoInterno">🔒 Costo interno de repuestos AutoZone/O'Reilly ($ — NO sale en el PDF)</label><input type="number" id="invCostoInterno" min="0" step="0.01" value="0" oninput="recalcularTotalesFactura()" /></div>
          <div class="akad-inv-profit-box" id="invProfitBox"></div>
        </div>

        <div class="akad-inv-sheet" id="invPreviewSheet"></div>
      </div>
    </div>
  </div>
</div>`;

function montarDomAdmin() {
  if (!$("akadInvoiceSheetStyles")) {
    const st = Object.assign(document.createElement("style"), { id: "akadInvoiceSheetStyles", textContent: ADMIN_INVOICE_CSS });
    document.head.appendChild(st);
  }
  if (!$("tabTaller")) document.querySelector("main")?.insertAdjacentHTML("beforeend", ADMIN_PANEL_HTML);
  if (!$("invoiceModalBackdrop")) document.body.insertAdjacentHTML("beforeend", INVOICE_MODAL_HTML);
  renderStaticOilEngineSlots();
  if ($("admTabBtnFidelidad")) $("admTabBtnFidelidad").innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${getLoyaltyEmblemHtml(17)}<span>Club Fidelidad Aceite</span></span>`;
}

const emptyRow = (cols, txt) => `<tr><td colspan="${cols}" style="color:var(--muted);">${esc(txt)}</td></tr>`;

async function runAdminAction({ btnId, statusId, payload, allowGet = false, loadingMsg, okMsg, toastMsg, errFallback = "Error", onOk }) {
  const btn = btnId ? $(btnId) : null;
  if (btn) btn.disabled = true;
  if (statusId && loadingMsg) setStatus(statusId, loadingMsg);
  try {
    const res = await postApi(Object.assign({ pin: currentAdminPin }, payload), { allowGetFallback: allowGet });
    if (!res?.ok) throw new Error(res?.error || errFallback);
    if (onOk) await onOk(res);
    if (statusId && okMsg !== undefined) setStatus(statusId, typeof okMsg === "function" ? okMsg(res) : okMsg);
    if (toastMsg) showToast(typeof toastMsg === "function" ? toastMsg(res) : toastMsg, "success");
    return res;
  } catch (err) {
    const msg = formatGasActionError(err, errFallback);
    if (statusId) setStatus(statusId, msg, true);
    else showToast(msg, "error");
    return null;
  } finally {
    if (btn) btn.disabled = false;
  }
}

function loadChartJs() {
  if (typeof Chart !== "undefined") return Promise.resolve();
  return chartJsPromise || (chartJsPromise = new Promise((resolve, reject) => {
    const s = Object.assign(document.createElement("script"), { src: "https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js" });
    s.onload = () => resolve();
    s.onerror = () => { chartJsPromise = null; reject(new Error("No se pudo cargar Chart.js")); };
    document.body.appendChild(s);
  }));
}

window._abrirAccesoAdminReal = function () {
  montarDomAdmin();
  switchTab("tabTaller");
  if ($("filtroEstatusTaller") && !$("filtroEstatusTaller").options.length) {
    $("filtroEstatusTaller").innerHTML = `<option value="">Todos los estatus</option>` + STATUS_KEYS.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
  }
  if ($("editEstatus") && !$("editEstatus").options.length) {
    $("editEstatus").innerHTML = STATUS_KEYS.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
  }
  const hoy = formatIsoDate(new Date());
  ["admCitaFecha", "admDispFecha", "loteFecha", "finFechaFiltro", "gastoFecha", "cruceFecha"].forEach(id => { if ($(id) && !$(id).value) $(id).value = hoy; });
  actualizarSelectFranjaAdmin();
  initCropDrag();
  const logged = Boolean(currentAdminPin && currentAdminRole);
  $("adminLoginBox").style.display = logged ? "none" : "block";
  $("tallerWorkspace").style.display = logged ? "block" : "none";
  if (logged) { aplicarPermisosRolAdmin(); cargarPanelTaller(); }
  else $("adminPinInput")?.focus();
};

function aplicarPermisosRolAdmin() {
  const isMaster = currentAdminRole === "master", badge = $("adminRoleBadge");
  if (badge) {
    badge.className = "admin-role-pill " + (isMaster ? "master" : "staff");
    badge.textContent = isMaster ? "👑 Admin Mayor (Acceso Total)" : "📋 Rango Citas (Operador)";
  }
  document.querySelectorAll("[data-master-only='true']").forEach(el => { el.style.display = isMaster ? "" : "none"; });
  if (!isMaster && activeAdminSection !== "admSecCitas") switchAdminSection("admSecCitas", $("admTabBtnCitas"));
}

async function iniciarSesionAdmin(ev) {
  ev.preventDefault();
  const pin = ($("adminPinInput")?.value || "").trim();
  if (!pin) return;
  await runAdminAction({
    btnId: "btnLoginAdmin", statusId: "adminLoginMsg", payload: { action: "authPin", pin },
    loadingMsg: "Verificando PIN en la bóveda...", okMsg: "", errFallback: "Clave incorrecta.",
    onOk: async res => {
      if (!res.role) throw new Error("Clave incorrecta.");
      currentAdminPin = pin; currentAdminRole = res.role; $("adminPinInput").value = "";
      $("adminLoginBox").style.display = "none"; $("tallerWorkspace").style.display = "block";
      aplicarPermisosRolAdmin(); await cargarPanelTaller();
    }
  });
}

function cerrarSesionAdmin() {
  currentAdminPin = currentAdminRole = "";
  ordenesAdmin = clientesAdmin = gastosAdmin = crucesAdmin = facturasAdmin = inventarioAdmin = [];
  cerrarEditor();
  $("tallerWorkspace").style.display = "none"; $("adminLoginBox").style.display = "block";
  setStatus("tallerStatusMsg", "");
}

function switchAdminSection(secId, btn) {
  if (currentAdminRole !== "master" && secId !== "admSecCitas") return;
  activeAdminSection = secId;
  document.querySelectorAll(".admin-section, .admin-subtab-btn").forEach(el => el.classList.remove("active"));
  $(secId)?.classList.add("active"); btn?.classList.add("active");
  const handlers = { admSecFinanzas: renderFinanzasPanel, admSecFacturas: renderTablaFacturasAdmin, admSecLotes: renderTablaLotesAdmin, admSecFidelidad: renderTablaClientesAdmin, admSecInventario: renderAdminServicesList };
  handlers[secId]?.();
}

async function cargarPanelTaller() {
  if (!currentAdminPin) return;
  await runAdminAction({
    statusId: "tallerStatusMsg", payload: { action: "adminList" },
    loadingMsg: "Cargando datos del taller desde Google Sheets...", errFallback: "Error al cargar el panel.",
    okMsg: () => `Sincronizado (${ordenesAdmin.length} órdenes).`,
    onOk: res => {
      currentAdminRole = res.role || currentAdminRole; aplicarPermisosRolAdmin();
      $("gasOutdatedBanner")?.classList.toggle("show", res.version !== EXPECTED_GAS_VERSION);
      ordenesAdmin = Array.isArray(res.orders) ? res.orders : [];
      if (Array.isArray(res.services)) { servicesCatalog = mergeServicesWithDefaults(res.services); renderServicesCatalog(); }
      if (res.config) applyCloudConfig(res.config);
      if (res.availability) applyAvailabilityData(res.availability);
      if (currentAdminRole === "master") {
        clientesAdmin = res.clients || []; gastosAdmin = res.gastos || []; crucesAdmin = res.cruces || [];
        facturasAdmin = res.facturas || []; inventarioAdmin = res.inventario || [];
      }
      renderTablaTaller(); renderAdminAvailabilityTable();
      if (currentAdminRole === "master") {
        renderAdminServicesList(); renderTablaClientesAdmin(); renderTablaFacturasAdmin(); renderTablaLotesAdmin();
        if (activeAdminSection === "admSecFinanzas") renderFinanzasPanel();
      }
    }
  });
}

// ==================== CITAS MANUALES Y DISPONIBILIDAD ====================
function actualizarSelectFranjaAdmin() {
  const sel = $("admCitaFranja");
  if (sel) sel.innerHTML = BUSINESS_TIME_SLOTS.map(s => `<option value="${esc(s.value)}">${esc(s.value)}</option>`).join("");
}

function toggleAdmCitaDireccion() {
  const isDom = $("admCitaModalidad")?.value === "A domicilio";
  if ($("admCitaDirWrap")) $("admCitaDirWrap").style.display = isDom ? "block" : "none";
  if ($("admCitaDir")) $("admCitaDir").required = isDom;
}

async function crearCitaDesdeAdmin(ev) {
  ev.preventDefault();
  const tel10 = sanitizeUs10DigitsValue($("admCitaTel").value), modalidad = $("admCitaModalidad").value, dir = ($("admCitaDir")?.value || "").trim();
  if (tel10.length !== 10) return setStatus("admCitaStatusMsg", "El WhatsApp debe tener 10 dígitos de EE. UU.", true);
  if (modalidad === "A domicilio" && !dir) return setStatus("admCitaStatusMsg", "Indica la dirección para servicio a domicilio.", true);
  await runAdminAction({
    btnId: "btnAdmCrearCita", statusId: "admCitaStatusMsg", loadingMsg: "Registrando cita...", errFallback: "Error al registrar cita.",
    payload: {
      action: "createTurno", cliente_nombre: $("admCitaNombre").value.trim(), cliente_telefono: `+1 ${tel10}`,
      hora_aproximada: `${$("admCitaFecha").value} | ${$("admCitaFranja").value}`, modalidad,
      direccion_referencia: modalidad === "A domicilio" ? dir : "", metodo_pago: $("admCitaPago").value,
      modelo: $("admCitaVehiculo").value.trim(), placa: $("admCitaPlaca").value.trim().toUpperCase(), servicios: $("admCitaServicios").value.trim()
    },
    okMsg: r => `Cita ${r.data?.id || ""} registrada.`, toastMsg: r => `Cita ${r.data?.id || ""} registrada.`,
    onOk: async () => { $("formAdminCrearCita").reset(); $("admCitaFecha").value = formatIsoDate(new Date()); toggleAdmCitaDireccion(); await cargarPanelTaller(); }
  });
}

function renderAdminAvailabilityTable() {
  const body = $("adminDisponibilidadBody"); if (!body) return;
  const fecha = $("admDispFecha")?.value || formatIsoDate(new Date());
  body.innerHTML = BUSINESS_TIME_SLOTS.map(slot => {
    const i = getSlotAvailability(fecha, slot.value);
    const badge = i.busy ? `<span class="badge st-en-reparacion">⛔ OCUPADO</span>` : `<span class="badge st-completada">✅ Libre</span>`;
    return `<tr><td><b>${esc(slot.value)}</b></td><td>${i.online}</td><td><div class="action-btns" style="align-items:center;"><button type="button" class="btn btn-soft btn-sm" onclick="cambiarWalkinsAdmin('${esc(fecha)}','${esc(slot.value)}',-1)">−</button><b>${i.walkins}</b><button type="button" class="btn btn-soft btn-sm" onclick="cambiarWalkinsAdmin('${esc(fecha)}','${esc(slot.value)}',1)">+</button></div></td><td><b>${i.total} / ${i.maxPerSlot}</b></td><td>${badge}</td><td><button type="button" class="btn ${i.manualBusy ? "btn-soft" : "btn-danger"} btn-sm" onclick="toggleOcupadoManualAdmin('${esc(fecha)}','${esc(slot.value)}',${!i.manualBusy})">${i.manualBusy ? "Liberar hora" : "Marcar OCUPADO"}</button></td></tr>`;
  }).join("");
}

const saveDisp = (payload, loadingMsg, okMsg, toastMsg) => runAdminAction({
  statusId: "admDispStatusMsg", allowGet: true, loadingMsg, okMsg, toastMsg,
  payload: Object.assign({ action: "saveDisponibilidad" }, payload),
  onOk: r => { if (r.availability) applyAvailabilityData(r.availability); }
});
const cambiarWalkinsAdmin = (fecha, franja, delta_walkins) => saveDisp({ fecha, franja, delta_walkins }, "Actualizando walk-ins...", "Disponibilidad actualizada.");
const toggleOcupadoManualAdmin = (fecha, franja, ocupado_manual) => saveDisp({ fecha, franja, ocupado_manual }, "Actualizando estado...", ocupado_manual ? "Franja marcada como OCUPADO." : "Franja liberada.");
function guardarMaxClientesHoraAdmin() {
  if (currentAdminRole !== "master") return;
  const maxVal = parseInt($("admDispMaxClientes")?.value || "3", 10) || 3;
  return saveDisp({ max_clientes_hora: maxVal }, "Guardando límite...", `Límite guardado: ${maxVal} clientes/hora.`, "Límite por hora actualizado.");
}

// ==================== TABLA Y EDITOR DE ÓRDENES ====================
function renderTablaTaller() {
  const body = $("tallerBody"); if (!body) return;
  const q = ($("filtroTaller")?.value || "").trim().toLowerCase(), stFilter = ($("filtroEstatusTaller")?.value || "").trim(), isMaster = currentAdminRole === "master";
  const visitCounts = {};
  ordenesAdmin.forEach(o => { const k = normalizarTel(o.cliente_telefono) || normalizarPlaca(o.placa); if (k) visitCounts[k] = (visitCounts[k] || 0) + 1; });
  const rows = ordenesAdmin.filter(o => (!stFilter || o.estatus === stFilter) && (!q || `${o.id} ${o.cliente_nombre} ${o.cliente_telefono} ${o.modelo} ${o.placa} ${o.direccion_referencia} ${o.servicios}`.toLowerCase().includes(q)));
  if (!rows.length) return (body.innerHTML = emptyRow(6, "No hay órdenes que coincidan con el filtro."));
  body.innerHTML = rows.map(o => {
    const tel10 = normalizarTel(o.cliente_telefono), key = tel10 || normalizarPlaca(o.placa), visits = key ? (visitCounts[key] || 1) : 1;
    const waLink = tel10.length === 10 ? `<a class="btn-wa-mini" href="https://wa.me/1${tel10}?text=${encodeURIComponent(`Hola ${o.cliente_nombre}, te escribimos de AKAD Mobile Mechanics sobre tu orden ${o.id} (${o.estatus}).`)}" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>` : "";
    const paidBadge = isMaster && o.pagado ? `<span class="badge st-completada" style="margin-top:4px;">💵 Cobrada</span>` : "";
    const extraPill = isMaster && parseMoneyAmount(o.monto_extra) > 0 ? `<div class="extra-cat-pill">+Extra: ${formatUsd(parseMoneyAmount(o.monto_extra))}</div>` : "";
    return `<tr><td><b>${esc(o.id)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(o.hora_aproximada)}</div>${paidBadge}</td><td><b>${esc(o.cliente_nombre)}</b>${visits > 1 ? `<span class="visits-pill">${visits} visitas</span>` : ""}<div style="font-size:12px;">${esc(o.cliente_telefono)}</div>${waLink}</td><td><div>${esc(o.servicios || "—")}</div><div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${esc(o.metodo_pago)} · ${esc(o.modalidad)}${o.precio_final ? ` · <b>${esc(o.precio_final)}</b>` : ""}</div>${o.direccion_referencia ? `<div style="font-size:11px;color:#9A3412;">📍 ${esc(o.direccion_referencia)}</div>` : ""}${extraPill}</td><td><div>${esc(o.modelo || "—")}</div><div style="font-size:12px;font-weight:700;">${esc(o.placa || "—")}</div></td><td><span class="${badgeClass(o.estatus)}">${esc(o.estatus)}</span></td><td><div class="action-btns"><button type="button" class="btn btn-primary btn-sm" onclick="editarOrden('${esc(o.id)}')">Editar</button>${isMaster ? `<button type="button" class="btn btn-dark btn-sm" onclick="abrirModalFactura('${esc(o.id)}')">🧾</button>` : ""}${visits > 1 ? `<button type="button" class="btn btn-soft btn-sm" onclick="verHistorialCliente('${esc(o.id)}')">Historial</button>` : ""}</div></td></tr>`;
  }).join("");
}

function editarOrden(orderId) {
  const o = ordenesAdmin.find(x => x.id === orderId); if (!o) return;
  ordenActivaId = o.id;
  $("editOrdenId").textContent = o.id;
  $("editTelefono").value = o.cliente_telefono || ""; $("editModelo").value = o.modelo || ""; $("editPlaca").value = o.placa || "";
  $("editEstatus").value = STATUS_KEYS.includes(o.estatus) ? o.estatus : "En fila";
  $("editHora").value = o.hora_aproximada || ""; $("editMinutosTrabajo").value = o.minutos_trabajo || "";
  if (currentAdminRole === "master") {
    $("editPrecioFinal").value = o.precio_final || ""; $("editMontoExtra").value = o.monto_extra || "";
    $("editCostoRepuestos").value = o.costo_repuestos || ""; $("editTaxCobrado").value = o.tax_cobrado || "";
    $("editCategoriaExtra").value = o.categoria_extra || ""; $("editDetalleExtra").value = o.detalle_extra || "";
    $("editMetodoPago").value = ["POS", "PayPal", "Cash App", "Cash", "Mixto"].includes(o.metodo_pago) ? o.metodo_pago : (String(o.metodo_pago || "").startsWith("Mixto") ? "Mixto" : "POS");
    $("editFechaCobro").value = o.fecha_cobro || formatIsoDate(new Date()); $("editPagado").checked = Boolean(o.pagado);
    let d = {}; try { if (o.pago_desglose_json) d = JSON.parse(o.pago_desglose_json); } catch (_) {}
    $("mixtoPOS").value = d.POS || ""; $("mixtoPayPal").value = d.PayPal || ""; $("mixtoCashApp").value = d["Cash App"] || ""; $("mixtoCash").value = d.Cash || "";
    toggleEditPagoMixtoBox(); actualizarTotalEditorPreview();
  }
  renderObservacionesEditor(o); setStatus("editorStatusMsg", "");
  $("editorOrdenBox").style.display = "block"; $("editorOrdenBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function cerrarEditor() { ordenActivaId = null; if ($("editorOrdenBox")) $("editorOrdenBox").style.display = "none"; }
function onEditEstatusChange() { if (currentAdminRole === "master" && $("editEstatus").value === "Completada" && !$("editPagado").checked) { $("editPagado").checked = true; onEditPagadoToggle(); } }
function onEditPagadoToggle() { if ($("editPagado").checked && !$("editFechaCobro").value) $("editFechaCobro").value = formatIsoDate(new Date()); actualizarTotalEditorPreview(); }
function toggleEditPagoMixtoBox() { if ($("editPagoMixtoBox")) $("editPagoMixtoBox").style.display = $("editMetodoPago")?.value === "Mixto" ? "block" : "none"; actualizarTotalEditorPreview(); }

function actualizarTotalEditorPreview() {
  const total = parseMoneyAmount($("editPrecioFinal")?.value) + parseMoneyAmount($("editMontoExtra")?.value) + parseMoneyAmount($("editTaxCobrado")?.value);
  if ($("editTotalCobroPreview")) $("editTotalCobroPreview").textContent = `Total cobro: ${formatUsd(total)}`;
  if ($("editMetodoPago")?.value === "Mixto" && $("mixtoSumaInfo")) {
    const sum = ["mixtoPOS", "mixtoPayPal", "mixtoCashApp", "mixtoCash"].reduce((a, id) => a + parseMoneyAmount($(id).value), 0);
    $("mixtoSumaInfo").textContent = `Suma desglose: ${formatUsd(sum)} (Total orden: ${formatUsd(total)})`;
  }
}

async function guardarCambiosOrden() {
  if (!ordenActivaId) return;
  const payload = {
    action: "updateTurno", id: ordenActivaId, cliente_telefono: $("editTelefono").value.trim(), modelo: $("editModelo").value.trim(),
    placa: $("editPlaca").value.trim().toUpperCase(), estatus: $("editEstatus").value, hora_aproximada: $("editHora").value.trim(), minutos_trabajo: $("editMinutosTrabajo").value.trim()
  };
  if (currentAdminRole === "master") {
    Object.assign(payload, {
      precio_final: $("editPrecioFinal").value.trim(), monto_extra: $("editMontoExtra").value.trim(), costo_repuestos: $("editCostoRepuestos").value.trim(),
      tax_cobrado: $("editTaxCobrado").value.trim(), categoria_extra: $("editCategoriaExtra").value, detalle_extra: $("editDetalleExtra").value.trim(),
      metodo_pago: $("editMetodoPago").value, pagado: $("editPagado").checked,
      fecha_cobro: $("editPagado").checked ? ($("editFechaCobro").value || formatIsoDate(new Date())) : "",
      pago_desglose_json: $("editMetodoPago").value === "Mixto" ? JSON.stringify({ POS: parseMoneyAmount($("mixtoPOS").value), PayPal: parseMoneyAmount($("mixtoPayPal").value), "Cash App": parseMoneyAmount($("mixtoCashApp").value), Cash: parseMoneyAmount($("mixtoCash").value) }) : ""
    });
  }
  await runAdminAction({ btnId: "btnGuardarOrden", statusId: "editorStatusMsg", payload, loadingMsg: "Guardando cambios...", okMsg: "Orden actualizada.", toastMsg: `Orden ${ordenActivaId} guardada.`, errFallback: "Error al guardar.", onOk: cargarPanelTaller });
}

async function borrarOrdenPermanente(orderId) {
  if (currentAdminRole !== "master" || !orderId) return;
  if (!(await openConfirmModal("Borrar orden permanentemente", `¿Seguro que deseas eliminar la orden ${orderId} y sus observaciones? Esta acción no se puede deshacer.`, "Sí, borrar"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "deleteTurno", id: orderId }, toastMsg: `Orden ${orderId} eliminada.`, errFallback: "Error al borrar orden.", onOk: async () => { cerrarEditor(); await cargarPanelTaller(); } });
}

function renderObservacionesEditor(o) {
  const list = $("obsLista"); if (!list) return;
  const obs = Array.isArray(o?.observaciones) ? o.observaciones : [];
  list.innerHTML = obs.length ? obs.map(x => `<div class="obs-item"><div class="obs-meta">${esc(x.fecha_hora)} • ${esc(x.mecanico)}</div><div>${esc(x.texto)}</div></div>`).join("") : `<div style="font-size:12px;color:var(--muted);">Sin observaciones registradas.</div>`;
}

async function agregarObservacion() {
  const texto = ($("obsTexto")?.value || "").trim();
  if (!ordenActivaId || !texto) return;
  await runAdminAction({
    btnId: "btnAgregarObs", allowGet: true, toastMsg: "Observación agregada.", errFallback: "Error al agregar observación.",
    payload: { action: "addObservacion", orden_id: ordenActivaId, mecanico: ($("obsMecanico")?.value || "").trim() || "Taller", texto },
    onOk: async () => { $("obsTexto").value = ""; await cargarPanelTaller(); const u = ordenesAdmin.find(x => x.id === ordenActivaId); if (u) renderObservacionesEditor(u); }
  });
}

function verHistorialCliente(orderId) {
  const o = ordenesAdmin.find(x => x.id === orderId); if (!o) return;
  const tel = normalizarTel(o.cliente_telefono), placa = normalizarPlaca(o.placa);
  const matches = ordenesAdmin.filter(x => (tel && normalizarTel(x.cliente_telefono) === tel) || (placa && normalizarPlaca(x.placa) === placa));
  $("historialTitulo").textContent = `${o.cliente_nombre} (${matches.length} visitas)`;
  $("historialContenido").innerHTML = matches.map(m => `<div style="padding:6px 0;border-bottom:1px solid #E2E8F0;"><b>${esc(m.id)}</b> · ${esc(m.hora_aproximada)} · <span class="${badgeClass(m.estatus)}">${esc(m.estatus)}</span><br>${esc(m.servicios)} ${m.precio_final ? `— <b>${esc(m.precio_final)}</b>` : ""}</div>`).join("");
  $("historialBox").style.display = "block";
}

// ==================== FACTURAS FLORIDA (HOJA CARTA + MARCA DE AGUA + DRIVE) ====================
function numeroALetrasUsd(monto) {
  const cts = Math.round(Math.max(0, Number(monto) || 0) * 100), dol = Math.floor(cts / 100), cen = cts % 100;
  const u = ["","UN","DOS","TRES","CUATRO","CINCO","SEIS","SIETE","OCHO","NUEVE","DIEZ","ONCE","DOCE","TRECE","CATORCE","QUINCE","DIECISÉIS","DIECISIETE","DIECIOCHO","DIECINUEVE","VEINTE","VEINTIÚN","VEINTIDÓS","VEINTITRÉS","VEINTICUATRO","VEINTICINCO","VEINTISÉIS","VEINTISIETE","VEINTIOCHO","VEINTINUEVE"];
  const t = ["","","","TREINTA","CUARENTA","CINCUENTA","SESENTA","SETENTA","OCHENTA","NOVENTA"], h = ["","CIENTO","DOSCIENTOS","TRESCIENTOS","CUATROCIENTOS","QUINIENTOS","SEISCIENTOS","SETECIENTOS","OCHOCIENTOS","NOVECIENTOS"];
  const c999 = n => !n ? "" : n === 100 ? "CIEN" : [Math.floor(n / 100) ? h[Math.floor(n / 100)] : "", (n % 100) < 30 ? u[n % 100] : (n % 10 === 0 ? t[Math.floor((n % 100) / 10)] : `${t[Math.floor((n % 100) / 10)]} Y ${u[n % 10]}`)].filter(Boolean).join(" ");
  const conv = n => !n ? "CERO" : [Math.floor(n / 1e6) ? (Math.floor(n / 1e6) === 1 ? "UN MILLÓN" : `${c999(Math.floor(n / 1e6))} MILLONES`) : "", Math.floor((n % 1e6) / 1e3) ? (Math.floor((n % 1e6) / 1e3) === 1 ? "MIL" : `${c999(Math.floor((n % 1e6) / 1e3))} MIL`) : "", c999(n % 1e3)].filter(Boolean).join(" ");
  return `${!dol ? "CERO DÓLARES" : dol === 1 ? "UN DÓLAR" : `${conv(dol)} DÓLARES`} CON ${String(cen).padStart(2, "0")}/100 USD`;
}

function toggleInvPagoMixtoBox() {
  if ($("invPagoMixtoBox")) $("invPagoMixtoBox").style.display = $("invMetodoPago")?.value === "Mixto" ? "block" : "none";
  recalcularTotalesFactura();
}

function abrirModalFactura(orderId) {
  if (currentAdminRole !== "master") return;
  const o = ordenesAdmin.find(x => x.id === orderId);
  invoiceOrderId = o ? o.id : "";
  $("invNumberLabel").textContent = o ? `INV-${o.id}` : `INV-${Date.now().toString().slice(-6)}`;
  $("invFecha").value = o?.fecha_cobro || formatIsoDate(new Date());
  $("invMvReg").value = localStorage.getItem("akad_mv_reg") || "";
  $("invClienteNombre").value = o?.cliente_nombre || "";
  $("invClienteTel").value = o?.cliente_telefono || "";
  $("invClienteDir").value = o?.direccion_referencia || "";
  $("invVehiculo").value = o?.modelo || "";
  $("invPlaca").value = o?.placa || "";
  $("invMillaje").value = ""; $("invVin").value = ""; $("invShopFee").value = "0";
  $("invCostoInterno").value = o?.costo_repuestos || "0";
  $("invGarantia").value = "Repuestos: 1 año de garantía (Parts: 1-Year Warranty). Mano de obra: 30 días.";
  $("invNotas").value = "";
  $("invMetodoPago").value = ["Cash", "POS", "PayPal", "Cash App", "Mixto"].includes(o?.metodo_pago) ? o.metodo_pago : (String(o?.metodo_pago || "").startsWith("Mixto") ? "Mixto" : "Cash");
  $("invTaxMode").value = "exclusive";
  const rDef = document.querySelector('input[name="invTaxCase"][value="parts_labor"]'); if (rDef) rDef.checked = true;
  ["invMixtoPOS", "invMixtoPayPal", "invMixtoCashApp", "invMixtoCash"].forEach(id => { if ($(id)) $(id).value = ""; });
  if (o?.pago_desglose_json) {
    try { const m = JSON.parse(o.pago_desglose_json); $("invMixtoPOS").value = m.POS || ""; $("invMixtoPayPal").value = m.PayPal || ""; $("invMixtoCashApp").value = m["Cash App"] || ""; $("invMixtoCash").value = m.Cash || ""; } catch (_) {}
  }
  $("invLinesContainer").innerHTML = "";
  let loaded = false;
  if (o?.factura_json) {
    try {
      const f = JSON.parse(o.factura_json);
      if (f.fecha) $("invFecha").value = f.fecha;
      if (f.mvReg) $("invMvReg").value = f.mvReg;
      if (f.cliente_dir) $("invClienteDir").value = f.cliente_dir;
      if (f.millaje) $("invMillaje").value = f.millaje;
      if (f.vin) $("invVin").value = f.vin;
      if (f.shopFee !== undefined) $("invShopFee").value = f.shopFee;
      if (f.garantia) $("invGarantia").value = f.garantia;
      if (f.notas) $("invNotas").value = f.notas;
      if (f.metodo_pago) $("invMetodoPago").value = f.metodo_pago;
      if (f.taxMode) $("invTaxMode").value = f.taxMode;
      const tc = f.taxCase || (f.applyTax === false ? "labor_only" : "parts_labor");
      const rEl = document.querySelector(`input[name="invTaxCase"][value="${tc}"]`); if (rEl) rEl.checked = true;
      if (f.pago_desglose) { $("invMixtoPOS").value = f.pago_desglose.POS || ""; $("invMixtoPayPal").value = f.pago_desglose.PayPal || ""; $("invMixtoCashApp").value = f.pago_desglose["Cash App"] || ""; $("invMixtoCash").value = f.pago_desglose.Cash || ""; }
      if (Array.isArray(f.lines) && f.lines.length) { f.lines.forEach(l => agregarLineaFactura(l.desc, l.type, l.cond || "New", l.qty, l.unit)); loaded = true; }
    } catch (_) {}
  }
  if (!loaded) {
    agregarLineaFactura(o?.servicios || "Diagnostic & Repair Service", "labor", "N/A", 1, parseMoneyAmount(o?.precio_final));
    if (parseMoneyAmount(o?.monto_extra) > 0) agregarLineaFactura(o.detalle_extra || o.categoria_extra || "Extra Service / Parts", "part", "New", 1, parseMoneyAmount(o.monto_extra));
  }
  toggleInvPagoMixtoBox();
  $("invoiceModalBackdrop").classList.add("open");
}

const abrirModalFacturaLibre = () => abrirModalFactura("");
const cerrarModalFactura = () => $("invoiceModalBackdrop")?.classList.remove("open");

function agregarLineaFactura(desc, type, cond, qty, unit) {
  const row = Object.assign(document.createElement("div"), { className: "akad-inv-line-row" });
  const c = cond || (type === "labor" ? "N/A" : "New");
  row.innerHTML = `<input type="text" class="inv-desc" placeholder="Descripción..." value="${esc(desc || "")}" oninput="recalcularTotalesFactura()" />
    <select class="inv-type" onchange="recalcularTotalesFactura()"><option value="part" ${type === "part" ? "selected" : ""}>Part / Repuesto</option><option value="labor" ${type === "labor" ? "selected" : ""}>Labor / Mano Obra</option></select>
    <select class="inv-cond" onchange="recalcularTotalesFactura()"><option value="New" ${c === "New" ? "selected" : ""}>New (Nueva)</option><option value="Used" ${c === "Used" ? "selected" : ""}>Used (Usada)</option><option value="Rebuilt" ${c === "Rebuilt" ? "selected" : ""}>Rebuilt</option><option value="Reconditioned" ${c === "Reconditioned" ? "selected" : ""}>Recond.</option><option value="Warranty" ${c === "Warranty" ? "selected" : ""}>Warranty $0</option><option value="N/A" ${c === "N/A" ? "selected" : ""}>N/A (Labor)</option></select>
    <input type="number" class="inv-qty" min="1" step="1" value="${Number(qty) || 1}" oninput="recalcularTotalesFactura()" />
    <input type="number" class="inv-unit" min="0" step="0.01" value="${Number(unit) || 0}" oninput="recalcularTotalesFactura()" />
    <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove();recalcularTotalesFactura()">✕</button>`;
  $("invLinesContainer").appendChild(row);
  recalcularTotalesFactura();
}

function calcularDatosFacturaActual() {
  const lines = Array.from(document.querySelectorAll("#invLinesContainer .akad-inv-line-row")).map(r => {
    const qty = Math.max(1, parseFloat(r.querySelector(".inv-qty").value) || 1), unit = Math.max(0, parseFloat(r.querySelector(".inv-unit").value) || 0);
    const type = r.querySelector(".inv-type").value, cond = r.querySelector(".inv-cond").value;
    return { desc: r.querySelector(".inv-desc").value.trim(), type, cond: type === "labor" ? "N/A" : cond, qty, unit, total: qty * unit };
  }).filter(l => l.desc || l.total > 0);
  const shopFee = Math.max(0, parseFloat($("invShopFee")?.value) || 0);
  const rawSum = lines.reduce((s, l) => s + l.total, 0) + shopFee;
  const taxCase = document.querySelector('input[name="invTaxCase"]:checked')?.value || "parts_labor";
  const taxMode = $("invTaxMode")?.value || "exclusive";
  const applyTax = taxCase !== "labor_only";
  let subtotal = rawSum, tax = 0, total = rawSum;
  if (applyTax) {
    if (taxMode === "inclusive") { subtotal = Number((rawSum / (1 + FL_TAX_RATE)).toFixed(2)); tax = Number((rawSum - subtotal).toFixed(2)); total = Number(rawSum.toFixed(2)); }
    else { subtotal = Number(rawSum.toFixed(2)); tax = Number((subtotal * FL_TAX_RATE).toFixed(2)); total = Number((subtotal + tax).toFixed(2)); }
  } else { subtotal = Number(rawSum.toFixed(2)); total = subtotal; }

  const metodo_pago = $("invMetodoPago")?.value || "Cash";
  const pago_desglose = metodo_pago === "Mixto" ? {
    POS: parseMoneyAmount($("invMixtoPOS")?.value), PayPal: parseMoneyAmount($("invMixtoPayPal")?.value),
    "Cash App": parseMoneyAmount($("invMixtoCashApp")?.value), Cash: parseMoneyAmount($("invMixtoCash")?.value)
  } : null;
  const mvReg = ($("invMvReg")?.value || "").trim();
  if (mvReg) try { localStorage.setItem("akad_mv_reg", mvReg); } catch (_) {}

  return {
    factura_id: $("invNumberLabel").textContent.trim(), orden_id: invoiceOrderId || "", fecha: $("invFecha")?.value || formatIsoDate(new Date()),
    mvReg, cliente_nombre: $("invClienteNombre").value.trim(), cliente_telefono: $("invClienteTel").value.trim(), cliente_dir: ($("invClienteDir")?.value || "").trim(),
    vehiculo: $("invVehiculo").value.trim(), placa: $("invPlaca").value.trim().toUpperCase(),
    millaje: $("invMillaje").value.trim(), vin: $("invVin").value.trim().toUpperCase(),
    shopFee, taxCase, taxMode, applyTax, lines, subtotal, tax, total, metodo_pago, pago_desglose,
    garantia: ($("invGarantia")?.value || "").trim(), notas: ($("invNotas")?.value || "").trim(),
    costo_repuestos: parseFloat($("invCostoInterno")?.value) || 0
  };
}

function buildInvoiceInnerHtml(d) {
  const logoSrc = akadLogoConfig ? imgUrl(akadLogoConfig, 420) : "";
  const wmHtml = logoSrc ? `<img class="akad-inv-wm" src="${esc(logoSrc)}" alt="" />` : "";
  const brandLogo = logoSrc ? `<img class="akad-inv-logo" src="${esc(logoSrc)}" alt="AKAD" />` : `<div style="font-size:20px;font-weight:900;color:#F26522;">AKAD</div>`;
  const rowsHtml = d.lines.length ? d.lines.map(l => `<tr><td style="text-align:center;">${l.qty}</td><td><b>${esc(l.desc || "Service")}</b> <span style="color:#5E5954;font-size:10px;">(${l.type === "part" ? `Part · ${esc(l.cond)}` : "Labor"})</span></td><td style="text-align:right;">${formatUsd(l.unit)}</td><td style="text-align:right;"><b>${formatUsd(l.total)}</b></td></tr>`).join("") : `<tr><td colspan="4" style="text-align:center;color:#5E5954;">Agrega ítems para ver el desglose</td></tr>`;
  const payText = d.metodo_pago === "Mixto" && d.pago_desglose
    ? "MIXTO (" + (Object.entries(d.pago_desglose).filter(([, v]) => v > 0).map(([k, v]) => `${k}: ${formatUsd(v)}`).join(" · ") || "Por detallar") + ")"
    : d.metodo_pago.toUpperCase();
  const taxNote = !d.applyTax ? "0% — Labor Only Exempt (FL § 212)" : `6.5% FL Sales Tax${d.taxMode === "inclusive" ? " (Included)" : ""}`;

  return `${wmHtml}<div class="akad-inv-content">
    <div class="akad-inv-head">
      <div style="display:flex;align-items:center;gap:10px;">${brandLogo}<div><div style="font-size:15px;font-weight:900;color:#FFB996;">AKAD Mobile Mechanics Car Repair &amp; Maintenance LLC</div><div style="font-size:10.5px;color:#E5DDD5;line-height:1.4;">549 N Goldenrod Rd Ste 5, Orlando, FL 32807-8219<br>Tel/WhatsApp: +1 321-914-6552 · ${esc(akadEmailConfig)}</div></div></div>
      <div style="text-align:right;font-size:10.5px;line-height:1.45;"><b>FL Sales Tax #:</b> 58-8020199366-3<br>${d.mvReg ? `<b>FL MV Reg #:</b> ${esc(d.mvReg)}<br>` : ""}<span class="akad-inv-paid-stamp" style="margin-top:4px;background:rgba(22,163,74,.18);color:#86EFAC;border-color:#86EFAC;">PAID / PAGADO</span></div>
    </div>
    <table class="akad-inv-table">
      <tr><td colspan="2" style="text-align:center;font-size:13px;font-weight:900;">REPAIR INVOICE / FACTURA DE SERVICIO</td><td class="akad-inv-num" style="width:155px;">${esc(d.factura_id)}</td></tr>
      <tr><td><b>CLIENTE / BILL TO:</b> ${esc(d.cliente_nombre || "—")}</td><td><b>TEL:</b> ${esc(d.cliente_telefono || "—")}</td><td><b>FECHA:</b> ${esc(d.fecha)}</td></tr>
      ${d.cliente_dir ? `<tr><td colspan="3"><b>DIRECCIÓN:</b> ${esc(d.cliente_dir)}</td></tr>` : ""}
      <tr><td><b>VEHÍCULO:</b> ${esc(d.vehiculo || "—")}</td><td><b>PLACA:</b> ${esc(d.placa || "—")} · <b>ODÓMETRO:</b> ${esc(d.millaje || "—")}</td><td><b>VIN:</b> ${esc(d.vin || "—")}</td></tr>
      <tr><td colspan="3"><b>MÉTODO DE PAGO:</b> ${esc(payText)}</td></tr>
    </table>
    <table class="akad-inv-table">
      <thead><tr><th style="width:52px;">QTY</th><th>DESCRIPCIÓN / TIPO / CONDICIÓN</th><th style="width:82px;">UNIT</th><th style="width:90px;">TOTAL</th></tr></thead>
      <tbody>${rowsHtml}${d.shopFee > 0 ? `<tr><td style="text-align:center;">1</td><td>Shop Supplies / Waste Disposal Fee</td><td style="text-align:right;">${formatUsd(d.shopFee)}</td><td style="text-align:right;"><b>${formatUsd(d.shopFee)}</b></td></tr>` : ""}</tbody>
      <tfoot>
        <tr><td colspan="3" style="text-align:right;"><b>SUBTOTAL:</b></td><td style="text-align:right;"><b>${formatUsd(d.subtotal)}</b></td></tr>
        <tr><td colspan="3" style="text-align:right;"><b>${esc(taxNote)}:</b></td><td style="text-align:right;"><b>${formatUsd(d.tax)}</b></td></tr>
        <tr style="background:rgba(242,101,34,.14);"><td colspan="3" style="text-align:right;font-size:13px;"><b>TOTAL PAID (USD):</b></td><td style="text-align:right;font-size:13px;"><b>${formatUsd(d.total)}</b></td></tr>
      </tfoot>
    </table>
    <div class="akad-inv-box"><b>SON / AMOUNT IN WORDS:</b> ${esc(numeroALetrasUsd(d.total))}</div>
    ${d.garantia ? `<div class="akad-inv-box"><b>GARANTÍA / WARRANTY:</b> ${esc(d.garantia)}</div>` : ""}
    ${d.notas ? `<div class="akad-inv-box"><b>NOTAS:</b> ${esc(d.notas)}</div>` : ""}
    <div style="display:flex;justify-content:space-between;gap:24px;margin-top:26px;font-size:10.5px;text-align:center;">
      <div style="flex:1;border-top:1px solid #2A2624;padding-top:4px;"><b>AKAD Mobile Mechanics</b><br>Authorized Signature</div>
      <div style="flex:1;border-top:1px solid #2A2624;padding-top:4px;"><b>${esc(d.cliente_nombre || "Customer")}</b><br>Customer Signature / Received</div>
    </div>
    <div style="text-align:center;font-size:9.5px;color:#5E5954;margin-top:12px;">Keep this slip for reference · Florida Motor Vehicle Repair Act (F.S. § 559.911)</div>
  </div>`;
}

function recalcularTotalesFactura() {
  const d = calcularDatosFacturaActual();
  if ($("invPreviewSheet")) $("invPreviewSheet").innerHTML = buildInvoiceInnerHtml(d);
  const ganancia = d.subtotal - d.costo_repuestos;
  if ($("invProfitBox")) {
    $("invProfitBox").innerHTML = `<span>Subtotal: ${formatUsd(d.subtotal)} · Costo Rep: ${formatUsd(d.costo_repuestos)}</span><span style="color:${ganancia >= 0 ? "#065F46" : "#B91C1C"};">Ganancia Neta Est.: ${formatUsd(ganancia)}</span>`;
  }
  if (d.metodo_pago === "Mixto" && d.pago_desglose && $("invMixtoSumaInfo")) {
    const sum = Object.values(d.pago_desglose).reduce((a, b) => a + b, 0);
    const diff = Number((d.total - sum).toFixed(2));
    $("invMixtoSumaInfo").textContent = `Suma desglose: ${formatUsd(sum)} / Total factura: ${formatUsd(d.total)}` + (Math.abs(diff) > 0.01 ? ` (Diferencia: ${formatUsd(diff)})` : " ✅ Cuadra exacto");
  }
}

function buildInvoicePrintHtml(d) {
  return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>${esc(d.factura_id)}</title><style>@page{size:letter portrait;margin:10mm;}body{font-family:Arial,sans-serif;color:#141417;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}${ADMIN_INVOICE_CSS}.akad-inv-sheet{border:none;box-shadow:none;padding:0;min-height:auto;}</style></head><body><div class="akad-inv-sheet">${buildInvoiceInnerHtml(d)}</div></body></html>`;
}

function enviarFacturaWhatsApp() {
  const d = calcularDatosFacturaActual(), tel10 = normalizarTel(d.cliente_telefono);
  const payTxt = d.metodo_pago === "Mixto" && d.pago_desglose ? Object.entries(d.pago_desglose).filter(([, v]) => v > 0).map(([k, v]) => `${k}: ${formatUsd(v)}`).join(" + ") : d.metodo_pago;
  const msg = [`*INVOICE / FACTURA ${d.factura_id} — AKAD Mobile Mechanics*`, `Fecha: ${d.fecha}`, d.cliente_nombre ? `Cliente: ${d.cliente_nombre}` : null, d.vehiculo ? `Vehículo: ${d.vehiculo}${d.placa ? " (" + d.placa + ")" : ""}` : null, `Total Pagado: ${formatUsd(d.total)} (${payTxt})`, d.garantia ? `Garantía: ${d.garantia}` : null, "", "549 N Goldenrod Rd Ste 5, Orlando, FL · +1 321-914-6552"].filter(Boolean).join("\n");
  window.open(`https://wa.me/${tel10.length === 10 ? "1" + tel10 : ""}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

async function guardarFacturaEnOrden() {
  const d = calcularDatosFacturaActual();
  await runAdminAction({
    btnId: "btnGuardarFacturaOrden", toastMsg: `Factura ${d.factura_id} guardada en Google Drive.`, errFallback: "Error al guardar factura.",
    payload: { action: "saveFacturaDrive", factura_id: d.factura_id, orden_id: d.orden_id, fecha: d.fecha, cliente_nombre: d.cliente_nombre, cliente_telefono: d.cliente_telefono, vehiculo: d.vehiculo, placa: d.placa, subtotal: d.subtotal, tax: d.tax, total: d.total, costo_repuestos: d.costo_repuestos, factura_json: JSON.stringify(d), html_factura: buildInvoicePrintHtml(d) },
    onOk: async () => {
      if (d.orden_id) {
        try { await postApi({ action: "updateTurno", pin: currentAdminPin, id: d.orden_id, metodo_pago: d.metodo_pago, pago_desglose_json: d.pago_desglose ? JSON.stringify(d.pago_desglose) : "" }, { allowGetFallback: false }); } catch (_) {}
      }
      cerrarModalFactura(); await cargarPanelTaller();
    }
  });
}

function imprimirFacturaPDF() {
  const w = window.open("", "_blank");
  if (!w) return showToast("Habilita ventanas emergentes para imprimir.", "error");
  w.document.write(buildInvoicePrintHtml(calcularDatosFacturaActual())); w.document.close(); w.focus(); setTimeout(() => w.print(), 250);
}

function renderTablaFacturasAdmin() {
  const body = $("adminFacturasBody"); if (!body) return;
  const q = ($("filtroFacturasTexto")?.value || "").trim().toLowerCase(), fDate = ($("filtroFacturasFecha")?.value || "").trim();
  const rows = facturasAdmin.filter(f => (!fDate || f.fecha === fDate) && (!q || `${f.factura_id} ${f.orden_id} ${f.cliente_nombre} ${f.placa}`.toLowerCase().includes(q)));
  body.innerHTML = rows.length ? rows.map(f => `<tr><td><b>${esc(f.factura_id)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(f.fecha)} ${f.orden_id ? `· ${esc(f.orden_id)}` : ""}</div></td><td><b>${esc(f.cliente_nombre)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(f.vehiculo)} ${esc(f.placa)}</div></td><td>${formatUsd(f.subtotal)}<div style="font-size:11px;color:var(--muted);">Tax: ${formatUsd(f.tax)}</div></td><td><b>${formatUsd(f.total)}</b></td><td>${f.drive_url ? `<a class="btn btn-dark btn-sm" href="${esc(f.drive_url)}" target="_blank" rel="noopener noreferrer">📄 Ver PDF</a>` : "—"}</td></tr>`).join("") : emptyRow(5, "No hay facturas registradas.");
}

// ==================== LOTES / INVENTARIO ====================
async function guardarLoteInventarioAdmin(ev) {
  ev.preventDefault();
  await runAdminAction({
    btnId: "btnGuardarLote", statusId: "loteStatusMsg", loadingMsg: "Guardando lote...", okMsg: "Lote registrado y cargado al balance.", toastMsg: "Lote registrado.", errFallback: "Error al guardar lote.",
    payload: { action: "saveInventarioLote", fecha: $("loteFecha").value, producto: $("loteProducto").value.trim(), lote_ref: $("loteRef").value.trim(), cantidad: $("loteCantidad").value, costo_total: $("loteCostoTotal").value, proveedor: $("loteProveedor").value.trim(), metodo_pago: $("loteMetodoPago").value, notas: $("loteNotas").value.trim(), registrar_gasto: true },
    onOk: r => { $("formAdminLote").reset(); $("loteFecha").value = formatIsoDate(new Date()); inventarioAdmin = r.inventario || []; gastosAdmin = r.gastos || []; renderTablaLotesAdmin(); }
  });
}

async function eliminarLoteAdmin(id) {
  if (!(await openConfirmModal("Eliminar lote", `¿Eliminar el lote ${id} y su gasto asociado?`, "Sí, eliminar"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "deleteInventarioLote", id }, toastMsg: "Lote eliminado.", onOk: r => { inventarioAdmin = r.inventario || []; gastosAdmin = r.gastos || []; renderTablaLotesAdmin(); } });
}

function renderTablaLotesAdmin() {
  const body = $("adminLotesBody"); if (!body) return;
  const q = ($("filtroLotesAdmin")?.value || "").trim().toLowerCase();
  const rows = inventarioAdmin.filter(l => !q || `${l.producto} ${l.lote_ref} ${l.proveedor} ${l.fecha}`.toLowerCase().includes(q));
  body.innerHTML = rows.length ? rows.map(l => `<tr><td><b>${esc(l.fecha)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(l.lote_ref || l.id)}</div></td><td><b>${esc(l.producto)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(l.proveedor || "—")} ${l.notas ? `· ${esc(l.notas)}` : ""}</div></td><td>${l.cantidad} u. · ${formatUsd(l.costo_unitario)}/u</td><td><b>${formatUsd(l.costo_total)}</b><div style="font-size:11.5px;color:var(--muted);">${esc(l.metodo_pago)}</div></td><td><button type="button" class="btn btn-danger btn-sm" onclick="eliminarLoteAdmin('${esc(l.id)}')">✕</button></td></tr>`).join("") : emptyRow(5, "No hay lotes registrados.");
}

// ==================== FINANZAS, GASTOS Y CRUCES ====================
function seleccionarHoyFinanzas() { if ($("finFechaFiltro")) $("finFechaFiltro").value = formatIsoDate(new Date()); renderFinanzasPanel(); }

function inFinPeriod(isoDate, period, refIso) {
  if (period === "all") return true;
  if (!isoDate) return false;
  if (period === "day") return isoDate === refIso;
  if (period === "month") return isoDate.slice(0, 7) === refIso.slice(0, 7);
  if (period === "week") { const diff = (new Date(refIso + "T00:00:00") - new Date(isoDate + "T00:00:00")) / 86400000; return diff >= 0 && diff <= 6; }
  return true;
}

async function renderFinanzasPanel() {
  if (currentAdminRole !== "master") return;
  const period = $("finPeriodoFiltro")?.value || "month", refDate = $("finFechaFiltro")?.value || formatIsoDate(new Date());
  const paidOrders = ordenesAdmin.filter(o => o.pagado && inFinPeriod(o.fecha_cobro || String(o.fecha_registro || "").slice(0, 10), period, refDate));
  const fGastos = gastosAdmin.filter(g => inFinPeriod(g.fecha, period, refDate)), fCruces = crucesAdmin.filter(c => inFinPeriod(c.fecha, period, refDate));
  let ingresosBrutos = 0, totalTax = 0, totalRepuestos = 0, totalGastos = 0;
  const cuentas = { POS: { in: 0, out: 0, xfer: 0 }, PayPal: { in: 0, out: 0, xfer: 0 }, "Cash App": { in: 0, out: 0, xfer: 0 }, Cash: { in: 0, out: 0, xfer: 0 } };
  const extrasByCat = {}, srvStats = {};

  paidOrders.forEach(o => {
    const base = parseMoneyAmount(o.precio_final), extra = parseMoneyAmount(o.monto_extra), tax = parseMoneyAmount(o.tax_cobrado), rep = parseMoneyAmount(o.costo_repuestos), total = base + extra + tax;
    ingresosBrutos += total; totalTax += tax; totalRepuestos += rep;
    if (extra > 0) { const cat = o.categoria_extra || "Otro Extra"; (extrasByCat[cat] ||= { count: 0, total: 0 }).count++; extrasByCat[cat].total += extra; }
    let usedMixto = false;
    if (o.pago_desglose_json) { try { const d = JSON.parse(o.pago_desglose_json); Object.keys(cuentas).forEach(k => { if (Number(d[k]) > 0) { cuentas[k].in += Number(d[k]); usedMixto = true; } }); } catch (_) {} }
    if (!usedMixto) cuentas[cuentas[o.metodo_pago] ? o.metodo_pago : "POS"].in += total;
    const srvName = (String(o.servicios || "General").split(",")[0] || "General").trim().slice(0, 26);
    const st = (srvStats[srvName] ||= { count: 0, rev: 0, cost: 0, mins: 0, minCount: 0 });
    st.count++; st.rev += base + extra; st.cost += rep;
    const mins = parseFloat(o.minutos_trabajo); if (mins > 0) { st.mins += mins; st.minCount++; }
  });
  fGastos.forEach(g => { totalGastos += g.monto; cuentas[cuentas[g.metodo_pago] ? g.metodo_pago : "Cash"].out += g.monto; });
  fCruces.forEach(c => { if (cuentas[c.origen]) cuentas[c.origen].xfer -= c.monto; if (cuentas[c.destino]) cuentas[c.destino].xfer += c.monto; });

  const utilidadNeta = ingresosBrutos - totalTax - totalRepuestos - totalGastos;
  $("finKpiGrid").innerHTML = `<div class="finance-kpi-card highlight"><div class="finance-kpi-label">Ingresos Cobrados</div><div class="finance-kpi-val">${formatUsd(ingresosBrutos)}</div><div class="finance-kpi-sub">${paidOrders.length} orden(es) cobradas</div></div><div class="finance-kpi-card"><div class="finance-kpi-label">Gastos + Repuestos</div><div class="finance-kpi-val">${formatUsd(totalGastos + totalRepuestos)}</div><div class="finance-kpi-sub">Operativos: ${formatUsd(totalGastos)}</div></div><div class="finance-kpi-card"><div class="finance-kpi-label">FL Sales Tax (6.5%)</div><div class="finance-kpi-val">${formatUsd(totalTax)}</div><div class="finance-kpi-sub">Impuesto recaudado</div></div><div class="finance-kpi-card highlight"><div class="finance-kpi-label">Utilidad Neta Est.</div><div class="finance-kpi-val" style="color:${utilidadNeta >= 0 ? "#15803D" : "#B91C1C"};">${formatUsd(utilidadNeta)}</div><div class="finance-kpi-sub">Después de gastos y tax</div></div>`;
  const extrasRows = Object.entries(extrasByCat);
  $("finExtrasCatBody").innerHTML = extrasRows.length ? extrasRows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.count}</td><td><b>${formatUsd(v.total)}</b></td></tr>`).join("") : emptyRow(3, "Sin extras en el periodo.");
  $("finCuentasBody").innerHTML = Object.entries(cuentas).map(([k, c]) => `<tr><td><b>${esc(k)}</b></td><td>${formatUsd(c.in)}</td><td>${formatUsd(c.out)}</td><td>${formatUsd(c.xfer)}</td><td><b>${formatUsd(c.in - c.out + c.xfer)}</b></td></tr>`).join("");
  $("finGastosBody").innerHTML = fGastos.length ? fGastos.map(g => `<tr><td><b>${esc(g.concepto)}</b><div style="font-size:11px;color:var(--muted);">${esc(g.fecha)} · ${esc(g.categoria)}</div></td><td>${esc(g.metodo_pago)}</td><td><b>${formatUsd(g.monto)}</b></td><td><button type="button" class="btn btn-danger btn-sm" onclick="eliminarGastoAdmin('${esc(g.id)}')">✕</button></td></tr>`).join("") : emptyRow(4, "Sin gastos en el periodo.");
  $("finCrucesBody").innerHTML = fCruces.length ? fCruces.map(c => `<tr><td><b>${esc(c.origen)} → ${esc(c.destino)}</b><div style="font-size:11px;color:var(--muted);">${esc(c.fecha)} ${c.nota ? `· ${esc(c.nota)}` : ""}</div></td><td><b>${formatUsd(c.monto)}</b></td><td><button type="button" class="btn btn-danger btn-sm" onclick="eliminarCruceAdmin('${esc(c.id)}')">✕</button></td></tr>`).join("") : emptyRow(3, "Sin cruces en el periodo.");

  try {
    await loadChartJs();
    const top = Object.entries(srvStats).sort((a, b) => b[1].rev - a[1].rev).slice(0, 6), labels = top.map(([k]) => k), opt = { responsive: true, maintainAspectRatio: false };
    const draw = (id, cfg) => { chartInstances[id]?.destroy(); const ctx = $(id)?.getContext("2d"); if (ctx) chartInstances[id] = new Chart(ctx, cfg); };
    draw("chartServiciosTop", { type: "bar", data: { labels, datasets: [{ label: "Ventas ($)", data: top.map(([, v]) => v.rev), backgroundColor: "#F26522" }] }, options: opt });
    draw("chartRentabilidadSrv", { type: "bar", data: { labels, datasets: [{ label: "Neto ($)", data: top.map(([, v]) => v.rev - v.cost), backgroundColor: "#16A34A" }, { label: "Costo ($)", data: top.map(([, v]) => v.cost), backgroundColor: "#94A3B8" }] }, options: opt });
    draw("chartTiemposSrv", { type: "bar", data: { labels, datasets: [{ label: "Min promedio", data: top.map(([, v]) => v.minCount ? Math.round(v.mins / v.minCount) : 0), backgroundColor: "#2563EB" }] }, options: opt });
    draw("chartMetodosPago", { type: "doughnut", data: { labels: Object.keys(cuentas), datasets: [{ data: Object.values(cuentas).map(c => c.in), backgroundColor: ["#F26522", "#2563EB", "#16A34A", "#F59E0B"] }] }, options: opt });
  } catch (_) {}
}

async function guardarGastoAdmin(ev) {
  ev.preventDefault();
  await runAdminAction({
    btnId: "btnGuardarGasto", statusId: "gastoStatusMsg", toastMsg: "Gasto registrado.",
    payload: { action: "saveGasto", fecha: $("gastoFecha").value, monto: $("gastoMonto").value, categoria: $("gastoCategoria").value, metodo_pago: $("gastoMetodo").value, concepto: $("gastoConcepto").value.trim() },
    onOk: r => { $("formAdminGasto").reset(); $("gastoFecha").value = formatIsoDate(new Date()); gastosAdmin = r.gastos || []; renderFinanzasPanel(); }
  });
}

async function eliminarGastoAdmin(id) {
  if (!(await openConfirmModal("Eliminar gasto", "¿Eliminar este gasto operativo?", "Sí, eliminar"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "deleteGasto", id }, onOk: r => { gastosAdmin = r.gastos || []; renderFinanzasPanel(); } });
}

async function guardarCruceAdmin(ev) {
  ev.preventDefault();
  await runAdminAction({
    btnId: "btnGuardarCruce", statusId: "cruceStatusMsg", toastMsg: "Cruce de caja registrado.",
    payload: { action: "saveCruceCaja", fecha: $("cruceFecha").value, monto: $("cruceMonto").value, origen: $("cruceOrigen").value, destino: $("cruceDestino").value, nota: $("cruceNota").value.trim() },
    onOk: r => { $("formAdminCruce").reset(); $("cruceFecha").value = formatIsoDate(new Date()); crucesAdmin = r.cruces || []; renderFinanzasPanel(); }
  });
}

async function eliminarCruceAdmin(id) {
  if (!(await openConfirmModal("Eliminar cruce", "¿Eliminar este movimiento?", "Sí, eliminar"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "deleteCruceCaja", id }, onOk: r => { crucesAdmin = r.cruces || []; renderFinanzasPanel(); } });
}

// ==================== CLUB FIDELIDAD ACEITE ====================
function renderTablaClientesAdmin() {
  const body = $("adminClientesBody"); if (!body) return;
  const q = ($("filtroClientesAdmin")?.value || "").trim().toLowerCase();
  const rows = clientesAdmin.filter(c => !q || `${c.nombre} ${c.telefono} ${c.placa} ${c.id}`.toLowerCase().includes(q));
  if (!rows.length) return (body.innerHTML = emptyRow(4, "No hay clientes registrados."));
  body.innerHTML = rows.map(c => {
    const waInfo = buildGiftCardWhatsappInfo(c);
    const stamps = [1, 2, 3, 4, 5, 6].map(n => `<button type="button" class="stamp-check-btn ${n === 6 ? "free-btn" : ""} ${n <= c.sellos_aceite ? "checked" : ""}" onclick="setSellosClienteAdmin('${esc(c.id)}',${n === c.sellos_aceite ? n - 1 : n})">${n === 6 ? "🎁" : n}</button>`).join("");
    return `<tr><td><b>${esc(c.nombre)}</b><div style="font-size:11.5px;color:var(--muted);">ID: <b>${esc(c.id)}</b> · ${esc(c.telefono || "Sin tel")} ${c.placa ? `· ${esc(c.placa)}` : ""}</div></td><td><label class="check-pill-label"><input type="checkbox" ${c.en_fidelidad_aceite ? "checked" : ""} onchange="toggleFidelidadClienteAdmin('${esc(c.id)}',this.checked)" /><span>${c.en_fidelidad_aceite ? "Activo" : "Inactivo"}</span></label><div style="font-size:11px;color:var(--muted);margin-top:3px;">Canjes: ${c.canjes_gratis || 0}</div></td><td><div class="admin-stamp-bar">${stamps}</div>${c.sellos_aceite >= 5 ? `<button type="button" class="btn btn-soft btn-sm" style="margin-top:5px;" onclick="resetCicloClienteAdmin('${esc(c.id)}')">🔄 Canjear y reiniciar</button>` : ""}</td><td><div class="action-btns"><button type="button" class="btn btn-primary btn-sm" onclick="descargarTarjetaClienteAdmin('${esc(c.id)}')">JPG</button><a class="btn btn-wa-mini" style="margin-top:0;" href="${esc(waInfo.waHref)}" target="_blank" rel="noopener noreferrer">💬</a><button type="button" class="btn btn-soft btn-sm" onclick="editarClienteAdmin('${esc(c.id)}')">✏️</button><button type="button" class="btn btn-danger btn-sm" onclick="borrarClienteAdmin('${esc(c.id)}')">✕</button></div></td></tr>`;
  }).join("");
}

async function guardarClienteAdmin(ev) {
  ev.preventDefault();
  await runAdminAction({
    btnId: "btnGuardarCliAdmin", statusId: "admCliStatusMsg", toastMsg: "Cliente guardado.",
    payload: { action: "saveClienteFidelidad", id: $("admCliId").value.trim(), nombre: $("admCliNombre").value.trim(), telefono: $("admCliTel").value.trim(), vehiculo: $("admCliVehiculo").value.trim(), placa: $("admCliPlaca").value.trim().toUpperCase(), sellos_aceite: $("admCliSellos").value, en_fidelidad_aceite: $("admCliFidelidad").checked },
    onOk: async () => { limpiarFormClienteAdmin(); await cargarPanelTaller(); }
  });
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

function updateClienteCampo(id, extra) {
  const c = clientesAdmin.find(x => x.id === id); if (!c) return;
  return runAdminAction({ allowGet: true, payload: Object.assign({ action: "saveClienteFidelidad", id: c.id, nombre: c.nombre, telefono: c.telefono, placa: c.placa, vehiculo: c.vehiculo, en_fidelidad_aceite: c.en_fidelidad_aceite, sellos_aceite: c.sellos_aceite }, extra), onOk: cargarPanelTaller });
}
const setSellosClienteAdmin = (id, sellos_aceite) => updateClienteCampo(id, { en_fidelidad_aceite: true, sellos_aceite });
const toggleFidelidadClienteAdmin = (id, en_fidelidad_aceite) => updateClienteCampo(id, { en_fidelidad_aceite });

async function resetCicloClienteAdmin(id) {
  if (!(await openConfirmModal("Canjear 6° cambio gratis", "¿Registrar canje gratis y reiniciar los sellos a 0?", "Sí, canjear"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "resetCicloFidelidad", id, sumar_canje: true }, toastMsg: "Ciclo reiniciado.", onOk: cargarPanelTaller });
}

async function borrarClienteAdmin(id) {
  if (!(await openConfirmModal("Eliminar cliente", `¿Eliminar al cliente ${id} del club de fidelidad?`, "Sí, eliminar"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "deleteCliente", id }, toastMsg: "Cliente eliminado.", onOk: cargarPanelTaller });
}

const descargarTarjetaClienteAdmin = id => { const c = clientesAdmin.find(x => x.id === id); if (c) generarTarjetaFidelidadJPG(c); };

// ==================== CONFIGURACIÓN Y SERVICIOS / FOTOS HD WEBP ====================
async function guardarPinesAdmin() {
  const staff = ($("cfgPinStaff")?.value || "").trim(), master = ($("cfgPinMaster")?.value || "").trim();
  if (!staff && !master) return setStatus("pinConfigStatusMsg", "Escribe al menos un PIN nuevo.", true);
  setStatus("pinConfigStatusMsg", "Guardando en bóveda...");
  try {
    if (staff) await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "admin_pin_staff", valor: staff }, { allowGetFallback: false });
    if (master) { await postApi({ action: "saveConfig", pin: currentAdminPin, clave: "admin_pin_master", valor: master }, { allowGetFallback: false }); currentAdminPin = master; }
    $("cfgPinStaff").value = ""; $("cfgPinMaster").value = "";
    setStatus("pinConfigStatusMsg", "PIN(s) actualizados en la bóveda."); showToast("PINs actualizados.", "success");
  } catch (err) { setStatus("pinConfigStatusMsg", err.message || "Error", true); }
}

async function guardarCorreoAkad() {
  const email = ($("akadEmailInput")?.value || "").trim(); if (!email) return;
  await runAdminAction({ statusId: "emailStatusMsg", allowGet: true, loadingMsg: "Guardando...", okMsg: "Correo actualizado.", payload: { action: "saveConfig", clave: "akad_email", valor: email }, onOk: () => { akadEmailConfig = email; renderCorreoAkad(); } });
}

function exportarCanvasOptimizado(canvas, quality = 0.84) {
  for (const mime of ["image/webp", "image/jpeg"]) {
    try { const dataUrl = canvas.toDataURL(mime, quality); if (dataUrl.startsWith("data:" + mime)) return dataUrl; } catch (_) {}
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
        if (w > maxSide || h > maxSide) { const r = Math.min(maxSide / w, maxSide / h); w = Math.round(w * r); h = Math.round(h * r); }
        const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
        c.getContext("2d").drawImage(img, 0, 0, w, h); resolve(exportarCanvasOptimizado(c, quality));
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
    await runAdminAction({ statusId: "logoStatusMsg", okMsg: "Logo actualizado en Drive.", payload: { action: "saveConfig", clave: "akad_logo", valor: dataUrl }, onOk: r => { akadLogoConfig = r.valor || dataUrl; applySavedLogo(akadLogoConfig); } });
  } catch (err) { setStatus("logoStatusMsg", err.message || "Error", true); }
}

const resetearLogoAdmin = () => runAdminAction({ statusId: "logoStatusMsg", allowGet: true, okMsg: "Logo restaurado.", payload: { action: "saveConfig", clave: "akad_logo", valor: "" }, onOk: () => { akadLogoConfig = ""; applySavedLogo(""); } });

async function subirLoyaltyLogoAdmin(ev) {
  const file = ev.target?.files?.[0]; if (!file) return;
  setStatus("loyaltyLogoStatusMsg", "Subiendo logo a Drive...");
  try {
    const dataUrl = await comprimirImagenFile(file, 420, 0.88);
    await runAdminAction({ statusId: "loyaltyLogoStatusMsg", okMsg: "Logo de fidelidad actualizado.", payload: { action: "saveConfig", clave: "akad_loyalty_logo", valor: dataUrl }, onOk: r => { akadLoyaltyLogoConfig = r.valor || dataUrl; preloadLoyaltyLogoIfNeeded(); applyTranslations(); } });
  } catch (err) { setStatus("loyaltyLogoStatusMsg", err.message || "Error", true); }
}

const resetearLoyaltyLogoAdmin = () => runAdminAction({ statusId: "loyaltyLogoStatusMsg", allowGet: true, okMsg: "Logo restaurado.", payload: { action: "saveConfig", clave: "akad_loyalty_logo", valor: "" }, onOk: () => { akadLoyaltyLogoConfig = ""; preloadLoyaltyLogoIfNeeded(); applyTranslations(); } });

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
  const stage = $("srvCropStage"); if (!stage || stage.dataset.dragInit) return;
  stage.dataset.dragInit = "1";
  let dragging = false, startX = 0, startY = 0, initX = 50, initY = 50;
  stage.addEventListener("pointerdown", e => { dragging = true; startX = e.clientX; startY = e.clientY; initX = parseInt($("srvCropX").value, 10) || 50; initY = parseInt($("srvCropY").value, 10) || 50; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", e => { if (!dragging) return; $("srvCropX").value = Math.max(0, Math.min(100, Math.round(initX - (e.clientX - startX) * 0.6))); $("srvCropY").value = Math.max(0, Math.min(100, Math.round(initY - (e.clientY - startY) * 0.6))); actualizarEncuadreDesdeSliders(); });
  const stop = () => { dragging = false; }; stage.addEventListener("pointerup", stop); stage.addEventListener("pointercancel", stop);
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

function onSrvImageUrlChange() { const url = ($("srvImageUrl")?.value || "").trim(); if (url) { $("srvImageData").value = ""; actualizarVistaPreviaPortada(url, $("srvImagePos").value || "50% 50%"); } }
function quitarFotoPortadaAdmin() { $("srvImageData").value = ""; $("srvImageUrl").value = ""; $("srvImageFile").value = ""; actualizarVistaPreviaPortada("", "50% 50%"); }

function renderAdminServicesList() {
  const list = $("adminServicesList"); if (!list) return;
  list.innerHTML = servicesCatalog.map(s => `<div class="srv-admin-row"><div style="display:flex;align-items:center;gap:10px;flex:1;min-width:220px;"><img class="srv-admin-thumb" src="${esc(imgUrl(getServicePhotosList(s)[0], 160))}" alt="${esc(s.esTitle)}" style="object-position:${esc(s.imagePos || "50% 50%")};" loading="lazy" /><div><b>${esc(s.emoji)} ${esc(s.esTitle)}</b> <span style="color:var(--muted);">/ ${esc(s.enTitle)}</span><div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${typeof s.price === "number" ? `$${s.price}` : "Precio variado"} · ${s.mobileDelivery ? "A domicilio" : "En local"}</div></div></div><div class="action-btns"><button type="button" class="btn btn-soft btn-sm" onclick="editarServicioAdmin('${esc(s.id)}')">📷 Foto / Editar</button><button type="button" class="btn btn-danger btn-sm" onclick="eliminarServicioAdmin('${esc(s.id)}')">Eliminar</button></div></div>`).join("");
}

function editarServicioAdmin(id) {
  const s = servicesCatalog.find(x => x.id === id); if (!s) return;
  $("srvEditId").value = s.id; $("srvEmoji").value = s.emoji || "🔧"; $("srvPrice").value = typeof s.price === "number" ? s.price : "";
  $("srvEnTitle").value = s.enTitle || ""; $("srvEsTitle").value = s.esTitle || ""; $("srvEnDesc").value = s.enDesc || ""; $("srvEsDesc").value = s.esDesc || "";
  $("srvMobileDelivery").checked = Boolean(s.mobileDelivery); $("srvImagePos").value = s.imagePos || "50% 50%";
  const img = String(s.image || "").trim();
  $("srvImageData").value = img.startsWith("data:") ? img : ""; $("srvImageUrl").value = img.startsWith("data:") ? "" : img;
  actualizarVistaPreviaPortada(img, s.imagePos || "50% 50%");
  $("srvFormHeading").textContent = `Editando Servicio: ${s.esTitle}`; $("btnGuardarServicio").textContent = "Guardar Cambios del Servicio";
  $("btnCancelarEdicionSrv").style.display = "inline-flex"; $("adminServiciosBox").scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelarEdicionServicio() {
  $("formServicioAdmin")?.reset(); $("srvEditId").value = ""; $("srvImageData").value = ""; $("srvImagePos").value = "50% 50%";
  actualizarVistaPreviaPortada("", "50% 50%");
  $("srvFormHeading").textContent = "Crear o Editar Servicio / Foto HD en Catálogo";
  $("btnGuardarServicio").textContent = "+ Crear Servicio"; $("btnCancelarEdicionSrv").style.display = "none";
}

async function guardarServicioAdmin(ev) {
  ev.preventDefault();
  const priceRaw = ($("srvPrice").value || "").trim();
  await runAdminAction({
    btnId: "btnGuardarServicio", statusId: "srvAdminStatusMsg", loadingMsg: "Guardando servicio y subiendo foto a Drive...", okMsg: "Servicio guardado y enlazado con Drive.", toastMsg: "Servicio guardado.", errFallback: "Error al guardar servicio.",
    payload: { action: "saveServicio", id: $("srvEditId").value.trim(), emoji: $("srvEmoji").value.trim() || "🔧", price: priceRaw, badgeType: priceRaw !== "" ? "price" : ($("srvEditId").value === "oil_loyalty" ? "loyalty" : "service"), mobileDelivery: $("srvMobileDelivery").checked, image: $("srvImageData").value || ($("srvImageUrl").value || "").trim(), imagePos: $("srvImagePos").value || "50% 50%", enTitle: $("srvEnTitle").value.trim(), esTitle: $("srvEsTitle").value.trim(), enDesc: $("srvEnDesc").value.trim(), esDesc: $("srvEsDesc").value.trim() },
    onOk: async () => { cancelarEdicionServicio(); await cargarPanelTaller(); await sincronizarBootstrapNube(true); }
  });
}

async function eliminarServicioAdmin(id) {
  if (!(await openConfirmModal("Eliminar servicio", "¿Seguro que deseas eliminar este servicio del catálogo?", "Sí, eliminar"))) return;
  await runAdminAction({ allowGet: true, payload: { action: "deleteServicio", id }, toastMsg: "Servicio eliminado.", onOk: async () => { await cargarPanelTaller(); await sincronizarBootstrapNube(true); } });
}

function optimizarTodasLasFotosServicios() {
  if (currentAdminRole === "master") showToast("Usa '📁 Sincronizar Fotos a Drive' para migrar y servir tus fotos en WebP desde Google Drive.", "success");
}

async function sincronizarCatalogoLocalANube() {
  if (currentAdminRole !== "master") return;
  const btn = $("btnSubirCatalogoPendiente"); btn.disabled = true;
  setStatus("srvAdminStatusMsg", "Verificando servicios locales vs. base de datos en la nube...");
  try {
    const cloudRes = await apiGet({ action: "bootstrap" });
    if (!cloudRes?.ok) throw new Error(cloudRes?.error || "No se pudo consultar la base de datos.");
    const cloudIds = new Set((cloudRes.services || []).map(s => String(s.id || "").trim())), localesMap = new Map();
    [...localCachedServicesSnapshot, ...servicesCatalog].forEach(s => { const id = String(s?.id || "").trim(); if (id) localesMap.set(id, s); });
    const pendientes = Array.from(localesMap.values()).filter(s => !cloudIds.has(String(s.id || "").trim()));
    if (!pendientes.length) { setStatus("srvAdminStatusMsg", "Todo el catálogo de este dispositivo ya está guardado en la nube."); return showToast("Catálogo al día: todos los servicios ya están en la nube.", "success"); }
    if (!(await openConfirmModal("Subir catálogo pendiente a la nube", `Se detectaron ${pendientes.length} servicio(s) en este dispositivo que no están guardados en Google Sheets (${pendientes.map(s => s.esTitle || s.enTitle || s.id).join(", ")}). ¿Subirlos ahora?`, "Sí, subir a la nube"))) return setStatus("srvAdminStatusMsg", "");
    let subidos = 0, errores = 0;
    for (let i = 0; i < pendientes.length; i++) {
      const srv = pendientes[i];
      setStatus("srvAdminStatusMsg", `Subiendo ${i + 1} de ${pendientes.length}: ${srv.esTitle || srv.enTitle || srv.id}...`);
      try {
        const r = await postApi({ action: "saveServicio", pin: getActiveAdminPin(), id: srv.id, emoji: srv.emoji || "🔧", price: typeof srv.price === "number" ? srv.price : "", badgeType: srv.badgeType || "service", mobileDelivery: Boolean(srv.mobileDelivery), image: srv.image || "", imagePos: srv.imagePos || "50% 50%", enTitle: srv.enTitle || srv.esTitle || "Service", esTitle: srv.esTitle || srv.enTitle || "Servicio", enDesc: srv.enDesc || srv.esDesc || "", esDesc: srv.esDesc || srv.enDesc || "" }, { allowGetFallback: false });
        if (!r?.ok) throw new Error(r?.error || "Error al guardar");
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
  if (!(await openConfirmModal("Sincronizar fotos a Google Drive", "Se creará (o revisará) la carpeta AKAD_Imagenes en Google Drive. Cada producto se guardará con su posición + ID (ej. 01_diag_shop.webp) para que ninguna foto quede cruzada. ¿Continuar?", "Sí, sincronizar a Drive"))) return;
  await runAdminAction({
    btnId: "btnSyncFotosDrive", statusId: "srvAdminStatusMsg", allowGet: true,
    loadingMsg: "Sincronizando imágenes con la carpeta AKAD_Imagenes en Google Drive...", errFallback: "Error al sincronizar fotos con Drive.",
    payload: { action: "syncFotosDrive" },
    okMsg: r => `¡Listo! Carpeta ${r.folder}: ${r.subidas} subida(s), ${r.reconectadas} reconectada(s), ${r.yaEnDrive} ya enlazada(s).`,
    toastMsg: r => `¡Listo! Carpeta ${r.folder}: ${r.subidas} subida(s), ${r.reconectadas} reconectada(s), ${r.yaEnDrive} ya enlazada(s).`,
    onOk: async () => { await cargarPanelTaller(); await sincronizarBootstrapNube(true); }
  });
}
