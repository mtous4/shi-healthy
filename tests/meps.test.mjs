import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

import {
  computeVerifiedCheckout,
  getMepsConfig,
  verifyCallbackSignature
} from '../lib/meps.mjs';
import { createRequire } from 'node:module';
import { handleMepsCreate } from '../api/meps-create.mjs';
import { handleMepsReturn } from '../api/meps-return.mjs';
import { handleMepsVerify } from '../api/meps-verify.mjs';
import { handleMepsCallback } from '../api/meps-callback.mjs';

const require = createRequire(import.meta.url);
const { ammanAreas } = require('../pricing-config.js');

const TEST_ENV = {
  MEPS_PROFILE_ID: '188509',
  MEPS_SERVER_KEY: 'TEST-SERVER-KEY-DO-NOT-USE',
  MEPS_API_BASE: 'https://secure-jordan.paytabs.com'
};

test('getMepsConfig validates missing and valid environment settings', () => {
  assert.equal(getMepsConfig({}).ok, false);
  assert.equal(
    getMepsConfig({ MEPS_PROFILE_ID: '188509', MEPS_SERVER_KEY: 'REPLACE_WITH_KEY' }).ok,
    false
  );

  const valid = getMepsConfig(TEST_ENV);
  assert.equal(valid.ok, true);
  assert.equal(valid.profileId, 188509);
  assert.equal(valid.apiBase, 'https://secure-jordan.paytabs.com');
});

test('computeVerifiedCheckout computes authoritative order + delivery total from menu-data.js and pricing-config.js', () => {
  const result = computeVerifiedCheckout({
    flow: 'order',
    orderId: 'ORD-123456',
    orderType: 'delivery',
    area: 'الجبيهة',
    items: [
      { itemId: 'menu_002', sizeCode: 'S', qty: 2 }, // BBQ Chicken 4.00 * 2 = 8.00
      { itemId: 'menu_177', sizeCode: 'L', qty: 1 }, // Arabian Salad L 3.00 * 1 = 3.00
      { itemId: 'menu_248', sizeCode: 'S', qty: 1 }  // White Rice 1.50 * 1 = 1.50
    ],
    customer: {
      name: 'أحمد العلي',
      phone: '0770071023',
      email: 'ahmad@example.com',
      area: 'الجبيهة',
      address: 'شارع الجامعة، عمارة 12'
    }
  });

  assert.equal(result.ok, true);
  assert.equal(result.subtotal, 12.5);
  assert.equal(result.deliveryFee, 1.5);
  assert.equal(result.deliveryConfirmed, true);
  assert.equal(result.total, 14);
  assert.equal(result.currency, 'JOD');
  assert.equal(result.customerDetails.country, 'JO');

  // Non-salad item should reject M/L sizes
  const badSize = computeVerifiedCheckout({
    flow: 'order',
    orderId: 'ORD-123459',
    orderType: 'pickup',
    items: [{ itemId: 'menu_002', sizeCode: 'L', qty: 1 }],
    customer: { name: 'أحمد العلي', phone: '0770071023', email: 'ahmad@example.com' }
  });
  assert.equal(badSize.ok, false);

  const shafaResult = computeVerifiedCheckout({
    flow: 'order',
    orderId: 'ORD-123457',
    orderType: 'delivery',
    area: 'شفا بدران — أم حجير',
    items: [{ itemId: 'menu_002', sizeCode: 'S', qty: 1 }],
    customer: {
      name: 'أحمد العلي',
      phone: '0770071023',
      email: 'ahmad@example.com',
      area: 'شفا بدران — أم حجير',
      address: 'شارع العرب'
    }
  });
  assert.equal(shafaResult.ok, true);
  assert.equal(shafaResult.deliveryFee, 0.75);
  assert.equal(shafaResult.total, 4.75);

  const bayaderResult = computeVerifiedCheckout({
    flow: 'order',
    orderId: 'ORD-123458',
    orderType: 'delivery',
    area: 'بيادر وادي السير',
    items: [{ itemId: 'menu_002', sizeCode: 'S', qty: 1 }],
    customer: {
      name: 'أحمد العلي',
      phone: '0770071023',
      email: 'ahmad@example.com',
      area: 'بيادر وادي السير',
      address: 'الشارع الرئيسي'
    }
  });
  assert.equal(bayaderResult.ok, true);
  assert.equal(bayaderResult.deliveryFee, 5);
  assert.equal(bayaderResult.total, 9);

  // Admin subscription delivery fee override check
  const overrides = {
    itemsById: new Map(),
    areasByName: new Map([['خلدا', { name: 'خلدا', fee: 3, subFee: 15 }]])
  };
  const subOverrideRes = computeVerifiedCheckout({
    flow: 'subscription',
    orderId: 'SHI-654322',
    planId: 'plan-m-2',
    area: 'خلدا',
    customer: {
      name: 'سارة محمد',
      phone: '0790001122',
      email: 'sara@example.com',
      area: 'خلدا',
      address: 'دوار خلدا، بناء 5'
    }
  }, overrides);
  assert.equal(subOverrideRes.ok, true);
  assert.equal(subOverrideRes.deliveryFee, 15);
  assert.equal(subOverrideRes.total, 190);
});

