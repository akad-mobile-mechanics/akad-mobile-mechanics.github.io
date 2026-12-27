window.__AKAD_ADMIN_READY__ = true;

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
  <div class="modal-card modal-card-wide" role="dialog" aria-modal="true" aria-labelledby="invModalTitle">
    <div class="modal-content">
      <div class="modal-header"><div class="modal-title" id="invModalTitle">🧾 Factura / Invoice — Florida</div><button type="button" class="modal-close" onclick="cerrarModalFactura()" aria-label="Close">✕</button></div>
      <div class="inv-legal-head">
        <div><h3>AKAD Mobile Mechanics Car LLC</h3><small>AKAD Mobile Mechanics Car Repair &amp; Maintenance LLC</small><small>549 N Goldenrod Rd Ste 5, Orlando, FL 32807-8219 · +1 321-914-6552</small></div>
        <div style="text-align:right;"><small><b>FL Sales &amp; Use Tax Cert #:</b> 58-8020199366-3</small><small><b>FL Solid Waste Cert #:</b> 58-8020199366-3</small><small><b>Invoice #:</b> <span id="invNumberLabel">INV-0000</span></small></div>
      </div>
      <div class="grid-2">
        <div class="field" style="margin-bottom:8px;"><label for="invClienteNombre">Cliente</label><input type="text" id="invClienteNombre" /></div>
        <div class="field" style="margin-bottom:8px;"><label for="invClienteTel">Teléfono</label><input type="text" id="invClienteTel" /></div>
        <div class="field" style="margin-bottom:8px;"><label for="invVehiculo">Vehículo</label><input type="text" id="invVehiculo" /></div>
        <div class="field" style="margin-bottom:8px;"><label for="invPlaca">Placa</label><input type="text" id="invPlaca" /></div>
        <div class="field" style="margin-bottom:8px;"><label for="invMillaje">Millaje / Odometer (opcional)</label><input type="text" id="invMillaje" placeholder="Ej. 84,210 mi" /></div>
        <div class="field" style="margin-bottom:8px;"><label for="invVin">VIN (opcional)</label><input type="text" id="invVin" placeholder="17 dígitos" /></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px;flex-wrap:wrap;gap:6px;"><b style="font-size:13px;">Desglose de Servicios, Mano de Obra y Repuestos</b><button type="button" class="btn btn-soft btn-sm" onclick="agregarLineaFactura('', 'labor', 1, 0)">+ Añadir línea</button></div>
      <div id="invLinesContainer"></div>
      <div class="grid-2" style="margin-top:10px;">
        <div class="field" style="margin-bottom:8px;"><label for="invShopFee">Shop Supplies / Waste Disposal Fee ($)</label><input type="number" id="invShopFee" min="0" step="0.01" value="0" oninput="recalcularTotalesFactura()" /></div>
        <div class="field" style="margin-bottom:8px;"><label for="invCostoInterno">Costo interno de repuestos comprados ($ — para tu rentabilidad)</label><input type="number" id="invCostoInterno" min="0" step="0.01" value="0" /></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px;"><label class="check-pill-label" for="invApplyTax"><input type="checkbox" id="invApplyTax" checked onchange="recalcularTotalesFactura()" /><span>Aplicar FL Sales Tax (6.5% Orlando) — Desmarcar solo si es Mano de Obra pura sin repuestos</span></label></div>
      <div class="inv-totals-box" id="invTotalsBox"></div>
      <div class="modal-footer" style="margin-top:14px;"><button type="button" class="btn btn-soft btn-sm" onclick="cerrarModalFactura()">Cerrar</button><button type="button" class="btn btn-primary btn-sm" id="btnGuardarFacturaOrden" onclick="guardarFacturaEnOrden()">☁️ Guardar PDF en Drive y Balance</button><button type="button" class="btn btn-dark btn-sm" onclick="imprimirFacturaPDF()">🖨️ Imprimir / Guardar PDF</button></div>
    </div>
  </div>
