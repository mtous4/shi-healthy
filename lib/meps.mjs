import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { SHI_MENU_ITEMS } = require('../menu-data.js');
const { plansData, roundJOD, getDeliveryFeeInfo } = require('../pricing-config.js');

const DEFAULT_MEPS_API_BASE = 'https://secure-jordan.paytabs.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TRAN_REF_REGEX = /^[A-Za-z0-9_-]{6,64}$/;
const ORDER_ID_REGEX = /^[A-Za-z0-9_-]{4,48}$/;

const itemById = new Map();
for (const item of SHI_MENU_ITEMS) {
  itemById.set(item.id, item);
}

/**
 * Returns a JSON Response with no-store caching headers.
 */
export function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0'
    }
  });
}

/**
 * Reads and validates MEPS environment variables.
 */
export function getMepsConfig(env = process.env) {
  const profileIdRaw = String(env.MEPS_PROFILE_ID || '').trim();
  const serverKey = String(env.MEPS_SERVER_KEY || '').trim();
  const apiBase = String(env.MEPS_API_BASE || DEFAULT_MEPS_API_BASE).trim().replace(/\/+$/, '');

  const profileId = Number(profileIdRaw);
  if (
    !Number.isInteger(profileId) ||
    profileId <= 0 ||
    !serverKey ||
    serverKey.startsWith('REPLACE_WITH_')
  ) {
    return {
      ok: false,
      error: 'بوابة الدفع الإلكتروني غير مفعلة بعد في إعدادات الخادم (يرجى إضافة MEPS_PROFILE_ID و MEPS_SERVER_KEY في Vercel).'
    };
  }

  return {
    ok: true,
    profileId,
    serverKey,
    apiBase
  };
}

/**
 * Resolves the public origin safely from PUBLIC_SITE_URL or forwarded request headers.
 */
export function resolveSiteOrigin(request, env = process.env) {
  const explicit = String(env.PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '');
  if (explicit) {
    return explicit;
  }

  const forwardedHost = request.headers.get('x-forwarded-host') || request.headers.get('host') || '';
  const host = forwardedHost.split(',')[0].trim();
  if (!host || !/^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(host)) {
    return 'https://localhost';
  }

  const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');
  const protoHeader = (request.headers.get('x-forwarded-proto') || '').split(',')[0].trim().toLowerCase();
  const proto = isLocal ? (protoHeader === 'https' ? 'https' : 'http') : 'https';
  return `${proto}://${host}`;
}

/**
 * Extracts best-effort client IP from Vercel forwarding headers.
 */
export function extractClientIp(request) {
  const forwardedFor = request.headers.get('x-forwarded-for') || '';
  const candidate = forwardedFor.split(',')[0].trim();
  if (/^[0-9a-fA-F:.]{3,45}$/.test(candidate)) {
    return candidate;
  }
  return '127.0.0.1';
}