test('pricing-config.js includes all 53 Amman delivery zones plus fallback', () => {
  const pricedAreas = ammanAreas.filter(a => typeof a.fee === 'number');
  assert.equal(pricedAreas.length, 53);
  assert.equal(ammanAreas.length, 54);
});

test('computeVerifiedCheckout computes authoritative subscription total and rejects invalid inputs', () => {
  const subResult = computeVerifiedCheckout({
    flow: 'subscription',
    orderId: 'SHI-654321',
    planId: 'plan-m-2',
    area: 'خلدا',
    customer: {
      name: 'سارة محمد',
      phone: '0790001122',
      email: 'sara@example.com',
      area: 'خلدا',
      address: 'دوار خلدا، بناء 5'
    }
  });

  assert.equal(subResult.ok, true);
  assert.equal(subResult.total, 175);

  const badQty = computeVerifiedCheckout({
    flow: 'order',
    orderId: 'ORD-999111',
    orderType: 'pickup',
    items: [{ itemId: 'menu_002', sizeCode: 'S', qty: 0 }],
    customer: { name: 'Ali', phone: '0791111111', email: 'ali@example.com' }
  });
  assert.equal(badQty.ok, false);

  const badEmail = computeVerifiedCheckout({
    flow: 'subscription',
    orderId: 'SHI-999222',
    planId: 'plan-w-7',
    area: 'دابوق',
    customer: { name: 'Ali', phone: '0791111111', email: 'invalid-email', area: 'دابوق', address: 'شارع 1' }
  });
  assert.equal(badEmail.ok, false);
});