</div>`;

function montarDomAdmin() {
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

// ==================== FACTURAS (DRIVE) ====================
function abrirModalFactura(orderId) {
  if (currentAdminRole !== "master") return;
  const o = ordenesAdmin.find(x => x.id === orderId);
  invoiceOrderId = o ? o.id : "";
  $("invNumberLabel").textContent = o ? `INV-${o.id}` : `INV-${Date.now().toString().slice(-6)}`;
  $("invClienteNombre").value = o?.cliente_nombre || ""; $("invClienteTel").value = o?.cliente_telefono || "";
  $("invVehiculo").value = o?.modelo || ""; $("invPlaca").value = o?.placa || "";
  $("invMillaje").value = ""; $("invVin").value = ""; $("invShopFee").value = "0";
  $("invCostoInterno").value = o?.costo_repuestos || "0"; $("invApplyTax").checked = true; $("invLinesContainer").innerHTML = "";
  let loaded = false;
  if (o?.factura_json) {
    try {
      const f = JSON.parse(o.factura_json);
      if (f.millaje) $("invMillaje").value = f.millaje; if (f.vin) $("invVin").value = f.vin;
      if (f.shopFee !== undefined) $("invShopFee").value = f.shopFee; if (f.applyTax !== undefined) $("invApplyTax").checked = Boolean(f.applyTax);
      if (Array.isArray(f.lines) && f.lines.length) { f.lines.forEach(l => agregarLineaFactura(l.desc, l.type, l.qty, l.unit)); loaded = true; }
    } catch (_) {}
  }
  if (!loaded) {
    agregarLineaFactura(o?.servicios || "Diagnostic & Repair Service", "labor", 1, parseMoneyAmount(o?.precio_final));
    if (parseMoneyAmount(o?.monto_extra) > 0) agregarLineaFactura(o.detalle_extra || o.categoria_extra || "Extra Service / Parts", "part", 1, parseMoneyAmount(o.monto_extra));
  }
  recalcularTotalesFactura(); $("invoiceModalBackdrop").classList.add("open");
}

const abrirModalFacturaLibre = () => abrirModalFactura("");
const cerrarModalFactura = () => $("invoiceModalBackdrop")?.classList.remove("open");

function agregarLineaFactura(desc, type, qty, unit) {
  const row = Object.assign(document.createElement("div"), { className: "inv-item-row" });
  row.innerHTML = `<input type="text" class="inv-desc" placeholder="Descripción..." value="${esc(desc || "")}" oninput="recalcularTotalesFactura()" /><select class="inv-type" onchange="recalcularTotalesFactura()"><option value="labor" ${type === "labor" ? "selected" : ""}>Labor / Mano Obra</option><option value="part" ${type === "part" ? "selected" : ""}>Part / Repuesto</option></select><input type="number" class="inv-qty" min="1" step="1" value="${Number(qty) || 1}" oninput="recalcularTotalesFactura()" /><input type="number" class="inv-unit" min="0" step="0.01" value="${Number(unit) || 0}" oninput="recalcularTotalesFactura()" /><button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove();recalcularTotalesFactura()">✕</button>`;
  $("invLinesContainer").appendChild(row); recalcularTotalesFactura();
}

function calcularDatosFacturaActual() {
  const lines = Array.from(document.querySelectorAll("#invLinesContainer .inv-item-row")).map(r => {
    const qty = Math.max(1, parseFloat(r.querySelector(".inv-qty").value) || 1), unit = Math.max(0, parseFloat(r.querySelector(".inv-unit").value) || 0);
    return { desc: r.querySelector(".inv-desc").value.trim(), type: r.querySelector(".inv-type").value, qty, unit, total: qty * unit };
  }).filter(l => l.desc || l.total > 0);
  const shopFee = Math.max(0, parseFloat($("invShopFee").value) || 0), subtotal = lines.reduce((s, l) => s + l.total, 0) + shopFee;
  const applyTax = Boolean($("invApplyTax").checked), tax = applyTax ? Number((subtotal * FL_TAX_RATE).toFixed(2)) : 0;
  return {
    factura_id: $("invNumberLabel").textContent.trim(), orden_id: invoiceOrderId || "", fecha: formatIsoDate(new Date()),
    cliente_nombre: $("invClienteNombre").value.trim(), cliente_telefono: $("invClienteTel").value.trim(),
    vehiculo: $("invVehiculo").value.trim(), placa: $("invPlaca").value.trim().toUpperCase(),
    millaje: $("invMillaje").value.trim(), vin: $("invVin").value.trim().toUpperCase(),
    shopFee, applyTax, lines, subtotal, tax, total: Number((subtotal + tax).toFixed(2)), costo_repuestos: parseFloat($("invCostoInterno").value) || 0
  };
}

