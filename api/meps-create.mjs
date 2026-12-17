import {
  computeVerifiedCheckout,
  createPaytabsPayment,
  extractClientIp,
  getMepsConfig,
  jsonResponse,
  loadMepsFirestoreOverrides,
  resolveSiteOrigin
} from '../lib/meps.mjs';

/**
 * Handles POST /api/meps-create to initiate a MEPS Hosted Payment Page session.
 */
export async function handleMepsCreate(request, deps = {}) {
  const env = deps.env || process.env;
  const fetchImpl = deps.fetchImpl || fetch;

  const config = getMepsConfig(env);
  if (!config.ok) {
    return jsonResponse({ ok: false, code: 'MEPS_NOT_CONFIGURED', error: config.error }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'صيغة البيانات المرسلة غير صالحة.' }, 400);
  }

  const overrides = deps.overrides !== undefined
    ? deps.overrides
    : (deps.fetchImpl ? null : await loadMepsFirestoreOverrides(fetchImpl));

  const checkout = computeVerifiedCheckout(body, overrides);
  if (!checkout.ok) {
    return jsonResponse({ ok: false, error: checkout.error }, checkout.status || 400);
  }

  const origin = resolveSiteOrigin(request, env);
  const clientIp = extractClientIp(request);

  try {
    const payment = await createPaytabsPayment({
      config,
      checkout,
      origin,
      clientIp,
      fetchImpl
    });

    if (!payment.ok) {
      return jsonResponse(
        { ok: false, error: payment.error, gatewayCode: payment.gatewayCode || null },
        payment.status || 502
      );
    }

    return jsonResponse({
      ok: true,
      redirect_url: payment.redirect_url,
      tran_ref: payment.tran_ref,
      cart_id: payment.cart_id,
      amount: payment.amount,
      currency: payment.currency
    });
  } catch (err) {
    console.error('MEPS create payment error:', err?.message || err);
    return jsonResponse(
      { ok: false, error: 'تعذر الاتصال ببوابة الدفع MEPS حالياً. يرجى المحاولة بعد لحظات.' },
      502
    );
  }
}

export async function POST(request) {
  return handleMepsCreate(request);
}
