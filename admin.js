<!DOCTYPE html>
<html lang="en" translate="no">
<head>
  <meta charset="UTF-8" />
  <meta name="google" content="notranslate" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AKAD Mobile Mechanics — Services, Loyalty &amp; Queue</title>
  <meta name="description" content="AKAD Mobile Mechanics — Services, appointment scheduling, oil change loyalty program, live queue, and workshop portal." />
  <meta property="og:title" content="AKAD Mobile Mechanics — Services, Loyalty & Queue" />
  <meta property="og:description" content="Book shop or mobile mechanic services, track your order, and join our 5+1 FREE oil change loyalty program." />
  <meta property="og:type" content="website" />
  <link rel="preconnect" href="https://script.google.com" crossorigin />
  <link rel="preconnect" href="https://script.googleusercontent.com" crossorigin />
  <link rel="preconnect" href="https://lh3.googleusercontent.com" crossorigin />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23111114'/%3E%3Cpath d='M39 17a2.5 2.5 0 0 0 0 3.5l4 4a2.5 2.5 0 0 0 3.5 0l8.2-8.2a14 14 0 0 1-18.5 18.5L20 51a5 5 0 1 1-7-7l16.2-16.2A14 14 0 0 1 47.7 9.3L39 17z' fill='none' stroke='%23F26522' stroke-width='4.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E" />
  <script>window.addEventListener("error",e=>{if(e&&typeof e.filename==="string"&&e.filename.startsWith("chrome-extension://")){e.preventDefault();e.stopImmediatePropagation();}},true);</script>
  <style>
    :root{--bg:#0D0D10;--bg-elevated:#17171C;--surface:#FFF;--surface-soft:#FAF8F5;--ink:#141417;--muted:#5E5954;--border:#E4DDD4;--accent:#F26522;--accent-dark:#C84D12;--danger:#B91C1C;--success:#15803D}
    *{box-sizing:border-box;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
    html,body{overflow-x:hidden;max-width:100%}
    body{background:radial-gradient(circle at 12% -5%,rgba(242,101,34,.2),transparent 36%),radial-gradient(circle at 88% 0%,rgba(242,101,34,.1),transparent 32%),var(--bg);color:#F5F2EE;min-height:100vh;padding:18px 14px 150px}
    .wrap{max-width:1180px;margin:0 auto}
    .topbar{background:linear-gradient(135deg,#0D0D11 0%,#1F1713 62%,rgba(242,101,34,.48) 140%);border:1px solid rgba(242,101,34,.42);border-radius:18px;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:20px;box-shadow:0 14px 34px rgba(0,0,0,.45)}
    .brand{display:flex;align-items:center;gap:14px}
    .logo-slot{width:64px;height:64px;border-radius:16px;background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.24);display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;box-shadow:inset 0 1px 0 rgba(255,255,255,.16)}
    .logo-slot img{width:100%;height:100%;object-fit:contain;display:none}
    .logo-slot.has-img img{display:block}.logo-slot.has-img .default-logo{display:none}
    .entity-title-btn{background:none;border:none;color:#FFF;font-size:21px;font-weight:900;letter-spacing:.2px;cursor:pointer;text-align:left;padding:0}
    .entity-title-btn:hover{color:#FFD7C2;text-decoration:underline;text-underline-offset:4px}
    .brand p{font-size:13px;color:#E7DFD8;margin-top:2px}
    .header-links-row,.header-controls,.nav-tabs{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .header-links-row{gap:12px;margin-top:6px}.header-controls{gap:10px}
    .location-link,.header-contact-link{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:#FFB996;text-decoration:none}
    .location-link:hover,.header-contact-link:hover{color:#FFF;text-decoration:underline;text-underline-offset:3px}
    .lang-switch{display:inline-flex;border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.32)}
    .lang-btn{border:none;background:transparent;color:#E7DFD8;padding:7px 11px;font-size:12px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px}
    .lang-btn.active{background:#FFF;color:var(--ink)}
    .tab-btn{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#FFF;padding:9px 14px;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;transition:background .15s,border-color .15s,transform .12s}
    .tab-btn:hover{background:rgba(255,255,255,.16);transform:translateY(-1px)}
    .tab-btn.active{background:var(--accent);border-color:var(--accent);color:#FFF;box-shadow:0 4px 14px rgba(242,101,34,.35)}
    .panel,.admin-section{display:none}.panel.active,.admin-section.active{display:block}
    .card-light{background:var(--surface);color:var(--ink);border:1px solid var(--border);border-radius:18px;padding:20px;box-shadow:0 10px 28px rgba(0,0,0,.28);margin-bottom:18px;min-width:0}
    .card-light h2{font-size:18px;font-weight:900;margin-bottom:12px}
    .info-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:16px}
    .info-chip{background:var(--surface-soft);border:1px solid var(--border);border-radius:12px;padding:11px 13px;font-size:12.5px}
    .info-chip strong,.order-detail-item strong,.finance-kpi-label{display:block;font-size:11px;letter-spacing:.4px;text-transform:uppercase;color:var(--muted);margin-bottom:3px}
    .info-chip span,.info-chip a{font-weight:700;color:var(--ink);text-decoration:none}
    .info-chip a:hover{color:var(--accent-dark);text-decoration:underline}
    .loyalty-promo-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:linear-gradient(135deg,#16161B 0%,#2B1B12 100%);color:#FFF;border-radius:14px;padding:14px 16px;margin-bottom:16px;border:1px solid rgba(242,101,34,.45)}
    .loyalty-promo-banner strong{color:#FFB996;font-size:14px;display:block}
    .loyalty-promo-banner p{font-size:12.5px;color:#E5DDD5;margin-top:2px}
    .avail-board{background:var(--surface-soft);border:1.5px solid var(--border);border-radius:14px;padding:13px 15px;margin-bottom:16px;min-height:110px}
    .avail-board-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}
    .avail-board-title{font-size:14px;font-weight:900;color:var(--ink)}.avail-board-sub{font-size:12px;color:var(--muted);margin-top:2px}
    .avail-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:8px}
    .avail-pill{border-radius:10px;padding:8px 10px;border:1px solid var(--border);background:#FFF;font-size:11.5px;display:flex;flex-direction:column;gap:3px;text-align:left;transition:transform .12s,border-color .12s}
    .avail-pill.avail-open{border-color:#86EFAC;background:#F0FDF4;cursor:pointer}.avail-pill.avail-open:hover{transform:translateY(-1px);border-color:#16A34A}
    .avail-pill.avail-busy{border-color:#FCA5A5;background:#FEF2F2;color:#991B1B}
    .avail-pill.avail-past{border-color:#E2E8F0;background:#F8FAFC;color:#94A3B8;opacity:.72}
    .avail-slot-time{font-weight:800;color:var(--ink);font-size:12px}
    .avail-pill.avail-busy .avail-slot-time{color:#991B1B}.avail-pill.avail-past .avail-slot-time{color:#64748B}
    .avail-badge{display:inline-flex;align-items:center;justify-content:space-between;gap:4px;font-weight:800;font-size:11px}
    .avail-open .avail-badge{color:#166534}.avail-busy .avail-badge{color:#B91C1C}.avail-past .avail-badge{color:#64748B}
    .services-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:16px;min-height:360px}
    .service-item{border:1px solid var(--border);background:var(--surface-soft);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;transition:transform .16s,box-shadow .16s,border-color .16s;content-visibility:auto;contain-intrinsic-size:360px 460px}
    .service-item:hover{transform:translateY(-3px);box-shadow:0 12px 24px rgba(0,0,0,.1);border-color:#FDBA74}
    .service-clickable{cursor:pointer;flex:1}
    .service-media-wrap{position:relative;width:100%;aspect-ratio:1/1;overflow:hidden;background:#141418}
    .service-thumb{width:100%;height:100%;object-fit:cover;object-position:50% 50%;display:block;transition:transform .25s}
    .service-item:hover .service-thumb{transform:scale(1.03)}
    .service-media-badge{position:absolute;top:10px;right:10px;box-shadow:0 4px 12px rgba(0,0,0,.28)}
    .service-body{padding:14px 15px 10px}.service-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
    .service-title{font-size:15px;font-weight:800;color:var(--ink);line-height:1.25}
    .service-price{background:#FFF7ED;color:var(--accent-dark);border:1px solid #FDBA74;font-weight:900;font-size:13px;padding:4px 10px;border-radius:999px;white-space:nowrap}
    .service-tag{background:#EEF2FF;color:#1E40AF;border:1px solid #C7D2FE;font-weight:800;font-size:11px;padding:4px 9px;border-radius:999px;white-space:nowrap}
    .service-desc{font-size:13px;color:var(--muted);line-height:1.54}
    .service-actions{padding:0 15px 15px;display:flex;gap:8px;flex-wrap:wrap}.pay-note{font-size:12.5px;color:var(--muted);margin-top:14px}
    .loyalty-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:16px;align-items:start}
    .loyalty-subcard{background:var(--surface-soft);border:1px solid var(--border);border-radius:14px;padding:16px}
    .virtual-card{background:linear-gradient(135deg,#101014 0%,#241913 62%,#47210D 100%);color:#FFF;border-radius:16px;padding:18px;border:1.5px solid rgba(242,101,34,.55);box-shadow:0 14px 28px rgba(0,0,0,.26);margin-top:12px}
    .vc-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px}
    .vc-title{font-size:15px;font-weight:900;letter-spacing:.3px;color:#FFF}.vc-sub{font-size:11.5px;color:#FFD7C2;margin-top:2px}
    .vc-pill{padding:4px 9px;border-radius:999px;font-size:11px;font-weight:800;white-space:nowrap}
    .vc-pill.active{background:#16A34A;color:#FFF}.vc-pill.inactive{background:rgba(255,255,255,.16);color:#E5E7EB}
    .vc-meta{font-size:13px;margin-bottom:12px;line-height:1.45}
    .vc-stamps-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-bottom:12px}
    .vc-stamp{aspect-ratio:1;border-radius:12px;border:1.5px dashed rgba(255,255,255,.32);background:rgba(255,255,255,.06);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:rgba(255,255,255,.68);text-align:center;padding:4px}
    .vc-stamp.filled{border-style:solid;border-color:#FDBA74;background:linear-gradient(135deg,#F26522,#C84D12);color:#FFF;box-shadow:0 4px 10px rgba(242,101,34,.45)}
    .vc-stamp.free-slot{border-color:#FACC15;color:#FDE047}.vc-stamp.free-slot.filled{background:linear-gradient(135deg,#16A34A,#15803D);border-color:#86EFAC;color:#FFF}
    .vc-stamp-icon{font-size:17px;line-height:1.1}
    .admin-stamp-bar{display:flex;gap:4px;align-items:center;flex-wrap:wrap;margin-top:4px}
    .stamp-check-btn{width:28px;height:28px;border-radius:8px;border:1.5px solid #CBD5E1;background:#FFF;color:#475569;font-size:11px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
    .stamp-check-btn.checked{background:var(--accent);border-color:var(--accent-dark);color:#FFF}
    .stamp-check-btn.free-btn.checked{background:#16A34A;border-color:#15803D;color:#FFF}
    .check-pill-label{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;cursor:pointer;padding:4px 9px;border-radius:8px;background:#F1F5F9;border:1px solid #CBD5E1}
    .check-pill-label input{width:auto;cursor:pointer}
    .modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.74);z-index:1200;display:none;align-items:center;justify-content:center;padding:16px;overflow-y:auto}
    .modal-backdrop.open{display:flex}
    .modal-card{background:var(--surface);color:var(--ink);border-radius:18px;max-width:580px;width:100%;max-height:92vh;overflow-y:auto;box-shadow:0 22px 48px rgba(0,0,0,.48);border:1px solid var(--border);margin:auto}
    .modal-card-wide{max-width:760px}.modal-card-sm{max-width:440px}
    .modal-img-wrap{position:relative;background:#121216;overflow:hidden}
    .modal-carousel{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}
    .modal-carousel::-webkit-scrollbar{display:none}
    .modal-slide{flex:0 0 100%;scroll-snap-align:center;display:flex;justify-content:center;align-items:center;background:#121216}
    .modal-img{width:100%;height:auto;max-height:420px;object-fit:contain;display:block;background:#121216}
    .modal-backdrop.open .modal-img{animation:expandSides .34s cubic-bezier(.22,1,.36,1)}
    @keyframes expandSides{from{clip-path:inset(0 22% 0 22%);transform:scale(.96);opacity:.72}to{clip-path:inset(0 0 0 0);transform:scale(1);opacity:1}}
    .carousel-counter{position:absolute;top:10px;right:12px;background:rgba(0,0,0,.72);color:#FFF;font-size:11.5px;font-weight:800;padding:3px 9px;border-radius:999px;display:none}
    .carousel-dots{display:none;justify-content:center;gap:6px;padding:8px 0;background:#121216}
    .carousel-dot{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.35);border:none;padding:0;cursor:pointer}
    .carousel-dot.active{background:var(--accent);transform:scale(1.25)}
    .oil-engine-icon{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;flex-shrink:0}
    .oil-engine-icon img{width:100%;height:100%;object-fit:contain;border-radius:6px}
    .modal-content{padding:20px}.modal-header{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px}
    .modal-title{font-size:18px;font-weight:900;color:var(--ink)}
    .modal-close{background:#EFEAE3;color:var(--ink);border:none;border-radius:8px;width:32px;height:32px;font-weight:800;cursor:pointer;flex-shrink:0}
    .modal-desc{font-size:13.5px;color:var(--muted);line-height:1.5;margin:10px 0 14px}
    .modal-footer{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
    .cart-box{margin-bottom:14px;border:1.5px solid var(--border);background:var(--surface-soft);border-radius:14px;padding:14px}
    .cart-list{display:flex;flex-direction:column;gap:8px;margin:10px 0}
    .cart-row{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#FFF;border:1px solid var(--border);border-radius:10px;padding:8px 12px;font-size:13px}
    .cart-summary{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:13.5px;font-weight:800}
    .grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
    .field{margin-bottom:12px}.field label{display:block;font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:5px}
    .field input,.field select,.field textarea,.admin-inline-input{width:100%;padding:10px 12px;border-radius:10px;border:1.5px solid var(--border);background:var(--surface-soft);color:var(--ink);font-size:13.5px}
    .field input:focus,.field select:focus,.field textarea:focus,.admin-inline-input:focus{outline:none;border-color:var(--accent);background:#FFF}
    .cover-preview-wrap{display:none;margin-bottom:12px;background:#FFF;border:1.5px dashed var(--accent);border-radius:12px;padding:12px;align-items:center;gap:14px;flex-wrap:wrap}
    .cover-preview-wrap.visible{display:flex}
    .crop-stage{position:relative;width:140px;height:140px;border-radius:12px;overflow:hidden;border:2px solid var(--accent);background:#141418;cursor:grab;touch-action:none;flex-shrink:0;user-select:none}
    .crop-stage:active{cursor:grabbing}.crop-stage img{width:100%;height:100%;object-fit:cover;pointer-events:none;display:block}
    .crop-grid{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(to right,rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.4) 1px,transparent 1px);background-size:33.33% 33.33%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}
    .crop-sliders{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
    .crop-sliders label{font-size:11px;font-weight:800;color:var(--muted);display:block}.crop-sliders input[type=range]{width:100%;accent-color:var(--accent)}
    .domicilio-box{display:none;margin:4px 0 12px;padding:12px;border-radius:12px;background:#FFF7ED;border:1.5px solid #FDBA74}
    .domicilio-box.open{display:block}.domicilio-box label{color:#7C2D12}
    .us-phone-wrap{display:flex;align-items:center;gap:8px}
    .us-phone-badge{display:inline-flex;align-items:center;gap:5px;padding:10px 11px;border-radius:10px;border:1.5px solid var(--border);background:#EFEAE3;color:var(--ink);font-size:12.5px;font-weight:800;white-space:nowrap;flex-shrink:0}
    .us-phone-wrap input{flex:1}
    .notice-box{background:#FFF7ED;border:1px solid #FDBA74;color:#7C2D12;padding:10px 12px;border-radius:10px;font-size:12.5px;font-weight:600;margin-top:6px;line-height:1.4}
    .time-closed-alert{display:none;background:#FEE2E2;border:1px solid #FCA5A5;color:#991B1B;padding:9px 12px;border-radius:10px;font-size:12.5px;font-weight:700;margin-top:8px}.time-closed-alert.show{display:block}
    .ticket-box{display:none;margin-top:14px;padding:14px;border-radius:12px;background:#ECFDF5;border:1px solid #6EE7B7;color:#065F46}.ticket-code{font-size:20px;font-weight:900;letter-spacing:.5px}
    .order-detail-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin:12px 0}
    .order-detail-item{background:var(--surface-soft);border:1px solid var(--border);border-radius:10px;padding:9px 11px;font-size:12.5px}
    .btn{border:none;border-radius:10px;padding:9px 14px;font-size:13px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;text-decoration:none;transition:transform .12s,opacity .12s}
    .btn:hover:not(:disabled){transform:translateY(-1px)}.btn:disabled{opacity:.55;cursor:not-allowed}
    .btn-sm{padding:6px 10px;font-size:12px;border-radius:8px}
    .btn-primary{background:var(--accent);color:#FFF}.btn-primary:hover:not(:disabled){background:var(--accent-dark)}
    .btn-dark{background:#141417;color:#FFF}.btn-dark:hover:not(:disabled){background:#27272E}
    .btn-soft{background:#EFEAE3;color:var(--ink)}.btn-soft:hover:not(:disabled){background:#E3DDD5}
    .btn-danger{background:#FEE2E2;color:var(--danger)}.btn-danger:hover:not(:disabled){background:#FECACA}
    .btn-danger-solid{background:var(--danger);color:#FFF}.btn-danger-solid:hover:not(:disabled){background:#991B1B}
    .btn-wa-mini{background:#25D366;color:#FFF;padding:5px 10px;font-size:11.5px;border-radius:8px;margin-top:5px;display:inline-flex;align-items:center;gap:4px;font-weight:700;text-decoration:none}
    .btn-wa-mini:hover{background:#1EBE5D}.btn-sms{background:#1D4ED8;color:#FFF}
    .table-wrap{overflow-x:auto;border:1px solid var(--border);border-radius:12px;background:#FFF}
    table{width:100%;border-collapse:collapse;font-size:13px;color:var(--ink)}
    th,td{padding:10px 12px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}
    th{background:#F4F0EA;font-weight:800;font-size:12px;text-transform:uppercase;color:var(--muted)}
    .action-btns{display:flex;gap:5px;flex-wrap:wrap}
    .badge{display:inline-block;padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:800}
    .st-en-fila{background:#E5E7EB;color:#1F2937}.st-aceptada{background:#DBEAFE;color:#1E40AF}.st-reprogramada{background:#FEF3C7;color:#92400E}
    .st-en-revision{background:#E0E7FF;color:#3730A3}.st-esperando-aprobacion{background:#FFEDD5;color:#9A3412}.st-en-reparacion{background:#FEE2E2;color:#991B1B}
    .st-listo-para-retirar{background:#CCFBF1;color:#115E59}.st-completada{background:#DCFCE7;color:#166534}.st-rechazada{background:#F3F4F6;color:#4B5563}
    .visits-pill,.mode-pill,.shop-pill,.extra-cat-pill{display:inline-block;font-size:11px;font-weight:800;padding:2px 7px;border-radius:999px}
    .visits-pill{background:#FEF3C7;color:#92400E;border:1px solid #F59E0B;margin-left:6px}
    .mode-pill{background:#FFF7ED;color:#9A3412;border:1px solid #FDBA74;margin-top:3px}
    .shop-pill{background:#EFF6FF;color:#1E40AF;border:1px solid #93C5FD;margin-top:3px}
    .extra-cat-pill{background:#FEF3C7;color:#92400E;border:1px solid #F59E0B;margin-top:2px}
    .editor-box,.logo-admin-box{background:var(--surface-soft);border:1.5px solid var(--accent);border-radius:14px;padding:16px;margin-top:14px}
    .editor-box{display:none}.admin-login-box{max-width:460px;margin:18px auto;background:var(--surface-soft);border:1.5px solid var(--accent);border-radius:16px;padding:20px}
    .admin-role-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:#141417;color:#FFF;border-radius:12px;padding:10px 14px;margin-bottom:12px}
    .admin-role-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:800;color:#FFF}
    .admin-role-pill.master{background:#F26522}.admin-role-pill.staff{background:#2563EB}
    .admin-subtabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--border)}
    .admin-subtab-btn{border:1px solid var(--border);background:#EFEAE3;color:var(--ink);padding:8px 13px;border-radius:10px;font-size:12.5px;font-weight:800;cursor:pointer}
    .admin-subtab-btn.active{background:#141417;color:#FFF;border-color:#141417}
    .gas-outdated-banner{display:none;background:#FEF3C7;border:1.5px solid #F59E0B;color:#92400E;border-radius:12px;padding:11px 14px;font-size:12.5px;font-weight:700;margin-bottom:12px;line-height:1.45}.gas-outdated-banner.show{display:block}
    .finance-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:10px;margin-bottom:14px}
    .finance-kpi-card{background:#FFF;border:1.5px solid var(--border);border-radius:12px;padding:12px 14px}.finance-kpi-card.highlight{border-color:var(--accent);background:#FFF7ED}
    .finance-kpi-val{font-size:21px;font-weight:900;color:var(--ink);margin-top:3px}.finance-kpi-sub{font-size:11.5px;color:var(--muted);margin-top:2px}
    .charts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-bottom:14px}
    .chart-card{background:#FFF;border:1px solid var(--border);border-radius:12px;padding:13px}.chart-card h4{font-size:13px;font-weight:800;color:var(--ink);margin-bottom:8px}
    .chart-wrap{position:relative;height:220px;width:100%}
    .inv-legal-head{background:#141417;color:#FFF;border-radius:12px;padding:14px 16px;margin-bottom:12px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
    .inv-legal-head h3{font-size:16px;font-weight:900;color:#FFB996}.inv-legal-head small{display:block;font-size:11.5px;color:#E5DDD5;line-height:1.4}
    .inv-item-row{display:grid;grid-template-columns:1.8fr 1.1fr .6fr .8fr auto;gap:6px;align-items:center;margin-bottom:6px}
    .inv-item-row input,.inv-item-row select{padding:7px 9px;border-radius:8px;border:1px solid var(--border);font-size:12.5px;background:#FFF}
    .inv-totals-box{background:var(--surface-soft);border:1.5px solid var(--border);border-radius:12px;padding:12px 14px;margin-top:10px;font-size:13px}
    .inv-totals-line{display:flex;justify-content:space-between;padding:3px 0}
    .inv-totals-grand{display:flex;justify-content:space-between;padding-top:8px;margin-top:6px;border-top:1.5px solid var(--border);font-size:16px;font-weight:900;color:var(--ink)}
    .srv-admin-list{margin-top:14px;display:flex;flex-direction:column;gap:8px}
    .srv-admin-row{background:#FFF;border:1px solid var(--border);border-radius:10px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:12.5px}
    .srv-admin-thumb{width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0}
    .obs-list{margin-top:10px;display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto}
    .obs-item{background:#FFF;border:1px solid var(--border);border-radius:10px;padding:8px 10px;font-size:12.5px}.obs-meta{font-size:11px;color:var(--muted);font-weight:700;margin-bottom:3px}
    .history-box{margin-top:14px;padding:12px;border-radius:12px;background:#F8FAFC;border:1px solid #CBD5E1;display:none}
    .status-msg{font-size:12.5px;font-weight:700;margin-top:8px;color:var(--muted)}.err-msg{color:var(--danger)}
    .toast-banner{position:fixed;left:50%;bottom:22px;transform:translateX(-50%) translateY(16px);background:#141417;color:#FFF;border:1px solid rgba(255,255,255,.18);padding:11px 16px;border-radius:12px;font-size:13px;font-weight:700;z-index:1500;box-shadow:0 12px 28px rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .18s,transform .18s;max-width:calc(100vw - 32px)}
    .toast-banner.show{opacity:1;transform:translateX(-50%) translateY(0)}.toast-banner.error{background:#991B1B;border-color:#FCA5A5}.toast-banner.success{background:#065F46;border-color:#6EE7B7}
    .floating-stack{position:fixed;right:18px;bottom:18px;z-index:999;display:flex;flex-direction:column;align-items:flex-end;gap:10px}
    .floating-wa{background:#25D366;color:#FFF;border-radius:999px;padding:11px 16px;font-size:13.5px;font-weight:800;text-decoration:none;display:inline-flex;align-items:center;gap:8px;box-shadow:0 10px 24px rgba(0,0,0,.38);border:2px solid rgba(255,255,255,.25);transition:transform .16s,background .16s}
    .floating-wa:hover{background:#1FB858;transform:translateY(-2px)}
    .floating-cart-btn{background:#0B0B0E;color:#FFF;border-radius:999px;padding:13px 18px;font-size:14px;font-weight:900;letter-spacing:.2px;cursor:pointer;display:inline-flex;align-items:center;gap:9px;border:2px solid #FFF;box-shadow:0 12px 30px rgba(0,0,0,.65);transition:transform .16s,box-shadow .16s,background .16s}
    .floating-cart-btn:hover{background:#1B1B22;transform:translateY(-2px) scale(1.02);box-shadow:0 16px 34px rgba(0,0,0,.8)}
    .floating-cart-btn.has-items{border-color:var(--accent);animation:cartPulseBlack 2s infinite}
    .floating-cart-badge{background:var(--accent);color:#FFF;font-size:12px;font-weight:900;min-width:24px;height:24px;padding:0 7px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center}
    .floating-cart-price{background:rgba(255,255,255,.14);color:#FFD7C2;font-size:11.5px;font-weight:800;padding:3px 8px;border-radius:999px;display:none}.floating-cart-price.show{display:inline-flex;align-items:center}
    .queue-price-pill{display:inline-block;margin-left:5px;padding:2px 7px;border-radius:999px;background:#141417;color:#FFD7C2;font-size:11px;font-weight:800}
    @keyframes cartPulseBlack{0%{box-shadow:0 0 0 0 rgba(242,101,34,.72),0 12px 26px rgba(0,0,0,.65)}70%{box-shadow:0 0 0 12px rgba(242,101,34,0),0 12px 26px rgba(0,0,0,.65)}100%{box-shadow:0 0 0 0 rgba(242,101,34,0),0 12px 26px rgba(0,0,0,.65)}}
    @media(max-width:640px){.inv-item-row{grid-template-columns:1fr 1fr}}
  </style>
</head>
<body>
  <div class="wrap">
    <header class="topbar">
      <div class="brand">
        <div class="logo-slot" id="brandLogoSlot">
          <img id="brandLogoImg" width="64" height="64" fetchpriority="high" decoding="async" alt="AKAD Logo" />
          <svg class="default-logo" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#F26522" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
        </div>
        <div>
          <button type="button" class="entity-title-btn" id="entityTitleBtn" onclick="abrirAccesoAdminPorTitulo()">AKAD Mobile Mechanics</button>
          <p id="tSubtitle">Reliable Mobile &amp; Shop Mechanics · Quality Service &amp; Fair Prices</p>
          <div class="header-links-row">
            <a class="location-link" id="tLocationLink" href="https://maps.app.goo.gl/8nC92cRb75KRz2Sa7" target="_blank" rel="noopener noreferrer">📍 AKAD Location · Google Maps</a>
            <a class="header-contact-link" id="tHeaderWaLink" href="https://wa.me/13219146552" target="_blank" rel="noopener noreferrer">💬 WhatsApp: +1 321 9146552</a>
            <a class="header-contact-link" id="tHeaderSmsLink" href="sms:+13219146552">✉️ SMS: 3219146552</a>
          </div>
        </div>
      </div>

      <div class="header-controls">
        <div class="lang-switch" role="group" aria-label="Language switcher">
          <button type="button" class="lang-btn active" id="btnLangEn" onclick="setLang('en')">🇺🇸 EN</button>
          <button type="button" class="lang-btn" id="btnLangEs" onclick="setLang('es')">🇪🇸 ES</button>
        </div>
        <nav class="nav-tabs" aria-label="Main navigation">
          <button class="tab-btn active" type="button" id="tabBtnServicios" onclick="switchTab('tabServicios', this)">1. AKAD Services</button>
          <button class="tab-btn" type="button" id="tabBtnCola" onclick="switchTab('tabCola', this)">2. Live Queue</button>
          <button class="tab-btn" type="button" id="tabBtnFidelidad" onclick="switchTab('tabFidelidad', this)">3. Oil Loyalty (5+1 Free)</button>
        </nav>
      </div>
    </header>

    <main>
      <section id="tabServicios" class="panel active">
        <div class="card-light">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;"><h2 style="margin-bottom:0;" id="tServicesTitle">AKAD Services</h2></div>
          <div class="info-strip">
            <div class="info-chip"><strong id="tHoursLabel">Business Hours</strong><span id="tHoursValue">Mon – Sat · 8:00 AM – 6:30 PM</span></div>
            <div class="info-chip"><strong id="tEmailInfoLabel">Email</strong><span id="tEmailInfoValue">akadmechanics@gmail.com</span></div>
            <div class="info-chip"><strong id="tLocationInfoLabel">Location</strong><a id="tLocationChipLink" href="https://maps.app.goo.gl/8nC92cRb75KRz2Sa7" target="_blank" rel="noopener noreferrer">Open in Google Maps 📍</a></div>
          </div>
          <div class="loyalty-promo-banner">
            <div><strong id="tLoyaltyBannerTitle">🛢️ Oil Change Loyalty Club — Buy 5, Get the 6th FREE!</strong><p id="tLoyaltyBannerDesc">Register with your name for multi-vehicle accumulation (5 paid + 6th FREE). Rule: valid only when the client brings NO supplies—all oil &amp; filter provided by AKAD.</p></div>
            <button type="button" class="btn btn-primary btn-sm" id="btnBannerLoyalty" onclick="switchTab('tabFidelidad', document.getElementById('tabBtnFidelidad'))">Register / View My Card</button>
          </div>
          <div class="avail-board" id="publicAvailabilityBox">
            <div class="avail-board-head">
              <div><div class="avail-board-title" id="tAvailTitle">📅 Today's Shop Availability</div><div class="avail-board-sub" id="tAvailSubtitle">Live slots combining online bookings &amp; walk-ins. Click an open slot to schedule.</div></div>
              <button type="button" class="btn btn-soft btn-sm" id="btnRefreshAvail" onclick="cargarColaPublica(true)">🔄 Refresh</button>
            </div>
            <div class="avail-grid" id="publicAvailabilityGrid"></div>
          </div>
          <div class="services-grid" id="servicesGrid"></div>
          <p class="pay-note" id="tPaymentNote">Payments accepted via <strong>Card / POS Terminal</strong>, <strong>PayPal</strong>, <strong>Cash App</strong>, <strong>Cash</strong>, and <strong>Mixed Payment</strong>.</p>
        </div>
      </section>

      <section id="tabCola" class="panel">
        <div class="card-light">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;"><h2 style="margin-bottom:0;" id="tQueueTitle">Orders Queue</h2><button class="btn btn-soft btn-sm" id="btnRefreshQueue" type="button" onclick="cargarColaPublica(true)">Refresh queue</button></div>
          <div class="grid-2" style="margin-bottom:10px;align-items:end;">
            <div class="field" style="margin-bottom:0;"><label for="buscarCola" id="lblSearchQueue">Search by order code</label><input type="text" id="buscarCola" placeholder="ORD-1001" oninput="renderColaPublica()" /></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-primary btn-sm" id="btnLookupOrderDirect" type="button" onclick="verOrdenDesdeBuscador()">View Order Details</button></div>
          </div>
          <div class="table-wrap"><table><thead><tr><th id="thOrder">Order</th><th id="thApproxTime">Date &amp; Hour</th><th id="thStatus">Status</th><th id="thOrderAction">Details</th></tr></thead><tbody id="colaBody"></tbody></table></div>
          <div class="status-msg" id="colaStatusMsg"></div>
        </div>
      </section>

      <section id="tabFidelidad" class="panel">
        <div class="card-light">
          <h2 id="tLoyaltyTabTitle">Client Registration &amp; Oil Change Loyalty (5 + 6th FREE)</h2>
          <div class="loyalty-grid">
            <div class="loyalty-subcard">
              <h3 style="font-size:15px;font-weight:800;margin-bottom:8px;" id="tRegCardTitle">Register as an AKAD Client</h3>
              <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px;" id="tRegCardDesc">Register with your full name to get your AKAD Oil Change Card (5 paid + 6th FREE). Valid for multiple vehicles under your name. Condition: valid only when the client brings NO supplies—all oil, filter &amp; materials are provided by the shop.</p>
              <form id="formRegistroCliente" onsubmit="registrarClientePublico(event)">
                <div class="field"><label for="regNombre" id="lblRegNombre">Full Name *</label><input type="text" id="regNombre" required /></div>
                <div class="field"><label for="regPhoneLocal" id="lblRegTelefono">WhatsApp (10 US digits — required if no Plate)</label><div class="us-phone-wrap"><span class="us-phone-badge" aria-hidden="true">🇺🇸 10 digits</span><input type="tel" id="regPhoneLocal" maxlength="10" placeholder="3219146552" inputmode="numeric" autocomplete="tel-national" oninput="sanitizeUs10DigitsInput('regPhoneLocal')" /></div></div>
                <div class="grid-2">
                  <div class="field"><label for="regEmail" id="lblRegEmail">Email (Optional)</label><input type="email" id="regEmail" placeholder="name@email.com" /></div>
                  <div class="field"><label for="regPlaca" id="lblRegPlaca">License Plate (Optional if WhatsApp given)</label><input type="text" id="regPlaca" placeholder="ABC1234" /></div>
                </div>
                <div class="field"><label for="regVehiculo" id="lblRegVehiculo">Vehicle Model / Year (Optional)</label><input type="text" id="regVehiculo" placeholder="e.g. 2019 Honda Civic" /></div>
                <div class="field"><label for="regOilLoyaltyCheck" style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;color:var(--ink);"><input type="checkbox" id="regOilLoyaltyCheck" checked style="width:auto;margin-top:3px;" /><span id="lblRegOilCheck">Enroll me in the Oil Change Loyalty Program (5 paid + 6th FREE)</span></label></div>
                <button type="submit" class="btn btn-primary" id="btnRegCliente">Register &amp; Get Virtual Card</button>
                <div class="status-msg" id="regClienteMsg"></div>
              </form>
            </div>
            <div class="loyalty-subcard">
              <h3 style="font-size:15px;font-weight:800;margin-bottom:8px;" id="tLookupCardTitle">Check My Virtual Loyalty Card</h3>
              <p style="font-size:12.5px;color:var(--muted);margin-bottom:10px;" id="tLookupCardDesc">Already registered? Search by your name, phone number, license plate, or 12-char AKAD Card ID.</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <input class="admin-inline-input" type="text" id="lookupClienteInput" aria-label="Search loyalty card" placeholder="Name, 3219146552, or Card ID" style="flex:1;min-width:180px;" />
                <button type="button" class="btn btn-dark btn-sm" id="btnLookupCliente" onclick="buscarTarjetaFidelidadPublica()">Check Card</button>
              </div>
              <div class="status-msg" id="lookupClienteMsg"></div>
              <div id="publicVirtualCardContainer"></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>

  <div class="modal-backdrop" id="confirmModalBackdrop" onclick="if(event.target===this)resolverConfirmModal(false)">
    <div class="modal-card modal-card-sm" role="dialog" aria-modal="true" aria-labelledby="confirmModalTitle">
      <div class="modal-content">
        <div class="modal-header"><div class="modal-title" id="confirmModalTitle">Confirmar acción</div><button type="button" class="modal-close" onclick="resolverConfirmModal(false)" aria-label="Close">✕</button></div>
        <p class="modal-desc" id="confirmModalMsg"></p>
        <div class="modal-footer"><button type="button" class="btn btn-soft btn-sm" onclick="resolverConfirmModal(false)">Cancelar</button><button type="button" class="btn btn-danger-solid btn-sm" id="confirmModalOkBtn" onclick="resolverConfirmModal(true)">Confirmar</button></div>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="orderDetailModalBackdrop" onclick="if(event.target===this)cerrarModalOrden()">
    <div class="modal-card modal-card-wide" role="dialog" aria-modal="true" aria-labelledby="orderModalTitle">
      <div class="modal-content">
        <div class="modal-header"><div><div class="modal-title" id="orderModalTitle">Order Details</div><div id="orderModalStatusWrap" style="margin-top:6px;"></div></div><button type="button" class="modal-close" onclick="cerrarModalOrden()" aria-label="Close">✕</button></div>
        <div id="orderModalBody"></div>
        <div class="modal-footer" style="margin-top:14px;"><button type="button" class="btn btn-soft btn-sm" id="btnOrderModalQueue" onclick="irAColaDesdeDetalle()">View in Queue</button><button type="button" class="btn btn-primary btn-sm" id="btnOrderModalClose" onclick="cerrarModalOrden()">Close</button></div>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="serviceModalBackdrop" onclick="if(event.target===this)cerrarModalServicio()">
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalSrvTitle">
      <div class="modal-img-wrap">
        <div class="modal-carousel" id="modalSrvCarousel" onscroll="syncModalCarouselIndicator()"></div>
        <div class="carousel-counter" id="modalSrvCounter">1/1</div>
        <div class="carousel-dots" id="modalSrvDots"></div>
      </div>
      <div class="modal-content">
        <div class="modal-header"><div><div class="modal-title" id="modalSrvTitle"></div><div style="margin-top:6px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;" id="modalSrvBadges"></div></div><button type="button" class="modal-close" onclick="cerrarModalServicio()" aria-label="Close">✕</button></div>
        <p class="modal-desc" id="modalSrvDesc"></p>
        <div class="modal-footer"><button type="button" class="btn btn-soft btn-sm" id="btnModalClose" onclick="cerrarModalServicio()">Keep browsing</button><button type="button" class="btn btn-primary btn-sm" id="btnModalAddCart"></button></div>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="cartWindowBackdrop" onclick="if(event.target===this)cerrarVentanaCarrito()">
    <div class="modal-card modal-card-wide" role="dialog" aria-modal="true" aria-labelledby="tFormTitle">
      <div class="modal-content">
        <div class="modal-header"><h2 style="margin-bottom:0;" id="tFormTitle">Cart &amp; Appointment Schedule</h2><button type="button" class="modal-close" onclick="cerrarVentanaCarrito()" aria-label="Close">✕</button></div>
        <div class="cart-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><div style="font-size:14px;font-weight:800;" id="tCartTitle">Selected Services Cart</div><button class="btn btn-soft btn-sm" type="button" onclick="cerrarVentanaCarrito()">+ <span id="tAddMoreLabel">Keep adding services</span></button></div>
          <div class="cart-list" id="cartList"></div>
          <div class="cart-summary"><span id="tCartTotalLabel">Estimated Total:</span><span id="cartTotalValue">$0</span></div>
          <div class="status-msg" id="cartPostServiceNote" style="margin-top:6px;"></div>
          <div class="status-msg err-msg" id="cartConflictMsg" style="margin-top:6px;"></div>
        </div>
        <form id="formTurno" onsubmit="crearTurno(event)">
          <div class="grid-2">
            <div class="field"><label for="cliNombre" id="lblNombre">Name *</label><input type="text" id="cliNombre" required /></div>
            <div class="field"><label for="cliPhoneLocal" id="lblTelefono">WhatsApp / Phone Number (10 US digits — no "1") *</label><div class="us-phone-wrap"><span class="us-phone-badge" aria-hidden="true">🇺🇸 10 digits</span><input type="tel" id="cliPhoneLocal" required maxlength="10" pattern="\d{10}" placeholder="3219146552" inputmode="numeric" autocomplete="tel-national" oninput="sanitizeUs10DigitsInput('cliPhoneLocal')" /></div></div>
          </div>
          <div class="grid-2">
            <div class="field"><label for="cliFecha" id="lblFecha">Preferred date (Mon – Sat · up to 15 days) *</label><input type="date" id="cliFecha" required onchange="onFechaChange()" /></div>
            <div class="field"><label for="cliFranja" id="lblFranja">Service hour window (8:00 AM – 6:30 PM) *</label><select id="cliFranja" required></select></div>
          </div>
          <div class="time-closed-alert" id="timeClosedAlert"></div>
          <div class="notice-box" id="tTimeNotice">Open Monday to Saturday, 8:00 AM – 6:30 PM. You can book today or up to 15 days in advance. Selected date and hour window are approximate and subject to change or rescheduling.</div>
          <div class="grid-2" style="margin-top:12px;">
            <div class="field"><label for="cliModalidad" id="lblModalidad">Service mode *</label><select id="cliModalidad" required onchange="onModalidadChange()"><option value="En taller">At Shop (AKAD Location)</option><option value="A domicilio">Mobile Service (At your location)</option></select></div>
            <div class="field">
              <label for="cliPago" id="lblPago">Payment method *</label>
              <select id="cliPago" required onchange="togglePagoMixto('cliPago', 'cliPagoMixtoBox')"><option value="POS">Card / POS Terminal (Debit &amp; Credit)</option><option value="PayPal">PayPal</option><option value="Cash App">Cash App</option><option value="Cash">Cash</option><option value="Mixto">Mixed Payment (2+ methods)</option></select>
              <div id="cliPagoMixtoBox" style="display:none;margin-top:8px;padding:10px;border-radius:10px;background:#FFF7ED;border:1.5px solid #FDBA74;">
                <div style="font-size:11.5px;font-weight:800;color:#7C2D12;margin-bottom:6px;" id="lblMixtoHint">Select 2 or more payment methods:</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;"><label class="check-pill-label"><input type="checkbox" class="cli-mixto-chk" value="POS" /> POS</label><label class="check-pill-label"><input type="checkbox" class="cli-mixto-chk" value="PayPal" /> PayPal</label><label class="check-pill-label"><input type="checkbox" class="cli-mixto-chk" value="Cash App" /> Cash App</label><label class="check-pill-label"><input type="checkbox" class="cli-mixto-chk" value="Cash" /> Cash</label></div>
              </div>
            </div>
          </div>
          <div class="domicilio-box" id="domicilioBox"><div class="field" style="margin-bottom:0;"><label for="cliDireccionRef" id="lblDireccionRef">Service address (required for mobile/home service) *</label><input type="text" id="cliDireccionRef" placeholder="Street, apartment/house number, landmark or ZIP code..." /></div></div>
          <div class="grid-2">
            <div class="field"><label for="cliVehiculo" id="lblVehiculo">Vehicle (Optional)</label><input type="text" id="cliVehiculo" placeholder="e.g. 2019 Honda Civic" /></div>
            <div class="field"><label for="cliPlaca" id="lblCliPlaca">License Plate (Optional)</label><input type="text" id="cliPlaca" placeholder="ABC1234" /></div>
          </div>
          <div class="field"><label for="cliInscribirFidelidad" style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;color:var(--ink);"><input type="checkbox" id="cliInscribirFidelidad" style="width:auto;margin-top:3px;" /><span id="lblCliFidelidad">Also register me in the Oil Change Loyalty Program (5 paid + 6th FREE)</span></label></div>
          <div style="margin-top:14px;"><button class="btn btn-primary" id="btnCrearTurno" type="submit">Submit Order &amp; View Queue</button></div>
          <div class="status-msg" id="turnoStatusMsg"></div>
        </form>
        <div class="ticket-box" id="ticketBox">
          <div id="tTicketRegistered">Order registered:</div>
          <div class="ticket-code" id="ticketCodigo"></div>
          <p style="font-size:12.5px;margin-top:4px;" id="tTicketHelp">Save this code to view your order or check your status in the Live Queue.</p>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-dark btn-sm" id="btnViewMyOrder" type="button" onclick="verMiOrdenGenerada()">👁️ View My Order</button><button class="btn btn-soft btn-sm" id="btnCopyCode" type="button" onclick="copiarCodigoTicket()">Copy code</button><button class="btn btn-primary btn-sm" id="btnViewQueue" type="button" onclick="irAColaConCodigo()">View in Queue</button></div>
        </div>
      </div>
    </div>
  </div>

  <div id="toastBanner" class="toast-banner" role="status" aria-live="polite"></div>

  <div class="floating-stack">
    <a id="floatingWaBtn" class="floating-wa" href="https://wa.me/13219146552" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><span>💬</span><span id="floatingWaLabel">WhatsApp</span></a>
    <button type="button" id="floatingCartBtn" class="floating-cart-btn" onclick="abrirVentanaCarrito()">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
      <span id="tOpenCartLabel">Cart &amp; Schedule</span>
      <span class="floating-cart-price" id="floatingCartPricePill"></span>
      <span class="floating-cart-badge" id="floatingCartCount">0</span>
    </button>
  </div>
  <script>
    const GAS_URL = "https://script.google.com/macros/s/AKfycbxxykpe5xd2NDTeuQ0F14hh3PgsjZ_gSgB_jktYf_Sg7HF1DWtnVcIcHQiRedvPmRg/exec";
    const PUBLIC_PORTAL_URL = "https://akad-mobile-mechanics.github.io/";
const EXPECTED_GAS_VERSION = "2026.12.08";
    const AKAD_WA_NUMBER = "13219146552", AKAD_SMS_NUMBER = "3219146552";
    const AKAD_MAPS_URL = "https://maps.app.goo.gl/8nC92cRb75KRz2Sa7", DEFAULT_AKAD_EMAIL = "akadmechanics@gmail.com";
    const BOOT_CACHE_KEY = "akad_swr_boot_v2", FL_TAX_RATE = 0.065;

    const $ = id => document.getElementById(id);
    const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (_) { return null; } };
    const imgUrl = (u, w = 360) => { const s = String(u || "").trim(); return s.includes("lh3.googleusercontent.com/d/") ? `${s.split("=")[0]}=w${w}-rw` : s; };
    const setStatus = (elOrId, msg, isErr = false) => { const el = typeof elOrId === "string" ? $(elOrId) : elOrId; if (el) { el.classList.toggle("err-msg", Boolean(isErr)); el.textContent = msg || ""; } };

    const STATUS_KEYS = ["En fila", "Aceptada", "Reprogramada", "En revisión", "Esperando aprobación", "En reparación", "Listo para retirar", "Completada", "Rechazada"];
    const BUSINESS_TIME_SLOTS = [
      { value: "8:00 AM - 10:00 AM", startMin: 480, endMin: 600 }, { value: "10:00 AM - 11:00 AM", startMin: 600, endMin: 660 },
      { value: "11:00 AM - 12:00 PM", startMin: 660, endMin: 720 }, { value: "12:00 PM - 1:00 PM", startMin: 720, endMin: 780 },
      { value: "1:00 PM - 2:00 PM", startMin: 780, endMin: 840 }, { value: "2:00 PM - 3:00 PM", startMin: 840, endMin: 900 },
      { value: "3:00 PM - 4:00 PM", startMin: 900, endMin: 960 }, { value: "4:00 PM - 5:00 PM", startMin: 960, endMin: 1020 },
      { value: "5:00 PM - 6:30 PM", startMin: 1020, endMin: 1110 }
    ];
    const LEGACY_SHORT_DESCS = new Set([
      "Computer scan and fault check at our shop.", "Escaneo y revisión diagnóstica en nuestro taller.",
      "We come to your location with diagnostic tools (address required).", "Vamos hasta tu ubicación con equipo de diagnóstico (requiere dirección).",
      "Pads, rotors and brake system check and service.", "Revisión y servicio de pastillas, discos y sistema de frenos.",
      "Battery, alternator, starting and wiring diagnostics.", "Revisión de batería, alternador, arranque y cableado.",
      "Shocks, control arms and steering stability check.", "Revisión de amortiguadores, brazos y estabilidad de marcha.",
      "Complete 5 oil changes and get your 6th oil change completely FREE.", "Completa 5 cambios de aceite y recibe el 6° cambio totalmente GRATIS."
    ]);

    const INITIAL_SERVICES = [
      { id: "diag_shop", emoji: "🖥️", price: 50, badgeType: "price", mobileDelivery: false, imagePos: "50% 50%", image: "", enTitle: "Shop Diagnostics & Scanning", esTitle: "Diagnóstico y Escaneo en Taller", enDesc: "Full OBD-II computer scan, live sensor data reading, check-engine light fault tracing, and mechanic inspection at our AKAD workshop so you know the exact root cause before approving any repair.", esDesc: "Escaneo computarizado OBD-II completo, lectura de sensores en tiempo real, detección de códigos de falla (Check Engine) e inspección mecánica en nuestro taller AKAD para darte un diagnóstico preciso antes de reparar." },
      { id: "diag_mobile", emoji: "🚐", price: 100, badgeType: "price", mobileDelivery: true, imagePos: "50% 50%", image: "", enTitle: "Mobile Diagnostic & Repair", esTitle: "Diagnóstico y Reparación Móvil", enDesc: "Our AKAD Mobile Rescue Unit comes directly to your home, workplace, or roadside location equipped with professional diagnostic scanners and tools for on-site inspection and repairs (service address required).", esDesc: "Nuestra unidad móvil AKAD va directamente a tu casa, trabajo o ubicación equipada con escáner profesional y herramientas especializadas para diagnosticar y resolver fallas en el sitio (requiere dirección)." },
      { id: "brakes", emoji: "🛑", price: null, badgeType: "service", mobileDelivery: false, imagePos: "50% 50%", image: "", enTitle: "Brake Repair", esTitle: "Reparación de Frenos", enDesc: "Complete brake system inspection and service including front or rear brake pads, rotors, calipers, brake fluid condition, and safety road-check to stop squeaks, vibration, and long stopping distances.", esDesc: "Inspección y servicio integral del sistema de frenos: reemplazo de pastillas y discos delanteros o traseros, revisión de mordazas (calipers), líquido de frenos y prueba de seguridad para eliminar ruidos y vibraciones." },
      { id: "electrical", emoji: "⚡", price: null, badgeType: "service", mobileDelivery: false, imagePos: "50% 50%", image: "", enTitle: "Electrical Repair", esTitle: "Reparación Eléctrica", enDesc: "Specialized testing and repair for batteries, alternators, starter motors, parasitic battery drains, relays, fuses, and automotive wiring harnesses using precision digital multimeters and circuit testers.", esDesc: "Diagnóstico y reparación especializada de batería, alternador, motor de arranque, fugas de corriente, fusibles, relés y cableado automotriz con equipos de medición eléctrica de alta precisión." },
      { id: "suspension", emoji: "🛞", price: null, badgeType: "service", mobileDelivery: false, imagePos: "50% 50%", image: "", enTitle: "Suspension Repair", esTitle: "Reparación de Suspensión", enDesc: "Thorough inspection and replacement of shocks, struts, control arms, ball joints, tie rods, and sway bar links to eliminate clunking noises, uneven tire wear, and restore smooth steering stability.", esDesc: "Revisión y reemplazo de amortiguadores, espirales, brazos de control, rótulas, terminales y bieletas para eliminar ruidos en baches, evitar desgaste irregular de llantas y devolver estabilidad a la dirección." },
      { id: "oil_loyalty", emoji: "🛢️", price: null, badgeType: "loyalty", mobileDelivery: false, imagePos: "50% 50%", image: "", enTitle: "Oil Change Loyalty Program", esTitle: "Programa de Lealtad de Cambio de Aceite", enDesc: "Full synthetic or conventional engine oil and filter replacement plus multi-point fluid check. Every paid oil change earns a stamp on your AKAD virtual card—complete 5 oil changes and get your 6th FREE. Valid for multiple vehicles under your name. Rule: valid only when the client brings NO supplies; all materials are provided by AKAD.", esDesc: "Cambio completo de aceite de motor y filtro junto con inspección preventiva de fluidos. Con cada servicio acumulas un sello en tu tiquera virtual AKAD (válida para varios vehículos bajo tu nombre): al completar 5 cambios pagados, tu 6° cambio es totalmente GRATIS. Regla: aplica únicamente cuando el cliente NO trae ningún suministro; todo lo aporta el taller." }
    ];

    const I18N = {
      en: {
        htmlLang: "en", docTitle: "AKAD Mobile Mechanics — Services, Loyalty & Queue",
        subtitle: "Reliable Mobile & Shop Mechanics · Quality Service & Fair Prices",
        locationLink: "📍 AKAD Location · Google Maps", locationInfoLabel: "Location", locationChipText: "Open in Google Maps 📍",
        smsClientMessage: "Hello, I saw your portal and would like to reach out regarding a case / I'm interested in AKAD's services.",
        waClientMessage: "Hello, I saw your portal and would like to reach out regarding a case / I'm interested in AKAD's services.",
        tabServicios: "1. AKAD Services", tabCola: "2. Live Queue", tabFidelidad: "3. Oil Loyalty (5+1 Free)",
        loyaltyBannerTitle: "Oil Change Loyalty Club — Buy 5, Get the 6th FREE!",
        loyaltyBannerDesc: "Register with your name for multi-vehicle accumulation (5 paid + 6th FREE). Rule: valid only when the client brings NO supplies—all oil & filter provided by AKAD.",
        btnBannerLoyalty: "Register / View My Card", loyaltyTabTitle: "Client Registration & Oil Change Loyalty (5 + 6th FREE)",
        regCardTitle: "Register as an AKAD Client",
        regCardDesc: "Register with your full name to get your AKAD Oil Change Card (5 paid + 6th FREE). Valid for multiple vehicles under your name. Condition: valid only when the client brings NO supplies—all oil, filter & materials are provided by the shop.",
        lblRegNombre: "Full Name *", lblRegTelefono: "WhatsApp (10 US digits — required if no Plate)", lblRegEmail: "Email (Optional)", lblRegPlaca: "License Plate (Optional if WhatsApp given)",
        lblRegVehiculo: "Vehicle Model / Year (Optional)", errLoyaltyPhoneOrPlate: "To join the Oil Change Loyalty Club, you must enter your License Plate or WhatsApp number (10 digits).",
        lblRegOilCheck: "Enroll me in the Oil Change Loyalty Program (5 paid + 6th FREE)", btnRegCliente: "Register & Get Virtual Card",
        lookupCardTitle: "Check My Virtual Loyalty Card", lookupCardDesc: "Already registered? Search by your name, phone number, license plate, or 12-char AKAD Card ID.",
        btnLookupCliente: "Check Card", regSuccessMsg: "Client profile ready! Here is your Oil Change Loyalty virtual card.", lookupNotFound: "No registered client found with that name, phone, plate, or ID.",
        vcDownloadJpg: "⬇️ Download GIFT Card (.JPG)", openCartLabel: "Cart & Schedule", addMoreLabel: "Keep adding services", formTitle: "Cart & Appointment Schedule",
        hoursLabel: "Business Hours", hoursValue: "Mon – Sat · 8:00 AM – 6:30 PM", emailInfoLabel: "Email", lblNombre: "Name *",
        lblTelefono: "WhatsApp / Phone Number (10 US digits — no \"1\") *", phPhoneUsCa: "3219146552", usPhoneBadge: "🇺🇸 10 digits",
        errPhoneUsCa: "Please enter a valid 10-digit US phone number (do not include 1).",
        availTitle: "📅 Live Shop Availability", availSubtitle: "Live slots combining online bookings & shop walk-ins. Click an available slot to book.",
        availRefresh: "🔄 Refresh", availOpenLabel: "Available", availBusyLabel: "BUSY", availPastLabel: "Passed", availLeftSuffix: "left",
        availSundayMsg: "Closed on Sundays — showing next open business day.", slotBusyTag: "BUSY (Full)",
        allBusyOrPassedErr: "All remaining time slots for this date are BUSY or already passed. Please pick another date.", slotBecameBusyErr: "That hour is currently BUSY. Please choose an available hour.",
        lblFecha: "Preferred date (Mon – Sat · up to 15 days) *", lblFranja: "Service hour window (8:00 AM – 6:30 PM) *",
        sundayErr: "We are closed on Sundays. Please select a date from Monday to Saturday.", noHoursTodayErr: "No open or available business-hour windows remain for today. Please select another day (Mon – Sat).",
        noHoursOption: "No hours available left today — pick another date",
        timeNotice: "Open Monday to Saturday, 8:00 AM – 6:30 PM. You can book today or up to 15 days in advance. Selected date and hour window are approximate and subject to change or rescheduling.",
        lblModalidad: "Service mode *", optTaller: "At Shop (AKAD Location)", optDomicilio: "Mobile Service (At your location)",
        lblDireccionRef: "Service address (required for mobile/home service) *", phDireccionRef: "Street, apartment/house number, landmark or ZIP code...",
        errDireccionRef: "Please enter your service address because a mobile/home service is selected.",
        errConflictMobileInShop: "You cannot mix a Mobile Service with Shop/At-Shop services in the same order. Please place a separate order.",
        errConflictShopInMobile: "You cannot mix a Shop service with Mobile/Home services in the same order. Please place a separate order.",
        errConflictModeShop: "Your cart contains a Mobile Service. Switch Service mode to Mobile Service or remove the mobile service first.",
        lblVehiculo: "Vehicle (Optional)", lblCliPlaca: "License Plate (Optional)", lblCliFidelidad: "Also register me in the Oil Change Loyalty Program (5 paid + 6th FREE)",
        lblPago: "Payment method *", payPosLabel: "Card / POS Terminal (Debit & Credit)", payPaypalLabel: "PayPal", payCashAppLabel: "Cash App", payCashLabel: "Cash", payMixtoLabel: "Mixed Payment (2+ methods)",
        lblMixtoHint: "Select 2 or more payment methods:", cartTitle: "Selected Services Cart", cartEmpty: "No services added yet. Click any service to view details or add it to your cart.",
        btnDetails: "Details", btnAddCart: "+ Add to cart", btnModalClose: "Keep browsing", btnRemoveCart: "Remove", cartTotalLabel: "Estimated Total:",
        variedPriceSuffix: "variable price (quoted after work)", variedShort: "Variable", cartPostServiceNote: "Fixed-price services are summed above. Varied prices are indicated after completing the work.",
        paymentNoteHtml: "Payments accepted via <strong>Card / POS Terminal</strong>, <strong>PayPal</strong>, <strong>Cash App</strong>, <strong>Cash</strong>, and <strong>Mixed Payment</strong>.",
        tagService: "Service", tagLoyalty: "5+1 Free", tagMobile: "Mobile / Address req.", tagShop: "At Shop", btnCrearTurno: "Submit Order & View Queue", submittingTurn: "Registering your order...",
        errCreateTurn: "Could not register the order.", ticketRegistered: "Order registered:", ticketHelp: "Save this code to view your order details or check your status in the Live Queue.",
        btnViewMyOrder: "👁️ View My Order", btnCopyCode: "Copy code", btnViewQueue: "View in Queue", servicesTitle: "AKAD Services", queueTitle: "Orders Queue", btnRefreshQueue: "Refresh queue",
        lblSearchQueue: "Search by order code", btnLookupOrderDirect: "View Order Details", thOrder: "Order", thApproxTime: "Date & Hour", thStatus: "Status", thOrderAction: "Details",
        btnRowViewOrder: "View Order", emptyQueue: "No orders in the queue to display.", updatingQueue: "Loading live queue from the database...", errQueue: "Could not load the queue from the database.",
        orderModalTitle: "Order Details", orderModalClose: "Close",
        statuses: { "En fila": "In Queue", "Aceptada": "Accepted", "Reprogramada": "Rescheduled", "En revisión": "In Inspection", "Esperando aprobación": "Awaiting Approval", "En reparación": "In Repair", "Listo para retirar": "Ready for Pickup", "Completada": "Completed", "Rechazada": "Rejected" }
      },
      es: {
        htmlLang: "es", docTitle: "AKAD Mobile Mechanics — Servicios, Fidelidad y Cola",
        subtitle: "Mecánica Confiable a Domicilio y en Taller · Servicio, Calidad y Buenos Precios",
        locationLink: "📍 Ubicación AKAD · Google Maps", locationInfoLabel: "Ubicación", locationChipText: "Ver en Google Maps 📍",
        smsClientMessage: "Hola, vi su portal y quisiera comunicarme con ustedes por un caso / estoy interesado en sus servicios.",
        waClientMessage: "Hola, vi su portal y quisiera comunicarme con ustedes por un caso / estoy interesado en sus servicios.",
        tabServicios: "1. Servicios de AKAD", tabCola: "2. Cola en Vivo", tabFidelidad: "3. Fidelidad (5+1 Gratis)",
        loyaltyBannerTitle: "Club de Fidelidad Cambio de Aceite — ¡5 servicios y el 6° es GRATIS!",
        loyaltyBannerDesc: "Regístrate con tu nombre y acumula sellos con varios vehículos (5 pagados + 6° GRATIS). Regla: el cliente no trae ningún suministro; todo lo aporta el taller.",
        btnBannerLoyalty: "Registrarme / Ver Tarjeta", loyaltyTabTitle: "Registro de Cliente y Fidelidad de Cambio de Aceite (5 + 6° Gratis)",
        regCardTitle: "Regístrate como Cliente AKAD",
        regCardDesc: "Regístrate con tu nombre para obtener tu tiquera AKAD (5 cambios pagados + 6° GRATIS). Puedes traer varios vehículos y acumularlos en tu misma tiquera. Condición: aplica solo cuando el cliente NO trae ningún suministro; todo lo aporta el taller.",
        lblRegNombre: "Nombre completo *", lblRegTelefono: "WhatsApp (10 dígitos EE. UU. — obligatorio si no pones Placa)", lblRegEmail: "Correo (Opcional)", lblRegPlaca: "Placa (Opcional si pones WhatsApp)",
        lblRegVehiculo: "Vehículo / Año (Opcional)", errLoyaltyPhoneOrPlate: "Para ser miembro del Club de Cambio de Aceite es obligatorio registrar tu Placa o tu número de WhatsApp (10 dígitos).",
        lblRegOilCheck: "Inscribirme en el Programa de Fidelidad de Cambio de Aceite (5 pagados + 6° GRATIS)", btnRegCliente: "Registrarme y Ver Mi Tarjeta",
        lookupCardTitle: "Consultar Mi Tarjeta Virtual", lookupCardDesc: "¿Ya estás registrado? Busca por tu nombre, teléfono, placa o código AKAD de 12 letras.",
        btnLookupCliente: "Ver Mi Tarjeta", regSuccessMsg: "¡Registro listo! Aquí tienes tu tarjeta virtual de fidelidad.", lookupNotFound: "No encontramos un cliente registrado con ese nombre, teléfono, placa o código.",
        vcDownloadJpg: "⬇️ Descargar Tarjeta GIFT (.JPG)", openCartLabel: "Carrito y Agenda", addMoreLabel: "Seguir agregando servicios", formTitle: "Carrito y Agenda de Citas",
        hoursLabel: "Horario de Atención", hoursValue: "Lun – Sáb · 8:00 AM – 6:30 PM", emailInfoLabel: "Correo", lblNombre: "Nombre *",
        lblTelefono: "WhatsApp / Teléfono (10 dígitos EE. UU., sin el 1) *", phPhoneUsCa: "3219146552", usPhoneBadge: "🇺🇸 10 dígitos",
        errPhoneUsCa: "Ingresa un número válido de 10 dígitos de EE. UU. (sin incluir el 1).",
        availTitle: "📅 Disponibilidad del Taller en Vivo", availSubtitle: "Horarios reales combinando citas web y clientes que llegan sin cita. Toca un horario libre para agendar.",
        availRefresh: "🔄 Actualizar", availOpenLabel: "Disponible", availBusyLabel: "OCUPADO", availPastLabel: "Pasó", availLeftSuffix: "cupos",
        availSundayMsg: "Cerrado los domingos — mostrando el próximo día laboral.", slotBusyTag: "OCUPADO (Lleno)",
        allBusyOrPassedErr: "Todos los horarios restantes de esta fecha están OCUPADOS o ya pasaron. Elige otra fecha.", slotBecameBusyErr: "Ese horario está OCUPADO en este momento. Elige otro horario disponible.",
        lblFecha: "Fecha deseada (Lun – Sáb · hasta 15 días) *", lblFranja: "Franja horaria (8:00 AM – 6:30 PM) *",
        sundayErr: "No trabajamos los domingos. Elige una fecha de lunes a sábado.", noHoursTodayErr: "Ya no quedan horarios disponibles para hoy. Por favor elige otro día (Lun – Sáb).",
        noHoursOption: "Sin horarios disponibles hoy — elige otra fecha",
        timeNotice: "Atención de lunes a sábado de 8:00 AM a 6:30 PM. Puedes agendar para hoy o hasta con 15 días de anticipación. La fecha y franja horaria seleccionadas son aproximadas y están sujetas a reprogramación.",
        lblModalidad: "Modalidad de atención *", optTaller: "En taller (Ubicación AKAD)", optDomicilio: "A domicilio (Servicio móvil)",
        lblDireccionRef: "Dirección de servicio (obligatoria para domicilio) *", phDireccionRef: "Calle, número de casa/apto, punto de referencia o código postal...",
        errDireccionRef: "Debes indicar tu dirección en el formulario porque seleccionaste un servicio a domicilio.",
        errConflictMobileInShop: "No puedes mezclar un servicio a domicilio con servicios de local/taller en la misma orden. Haz una orden aparte.",
        errConflictShopInMobile: "No puedes mezclar un servicio de local/taller con servicios a domicilio en la misma orden. Haz una orden aparte.",
        errConflictModeShop: "Tienes un servicio a domicilio en el carrito. Cambia la modalidad a A domicilio o quita primero el servicio a domicilio.",
        lblVehiculo: "Vehículo (Opcional)", lblCliPlaca: "Placa (Opcional)", lblCliFidelidad: "También inscribirme en el Programa de Fidelidad de Cambio de Aceite (5 + 6° GRATIS)",
        lblPago: "Método de pago *", payPosLabel: "Tarjeta / Punto de Venta (POS)", payPaypalLabel: "PayPal", payCashAppLabel: "Cash App", payCashLabel: "Efectivo (Cash)", payMixtoLabel: "Pago Mixto (2 o más métodos)",
        lblMixtoHint: "Selecciona 2 o más métodos de pago:", cartTitle: "Carrito de Servicios", cartEmpty: "Aún no has agregado servicios. Agrega servicios de taller o elige uno a domicilio.",
        btnDetails: "Ver detalle", btnAddCart: "+ Agregar al carrito", btnModalClose: "Seguir viendo", btnRemoveCart: "Quitar", cartTotalLabel: "Total estimado:",
        variedPriceSuffix: "precio variado (indicado luego del trabajo)", variedShort: "Variable", cartPostServiceNote: "Se suman los servicios con monto fijo; el precio variado se indica luego de realizar el trabajo.",
        paymentNoteHtml: "Pagos aceptados por <strong>Tarjeta / Punto de Venta (POS)</strong>, <strong>PayPal</strong>, <strong>Cash App</strong>, <strong>Efectivo</strong> y <strong>Pago Mixto</strong>.",
        tagService: "Servicio", tagLoyalty: "5+1 Gratis", tagMobile: "Domicilio · Dir. obligatoria", tagShop: "En local", btnCrearTurno: "Registrar Orden y Ver Cola", submittingTurn: "Registrando tu orden...",
        errCreateTurn: "No se pudo registrar la orden.", ticketRegistered: "Orden registrada:", ticketHelp: "Guarda este código para ver tu orden o consultar tu estatus en la Cola en Vivo.",
        btnViewMyOrder: "👁️ Ver Mi Orden", btnCopyCode: "Copiar código", btnViewQueue: "Ver en la Cola", servicesTitle: "Servicios de AKAD", queueTitle: "Cola de Órdenes", btnRefreshQueue: "Actualizar cola",
        lblSearchQueue: "Buscar por código de orden", btnLookupOrderDirect: "Ver Detalle de Orden", thOrder: "Orden", thApproxTime: "Fecha y Hora", thStatus: "Estatus", thOrderAction: "Detalle",
        btnRowViewOrder: "Ver Orden", emptyQueue: "No hay órdenes en la cola por mostrar.", updatingQueue: "Cargando cola desde la base de datos...", errQueue: "No se pudo cargar la cola desde la base de datos.",
        orderModalTitle: "Detalle de Orden", orderModalClose: "Cerrar",
        statuses: Object.fromEntries(STATUS_KEYS.map(k => [k, k]))
      }
    };

    let currentLang = "en", currentAdminPin = "", currentAdminRole = "", activeAdminSection = "admSecCitas";
    let colaPublica = [], colaCargadaDesdeSheets = false, ordenesAdmin = [], clientesAdmin = [], gastosAdmin = [], crucesAdmin = [], facturasAdmin = [], inventarioAdmin = [];
    let availabilityState = { maxPerSlot: 3, slots: {} }, servicesCatalog = INITIAL_SERVICES.slice();
    let akadEmailConfig = DEFAULT_AKAD_EMAIL, akadLogoConfig = "", akadLoyaltyLogoConfig = "";
    let cartItems = [], ordenActivaId = null, invoiceOrderId = null, ultimoCodigoGenerado = "", lastCreatedOrderObj = null, lastPublicClientCard = null;
    let modalServicioId = null, confirmResolver = null, toastTimer = null, cachedLoyaltyLogoUrl = "", cachedLoyaltyLogoImg = null;
    let localCachedServicesSnapshot = [], chartJsPromise = null, adminScriptPromise = null, lastServicesSig = "";
    const chartInstances = {};

    const getActiveAdminPin = () => currentAdminPin;
    const tClient = langCode => I18N[langCode === "es" ? "es" : "en"];
    const statusLabelClient = (raw, lang) => (tClient(lang || currentLang).statuses || {})[String(raw || "En fila").trim()] || String(raw || "En fila").trim();
    const esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    const limpiarTelefonoValido = raw => { const s = String(raw || "").trim(); return (!s || s === "#ERROR!") ? "" : s.replace(/^'+/, ""); };
    const sanitizeUs10DigitsValue = raw => { let d = String(raw || "").replace(/\D/g, ""); return (d.length >= 11 && d[0] === "1" ? d.slice(1) : d).slice(0, 10); };
    const normalizarTel = t => sanitizeUs10DigitsValue(limpiarTelefonoValido(t));
    const normalizarPlaca = p => String(p || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    const formatIsoDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const badgeClass = est => `badge st-${String(est || "En fila").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-")}`;
    const formatUsd = num => "$" + (Number(num) || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    function loadAdminModule() {
      if (window.__AKAD_ADMIN_READY__) return Promise.resolve();
      return adminScriptPromise || (adminScriptPromise = new Promise((resolve, reject) => {
        const s = Object.assign(document.createElement("script"), { src: "./admin.js?v=" + EXPECTED_GAS_VERSION });
        s.onload = () => resolve();
        s.onerror = () => { adminScriptPromise = null; reject(new Error("No se pudo cargar admin.js")); };
        document.body.appendChild(s);
      }));
    }

    async function abrirAccesoAdminPorTitulo() {
      try { await loadAdminModule(); window._abrirAccesoAdminReal?.(); }
      catch (err) { showToast(err.message || "Error cargando panel admin.", "error"); }
    }

    function parseMoneyAmount(raw) {
      if (typeof raw === "number") return Number.isFinite(raw) ? raw : 0;
      const m = String(raw || "").trim().match(/-?\d+(?:[.,]\d+)?/g);
      return m ? m.reduce((s, tok) => s + (parseFloat(tok.replace(",", ".")) || 0), 0) : 0;
    }

    function formatPaymentLabel(rawPay, langCode) {
      const d = tClient(langCode || currentLang), s = String(rawPay || "POS").trim();
      return s.startsWith("Mixto") ? s : ({ POS: d.payPosLabel, PayPal: d.payPaypalLabel, "Cash App": d.payCashAppLabel, Cash: d.payCashLabel, Efectivo: d.payCashLabel }[s] || s);
    }

    function togglePagoMixto(selectId, boxId) { const box = $(boxId); if (box) box.style.display = $(selectId)?.value === "Mixto" ? "block" : "none"; }

    function obtenerMetodoPagoCliente() {
      const base = $("cliPago")?.value || "POS";
      if (base !== "Mixto") return { ok: true, value: base };
      const elegidos = Array.from(document.querySelectorAll(".cli-mixto-chk:checked")).map(el => el.value);
      return elegidos.length < 2
        ? { ok: false, error: currentLang === "es" ? "En Pago Mixto debes seleccionar al menos 2 métodos de pago." : "For Mixed Payment, please select at least 2 payment methods." }
        : { ok: true, value: `Mixto (${elegidos.join(" + ")})` };
    }

    const makeServiceSvg = (emoji, bgStart, bgEnd) => "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bgStart}"/><stop offset="100%" stop-color="${bgEnd}"/></linearGradient></defs><rect width="600" height="320" fill="url(#g)"/><circle cx="300" cy="160" r="82" fill="rgba(255,255,255,0.14)"/><text x="300" y="186" font-size="88" text-anchor="middle">${emoji}</text></svg>`);

    function mergeServicesWithDefaults(cloudServices) {
      if (!Array.isArray(cloudServices) || !cloudServices.length) return INITIAL_SERVICES.slice();
      const defs = Object.fromEntries(INITIAL_SERVICES.map(s => [s.id, s]));
      const merged = cloudServices.map(srv => {
        const def = defs[srv.id], img = String(srv.image || "").trim(), isSvg = !img || img.startsWith("data:image/svg+xml");
        const enDesc = String(srv.enDesc || "").trim(), esDesc = String(srv.esDesc || "").trim();
        return Object.assign({}, srv, {
          image: isSvg && def?.image ? def.image : (img || makeServiceSvg(srv.emoji || "🔧", "#1E293B", "#334155")),
          imagePos: String(srv.imagePos || "50% 50%").trim(),
          enDesc: def && (!enDesc || LEGACY_SHORT_DESCS.has(enDesc)) ? def.enDesc : enDesc,
          esDesc: def && (!esDesc || LEGACY_SHORT_DESCS.has(esDesc)) ? def.esDesc : esDesc
        });
      });
      INITIAL_SERVICES.forEach(def => { if (!merged.some(s => s.id === def.id)) merged.push(def); });
      return merged;
    }

    function showToast(message, type) {
      const el = $("toastBanner"); if (!el) return;
      el.textContent = message; el.className = "toast-banner show" + (type ? " " + type : "");
      clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 3600);
    }

    function openConfirmModal(title, message, okLabel) {
      return new Promise(resolve => {
        if (confirmResolver) confirmResolver(false);
        confirmResolver = resolve;
        $("confirmModalTitle").textContent = title || "Confirmar acción";
        $("confirmModalMsg").textContent = message || "";
        $("confirmModalOkBtn").textContent = okLabel || "Confirmar";
        $("confirmModalBackdrop").classList.add("open");
      });
    }

    function resolverConfirmModal(accepted) {
      $("confirmModalBackdrop").classList.remove("open");
      if (confirmResolver) { const fn = confirmResolver; confirmResolver = null; fn(Boolean(accepted)); }
    }

    function formatGasActionError(err, fallbackMsg) {
      const raw = String((err && err.message) || err || "");
      if (raw.includes("Acción no válida")) {
        return ($("tabTaller")?.classList.contains("active") || currentLang === "es")
          ? `Función pendiente de actualización en la base de datos (${raw}). Publica la nueva versión de Codigo.gs.`
          : `Database service update pending (${raw}). Please reload the page or contact support.`;
      }
      return raw || fallbackMsg;
    }

    function getOilLampEngineSvg(size) {
      const px = Number(size) || 24;
      return `<svg width="${px}" height="${px}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="akadLampGrad" x1="18" y1="6" x2="54" y2="30" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FF944D"/><stop offset="55%" stop-color="#F26522"/><stop offset="100%" stop-color="#C84D12"/></linearGradient><linearGradient id="akadOilDrop" x1="16" y1="22" x2="22" y2="38" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FDE047"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient><linearGradient id="akadEngGrad" x1="6" y1="36" x2="48" y2="58" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#94A3B8"/></linearGradient></defs><rect x="6" y="42" width="38" height="16" rx="3.5" fill="url(#akadEngGrad)" stroke="#334155" stroke-width="2.2"/><rect x="10" y="36" width="28" height="7" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="2"/><ellipse cx="19" cy="36" rx="5.5" ry="2.4" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/><line x1="13" y1="48" x2="36" y2="48" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/><line x1="13" y1="53" x2="28" y2="53" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/><rect x="44" y="45" width="5" height="10" rx="1.5" fill="#64748B" stroke="#334155" stroke-width="1.6"/><path d="M19 22 C19 22 23.2 28.2 23.2 31.3 C23.2 33.7 21.3 35.5 19 35.5 C16.7 35.5 14.8 33.7 14.8 31.3 C14.8 28.2 19 22 19 22 Z" fill="url(#akadOilDrop)" stroke="#B45309" stroke-width="1.4"/><path d="M47 11 C53.5 11 58 14.8 57.5 19.5 C57.2 22.8 54 24.5 50.5 23.5" stroke="#F26522" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M29 15 L45 12 C49.5 11.2 52.5 15.2 51.2 19.6 L48.5 25.5 C46.8 28.8 41.5 29.8 36 28.5 L26 24.2 L19.2 20.5 L21.4 17.5 L28 19.2 Z" fill="url(#akadLampGrad)" stroke="#7C2D12" stroke-width="2" stroke-linejoin="round"/><rect x="34" y="9" width="9" height="4" rx="1.8" transform="rotate(-10 34 9)" fill="#FFB996" stroke="#7C2D12" stroke-width="1.5"/><path d="M33 17.5 C36.5 16.5 41.5 16.5 44.5 17.5" stroke="#FFD7C2" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    }

    function getLoyaltyEmblemHtml(size) {
      const px = Number(size) || 24;
      const inner = akadLoyaltyLogoConfig ? `<img src="${esc(imgUrl(akadLoyaltyLogoConfig, 140))}" width="${px}" height="${px}" alt="AKAD Oil Loyalty" />` : getOilLampEngineSvg(px);
      return `<span class="oil-engine-icon" style="width:${px}px;height:${px}px;">${inner}</span>`;
    }

    const renderStaticOilEngineSlots = () => document.querySelectorAll(".oil-engine-slot").forEach(s => { s.innerHTML = getLoyaltyEmblemHtml(parseInt(s.dataset.size || "22", 10) || 22); });

    function roundRectPath(ctx, x, y, w, h, r) {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath(); ctx.moveTo(x + rad, y); ctx.arcTo(x + w, y, x + w, y + h, rad); ctx.arcTo(x + w, y + h, x, y + h, rad); ctx.arcTo(x, y + h, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath();
    }

    function drawOilLampEngineCanvas(ctx, cx, cy, size) {
      ctx.save(); ctx.translate(cx - size / 2, cy - size / 2); ctx.scale(size / 64, size / 64);
      ctx.fillStyle = "#CBD5E1"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 2.4; roundRectPath(ctx, 6, 42, 38, 16, 3.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E2E8F0"; roundRectPath(ctx, 10, 36, 28, 7, 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(19, 36, 5.5, 2.4, 0, 0, Math.PI * 2); ctx.fillStyle = "#1E293B"; ctx.fill(); ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(13, 48); ctx.lineTo(36, 48); ctx.moveTo(13, 53); ctx.lineTo(28, 53); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(19, 22); ctx.bezierCurveTo(19, 22, 23.4, 28.2, 23.4, 31.4); ctx.arc(19, 31.4, 4.4, 0, Math.PI, false); ctx.bezierCurveTo(14.6, 28.2, 19, 22, 19, 22); ctx.closePath();
      ctx.fillStyle = "#F59E0B"; ctx.fill(); ctx.strokeStyle = "#FDE047"; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(47, 11.5); ctx.bezierCurveTo(54, 11.5, 58, 15, 57.5, 19.8); ctx.bezierCurveTo(57, 23, 53.5, 24.5, 50, 23.2); ctx.strokeStyle = "#F26522"; ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(29, 15); ctx.lineTo(45, 12); ctx.quadraticCurveTo(52, 12, 51, 19.5); ctx.lineTo(48.5, 25.5); ctx.quadraticCurveTo(45, 29.5, 36, 28.5); ctx.lineTo(26, 24.2); ctx.lineTo(19.2, 20.5); ctx.lineTo(21.4, 17.5); ctx.lineTo(28, 19.2); ctx.closePath();
      ctx.fillStyle = "#F26522"; ctx.fill(); ctx.strokeStyle = "#7C2D12"; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(33, 17.5); ctx.quadraticCurveTo(38, 16, 44.5, 17.5); ctx.strokeStyle = "#FFD7C2"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = "#FFB996"; roundRectPath(ctx, 34, 8.5, 9, 4, 1.5); ctx.fill(); ctx.restore();
    }

    function sanitizeUs10DigitsInput(inputId) {
      const input = $(inputId); if (!input) return;
      input.maxLength = 10; input.placeholder = tClient(currentLang).phPhoneUsCa; input.value = sanitizeUs10DigitsValue(input.value);
    }

    function initPhoneInputs() {
      sanitizeUs10DigitsInput("cliPhoneLocal"); sanitizeUs10DigitsInput("regPhoneLocal");
      document.querySelectorAll(".us-phone-badge").forEach(el => { el.textContent = tClient(currentLang).usPhoneBadge; });
    }

    function detectarIdiomaSolicitud(texto) {
      const clean = String(texto || "").trim(); if (!clean) return currentLang;
      if (/\b(hola|gracias|por favor|carro|coche|freno|frenos|aceite|bateria|batería|motor|ruido|taller|cambio|revision|revisión|necesito|quiero|ayuda|no enciende|averia|avería|domicilio)\b|[áéíóúñ¿¡]/i.test(clean)) return "es";
      if (/\b(hello|hi|please|thanks|thank you|car|brake|brakes|oil|battery|engine|noise|shop|service|repair|diagnostic|check|need|help|won't start|wont start|alternator|starter|tire|tires|wheel|suspension|mobile)\b/i.test(clean)) return "en";
      return (clean.match(/[a-zA-Z]{2,}/g) || []).length >= 2 ? "en" : currentLang;
    }

    const esDomingo = iso => { const p = String(iso || "").split("-").map(Number); return p.length === 3 && new Date(p[0], p[1] - 1, p[2]).getDay() === 0; };
    function ajustarSiEsDomingo(dateObj, maxDateObj) {
      const d = new Date(dateObj);
      if (d.getDay() === 0) d.setDate(d.getDate() + 1);
      if (maxDateObj && d > maxDateObj) { d.setTime(maxDateObj.getTime()); while (d.getDay() === 0) d.setDate(d.getDate() - 1); }
      return d;
    }

    function applyAvailabilityData(avail) {
      if (!avail || typeof avail !== "object") return;
      const cap = parseInt(String(avail.maxPerSlot || "3"), 10);
      availabilityState = { maxPerSlot: !isNaN(cap) && cap >= 1 ? cap : 3, slots: avail.slots || {} };
      const maxInput = $("admDispMaxClientes");
      if (maxInput && document.activeElement !== maxInput) maxInput.value = String(availabilityState.maxPerSlot);
      renderPublicAvailabilityBoard(); updateAvailableTimeSlots();
      if (typeof renderAdminAvailabilityTable === "function" && $("tabTaller")?.classList.contains("active")) renderAdminAvailabilityTable();
    }

    function getSlotAvailability(isoDate, franja) {
      const maxPerSlot = Math.max(1, Number(availabilityState.maxPerSlot) || 3), raw = (availabilityState.slots || {})[`${isoDate}|${franja}`] || {};
      const online = Math.max(0, Number(raw.online) || 0), walkins = Math.max(0, Number(raw.walkins) || 0), total = online + walkins, manualBusy = Boolean(raw.manualBusy);
      return { online, walkins, total, maxPerSlot, manualBusy, busy: Boolean(manualBusy || total >= maxPerSlot), remaining: Math.max(0, maxPerSlot - total) };
    }

    function isSlotPastForDate(isoDate, slotObj) {
      const now = new Date(), todayIso = formatIsoDate(now);
      return Boolean(isoDate && isoDate <= todayIso) && (isoDate < todayIso || slotObj.startMin <= now.getHours() * 60 + now.getMinutes());
    }

    function getAvailableSlotsForDate(isoDate) {
      const now = new Date(), todayIso = formatIsoDate(now);
      if (isoDate && isoDate < todayIso) return [];
      const nowMin = now.getHours() * 60 + now.getMinutes();
      return BUSINESS_TIME_SLOTS.filter(s => !isoDate || isoDate > todayIso || s.startMin > nowMin).map(s => { const avail = getSlotAvailability(isoDate, s.value); return Object.assign({}, s, { avail, busy: avail.busy }); });
    }

    function agendarEnFranjaDisponible(isoDate, franja) {
      if ($("cliFecha") && isoDate) $("cliFecha").value = isoDate;
      updateAvailableTimeSlots();
      const franjaEl = $("cliFranja");
      if (franjaEl && franja && Array.from(franjaEl.options).some(o => o.value === franja && !o.disabled)) franjaEl.value = franja;
      abrirVentanaCarrito();
    }

    function renderPublicAvailabilityBoard() {
      const grid = $("publicAvailabilityGrid"); if (!grid) return;
      const d = tClient(currentLang), now = new Date();
      let target = new Date(now.getFullYear(), now.getMonth(), now.getDate()), sundayNote = false;
      if (target.getDay() === 0) { target.setDate(target.getDate() + 1); sundayNote = true; }
      const targetIso = formatIsoDate(target);
      if ($("tAvailTitle")) $("tAvailTitle").textContent = `${d.availTitle} (${targetIso})`;
      if ($("tAvailSubtitle")) $("tAvailSubtitle").textContent = sundayNote ? d.availSundayMsg : d.availSubtitle;
      if ($("btnRefreshAvail")) $("btnRefreshAvail").textContent = d.availRefresh;

      grid.innerHTML = BUSINESS_TIME_SLOTS.map(slot => {
        if (isSlotPastForDate(targetIso, slot)) return `<div class="avail-pill avail-past"><div class="avail-slot-time">${esc(slot.value)}</div><div class="avail-badge"><span>${esc(d.availPastLabel)}</span></div></div>`;
        const info = getSlotAvailability(targetIso, slot.value);
        if (info.busy) return `<div class="avail-pill avail-busy"><div class="avail-slot-time">${esc(slot.value)}</div><div class="avail-badge"><span>⛔ ${esc(d.availBusyLabel)}</span><span>${esc(info.manualBusy && info.total < info.maxPerSlot ? d.availBusyLabel : `${info.total}/${info.maxPerSlot}`)}</span></div></div>`;
        return `<button type="button" class="avail-pill avail-open" onclick="agendarEnFranjaDisponible('${esc(targetIso)}', '${esc(slot.value)}')"><div class="avail-slot-time">${esc(slot.value)}</div><div class="avail-badge"><span>✅ ${esc(d.availOpenLabel)}</span><span>${info.remaining}/${info.maxPerSlot} ${esc(d.availLeftSuffix)}</span></div></button>`;
      }).join("");
    }

    function updateAvailableTimeSlots() {
      const fechaEl = $("cliFecha"), franjaEl = $("cliFranja"), closedAlert = $("timeClosedAlert"), submitBtn = $("btnCrearTurno");
      if (!fechaEl || !franjaEl) return;
      const d = tClient(currentLang), selectedDate = fechaEl.value, prevVal = franjaEl.value;
      const disableWith = (optText, alertText) => {
        if (optText !== null) franjaEl.innerHTML = `<option value="">${esc(optText)}</option>`;
        franjaEl.disabled = true;
        if (closedAlert) { closedAlert.textContent = alertText; closedAlert.classList.add("show"); }
        if (submitBtn) submitBtn.disabled = true;
      };
      if (esDomingo(selectedDate)) return disableWith(d.sundayErr, d.sundayErr);
      const slots = getAvailableSlotsForDate(selectedDate);
      if (!slots.length) return disableWith(d.noHoursOption, d.noHoursTodayErr);
      const openSlots = slots.filter(s => !s.busy);
      franjaEl.innerHTML = slots.map(s => `<option value="${esc(s.value)}" ${s.busy ? "disabled" : ""}>${esc(s.busy ? `${s.value} — ${d.slotBusyTag} (${s.avail.total}/${s.avail.maxPerSlot})` : `${s.value} (${s.avail.remaining}/${s.avail.maxPerSlot} ${d.availLeftSuffix})`)}</option>`).join("");
      if (!openSlots.length) return disableWith(null, d.allBusyOrPassedErr);
      franjaEl.disabled = false; closedAlert?.classList.remove("show"); if (submitBtn) submitBtn.disabled = false;
      franjaEl.value = openSlots.some(s => s.value === prevVal) ? prevVal : openSlots[0].value;
    }

    function configurarRangoFechaAgenda() {
      const input = $("cliFecha"), now = new Date(), hoy = new Date(now.getFullYear(), now.getMonth(), now.getDate()), maxFecha = new Date(hoy);
      maxFecha.setDate(maxFecha.getDate() + 15);
      input.min = formatIsoDate(hoy); input.max = formatIsoDate(maxFecha);
      let inicial = ajustarSiEsDomingo(hoy, maxFecha);
      if (!getAvailableSlotsForDate(formatIsoDate(inicial)).some(s => !s.busy)) { const manana = new Date(inicial); manana.setDate(manana.getDate() + 1); inicial = ajustarSiEsDomingo(manana, maxFecha); }
      input.value = formatIsoDate(inicial);
      updateAvailableTimeSlots();
    }

    const onFechaChange = () => { updateAvailableTimeSlots(); validarFechaLaboral(); };

    function validarFechaLaboral() {
      const input = $("cliFecha"), franjaEl = $("cliFranja"), d = tClient(currentLang);
      setStatus("turnoStatusMsg", "");
      if (esDomingo(input.value)) return setStatus("turnoStatusMsg", d.sundayErr, true), false;
      const slots = getAvailableSlotsForDate(input.value), openSlots = slots.filter(s => !s.busy);
      if (!openSlots.length) return setStatus("turnoStatusMsg", slots.length ? d.allBusyOrPassedErr : d.noHoursTodayErr, true), false;
      if (!openSlots.some(s => s.value === (franjaEl?.value || ""))) { updateAvailableTimeSlots(); return setStatus("turnoStatusMsg", d.slotBecameBusyErr, true), false; }
      return true;
    }

    const requiereDireccionEnFormulario = () => $("cliModalidad")?.value === "A domicilio" || cartItems.some(i => i.mobileDelivery);

    function onModalidadChange() {
      const modSel = $("cliModalidad"); if (!modSel) return;
      if (modSel.value === "En taller" && cartItems.some(i => i.mobileDelivery)) { modSel.value = "A domicilio"; setStatus("cartConflictMsg", tClient(currentLang).errConflictModeShop, true); }
      else setStatus("cartConflictMsg", "");
      toggleDireccionDomicilio();
    }

    function toggleDireccionDomicilio() {
      const modSel = $("cliModalidad"), box = $("domicilioBox"), dirInput = $("cliDireccionRef");
      if (!modSel || !box || !dirInput) return;
      const esDom = requiereDireccionEnFormulario();
      if (esDom && modSel.value !== "A domicilio") modSel.value = "A domicilio";
      box.classList.toggle("open", esDom); dirInput.required = esDom;
      if (!esDom) dirInput.value = "";
    }

    function getCartSummaryText(items, langCode) {
      const isEs = langCode === "es", d = tClient(langCode);
      if (!items?.length) return { servicesText: isEs ? "Por definir en taller" : "To be determined at shop", fixedTotal: 0, hasVariable: false, shortBadge: "", savedPriceText: "" };
      let fixedTotal = 0, hasVariable = false;
      const names = items.map(i => { if (typeof i.price === "number") fixedTotal += i.price; else hasVariable = true; return `${i.emoji ? i.emoji + " " : ""}${isEs ? i.esTitle : i.enTitle}`; });
      const shortBadge = hasVariable ? (fixedTotal > 0 ? `$${fixedTotal} + ${d.variedShort}` : d.variedShort) : (fixedTotal > 0 ? `$${fixedTotal}` : "");
      const savedPriceText = hasVariable ? (fixedTotal > 0 ? `$${fixedTotal} + Variable` : "Variable") : (fixedTotal > 0 ? `$${fixedTotal}` : "");
      return { servicesText: names.join(", "), fixedTotal, hasVariable, shortBadge, savedPriceText };
    }

    function updateCartCounters() {
      const count = cartItems.length, summary = getCartSummaryText(cartItems, currentLang), priceEl = $("floatingCartPricePill");
      if ($("floatingCartCount")) $("floatingCartCount").textContent = String(count);
      if (priceEl) { priceEl.textContent = count > 0 ? summary.shortBadge : ""; priceEl.classList.toggle("show", Boolean(count > 0 && summary.shortBadge)); }
      $("floatingCartBtn")?.classList.toggle("has-items", count > 0);
    }

    const abrirVentanaCarrito = () => { renderCart(); toggleDireccionDomicilio(); updateAvailableTimeSlots(); $("cartWindowBackdrop").classList.add("open"); };
    const cerrarVentanaCarrito = () => $("cartWindowBackdrop").classList.remove("open");

    function getServiceTitleHtml(srv, iconSize = 22) {
      const baseTitle = currentLang === "es" ? srv.esTitle : srv.enTitle;
      return (srv.id === "oil_loyalty" || srv.badgeType === "loyalty" || srv.emoji === "🛢️")
        ? `${esc(baseTitle)} ${getLoyaltyEmblemHtml(iconSize)}`.trim()
        : esc(`${baseTitle} ${srv.emoji || ""}`.trim());
    }

    function getServicePhotosList(srv) {
      const raw = String(srv?.image || "").trim();
      if (!raw) return [makeServiceSvg(srv?.emoji || "🔧", "#1E293B", "#334155")];
      if (raw.startsWith("data:")) return [raw];
      const parts = raw.split(/\s*[\n|]\s*|\s*,\s*(?=https?:|assets\/)/i).map(s => s.trim()).filter(Boolean);
      return parts.length ? parts : [raw];
    }

    function syncModalCarouselIndicator() {
      const car = $("modalSrvCarousel"), counter = $("modalSrvCounter"), dotsWrap = $("modalSrvDots");
      if (!car || car.children.length <= 1) return;
      const total = car.children.length, idx = Math.max(0, Math.min(total - 1, Math.round(car.scrollLeft / Math.max(1, car.clientWidth))));
      if (counter) counter.textContent = `${idx + 1}/${total}`;
      if (dotsWrap) Array.from(dotsWrap.children).forEach((dot, i) => dot.classList.toggle("active", i === idx));
    }

    const irASlideModal = idx => { const car = $("modalSrvCarousel"); if (car) car.scrollTo({ left: idx * car.clientWidth, behavior: "smooth" }); };

    function abrirModalServicio(serviceId) {
      const srv = servicesCatalog.find(s => s.id === serviceId); if (!srv) return;
      const d = tClient(currentLang), titleTxt = currentLang === "es" ? srv.esTitle : srv.enTitle, photos = getServicePhotosList(srv), multi = photos.length > 1;
      modalServicioId = serviceId;
      $("modalSrvCarousel").innerHTML = photos.map((p, i) => `<div class="modal-slide"><img class="modal-img" src="${esc(imgUrl(p, 1400))}" alt="${esc(titleTxt)} ${i + 1}" decoding="async" /></div>`).join("");
      $("modalSrvCarousel").scrollLeft = 0;
      $("modalSrvCounter").style.display = multi ? "block" : "none"; $("modalSrvCounter").textContent = `1/${photos.length}`;
      $("modalSrvDots").style.display = multi ? "flex" : "none";
      $("modalSrvDots").innerHTML = multi ? photos.map((_, i) => `<button type="button" class="carousel-dot ${i === 0 ? "active" : ""}" aria-label="Foto ${i + 1}" onclick="irASlideModal(${i})"></button>`).join("") : "";
      $("modalSrvTitle").innerHTML = getServiceTitleHtml(srv, 24);
      $("modalSrvDesc").textContent = currentLang === "es" ? srv.esDesc : srv.enDesc;
      $("btnModalClose").textContent = d.btnModalClose; $("btnModalAddCart").textContent = d.btnAddCart;
      const priceHtml = typeof srv.price === "number" ? `<span class="service-price">$${srv.price}</span>` : `<span class="service-tag">${esc(srv.badgeType === "loyalty" ? d.tagLoyalty : d.tagService)}</span>`;
      $("modalSrvBadges").innerHTML = `${priceHtml} ${srv.mobileDelivery ? `<span class="mode-pill">${esc(d.tagMobile)}</span>` : `<span class="shop-pill">${esc(d.tagShop)}</span>`}`;
      $("btnModalAddCart").onclick = () => { const id = modalServicioId; cerrarModalServicio(); addServiceToCart(id); };
      $("serviceModalBackdrop").classList.add("open");
    }

    const cerrarModalServicio = () => { modalServicioId = null; $("serviceModalBackdrop").classList.remove("open"); };

    function addServiceToCart(serviceId) {
      const srv = servicesCatalog.find(s => s.id === serviceId); if (!srv) return;
      const d = tClient(currentLang), esDom = Boolean(srv.mobileDelivery), modSel = $("cliModalidad"), curMode = modSel ? modSel.value : "En taller";
      const conflict = esDom ? (cartItems.some(i => !i.mobileDelivery) || (!cartItems.length && curMode === "En taller") ? d.errConflictShopInMobile : "") : (cartItems.some(i => i.mobileDelivery) || (!cartItems.length && curMode === "A domicilio") ? d.errConflictMobileInShop : "");
      if (conflict) { setStatus("cartConflictMsg", conflict, true); return abrirVentanaCarrito(); }
      setStatus("cartConflictMsg", "");
      cartItems.push({ uid: Date.now() + "_" + Math.random().toString(36).slice(2, 7), id: srv.id, emoji: srv.emoji || "🔧", price: srv.price, badgeType: srv.badgeType, mobileDelivery: esDom, enTitle: srv.enTitle, esTitle: srv.esTitle });
      if (modSel) modSel.value = esDom ? "A domicilio" : "En taller";
      toggleDireccionDomicilio(); renderCart();
      if (srv.id === "oil_loyalty" && $("cliInscribirFidelidad")) $("cliInscribirFidelidad").checked = true;
      if (esDom) abrirVentanaCarrito();
      else showToast(currentLang === "es" ? `Agregado al carrito: ${srv.esTitle}` : `Added to cart: ${srv.enTitle}`, "success");
    }

    function removeServiceFromCart(uid) { cartItems = cartItems.filter(i => i.uid !== uid); setStatus("cartConflictMsg", ""); toggleDireccionDomicilio(); renderCart(); }

    function renderCart() {
      updateCartCounters();
      const d = tClient(currentLang), listEl = $("cartList"), totalEl = $("cartTotalValue"), submitBtn = $("btnCrearTurno");
      if (!cartItems.length) { listEl.innerHTML = `<div style="font-size:12.5px;color:var(--muted);">${esc(d.cartEmpty)}</div>`; totalEl.textContent = "$0"; if (submitBtn) submitBtn.textContent = d.btnCrearTurno; return; }
      const summary = getCartSummaryText(cartItems, currentLang);
      listEl.innerHTML = cartItems.map(item => `<div class="cart-row"><span><b>${esc(`${item.emoji ? item.emoji + " " : ""}${currentLang === "es" ? item.esTitle : item.enTitle}`)}</b> — <span>${esc(typeof item.price === "number" ? `$${item.price}` : (item.badgeType === "loyalty" ? d.tagLoyalty : d.tagService))}</span> ${item.mobileDelivery ? `<span class="mode-pill">${esc(d.tagMobile)}</span>` : `<span class="shop-pill">${esc(d.tagShop)}</span>`}</span><button type="button" class="btn btn-soft btn-sm" onclick="removeServiceFromCart('${esc(item.uid)}')">${esc(d.btnRemoveCart)}</button></div>`).join("");
      totalEl.textContent = summary.hasVariable ? (summary.fixedTotal > 0 ? `$${summary.fixedTotal} + ${d.variedPriceSuffix}` : d.variedPriceSuffix) : `$${summary.fixedTotal}`;
      if (submitBtn) submitBtn.textContent = summary.shortBadge ? `${d.btnCrearTurno} (${summary.shortBadge})` : d.btnCrearTurno;
    }

    function renderServicesCatalog() {
      const d = tClient(currentLang), grid = $("servicesGrid");
      if (!servicesCatalog.length) return (grid.innerHTML = `<p style="color:var(--muted);font-size:13px;">${currentLang === "es" ? "No hay servicios disponibles por el momento." : "No services available at the moment."}</p>`);
      grid.innerHTML = servicesCatalog.map((srv, idx) => {
        const baseTitle = currentLang === "es" ? srv.esTitle : srv.enTitle, imgSrc = imgUrl(getServicePhotosList(srv)[0], 360);
        const badgeHtml = typeof srv.price === "number" ? `<span class="service-price service-media-badge">$${srv.price}</span>` : `<span class="service-tag service-media-badge">${esc(srv.badgeType === "loyalty" ? d.tagLoyalty : d.tagService)}</span>`;
        return `<div class="service-item"><div class="service-clickable" onclick="abrirModalServicio('${esc(srv.id)}')"><div class="service-media-wrap"><img class="service-thumb" width="360" height="360" src="${esc(imgSrc)}" alt="${esc(baseTitle)}" style="object-position:${esc(srv.imagePos || "50% 50%")};" ${idx === 0 ? `fetchpriority="high"` : `loading="lazy"`} decoding="async" />${badgeHtml}</div><div class="service-body"><div class="service-top"><div class="service-title" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${getServiceTitleHtml(srv, 20)}</div></div><p class="service-desc" style="margin-top:6px;">${esc(currentLang === "es" ? srv.esDesc : srv.enDesc)}</p><div style="margin-top:8px;">${srv.mobileDelivery ? `<span class="mode-pill">${esc(d.tagMobile)}</span>` : `<span class="shop-pill">${esc(d.tagShop)}</span>`}</div></div></div><div class="service-actions"><button type="button" class="btn btn-soft btn-sm" onclick="abrirModalServicio('${esc(srv.id)}')">${esc(d.btnDetails)}</button><button type="button" class="btn btn-primary btn-sm" onclick="addServiceToCart('${esc(srv.id)}')">${esc(d.btnAddCart)}</button></div></div>`;
      }).join("");
    }

    function applySavedLogo(overrideSrc) {
      const saved = overrideSrc !== undefined ? overrideSrc : akadLogoConfig;
      if (saved) { $("brandLogoImg").src = imgUrl(saved, 140); $("brandLogoSlot").classList.add("has-img"); }
      else { $("brandLogoImg").removeAttribute("src"); $("brandLogoSlot").classList.remove("has-img"); }
    }

    function renderCorreoAkad() {
      const saved = akadEmailConfig || DEFAULT_AKAD_EMAIL;
      if ($("akadEmailInput") && document.activeElement !== $("akadEmailInput")) $("akadEmailInput").value = saved;
      if ($("tEmailInfoValue")) $("tEmailInfoValue").textContent = saved;
    }

    function applyTranslations() {
      const d = tClient(currentLang);
      document.documentElement.lang = d.htmlLang; document.title = d.docTitle;
      $("btnLangEn").classList.toggle("active", currentLang === "en"); $("btnLangEs").classList.toggle("active", currentLang === "es");
      Object.entries({
        tSubtitle: d.subtitle, tLocationLink: d.locationLink, tLocationInfoLabel: d.locationInfoLabel, tLocationChipLink: d.locationChipText,
        tabBtnServicios: d.tabServicios, tabBtnCola: d.tabCola, tabBtnFidelidad: d.tabFidelidad, tLoyaltyBannerDesc: d.loyaltyBannerDesc, btnBannerLoyalty: d.btnBannerLoyalty,
        tRegCardTitle: d.regCardTitle, tRegCardDesc: d.regCardDesc, lblRegNombre: d.lblRegNombre, lblRegTelefono: d.lblRegTelefono, lblRegEmail: d.lblRegEmail, lblRegPlaca: d.lblRegPlaca,
        lblRegVehiculo: d.lblRegVehiculo, lblRegOilCheck: d.lblRegOilCheck, btnRegCliente: d.btnRegCliente, tLookupCardTitle: d.lookupCardTitle, tLookupCardDesc: d.lookupCardDesc, btnLookupCliente: d.btnLookupCliente,
        tOpenCartLabel: d.openCartLabel, tAddMoreLabel: d.addMoreLabel, tFormTitle: d.formTitle, tHoursLabel: d.hoursLabel, tHoursValue: d.hoursValue, tEmailInfoLabel: d.emailInfoLabel,
        lblNombre: d.lblNombre, lblTelefono: d.lblTelefono, lblFecha: d.lblFecha, lblFranja: d.lblFranja, tTimeNotice: d.timeNotice, lblModalidad: d.lblModalidad, lblDireccionRef: d.lblDireccionRef,
        lblVehiculo: d.lblVehiculo, lblCliPlaca: d.lblCliPlaca, lblCliFidelidad: d.lblCliFidelidad, lblPago: d.lblPago, lblMixtoHint: d.lblMixtoHint, tCartTitle: d.cartTitle, tCartTotalLabel: d.cartTotalLabel,
        cartPostServiceNote: d.cartPostServiceNote, btnCrearTurno: d.btnCrearTurno, btnViewMyOrder: d.btnViewMyOrder, btnCopyCode: d.btnCopyCode, btnViewQueue: d.btnViewQueue,
        tServicesTitle: d.servicesTitle, tQueueTitle: d.queueTitle, btnRefreshQueue: d.btnRefreshQueue, lblSearchQueue: d.lblSearchQueue, btnLookupOrderDirect: d.btnLookupOrderDirect,
        thOrder: d.thOrder, thApproxTime: d.thApproxTime, thStatus: d.thStatus, thOrderAction: d.thOrderAction
      }).forEach(([id, val]) => { if ($(id)) $(id).textContent = val; });
      $("tLocationLink").href = $("tLocationChipLink").href = AKAD_MAPS_URL;
      $("tHeaderWaLink").href = $("floatingWaBtn").href = `https://wa.me/${AKAD_WA_NUMBER}?text=${encodeURIComponent(d.waClientMessage)}`;
      if ($("tHeaderSmsLink")) $("tHeaderSmsLink").href = `sms:+1${AKAD_SMS_NUMBER}?body=${encodeURIComponent(d.smsClientMessage)}`;
      $("tLoyaltyBannerTitle").innerHTML = `<span style="display:inline-flex;align-items:center;gap:8px;">${getLoyaltyEmblemHtml(26)}<span>${esc(d.loyaltyBannerTitle)}</span></span>`;
      $("tLoyaltyTabTitle").innerHTML = `<span style="display:inline-flex;align-items:center;gap:9px;flex-wrap:wrap;">${getLoyaltyEmblemHtml(28)}<span>${esc(d.loyaltyTabTitle)}</span></span>`;
      if ($("admTabBtnFidelidad")) $("admTabBtnFidelidad").innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${getLoyaltyEmblemHtml(17)}<span>Club Fidelidad Aceite</span></span>`;
      $("tPaymentNote").innerHTML = d.paymentNoteHtml;
      if ($("cliDireccionRef")) $("cliDireccionRef").placeholder = d.phDireccionRef;
      const modSel = $("cliModalidad"); if (modSel?.options.length >= 2) { modSel.options[0].textContent = d.optTaller; modSel.options[1].textContent = d.optDomicilio; }
      const pagoSel = $("cliPago"); if (pagoSel?.options.length >= 5) [d.payPosLabel, d.payPaypalLabel, d.payCashAppLabel, d.payCashLabel, d.payMixtoLabel].forEach((lbl, i) => { pagoSel.options[i].textContent = lbl; });
      renderStaticOilEngineSlots(); initPhoneInputs(); renderPublicAvailabilityBoard(); updateAvailableTimeSlots(); renderCorreoAkad(); renderServicesCatalog(); renderCart();
      if ($("tabCola")?.classList.contains("active")) renderColaPublica();
      if (lastPublicClientCard) renderPublicVirtualCard(lastPublicClientCard);
      if (ordenesAdmin.length && typeof renderTablaTaller === "function") renderTablaTaller();
    }

    const setLang = lang => { currentLang = lang === "es" ? "es" : "en"; applyTranslations(); };

    function switchTab(id, btn) {
      cerrarVentanaCarrito(); cerrarModalServicio(); cerrarModalOrden();
      if (typeof cerrarModalFactura === "function") cerrarModalFactura();
      document.querySelectorAll(".panel, .tab-btn").forEach(el => el.classList.remove("active"));
      $(id)?.classList.add("active"); (btn || document.querySelector(`.tab-btn[onclick*="${id}"]`))?.classList.add("active");
      if (id === "tabCola") { $("buscarCola").value = ""; cargarColaPublica(true); }
    }

    const volverAFormulario = () => switchTab("tabServicios", $("tabBtnServicios"));

    function parseGasResponseText(text) {
      const trimmed = String(text || "").trim();
      if (!trimmed) throw new Error("Respuesta vacía de la base de datos.");
      if (trimmed.startsWith("<")) throw new Error("La base de datos devolvió una respuesta inválida. Verifica la conexión e intenta de nuevo.");
      return JSON.parse(trimmed);
    }

    function xhrRequest(method, url, bodyText) {
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest(); xhr.open(method, url, true);
        if (method === "POST") xhr.setRequestHeader("Content-Type", "text/plain;charset=utf-8");
        xhr.timeout = 22000;
        xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve(parseGasResponseText(xhr.responseText)) : reject(new Error(`Error HTTP ${xhr.status} en la base de datos.`));
        xhr.onerror = () => reject(new Error("Error de red al conectar con la base de datos."));
        xhr.ontimeout = () => reject(new Error("Tiempo de espera agotado al conectar con la base de datos."));
        xhr.send(bodyText || null);
      });
    }

    function callGasJsonp(params) {
      return new Promise((resolve, reject) => {
        const cbName = "akadCb_" + Date.now() + "_" + Math.floor(Math.random() * 100000), script = document.createElement("script");
        let done = false;
        const cleanup = () => { if (done) return; done = true; try { delete window[cbName]; } catch (_) { window[cbName] = undefined; } script.remove(); };
        const timer = setTimeout(() => { cleanup(); reject(new Error(tClient(currentLang).errQueue)); }, 18000);
        window[cbName] = payload => { clearTimeout(timer); cleanup(); resolve(payload); };
        script.src = `${GAS_URL}?${new URLSearchParams(Object.assign({}, params, { callback: cbName, _ts: String(Date.now()) }))}`;
        script.onerror = () => { clearTimeout(timer); cleanup(); reject(new Error(tClient(currentLang).errQueue)); };
        document.body.appendChild(script);
      });
    }

    async function apiGet(params) {
      const url = `${GAS_URL}?${new URLSearchParams(Object.assign({}, params, { _ts: String(Date.now()) }))}`;
      if (typeof fetch === "function") {
        try { const resp = await fetch(url, { method: "GET", cache: "no-store", redirect: "follow" }); if (resp.ok) return parseGasResponseText(await resp.text()); }
        catch (err) { if (String(err?.message || "").includes("respuesta inválida")) throw err; }
      }
      try { return await xhrRequest("GET", url, null); } catch (_) {}
      return callGasJsonp(params);
    }

    async function postApi(payload, options) {
      const allowGetFallback = !options || options.allowGetFallback !== false, bodyStr = JSON.stringify(payload);
      if (typeof fetch === "function") {
        try {
          const resp = await fetch(GAS_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: bodyStr, redirect: "follow" });
          if (resp.ok) return parseGasResponseText(await resp.text());
          throw new Error(`Error HTTP ${resp.status} en la base de datos.`);
        } catch (err) { if (/respuesta inválida|Error HTTP/.test(String(err?.message || ""))) throw err; }
      }
      try { return await xhrRequest("POST", GAS_URL, bodyStr); }
      catch (err) { if (/respuesta inválida|Error HTTP/.test(String(err?.message || "")) || !allowGetFallback) throw err; }
      if (allowGetFallback && new URLSearchParams(payload).toString().length < 1800) return apiGet(payload);
      throw new Error("No se pudo conectar con la base de datos.");
    }

    function applyCloudConfig(cfg) {
      if (!cfg || typeof cfg !== "object") return;
      if (cfg.akad_email && cfg.akad_email !== akadEmailConfig) { akadEmailConfig = cfg.akad_email; renderCorreoAkad(); }
      if (cfg.akad_logo !== undefined && cfg.akad_logo !== akadLogoConfig) { akadLogoConfig = cfg.akad_logo || ""; applySavedLogo(akadLogoConfig); }
      if (cfg.akad_loyalty_logo !== undefined && cfg.akad_loyalty_logo !== akadLoyaltyLogoConfig) {
        akadLoyaltyLogoConfig = cfg.akad_loyalty_logo || ""; preloadLoyaltyLogoIfNeeded(); applyTranslations();
      }
    }

    function aplicarBootstrapPayload(res) {
      if (!res?.ok) return;
      const nextServices = mergeServicesWithDefaults(res.services), sig = JSON.stringify(nextServices.map(s => [s.id, s.price, s.enTitle, s.esTitle, s.imagePos, String(s.image || "")]));
      servicesCatalog = nextServices;
      requestAnimationFrame(() => {
        if (sig !== lastServicesSig) { lastServicesSig = sig; renderServicesCatalog(); }
        setTimeout(() => {
          if (typeof renderAdminServicesList === "function" && $("tabTaller")?.classList.contains("active")) renderAdminServicesList();
          applyCloudConfig(res.config);
          if (Array.isArray(res.queue)) { colaPublica = res.queue.slice(); colaCargadaDesdeSheets = true; if ($("tabCola")?.classList.contains("active")) renderColaPublica(); }
          if (res.availability) applyAvailabilityData(res.availability);
        }, 0);
      });
    }

    const idbReq = (mode, fn) => new Promise(resolve => {
      try {
        const open = indexedDB.open("akad_cache_db", 1);
        open.onupgradeneeded = () => open.result.createObjectStore("kv");
        open.onsuccess = () => { const req = fn(open.result.transaction("kv", mode).objectStore("kv")); req.onsuccess = () => resolve(req.result); req.onerror = () => resolve(null); };
        open.onerror = () => resolve(null);
      } catch (_) { resolve(null); }
    });
    const idbGet = k => idbReq("readonly", s => s.get(k)), idbSet = (k, v) => idbReq("readwrite", s => s.put(v, k));

    async function cargarBootstrapDesdeCacheLocal() {
      const parsed = (await idbGet(BOOT_CACHE_KEY)) || lsGet(BOOT_CACHE_KEY);
      if (!parsed) return false;
      if (Array.isArray(parsed?.services) && parsed.services.length) localCachedServicesSnapshot = parsed.services.slice();
      aplicarBootstrapPayload(parsed);
      return true;
    }

    async function sincronizarBootstrapNube(skipCache) {
      if (!skipCache) await cargarBootstrapDesdeCacheLocal();
      try { const res = await apiGet({ action: "bootstrap" }); if (res?.ok) { aplicarBootstrapPayload(res); idbSet(BOOT_CACHE_KEY, res); } } catch (_) {}
    }

    async function crearTurno(ev) {
      ev.preventDefault(); updateAvailableTimeSlots();
      if (!validarFechaLaboral()) return;
      const btn = $("btnCrearTurno"), nombre = $("cliNombre").value.trim(), digitsLocal = sanitizeUs10DigitsValue($("cliPhoneLocal").value);
      $("cliPhoneLocal").value = digitsLocal;
      const reqLang = detectarIdiomaSolicitud(`${nombre} ${$("cliVehiculo").value} ${$("cliDireccionRef").value}`), msgDict = tClient(reqLang);
      if (digitsLocal.length !== 10) { setStatus("turnoStatusMsg", msgDict.errPhoneUsCa, true); return $("cliPhoneLocal").focus(); }
      if (cartItems.some(i => i.mobileDelivery) && cartItems.some(i => !i.mobileDelivery)) return setStatus("turnoStatusMsg", msgDict.errConflictMobileInShop, true);
      const exigenDomicilio = cartItems.some(i => i.mobileDelivery) || $("cliModalidad").value === "A domicilio", direccionRef = $("cliDireccionRef").value.trim();
      if (exigenDomicilio && !direccionRef) { $("cliModalidad").value = "A domicilio"; toggleDireccionDomicilio(); setStatus("turnoStatusMsg", msgDict.errDireccionRef, true); return $("cliDireccionRef").focus(); }
      const pagoRes = obtenerMetodoPagoCliente(); if (!pagoRes.ok) return setStatus("turnoStatusMsg", pagoRes.error, true);

      const tel = `+1 ${digitsLocal}`, agendaTexto = `${$("cliFecha").value} | ${$("cliFranja").value}`, vehiculo = $("cliVehiculo").value.trim(), placa = ($("cliPlaca")?.value || "").trim().toUpperCase();
      const pago = pagoRes.value, modalidad = exigenDomicilio ? "A domicilio" : "En taller", summary = getCartSummaryText(cartItems, reqLang);
      btn.disabled = true; setStatus("turnoStatusMsg", msgDict.submittingTurn);
      try {
        const res = await postApi({ action: "createTurno", cliente_nombre: nombre, cliente_telefono: tel, hora_aproximada: agendaTexto, modelo: vehiculo, placa, modalidad, direccion_referencia: exigenDomicilio ? direccionRef : "", metodo_pago: pago, servicios: summary.servicesText, precio_final: summary.savedPriceText, inscribir_fidelidad: Boolean($("cliInscribirFidelidad")?.checked) }, { allowGetFallback: false });
        if (!res?.ok || !res.data) throw new Error(res?.error || msgDict.errCreateTurn);
        ultimoCodigoGenerado = res.data.id;
        lastCreatedOrderObj = { id: res.data.id, fecha_registro: res.data.fecha_registro || new Date().toISOString().slice(0, 16).replace("T", " "), cliente_nombre: nombre, cliente_telefono: tel, hora_aproximada: agendaTexto, modelo: vehiculo, placa: res.data.placa || placa, estatus: res.data.estatus || "En fila", modalidad, direccion_referencia: exigenDomicilio ? direccionRef : "", metodo_pago: pago, servicios: summary.servicesText, precio_final: res.data.precio_final || summary.savedPriceText || "", observaciones: [] };
        if (res.data.client) lastPublicClientCard = res.data.client;
        if (res.availability) applyAvailabilityData(res.availability);
        cartItems = []; setStatus("cartConflictMsg", ""); renderCart();
        $("formTurno").reset(); togglePagoMixto("cliPago", "cliPagoMixtoBox"); initPhoneInputs(); toggleDireccionDomicilio(); configurarRangoFechaAgenda();
        $("tTicketRegistered").textContent = msgDict.ticketRegistered; $("tTicketHelp").textContent = msgDict.ticketHelp;
        $("btnViewMyOrder").textContent = msgDict.btnViewMyOrder; $("btnCopyCode").textContent = msgDict.btnCopyCode; $("btnViewQueue").textContent = msgDict.btnViewQueue;
        $("ticketCodigo").textContent = res.data.id; $("ticketBox").style.display = "block"; setStatus("turnoStatusMsg", "");
        await cargarColaPublica(false);
      } catch (err) { setStatus("turnoStatusMsg", err.message || msgDict.errCreateTurn, true); cargarColaPublica(false); }
      finally { btn.disabled = false; }
    }

    const copiarCodigoTicket = () => { if (!ultimoCodigoGenerado) return; navigator.clipboard?.writeText(ultimoCodigoGenerado); showToast(`Código ${ultimoCodigoGenerado} copiado.`, "success"); };
    const irAColaConCodigo = () => { switchTab("tabCola", $("tabBtnCola")); $("buscarCola").value = ultimoCodigoGenerado; renderColaPublica(); };
    const verMiOrdenGenerada = () => { cerrarVentanaCarrito(); if (lastCreatedOrderObj?.id) mostrarModalOrden(lastCreatedOrderObj); else if (ultimoCodigoGenerado) abrirDetalleOrdenPorCodigo(ultimoCodigoGenerado); };

    function verOrdenDesdeBuscador() {
      const code = ($("buscarCola").value || "").trim().toUpperCase();
      if (!code) return showToast(currentLang === "es" ? "Escribe un código de orden (ej. ORD-1001)." : "Enter an order code (e.g. ORD-1001).", "error");
      abrirDetalleOrdenPorCodigo(code);
    }

    async function abrirDetalleOrdenPorCodigo(orderId) {
      const id = String(orderId || "").trim().toUpperCase(); if (!id) return;
      const isLast = lastCreatedOrderObj?.id.toUpperCase() === id;
      if (isLast) mostrarModalOrden(lastCreatedOrderObj);
      else { $("orderModalTitle").textContent = `${tClient(currentLang).orderModalTitle}: ${id}`; $("orderModalStatusWrap").innerHTML = ""; $("orderModalBody").innerHTML = `<p style="font-size:13px;color:var(--muted);">${esc(tClient(currentLang).updatingQueue)}</p>`; $("orderDetailModalBackdrop").classList.add("open"); }
      try {
        const res = await apiGet({ action: "orderDetail", id });
        if (res?.ok && res.order) mostrarModalOrden(isLast ? Object.assign({}, lastCreatedOrderObj, res.order) : res.order);
        else if (!isLast) {
          const fallback = colaPublica.find(q => String(q.id || "").toUpperCase() === id);
          if (fallback) mostrarModalOrden(fallback); else $("orderModalBody").innerHTML = `<p class="err-msg" style="font-size:13px;">${esc(res?.error || "Order not found.")}</p>`;
        }
      } catch (_) {}
    }

    function mostrarModalOrden(o) {
      const d = tClient(currentLang), isEs = currentLang === "es";
      ultimoCodigoGenerado = o.id || ultimoCodigoGenerado;
      $("orderModalTitle").textContent = `${d.orderModalTitle}: ${o.id || ""}`;
      $("orderModalStatusWrap").innerHTML = `<span class="${badgeClass(o.estatus)}">${esc(statusLabelClient(o.estatus, currentLang))}</span>`;
      $("btnOrderModalQueue").textContent = d.btnViewQueue; $("btnOrderModalClose").textContent = d.orderModalClose;
      const obsHtml = Array.isArray(o.observaciones) && o.observaciones.length ? `<div class="obs-list">${o.observaciones.map(x => `<div class="obs-item"><div class="obs-meta">${esc(x.fecha_hora)} • ${esc(x.mecanico)}</div><div>${esc(x.texto)}</div></div>`).join("")}</div>` : `<p style="font-size:12.5px;color:var(--muted);">${isEs ? "Sin notas del taller aún." : "No workshop notes yet."}</p>`;
      $("orderModalBody").innerHTML = `<div class="order-detail-grid">${o.cliente_nombre ? `<div class="order-detail-item"><strong>${isEs ? "Cliente" : "Client"}</strong><span>${esc(o.cliente_nombre)}</span></div>` : ""}<div class="order-detail-item"><strong>${isEs ? "Agenda" : "Scheduled Window"}</strong><span>${esc(o.hora_aproximada || "—")}</span></div><div class="order-detail-item"><strong>${isEs ? "Modalidad" : "Service Mode"}</strong><span>${esc(o.modalidad === "A domicilio" ? d.optDomicilio : d.optTaller)}</span></div>${o.metodo_pago ? `<div class="order-detail-item"><strong>${isEs ? "Pago" : "Payment"}</strong><span>${esc(formatPaymentLabel(o.metodo_pago, currentLang))}</span></div>` : ""}${o.precio_final ? `<div class="order-detail-item"><strong>${isEs ? "Precio / Cotización" : "Price / Quote"}</strong><span>${esc(o.precio_final)}</span></div>` : ""}${o.modelo ? `<div class="order-detail-item"><strong>${isEs ? "Vehículo" : "Vehicle"}</strong><span>${esc(o.modelo)}</span></div>` : ""}${o.placa ? `<div class="order-detail-item"><strong>${isEs ? "Placa" : "Plate"}</strong><span>${esc(o.placa)}</span></div>` : ""}</div>${o.factura_drive_url ? `<div style="margin-bottom:10px;"><a class="btn btn-dark btn-sm" href="${esc(o.factura_drive_url)}" target="_blank" rel="noopener noreferrer">📄 ${isEs ? "Ver Factura PDF" : "View Invoice PDF"}</a></div>` : ""}${o.direccion_referencia ? `<div class="order-detail-item" style="margin-bottom:10px;"><strong>${isEs ? "Dirección" : "Service Address"}</strong><span>${esc(o.direccion_referencia)}</span></div>` : ""}<div class="order-detail-item" style="margin-bottom:12px;"><strong>${isEs ? "Servicios" : "Selected Services"}</strong><span>${esc(o.servicios || (isEs ? "Por definir en taller" : "To be determined at shop"))}</span></div><div style="font-size:12.5px;font-weight:800;margin-bottom:6px;">${isEs ? "Notas / Avance del taller" : "Workshop Notes / Progress"}</div>${obsHtml}`;
      $("orderDetailModalBackdrop").classList.add("open");
    }

    const cerrarModalOrden = () => $("orderDetailModalBackdrop").classList.remove("open");
    const irAColaDesdeDetalle = () => { cerrarModalOrden(); irAColaConCodigo(); };

    async function cargarColaPublica(showLoading) {
      const d = tClient(currentLang); setStatus("colaStatusMsg", "");
      if (showLoading || !colaCargadaDesdeSheets) { setStatus("colaStatusMsg", d.updatingQueue); if (!colaCargadaDesdeSheets && $("colaBody")) $("colaBody").innerHTML = `<tr><td colspan="4" style="color:var(--muted);">${esc(d.updatingQueue)}</td></tr>`; }
      try {
        const res = await apiGet({ action: "queue" }); if (!res?.ok) throw new Error(res?.error || d.errQueue);
        colaPublica = Array.isArray(res.queue) ? res.queue.slice() : []; colaCargadaDesdeSheets = true;
        if (res.availability) applyAvailabilityData(res.availability);
        renderColaPublica(); setStatus("colaStatusMsg", "");
      } catch (err) { setStatus("colaStatusMsg", err.message || d.errQueue, true); }
    }

    function renderColaPublica() {
      const d = tClient(currentLang), body = $("colaBody"), q = ($("buscarCola").value || "").trim().toLowerCase();
      if (!colaCargadaDesdeSheets) return (body.innerHTML = `<tr><td colspan="4" style="color:var(--muted);">${esc(d.updatingQueue)}</td></tr>`);
      const rows = colaPublica.filter(o => !q || String(o.id || "").toLowerCase().includes(q));
      body.innerHTML = rows.length ? rows.map(o => `<tr><td><b>${esc(o.id)}</b></td><td>${esc(o.hora_aproximada)}</td><td><span class="${badgeClass(o.estatus)}">${esc(statusLabelClient(o.estatus, currentLang))}</span></td><td><button type="button" class="btn btn-soft btn-sm" onclick="abrirDetalleOrdenPorCodigo('${esc(o.id)}')">${esc(d.btnRowViewOrder)}${o.precio_final ? `<span class="queue-price-pill">${esc(o.precio_final)}</span>` : ""}</button></td></tr>`).join("") : `<tr><td colspan="4" style="color:var(--muted);">${esc(d.emptyQueue)}</td></tr>`;
    }

    function preloadLoyaltyLogoIfNeeded() {
      if (!akadLoyaltyLogoConfig) { cachedLoyaltyLogoUrl = ""; cachedLoyaltyLogoImg = null; return; }
      if (cachedLoyaltyLogoUrl === akadLoyaltyLogoConfig && cachedLoyaltyLogoImg) return;
      const img = new Image(); img.crossOrigin = "anonymous";
      img.onload = () => { cachedLoyaltyLogoUrl = akadLoyaltyLogoConfig; cachedLoyaltyLogoImg = img; };
      img.src = imgUrl(akadLoyaltyLogoConfig, 180);
    }

    function getLoyaltyShareUrl(cardId) {
      const base = window.location.origin?.startsWith("http") ? `${window.location.origin}${window.location.pathname}` : PUBLIC_PORTAL_URL;
      return `${base}?tab=fidelidad&code=${encodeURIComponent(String(cardId || "").trim())}`;
    }

    function buildGiftCardWhatsappInfo(cliente) {
      const sellos = Math.max(0, Math.min(6, Number(cliente?.sellos_aceite) || 0)), rawName = String(cliente?.nombre || "").trim() || "Cliente AKAD";
      const clientName = rawName.toUpperCase(), cardId = String(cliente?.id || "").trim().toUpperCase() || "AKAD-CARD";
      const plateText = String(cliente?.placa || "").trim().toUpperCase() || "—", changesDisplay = sellos >= 6 ? "5 / 5 + GIFT ✓" : `${Math.min(5, sellos)} / 5 PAID`;
      const fileName = `AKAD-GIFT-${clientName.toLowerCase().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "client"}-${sellos}of6.jpg`, shareUrl = getLoyaltyShareUrl(cardId);
      const saldoTexto = sellos >= 6 ? "Tu tiquera tiene 6 de 6 sellos completos (¡6° cambio de aceite GRATIS desbloqueado!)." : sellos === 5 ? "Tu tiquera cuenta con 5 de 5 cambios pagados. ¡Tu próximo (6°) cambio de aceite es GRATIS!" : `Tu tiquera cuenta actualmente con ${sellos} de 5 cambios pagados (faltan ${5 - sellos} para tu 6° cambio GRATIS).`;
      const text = [`¡Hola ${rawName}! 👋 Te compartimos el estado actual de tu tiquera de Cambio de Aceite de *AKAD Mobile Mechanics*.`, "", `• Código único: ${cardId}`, `• Saldo actual: ${saldoTexto}`, "", "Consulta tu tiquera y sellos con un clic aquí:", shareUrl, "", "⚠️ Condición: Válida para varios vehículos bajo tu nombre. Aplica solo cuando todo el aceite y filtro son aportados por AKAD.", "", "¡Escríbenos o agenda tu próximo cambio de aceite cuando desees! 🛢️🔧"].join("\n");
      const tel10 = normalizarTel(cliente?.telefono || "");
      return { clientName, cardId, plateText, sellos, changesDisplay, fileName, text, waHref: `https://wa.me/${tel10.length === 10 ? "1" + tel10 : ""}?text=${encodeURIComponent(text)}`, shareUrl };
    }

    function renderPublicVirtualCard(c) {
      const box = $("publicVirtualCardContainer"); if (!box) return;
      if (!c) { box.innerHTML = ""; return; }
      const d = tClient(currentLang), sellos = Math.max(0, Math.min(6, Number(c.sellos_aceite) || 0)), enrolled = Boolean(c.en_fidelidad_aceite), waInfo = buildGiftCardWhatsappInfo(c);
      const slotsHtml = [1, 2, 3, 4, 5, 6].map(num => `<div class="vc-stamp ${num <= sellos ? "filled" : ""} ${num === 6 ? "free-slot" : ""}"><div class="vc-stamp-icon">${num <= sellos ? (num === 6 ? "🎁" : getLoyaltyEmblemHtml(26)) : (num === 6 ? "🎁" : num)}</div><div>${num === 6 ? "GIFT" : `#${num}`}</div></div>`).join("");
      const bannerHtml = enrolled && sellos === 5 ? `<div class="notice-box" style="margin:8px 0;">🎁 5/5 Oil Changes completed! Your 6th Oil Change is a GIFT!</div>` : enrolled && sellos >= 6 ? `<div class="notice-box" style="margin:8px 0;background:#DCFCE7;border-color:#86EFAC;color:#166534;">🏆 6/6 GIFT Card Complete!</div>` : "";
      box.innerHTML = `<div class="virtual-card"><div class="vc-head"><div style="display:flex;align-items:center;gap:11px;"><div style="width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,0.1);border:1.5px solid rgba(242,101,34,0.55);display:flex;align-items:center;justify-content:center;flex-shrink:0;">${getLoyaltyEmblemHtml(32)}</div><div><div class="vc-title">AKAD OIL CHANGE GIFT CARD</div><div class="vc-sub">Card ID: <b>${esc(waInfo.cardId)}</b></div></div></div><span class="vc-pill ${enrolled ? "active" : "inactive"}">GIFT CARD</span></div><div class="vc-meta" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);border-radius:12px;padding:11px 14px;"><div><div style="font-size:10.5px;letter-spacing:0.6px;color:#FFB996;font-weight:800;">CLIENT NAME · MULTI-VEHICLE</div><div style="font-size:19px;font-weight:900;letter-spacing:0.5px;color:#FFF;">${esc(waInfo.clientName)}</div><div style="font-size:11px;color:#E5DDD5;margin-top:2px;">${c.placa ? `Ref. Plate: ${esc(waInfo.plateText)} · ` : ""}Valid for multiple vehicles under your name</div></div><div style="text-align:right;"><div style="font-size:10.5px;letter-spacing:0.6px;color:#FFB996;font-weight:800;">OIL CHANGES</div><div style="font-size:18px;font-weight:900;color:#86EFAC;">${esc(waInfo.changesDisplay)}</div></div></div><div style="font-size:11px;color:#FDE68A;background:rgba(242,101,34,0.14);border:1px solid rgba(242,101,34,0.35);border-radius:8px;padding:7px 10px;margin-bottom:10px;line-height:1.35;">⚠️ <b>${currentLang === "es" ? "Condición:" : "Condition:"}</b> ${currentLang === "es" ? "Válida para varios vehículos del titular. Aplica únicamente cuando el cliente no trae ningún suministro (todo el aceite y filtro lo aporta el taller)." : "Valid for multiple vehicles under the holder's name. Applies only when the client brings NO supplies (all oil & filter provided by the shop)."}</div><div class="vc-stamps-grid">${slotsHtml}</div>${bannerHtml}<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;"><span style="font-size:12px;color:#FFD7C2;font-weight:700;">${sellos} / 6 · 6th GIFT</span><div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" onclick="descargarTarjetaFidelidadPublica()">${esc(d.vcDownloadJpg)}</button><a class="btn btn-wa-mini" style="padding:7px 12px;font-size:12px;margin-top:0;" href="${esc(waInfo.waHref)}" target="_blank" rel="noopener noreferrer">💬 ${currentLang === "es" ? "Compartir enlace WhatsApp" : "Share Link via WhatsApp"}</a></div></div><div id="publicJpgPreviewWrap" style="display:none;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.16);"><img id="publicJpgPreviewImg" alt="AKAD GIFT Card JPG" style="width:100%;border-radius:10px;border:1px solid rgba(255,255,255,0.24);display:block;" /><div style="margin-top:8px;display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;"><a id="publicJpgManualLink" class="btn btn-soft btn-sm" href="#" download="AKAD-GIFT-Card.jpg">Save .JPG GIFT Card</a></div></div></div>`;
    }

    async function registrarClientePublico(ev) {
      ev.preventDefault();
      const d = tClient(currentLang), btn = $("btnRegCliente"); setStatus("regClienteMsg", "");
      const digitsLocal = sanitizeUs10DigitsValue($("regPhoneLocal").value), placa = $("regPlaca").value.trim().toUpperCase();
      $("regPhoneLocal").value = digitsLocal;
      if (digitsLocal.length > 0 && digitsLocal.length !== 10) { setStatus("regClienteMsg", d.errPhoneUsCa, true); return $("regPhoneLocal").focus(); }
      if (digitsLocal.length !== 10 && normalizarPlaca(placa).length < 3) { setStatus("regClienteMsg", d.errLoyaltyPhoneOrPlate, true); return $("regPlaca").focus(); }
      btn.disabled = true; setStatus("regClienteMsg", currentLang === "es" ? "Registrando en la base de datos..." : "Registering in the database...");
      try {
        const res = await postApi({ action: "registerCliente", nombre: $("regNombre").value.trim(), telefono: digitsLocal.length === 10 ? `+1 ${digitsLocal}` : "", email: $("regEmail").value.trim(), vehiculo: $("regVehiculo").value.trim(), placa, en_fidelidad_aceite: Boolean($("regOilLoyaltyCheck").checked) }, { allowGetFallback: true });
        if (!res?.ok || !res.client) throw new Error(res?.error || "Error al registrar cliente.");
        lastPublicClientCard = res.client; renderPublicVirtualCard(res.client); $("lookupClienteInput").value = res.client.id || res.client.nombre;
        setStatus("regClienteMsg", d.regSuccessMsg); showToast(d.regSuccessMsg, "success");
      } catch (err) { setStatus("regClienteMsg", formatGasActionError(err, "Error al registrar."), true); }
      finally { btn.disabled = false; }
    }

    async function buscarTarjetaFidelidadPublica() {
      const d = tClient(currentLang), q = ($("lookupClienteInput").value || "").trim(); if (!q) return;
      setStatus("lookupClienteMsg", currentLang === "es" ? "Buscando tarjeta..." : "Searching...");
      try {
        const res = await apiGet({ action: "lookupCliente", query: q }); if (!res?.ok) throw new Error(res?.error || "Error");
        if (!res.found || !res.client) { lastPublicClientCard = null; renderPublicVirtualCard(null); return setStatus("lookupClienteMsg", d.lookupNotFound, true); }
        lastPublicClientCard = res.client; renderPublicVirtualCard(res.client); setStatus("lookupClienteMsg", "");
      } catch (err) { setStatus("lookupClienteMsg", formatGasActionError(err, "Error al consultar tarjeta."), true); }
    }

    const descargarTarjetaFidelidadPublica = () => lastPublicClientCard && generarTarjetaFidelidadJPG(lastPublicClientCard);

    function buildGiftCardCanvasSync(cliente, customLogoImg) {
      const info = buildGiftCardWhatsappInfo(cliente), sellos = info.sellos, font = "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif";
      const canvas = Object.assign(document.createElement("canvas"), { width: 1080, height: 640 }), ctx = canvas.getContext("2d");
      const txt = (str, x, y, f, c, align = "left") => { ctx.textAlign = align; ctx.fillStyle = c; ctx.font = `${f} ${font}`; ctx.fillText(str, x, y); };
      const grad = ctx.createLinearGradient(0, 0, 1080, 640); grad.addColorStop(0, "#0E0E12"); grad.addColorStop(0.62, "#241913"); grad.addColorStop(1, "#4E220D");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, 1080, 640);
      roundRectPath(ctx, 26, 26, 1028, 588, 28); ctx.strokeStyle = "#F26522"; ctx.lineWidth = 4; ctx.stroke();
      roundRectPath(ctx, 64, 52, 76, 76, 18); ctx.fillStyle = "rgba(255,255,255,0.09)"; ctx.fill(); ctx.strokeStyle = "rgba(242,101,34,0.75)"; ctx.lineWidth = 2; ctx.stroke();
      if (customLogoImg) ctx.drawImage(customLogoImg, 72, 60, 60, 60); else drawOilLampEngineCanvas(ctx, 102, 90, 56);
      txt("AKAD MOBILE MECHANICS", 156, 86, "900 32px", "#F26522");
      txt(`OIL CHANGE GIFT CARD · ID: ${info.cardId}`, 156, 118, "700 18px", "#E7DFD8");
      roundRectPath(ctx, 816, 58, 200, 44, 22); ctx.fillStyle = "#16A34A"; ctx.fill();
      txt("🎁 GIFT CARD", 916, 86, "900 17px", "#FFFFFF", "center");
      roundRectPath(ctx, 64, 154, 952, 122, 18); ctx.fillStyle = "rgba(255,255,255,0.07)"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 1.5; ctx.stroke();
      txt("CLIENT NAME · VALID FOR MULTIPLE VEHICLES", 96, 190, "800 14.5px", "#FFB996");
      txt(info.clientName.slice(0, 22), 96, 244, "900 38px", "#FFFFFF");
      txt("OIL CHANGES", 984, 190, "800 14.5px", "#FFB996", "right");
      txt(info.changesDisplay, 984, 244, "900 40px", "#86EFAC", "right");
      for (let i = 1; i <= 6; i++) {
        const cx = 128 + (i - 1) * 165, cy = 392, filled = i <= sellos, isSixth = i === 6;
        ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2);
        if (filled) { ctx.fillStyle = isSixth ? "#16A34A" : "#221611"; ctx.fill(); ctx.strokeStyle = isSixth ? "#86EFAC" : "#F26522"; ctx.lineWidth = 4.5; ctx.stroke(); }
        else { ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fill(); ctx.setLineDash([7, 6]); ctx.strokeStyle = isSixth ? "#FACC15" : "rgba(255,255,255,0.35)"; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]); }
        if (filled) {
          if (isSixth) { txt("GIFT", cx, cy + 7, "900 32px", "#FFFFFF", "center"); txt("6TH GIFT ✓", cx, cy + 33, "800 13px", "#FFFFFF", "center"); }
          else { if (customLogoImg) ctx.drawImage(customLogoImg, cx - 22, cy - 34, 44, 44); else drawOilLampEngineCanvas(ctx, cx, cy - 12, 46); txt(`#${i} OIL ✓`, cx, cy + 36, "900 13px", "#FFD7C2", "center"); }
        } else {
          txt(isSixth ? "GIFT" : String(i), cx, cy + 6, "900 26px", isSixth ? "#FDE047" : "rgba(255,255,255,0.65)", "center");
          txt(isSixth ? "6TH GIFT" : `CHANGE ${i}`, cx, cy + 31, "800 12px", isSixth ? "#FDE047" : "rgba(255,255,255,0.65)", "center");
        }
      }
      roundRectPath(ctx, 64, 496, 952, 86, 14); ctx.fillStyle = sellos >= 5 ? "rgba(22, 163, 74, 0.22)" : "rgba(255,255,255,0.06)"; ctx.fill();
      txt(sellos >= 6 ? "🏆 6/6 COMPLETE — 6TH OIL CHANGE GIFT UNLOCKED!" : sellos === 5 ? "🎁 5/5 OIL CHANGES COMPLETE — YOUR NEXT (6TH) OIL CHANGE IS A GIFT!" : `${sellos} / 5 OIL CHANGES RECORDED · ${5 - sellos} MORE TO EARN YOUR 6TH GIFT`, 90, 532, "800 18.5px", "#FFFFFF");
      txt("CONDITION: Valid only when all oil & supplies are provided by AKAD (no customer-supplied parts).", 90, 562, "700 13.5px", "#FDE68A");
      return canvas;
    }

    function renderGiftCardCanvasWithLogo(cliente, onReady) {
      if (!akadLoyaltyLogoConfig) return onReady(buildGiftCardCanvasSync(cliente, null));
      if (cachedLoyaltyLogoUrl === akadLoyaltyLogoConfig && cachedLoyaltyLogoImg) return onReady(buildGiftCardCanvasSync(cliente, cachedLoyaltyLogoImg));
      const img = new Image(); img.crossOrigin = "anonymous";
      img.onload = () => { cachedLoyaltyLogoUrl = akadLoyaltyLogoConfig; cachedLoyaltyLogoImg = img; onReady(buildGiftCardCanvasSync(cliente, img)); };
      img.onerror = () => onReady(buildGiftCardCanvasSync(cliente, null));
      img.src = imgUrl(akadLoyaltyLogoConfig, 180);
    }

    function downloadAndPreviewGiftUrl(hrefUrl, fileName) {
      if ($("publicJpgPreviewWrap") && $("publicJpgPreviewImg") && $("publicJpgManualLink")) {
        $("publicJpgPreviewImg").src = hrefUrl; $("publicJpgManualLink").href = hrefUrl; $("publicJpgManualLink").download = fileName; $("publicJpgPreviewWrap").style.display = "block";
      }
      const link = Object.assign(document.createElement("a"), { href: hrefUrl, download: fileName }); document.body.appendChild(link); link.click(); link.remove();
    }

    function generarTarjetaFidelidadJPG(cliente) {
      if (!cliente) return;
      const info = buildGiftCardWhatsappInfo(cliente);
      renderGiftCardCanvasWithLogo(cliente, canvas => {
        const done = href => { downloadAndPreviewGiftUrl(href, info.fileName); showToast(currentLang === "es" ? `Tarjeta GIFT JPG lista (${info.sellos}/6).` : `GIFT Card JPG ready (${info.sellos}/6).`, "success"); };
        if (canvas.toBlob) canvas.toBlob(b => done(b ? URL.createObjectURL(b) : canvas.toDataURL("image/jpeg", 0.94)), "image/jpeg", 0.94);
        else done(canvas.toDataURL("image/jpeg", 0.94));
      });
    }

    applySavedLogo(); renderPublicAvailabilityBoard();
    cargarBootstrapDesdeCacheLocal().then(hadCache => { if (!hadCache) renderServicesCatalog(); });
    const initDeferredForms = () => { configurarRangoFechaAgenda(); initPhoneInputs(); renderStaticOilEngineSlots(); toggleDireccionDomicilio(); renderCart(); };
    if (typeof requestIdleCallback === "function") requestIdleCallback(initDeferredForms, { timeout: 1500 });
    else setTimeout(initDeferredForms, 300);
    window.addEventListener("load", () => setTimeout(() => sincronizarBootstrapNube(true), 150));

    (function procesarEnlacesDirectos() {
      const params = new URLSearchParams(window.location.search), tabParam = (params.get("tab") || "").trim().toLowerCase(), codeParam = (params.get("code") || "").trim(), ticketId = (params.get("ticket") || params.get("order") || "").trim().toUpperCase();
      if (tabParam === "fidelidad" || codeParam) {
        switchTab("tabFidelidad", $("tabBtnFidelidad"));
        if (codeParam && $("lookupClienteInput")) { $("lookupClienteInput").value = codeParam; buscarTarjetaFidelidadPublica().then(() => $("lookupClienteInput")?.scrollIntoView({ behavior: "smooth", block: "center" })); }
      } else if (ticketId) { switchTab("tabCola", $("tabBtnCola")); if ($("buscarCola")) $("buscarCola").value = ticketId; abrirDetalleOrdenPorCodigo(ticketId); }
    })();
  </script>
</body>
</html>