function recalcularTotalesFactura() {
  const d = calcularDatosFacturaActual();
  $("invTotalsBox").innerHTML = `<div class="inv-totals-line"><span>Subtotal:</span><b>${formatUsd(d.subtotal)}</b></div><div class="inv-totals-line"><span>FL Sales Tax (${d.applyTax ? "6.5%" : "0%"}):</span><b>${formatUsd(d.tax)}</b></div><div class="inv-totals-grand"><span>TOTAL USD:</span><span>${formatUsd(d.total)}</span></div>`;
}

function buildInvoicePrintHtml(d) {
  const rowsHtml = d.lines.map(l => `<tr><td style="padding:8px;border-bottom:1px solid #ddd;">${esc(l.desc)} <small style="color:#666;">(${l.type === "part" ? "Part" : "Labor"})</small></td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:center;">${l.qty}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right;">${formatUsd(l.unit)}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right;">${formatUsd(l.total)}</td></tr>`).join("");
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${esc(d.factura_id)}</title></head><body style="font-family:Arial,sans-serif;color:#141417;padding:24px;max-width:780px;margin:auto;"><div style="background:#141417;color:#fff;padding:18px;border-radius:10px;display:flex;justify-content:space-between;align-items:flex-start;"><div><h2 style="margin:0;color:#F26522;">AKAD Mobile Mechanics Car LLC</h2><div style="font-size:12px;margin-top:4px;">549 N Goldenrod Rd Ste 5, Orlando, FL 32807-8219<br>+1 321-914-6552 · ${esc(akadEmailConfig)}</div></div><div style="text-align:right;font-size:12px;"><b>INVOICE #${esc(d.factura_id)}</b><br>Date: ${esc(d.fecha)}<br>FL Tax Cert #: 58-8020199366-3</div></div><div style="margin:16px 0;font-size:13px;display:flex;justify-content:space-between;gap:12px;"><div><b>Bill To:</b><br>${esc(d.cliente_nombre)}<br>${esc(d.cliente_telefono)}</div><div style="text-align:right;"><b>Vehicle:</b> ${esc(d.vehiculo || "—")}<br><b>Plate:</b> ${esc(d.placa || "—")} ${d.millaje ? `· <b>Odometer:</b> ${esc(d.millaje)}` : ""}${d.vin ? `<br><b>VIN:</b> ${esc(d.vin)}` : ""}</div></div><table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:12px;"><thead><tr style="background:#f4f0ea;"><th style="padding:8px;text-align:left;">Description</th><th style="padding:8px;">Qty</th><th style="padding:8px;text-align:right;">Unit</th><th style="padding:8px;text-align:right;">Total</th></tr></thead><tbody>${rowsHtml}${d.shopFee > 0 ? `<tr><td colspan="3" style="padding:8px;text-align:right;">Shop Supplies / Waste Disposal Fee:</td><td style="padding:8px;text-align:right;">${formatUsd(d.shopFee)}</td></tr>` : ""}</tbody></table><div style="margin-top:16px;text-align:right;font-size:14px;"><div>Subtotal: <b>${formatUsd(d.subtotal)}</b></div><div>FL Sales Tax (${d.applyTax ? "6.5%" : "0%"}): <b>${formatUsd(d.tax)}</b></div><div style="font-size:18px;margin-top:6px;">TOTAL: <b>${formatUsd(d.total)}</b></div></div><p style="margin-top:26px;font-size:11px;color:#666;border-top:1px solid #ddd;padding-top:10px;">Thank you for trusting AKAD Mobile Mechanics Car Repair & Maintenance LLC.</p></body></html>`;
}

async function guardarFacturaEnOrden() {
  const d = calcularDatosFacturaActual();
  await runAdminAction({
    btnId: "btnGuardarFacturaOrden", toastMsg: `Factura ${d.factura_id} guardada en Google Drive.`, errFallback: "Error al guardar factura.",
    payload: { action: "saveFacturaDrive", factura_id: d.factura_id, orden_id: d.orden_id, fecha: d.fecha, cliente_nombre: d.cliente_nombre, cliente_telefono: d.cliente_telefono, vehiculo: d.vehiculo, placa: d.placa, subtotal: d.subtotal, tax: d.tax, total: d.total, costo_repuestos: d.costo_repuestos, factura_json: JSON.stringify(d), html_factura: buildInvoicePrintHtml(d) },
    onOk: async () => { cerrarModalFactura(); await cargarPanelTaller(); }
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
