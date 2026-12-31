const webpush = require('web-push');

const ALLOWED_GET_ACTIONS = new Set(['bootstrap', 'queue', 'orderDetail', 'lookupCliente', 'getDvi', 'vapidPublicKey']);
const ALLOWED_POST_ACTIONS = new Set([
  'createTurno', 'registerCliente', 'subscribePush', 'unsubscribePush',
  'authPin', 'logoutAdmin', 'adminList', 'updateTurno', 'deleteTurno',
  'addObservacion', 'saveServicio', 'deleteServicio', 'syncFotosDrive',
  'saveConfig', 'saveClienteFidelidad', 'resetCicloFidelidad', 'deleteCliente',
  'saveDisponibilidad', 'saveGasto', 'deleteGasto', 'saveCruceCaja', 'deleteCruceCaja',
  'saveFacturaDrive', 'anularFactura', 'saveInventarioLote', 'deleteInventarioLote',
  'saveDvi', 'deleteDvi', 'translateTexts', 'sendPushNotification'
]);

const RATE_LIMITS = {
  bootstrap: { max: 90, windowMs: 60000 },
  queue: { max: 90, windowMs: 60000 },
  createTurno: { max: 12, windowMs: 60000 },
  registerCliente: { max: 12, windowMs: 60000 },
  subscribePush: { max: 15, windowMs: 60000 },
  unsubscribePush: { max: 15, windowMs: 60000 },
  authPin: { max: 6, windowMs: 60000 },
  adminList: { max: 30, windowMs: 60000 },
  sendPushNotification: { max: 10, windowMs: 60000 },
  default: { max: 45, windowMs: 60000 }
};

const ipHits = new Map();

function getClientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip, action) {
  const rule = RATE_LIMITS[action] || RATE_LIMITS.default;
  const key = `${ip}:${action}`;
  const now = Date.now();
  const rec = ipHits.get(key);
  if (!rec || now > rec.resetAt) {
    ipHits.set(key, { count: 1, resetAt: now + rule.windowMs });
    if (ipHits.size > 4000) ipHits.clear();
    return true;
  }
  if (rec.count >= rule.max) return false;
  rec.count += 1;
  return true;
}

function isAllowedOrigin(req) {
  const origin = String(req.headers.origin || '').trim();
  if (!origin) return true;
  const host = String(req.headers.host || '').trim().toLowerCase();
  try {
    const u = new URL(origin);
    if (u.host.toLowerCase() === host) return true;
    if (u.hostname.endsWith('.vercel.app') || u.hostname.includes('akad')) return true;
  } catch (_) {
    return false;
  }
  return false;
}

function setSecurityHeaders(res, cacheControl) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', cacheControl || 'no-store');
}

async function fetchAppsScript(url, options) {
  const resp = await fetch(url, { redirect: 'follow', ...options });
  const text = await resp.text();
  if (!resp.ok || String(text).trim().startsWith('<')) {
    return { ok: false, status: 502, error: 'Upstream Apps Script error' };
  }
  try {
    return { ok: true, status: 200, data: JSON.parse(text) };
  } catch (_) {
    return { ok: false, status: 502, error: 'Respuesta inválida del servidor de datos.' };
  }
}

