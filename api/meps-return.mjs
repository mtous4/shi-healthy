import { resolveSiteOrigin } from '../lib/meps.mjs';

/**
 * Handles PayTabs / MEPS browser return redirects (POST form-urlencoded or GET)
 * and issues a 303 GET redirect to /payment-result.html to avoid static 405 errors.
 */
export async function handleMepsReturn(request, deps = {}) {
  const env = deps.env || process.env;
  const origin = resolveSiteOrigin(request, env);
  const reqUrl = new URL(request.url, origin);

  let tranRef = reqUrl.searchParams.get('tranRef') || reqUrl.searchParams.get('tran_ref') || '';
  let cartId = reqUrl.searchParams.get('cartId') || reqUrl.searchParams.get('cart_id') || '';
  let respStatus = reqUrl.searchParams.get('respStatus') || '';

  if (request.method === 'POST') {
    try {
      const contentType = (request.headers.get('content-type') || '').toLowerCase();
      const rawText = await request.text();
      if (contentType.includes('application/json')) {
        const parsed = JSON.parse(rawText || '{}');
        tranRef = tranRef || parsed.tranRef || parsed.tran_ref || '';
        cartId = cartId || parsed.cartId || parsed.cart_id || '';
        respStatus = respStatus || parsed.respStatus || '';
      } else {
        const params = new URLSearchParams(rawText);
        tranRef = tranRef || params.get('tranRef') || params.get('tran_ref') || '';
        cartId = cartId || params.get('cartId') || params.get('cart_id') || '';
        respStatus = respStatus || params.get('respStatus') || '';
      }
    } catch (err) {
      console.error('Failed to parse MEPS return body:', err?.message || err);
    }
  }

  const target = new URL('/payment-result.html', origin);
  if (tranRef) target.searchParams.set('tran_ref', String(tranRef).trim());
  if (cartId) target.searchParams.set('cart_id', String(cartId).trim());
  if (respStatus) target.searchParams.set('hint_status', String(respStatus).trim());
  if (!tranRef) target.searchParams.set('error', 'missing_ref');

  return new Response(null, {
    status: 303,
    headers: {
      Location: target.toString(),
      'Cache-Control': 'no-store, max-age=0'
    }
  });
}

export async function POST(request) {
  return handleMepsReturn(request);
}

export async function GET(request) {
  return handleMepsReturn(request);
}
