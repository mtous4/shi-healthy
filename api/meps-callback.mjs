import { getMepsConfig, jsonResponse, verifyCallbackSignature } from '../lib/meps.mjs';

/**
 * Handles POST /api/meps-callback (PayTabs server-to-server IPN webhook)
 * with HMAC-SHA256 signature verification against the raw JSON body.
 */
export async function handleMepsCallback(request, deps = {}) {
  const env = deps.env || process.env;
  const config = getMepsConfig(env);
  if (!config.ok) {
    return jsonResponse({ ok: false, error: config.error }, 503);
  }

  const signature = request.headers.get('signature') || request.headers.get('Signature') || '';
  const rawBody = await request.text();

  if (!verifyCallbackSignature(rawBody, signature, config.serverKey)) {
    return jsonResponse({ ok: false, error: 'Invalid MEPS signature' }, 401);
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
  }

  const tranRef = event?.tran_ref || '';
  const cartId = event?.cart_id || '';
  const responseStatus = event?.payment_result?.response_status || '';
  const cartAmount = event?.cart_amount ?? null;

  console.info('MEPS IPN verified', {
    tranRef,
    cartId,
    responseStatus,
    cartAmount,
    currency: event?.cart_currency || 'JOD'
  });

  return jsonResponse({
    received: true,
    tran_ref: tranRef,
    cart_id: cartId,
    response_status: responseStatus
  });
}

export async function POST(request) {
  return handleMepsCallback(request);
}