function sanitizeText(value, maxLen = 140) {
  return String(value || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

export async function loadMepsFirestoreOverrides(fetchImpl = fetch) {
  const baseUrl = 'https://firestore.googleapis.com/v1/projects/shi-415e4/databases/(default)/documents';
  const itemsById = new Map();
  const areasByName = new Map();

  function parseFsValue(val) {
    if (!val || typeof val !== 'object') return undefined;
    if ('stringValue' in val) return val.stringValue;
    if ('integerValue' in val) return Number(val.integerValue);
    if ('doubleValue' in val) return Number(val.doubleValue);
    if ('booleanValue' in val) return val.booleanValue;
    if ('nullValue' in val) return null;
    return undefined;
  }

  try {
    const [mealsRes, zonesRes] = await Promise.all([
      fetchImpl(`${baseUrl}/website_meals?pageSize=400`, { signal: AbortSignal.timeout(2500) }).catch(() => null),
      fetchImpl(`${baseUrl}/delivery_zones?pageSize=100`, { signal: AbortSignal.timeout(2500) }).catch(() => null)
    ]);

    if (mealsRes && mealsRes.ok) {
      const mealsJson = await mealsRes.json();
      const docs = Array.isArray(mealsJson.documents) ? mealsJson.documents : [];
      for (const doc of docs) {
        const fields = doc.fields || {};
        const docId = (doc.name || '').split('/').pop();
        const id = parseFsValue(fields.id) || docId;
        if (!id) continue;
        const isDeleted = parseFsValue(fields.isDeleted) === true;
        const isAvailable = parseFsValue(fields.isAvailable) !== false;
        const categoryId = String(parseFsValue(fields.categoryId) || parseFsValue(fields.category) || '').trim();
        const price = Number(parseFsValue(fields.price) || 0);
        const largePriceRaw = parseFsValue(fields.largePrice);
        const largePrice = largePriceRaw !== undefined && largePriceRaw !== null ? Number(largePriceRaw) : null;
        const name = String(parseFsValue(fields.name) || id).trim();
        const isSalad = categoryId === 'salads' || categoryId === 'salad-m' || categoryId === 'salad-l';
        const sizes = isSalad && largePrice && largePrice > price
          ? [{ code: 'M', label: 'وسط (M)', price }, { code: 'L', label: 'كبير (L)', price: largePrice }]
          : [{ code: 'S', label: 'سعر موحد', price }];
        itemsById.set(id, { id, name, categoryId, sizes, isAvailable, isDeleted });
      }
    }

    if (zonesRes && zonesRes.ok) {
      const zonesJson = await zonesRes.json();
      const docs = Array.isArray(zonesJson.documents) ? zonesJson.documents : [];
      for (const doc of docs) {
        const fields = doc.fields || {};
        const name = String(parseFsValue(fields.name) || '').trim();
        if (!name) continue;
        const fee = parseFsValue(fields.fee);
        const subFee = parseFsValue(fields.subFee);
        areasByName.set(name, {
          name,
          fee: typeof fee === 'number' ? fee : undefined,
          subFee: subFee === null ? null : (typeof subFee === 'number' ? subFee : undefined)
        });
      }
    }
  } catch {
    // Non-fatal: fall back to bundled static catalog & pricing config
  }

  return { itemsById, areasByName };
}

/**
 * Validates checkout payload and computes authoritative JOD totals from server catalog/plans (+ optional admin overrides).
 */
export function computeVerifiedCheckout(payload, overrides = null) {
  if (!payload || typeof payload !== 'object') {
    return { ok: false, status: 400, error: 'بيانات الطلب غير صالحة.' };
  }

  const flow = payload.flow === 'subscription' ? 'subscription' : payload.flow === 'order' ? 'order' : null;
  if (!flow) {
    return { ok: false, status: 400, error: 'نوع الطلب غير معروف.' };
  }

  const orderId = sanitizeText(payload.orderId, 48);
  if (!ORDER_ID_REGEX.test(orderId)) {
    return { ok: false, status: 400, error: 'رقم الطلب غير صالح.' };
  }

  const customer = payload.customer || {};
  const name = sanitizeText(customer.name, 100);
  const phone = sanitizeText(customer.phone, 30);
  const email = sanitizeText(customer.email, 120);
  const area = sanitizeText(customer.area || payload.area, 100);
  const address = sanitizeText(customer.address, 200);

  if (!name || !phone) {
    return { ok: false, status: 400, error: 'يرجى إدخال الاسم الكامل ورقم الهاتف.' };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, status: 400, error: 'يرجى إدخال بريد إلكتروني صحيح لإصدار إيصال الدفع عبر MEPS.' };
  }

  const orderType = flow === 'subscription'
    ? 'delivery'
    : (payload.orderType === 'pickup' ? 'pickup' : 'delivery');

  if (orderType === 'delivery' && (!area || !address)) {
    return { ok: false, status: 400, error: 'يرجى تحديد المنطقة والعنوان بالتفصيل للتوصيل.' };
  }

  let subtotal = 0;
  let description = '';
  let verifiedItems = [];

  if (flow === 'order') {
    const rawItems = Array.isArray(payload.items) ? payload.items : [];
    if (rawItems.length === 0 || rawItems.length > 100) {
      return { ok: false, status: 400, error: 'سلة الطلبات فارغة أو غير صالحة.' };
    }

    let totalQty = 0;
    for (const line of rawItems) {
      const itemId = sanitizeText(line?.itemId, 40);
      const sizeCode = sanitizeText(line?.sizeCode, 16);
      const qty = Number(line?.qty);

      if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
        return { ok: false, status: 400, error: 'كمية أحد الأصناف غير صالحة.' };
      }

      const overrideItem = overrides?.itemsById?.get(itemId);
      const baseItem = itemById.get(itemId);
      const menuItem = overrideItem
        ? { ...(baseItem || {}), ...overrideItem }
        : baseItem;
      if (!menuItem || menuItem.isDeleted || menuItem.isAvailable === false || !Array.isArray(menuItem.sizes)) {
        return { ok: false, status: 400, error: `صنف غير متوفر في المنيو (${itemId}).` };
      }

      const sizeObj = menuItem.sizes.find(s => s.code === sizeCode);
      if (!sizeObj) {
        return { ok: false, status: 400, error: `حجم غير صالح للصنف ${menuItem.name}.` };
      }

      const lineTotal = roundJOD(sizeObj.price * qty);
      subtotal = roundJOD(subtotal + lineTotal);
      totalQty += qty;
      verifiedItems.push({
        itemId: menuItem.id,
        name: menuItem.name,
        sizeCode: sizeObj.code,
        unitPrice: sizeObj.price,
        qty,
        lineTotal
      });
    }

    description = `Shi Healthy Order #${orderId} (${totalQty} items)`.slice(0, 255);
  } else {
    const planId = sanitizeText(payload.planId, 40);
    const plan = plansData[planId];
    if (!plan) {
      return { ok: false, status: 400, error: 'خطة الاشتراك المختارة غير صالحة.' };
    }

    subtotal = roundJOD(plan.price);
    description = `Shi Healthy Subscription ${plan.id} #${orderId}`.slice(0, 255);
  }

  let deliveryInfo = getDeliveryFeeInfo(orderType, area, flow);
  if (orderType !== 'pickup' && area && overrides?.areasByName?.has(area)) {
    const zoneOverride = overrides.areasByName.get(area);
    const feeVal = flow === 'subscription' ? zoneOverride.subFee : zoneOverride.fee;
    if (typeof feeVal === 'number' && feeVal >= 0) {
      deliveryInfo = { fee: roundJOD(feeVal), isConfirmed: true, label: `${feeVal.toFixed(2)} د.أ` };
    }
  }
  const total = roundJOD(subtotal + deliveryInfo.fee);

  if (total < 0.01) {
    return { ok: false, status: 400, error: 'إجمالي الطلب يجب أن يكون أكبر من 0.01 د.أ.' };
  }

  return {
    ok: true,
    flow,
    orderId,
    orderType,
    subtotal,
    deliveryFee: deliveryInfo.fee,
    deliveryConfirmed: deliveryInfo.isConfirmed,
    total,
    currency: 'JOD',
    description,
    items: verifiedItems,
    customerDetails: {
      name,
      email,
      phone,
      street1: orderType === 'pickup' ? 'Shafa Badran, Al-Arab St' : address,
      city: orderType === 'pickup' ? 'Amman' : (area || 'Amman'),
      state: 'Amman',
      country: 'JO',
      zip: '11118'
    }
  };
}

