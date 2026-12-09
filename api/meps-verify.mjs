import { getMepsConfig, jsonResponse, queryPaytabsTransaction } from '../lib/meps.mjs';

/**
 * Handles GET /api/meps-verify?tran_ref=... to verify a payment authoritatively with MEPS.
 */
export async function handleMepsVerify(request, deps = {}) {
  const env = deps.env || process.env;
  const fetchImpl = deps.fetchImpl || fetch;

  const config = getMepsConfig(env);
  if (!config.ok) {
    return jsonResponse({ ok: false, code: 'MEPS_NOT_CONFIGURED', error: config.error }, 503);
  }

  const reqUrl = new URL(request.url, 'https://localhost');
  const tranRef = reqUrl.searchParams.get('tran_ref') || reqUrl.searchParams.get('tranRef') || '';

  try {
    const result = await queryPaytabsTransaction({ config, tranRef, fetchImpl });
    if (!result.ok) {
      return jsonResponse({ ok: false, error: result.error }, result.status || 400);
    }
    return jsonResponse(result, 200);
  } catch (err) {
    console.error('MEPS verify error:', err?.message || err);
    return jsonResponse(
      { ok: false, error: 'تعذر التحقق من حالة الدفع لدى بوابة MEPS.' },
      502
    );
  }
}

export async function GET(request) {
  return handleMepsVerify(request);
}