test('handleMepsCreate sends PayTabs Jordan request and returns redirect_url without exposing Server Key', async () => {
  let capturedUrl = '';
  let capturedInit = null;

  const mockFetch = async (url, init) => {
    capturedUrl = url;
    capturedInit = init;
    return new Response(JSON.stringify({
      tran_ref: 'TST26000123456',
      cart_id: 'ORD-222333',
      redirect_url: 'https://secure-jordan.paytabs.com/payment/page/abc123'
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };

  const req = new Request('https://shi-healthy.vercel.app/api/meps-create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-host': 'shi-healthy.vercel.app',
      'x-forwarded-proto': 'https',
      'x-forwarded-for': '82.212.10.20'
    },
    body: JSON.stringify({
      flow: 'order',
      orderId: 'ORD-222333',
      orderType: 'pickup',
      items: [{ itemId: 'menu_002', sizeCode: 'S', qty: 1 }],
      customer: { name: 'Mahmoud', phone: '0770071023', email: 'm@example.com' }
    })
  });

  const res = await handleMepsCreate(req, { env: TEST_ENV, fetchImpl: mockFetch });
  const body = await res.json();

  assert.equal(res.status, 200);
  assert.equal(body.ok, true);
  assert.equal(body.amount, 4);
  assert.equal(body.tran_ref, 'TST26000123456');
  assert.equal(body.redirect_url, 'https://secure-jordan.paytabs.com/payment/page/abc123');

  assert.equal(capturedUrl, 'https://secure-jordan.paytabs.com/payment/request');
  assert.equal(capturedInit.headers.authorization, TEST_ENV.MEPS_SERVER_KEY);

  const sentPayload = JSON.parse(capturedInit.body);
  assert.equal(sentPayload.profile_id, 188509);
  assert.equal(sentPayload.cart_currency, 'JOD');
  assert.equal(sentPayload.cart_amount, 4);
  assert.equal(sentPayload.paypage_lang, 'ar');
  assert.equal(sentPayload.hide_shipping, true);
  assert.equal(sentPayload.return, 'https://shi-healthy.vercel.app/api/meps-return');
  assert.equal(sentPayload.callback, 'https://shi-healthy.vercel.app/api/meps-callback');
  assert.equal(JSON.stringify(body).includes(TEST_ENV.MEPS_SERVER_KEY), false);
});

test('handleMepsCreate returns 503 when MEPS env vars are missing', async () => {
  const req = new Request('https://shi-healthy.vercel.app/api/meps-create', {
    method: 'POST',
    body: '{}'
  });
  const res = await handleMepsCreate(req, { env: {} });
  assert.equal(res.status, 503);
});

test('handleMepsReturn converts PayTabs POST form-urlencoded into 303 GET redirect', async () => {
  const req = new Request('https://shi-healthy.vercel.app/api/meps-return', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'x-forwarded-host': 'shi-healthy.vercel.app',
      'x-forwarded-proto': 'https'
    },
    body: 'tranRef=TST26000999&cartId=SHI-123456&respStatus=A'
  });

  const res = await handleMepsReturn(req, { env: TEST_ENV });
  assert.equal(res.status, 303);
  const location = res.headers.get('location');
  assert.equal(
    location,
    'https://shi-healthy.vercel.app/payment-result.html?tran_ref=TST26000999&cart_id=SHI-123456&hint_status=A'
  );
});

test('handleMepsVerify queries PayTabs and returns sanitized verification status', async () => {
  const mockFetch = async (url) => {
    assert.equal(url, 'https://secure-jordan.paytabs.com/payment/query');
    return new Response(JSON.stringify({
      tran_ref: 'TST26000999',
      cart_id: 'SHI-123456',
      cart_amount: '175.00',
      cart_currency: 'JOD',
      payment_result: {
        response_status: 'A',
        response_code: 'G100',
        response_message: 'Authorised',
        transaction_time: '2026-12-09T11:00:00Z'
      },
      payment_info: {
        card_scheme: 'Visa',
        card_type: 'Credit',
        payment_description: '4111 11## #### 1111'
      }
    }), { status: 200 });
  };

  const req = new Request('https://shi-healthy.vercel.app/api/meps-verify?tran_ref=TST26000999');
  const res = await handleMepsVerify(req, { env: TEST_ENV, fetchImpl: mockFetch });
  const data = await res.json();

  assert.equal(res.status, 200);
  assert.equal(data.ok, true);
  assert.equal(data.verified, true);
  assert.equal(data.response_status, 'A');
  assert.equal(data.cart_amount, 175);
  assert.equal(data.card_scheme, 'Visa');
});

test('handleMepsCallback verifies raw JSON HMAC-SHA256 signature and rejects tampered bodies', async () => {
  const payload = JSON.stringify({
    tran_ref: 'TST26000999',
    cart_id: 'ORD-111222',
    cart_amount: '14.00',
    cart_currency: 'JOD',
    payment_result: { response_status: 'A' }
  });

  const validSig = crypto
    .createHmac('sha256', TEST_ENV.MEPS_SERVER_KEY)
    .update(payload, 'utf8')
    .digest('hex');

  assert.equal(verifyCallbackSignature(payload, validSig, TEST_ENV.MEPS_SERVER_KEY), true);
  assert.equal(verifyCallbackSignature(payload + ' ', validSig, TEST_ENV.MEPS_SERVER_KEY), false);

  const validReq = new Request('https://shi-healthy.vercel.app/api/meps-callback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', signature: validSig },
    body: payload
  });
  const validRes = await handleMepsCallback(validReq, { env: TEST_ENV });
  assert.equal(validRes.status, 200);

  const badReq = new Request('https://shi-healthy.vercel.app/api/meps-callback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', signature: '0'.repeat(64) },
    body: payload
  });
  const badRes = await handleMepsCallback(badReq, { env: TEST_ENV });
  assert.equal(badRes.status, 401);
});