module.exports = async function handler(req, res) {
  if (!isAllowedOrigin(req)) {
    setSecurityHeaders(res, 'no-store');
    return res.status(403).json({ ok: false, error: 'Origen no autorizado.' });
  }

  const upstreamUrl = String(process.env.APPS_SCRIPT_URL || '').trim();
  if (!upstreamUrl) {
    setSecurityHeaders(res, 'no-store');
    return res.status(500).json({ ok: false, error: 'APPS_SCRIPT_URL no configurada en Vercel.' });
  }

  const ip = getClientIp(req);

  if (req.method === 'GET') {
    const action = String(req.query?.action || 'bootstrap').trim();
    if (!ALLOWED_GET_ACTIONS.has(action)) {
      setSecurityHeaders(res, 'no-store');
      return res.status(400).json({ ok: false, error: 'Acción GET no permitida.' });
    }
    if (!checkRateLimit(ip, action)) {
      setSecurityHeaders(res, 'no-store');
      return res.status(429).json({ ok: false, error: 'Demasiadas solicitudes. Intenta en un momento.' });
    }

    if (action === 'vapidPublicKey') {
      const pubKey = String(process.env.VAPID_PUBLIC_KEY || '').trim();
      if (!pubKey) {
        setSecurityHeaders(res, 'no-store');
        return res.status(500).json({ ok: false, error: 'VAPID_PUBLIC_KEY no configurada en Vercel.' });
      }
      setSecurityHeaders(res, 'public, s-maxage=300, stale-while-revalidate=600');
      return res.status(200).json({ ok: true, publicKey: pubKey });
    }

    const qs = new URLSearchParams({ action });
    ['id', 'query', 'dvi_id', 'orden_id'].forEach(k => {
      if (req.query && req.query[k] !== undefined) qs.set(k, String(req.query[k]).trim().slice(0, 80));
    });

    const target = `${upstreamUrl}${upstreamUrl.includes('?') ? '&' : '?'}${qs.toString()}`;
    const result = await fetchAppsScript(target, { method: 'GET' });
    if (!result.ok) {
      setSecurityHeaders(res, 'no-store');
      return res.status(result.status).json({ ok: false, error: result.error });
    }

    const isCacheable = (action === 'bootstrap' || action === 'queue') && !req.query?._ts;
    setSecurityHeaders(res, isCacheable ? 'public, s-maxage=30, stale-while-revalidate=60' : 'no-store');
    return res.status(200).json(result.data);
  }

  if (req.method === 'POST') {
    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch (_) {
        setSecurityHeaders(res, 'no-store');
        return res.status(400).json({ ok: false, error: 'JSON inválido.' });
      }
    }
    if (!body || typeof body !== 'object') {
      setSecurityHeaders(res, 'no-store');
      return res.status(400).json({ ok: false, error: 'Cuerpo de solicitud vacío.' });
    }

    const action = String(body.action || '').trim();
    if (!ALLOWED_POST_ACTIONS.has(action)) {
      setSecurityHeaders(res, 'no-store');
      return res.status(400).json({ ok: false, error: 'Acción POST no permitida.' });
    }
    if (!checkRateLimit(ip, action)) {
      setSecurityHeaders(res, 'no-store');
      return res.status(429).json({ ok: false, error: 'Demasiadas solicitudes. Intenta en un momento.' });
    }

    if (action === 'sendPushNotification') {
      const pubKey = String(process.env.VAPID_PUBLIC_KEY || '').trim();
      const privKey = String(process.env.VAPID_PRIVATE_KEY || '').trim();
      if (!pubKey || !privKey) {
        setSecurityHeaders(res, 'no-store');
        return res.status(500).json({ ok: false, error: 'Llaves VAPID no configuradas en Vercel.' });
      }

      const title = String(body.title || '').trim().slice(0, 120);
      const msgBody = String(body.body || '').trim().slice(0, 260);
      const rawImg = String(body.image || '').trim();
      const image = rawImg.startsWith('https://') ? rawImg.slice(0, 500) : '';
      if (!title || !msgBody) {
        setSecurityHeaders(res, 'no-store');
        return res.status(400).json({ ok: false, error: 'Completa el título y el mensaje.' });
      }

      const authObj = { action: 'getPushSubscribers', token: String(body.token || ''), pin: String(body.pin || '') };
      const subsRes = await fetchAppsScript(upstreamUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(authObj)
      });
      if (!subsRes.ok || !subsRes.data?.ok) {
        setSecurityHeaders(res, 'no-store');
        return res.status(401).json({ ok: false, error: subsRes.data?.error || subsRes.error || 'No se pudo validar la sesión.' });
      }

      const subscribers = Array.isArray(subsRes.data.subscribers) ? subsRes.data.subscribers : [];
      if (!subscribers.length) {
        setSecurityHeaders(res, 'no-store');
        return res.status(200).json({ ok: true, total: 0, sent: 0, pruned: 0 });
      }

      webpush.setVapidDetails('mailto:akadmechanics@gmail.com', pubKey, privKey);
      const payloadObj = { title, body: msgBody, url: 'https://www.akad.repair/' };
      if (image) payloadObj.image = image;
      const pushPayload = JSON.stringify(payloadObj);

      let sent = 0;
      const deadEndpoints = [];
      const BATCH_SIZE = 20;

      for (let i = 0; i < subscribers.length; i += BATCH_SIZE) {
        const batch = subscribers.slice(i, i + BATCH_SIZE);
        await Promise.all(batch.map(async (sub) => {
          try {
            await webpush.sendNotification(sub, pushPayload, { TTL: 86400 });
            sent++;
          } catch (err) {
            if (err && (err.statusCode === 404 || err.statusCode === 410)) {
              deadEndpoints.push(sub.endpoint);
            }
          }
        }));
      }

      if (deadEndpoints.length) {
        await fetchAppsScript(upstreamUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'prunePushSubscribers', token: String(body.token || ''), pin: String(body.pin || ''), endpoints: deadEndpoints })
        }).catch(() => {});
      }

      setSecurityHeaders(res, 'no-store');
      return res.status(200).json({ ok: true, total: subscribers.length, sent, pruned: deadEndpoints.length });
    }

    const result = await fetchAppsScript(upstreamUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });
    if (!result.ok) {
      setSecurityHeaders(res, 'no-store');
      return res.status(result.status).json({ ok: false, error: result.error });
    }

    setSecurityHeaders(res, 'no-store');
    return res.status(200).json(result.data);
  }

  setSecurityHeaders(res, 'no-store');
  return res.status(405).json({ ok: false, error: 'Método no permitido.' });
};