/**
 * Initiates a PayTabs / MEPS Hosted Payment Page session.
 */
export async function createPaytabsPayment({
  config,
  checkout,
  origin,
  clientIp,
  fetchImpl = fetch
}) {
  const requestBody = {
    profile_id: config.profileId,
    tran_type: 'sale',
    tran_class: 'ecom',
    cart_id: checkout.orderId,
    cart_currency: checkout.currency,
    cart_amount: checkout.total,
    cart_description: checkout.description,
    paypage_lang: 'ar',
    hide_shipping: true,
    callback: `${origin}/api/meps-callback`,
    return: `${origin}/api/meps-return`,
    customer_details: {
      ...checkout.customerDetails,
      ip: clientIp
    }
  };

  const response = await fetchImpl(`${config.apiBase}/payment/request`, {
    method: 'POST',
    headers: {
      authorization: config.serverKey,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(requestBody)
  });

  const data = await response.json().catch(() => null);
  if (!response.ok || !data || !data.redirect_url || !data.tran_ref) {
    return {
      ok: false,
      status: response.status >= 400 && response.status < 500 ? response.status : 502,
      error: data?.message || 'تعذر إنشاء جلسة الدفع مع بوابة MEPS، يرجى المحاولة مرة أخرى.',
      gatewayCode: data?.code || null
    };
  }

  return {
    ok: true,
    redirect_url: data.redirect_url,
    tran_ref: data.tran_ref,
    cart_id: data.cart_id || checkout.orderId,
    amount: checkout.total,
    currency: checkout.currency
  };
}

/**
 * Queries PayTabs / MEPS for the authoritative transaction status.
 */
export async function queryPaytabsTransaction({ config, tranRef, fetchImpl = fetch }) {
  const cleanRef = sanitizeText(tranRef, 64);
  if (!TRAN_REF_REGEX.test(cleanRef)) {
    return { ok: false, status: 400, error: 'رقم مرجع العملية (tran_ref) غير صالح.' };
  }

  const response = await fetchImpl(`${config.apiBase}/payment/query`, {
    method: 'POST',
    headers: {
      authorization: config.serverKey,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      profile_id: config.profileId,
      tran_ref: cleanRef
    })
  });

  const data = await response.json().catch(() => null);
  if (!response.ok || !data || !data.payment_result) {
    return {
      ok: false,
      status: response.status === 404 ? 404 : 502,
      error: data?.message || 'تعذر التحقق من حالة المعاملة لدى بوابة MEPS.'
    };
  }

  const result = data.payment_result;
  const info = data.payment_info || {};
  const statusCode = String(result.response_status || '').toUpperCase();

  return {
    ok: true,
    verified: statusCode === 'A',
    response_status: statusCode,
    response_code: result.response_code || '',
    response_message: result.response_message || '',
    transaction_time: result.transaction_time || '',
    tran_ref: data.tran_ref || cleanRef,
    cart_id: data.cart_id || '',
    cart_amount: data.cart_amount != null ? Number(data.cart_amount) : null,
    cart_currency: data.cart_currency || 'JOD',
    card_scheme: info.card_scheme || '',
    card_type: info.card_type || '',
    payment_description: info.payment_description || ''
  };
}

/**
 * Constant-time verification of PayTabs IPN/callback HMAC-SHA256 signature over raw JSON body.
 */
export function verifyCallbackSignature(rawBody, signatureHeader, serverKey) {
  if (!rawBody || !signatureHeader || !serverKey) {
    return false;
  }
  const normalizedSig = String(signatureHeader).trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(normalizedSig)) {
    return false;
  }

  const computedHex = crypto
    .createHmac('sha256', serverKey)
    .update(rawBody, 'utf8')
    .digest('hex')
    .toLowerCase();

  const sigBuf = Buffer.from(normalizedSig, 'hex');
  const computedBuf = Buffer.from(computedHex, 'hex');
  if (sigBuf.length !== computedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(sigBuf, computedBuf);
}
