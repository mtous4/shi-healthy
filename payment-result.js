/**
 * شِ هيلثي | Shi Healthy - MEPS Return Verification & Receipt Page
 */

document.addEventListener('DOMContentLoaded', async () => {
  const WHATSAPP_NUMBER = '962770071023';
  const CART_STORAGE_KEY = 'shi_healthy_cart_v1';
  const PENDING_MEPS_STORAGE_KEY = 'shi_pending_meps_order_v1';
  const container = document.getElementById('meps-result-container');
  if (!container) return;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatJD(val) {
    return `${(Number(val) || 0).toFixed(2)} د.أ`;
  }

  function loadPendingOrder() {
    try {
      const raw = localStorage.getItem(PENDING_MEPS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function savePendingOrder(order) {
    try {
      localStorage.setItem(PENDING_MEPS_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // ignore storage quota errors
    }
  }

  function buildWhatsAppReceiptText(verified, pending) {
    const orderId = verified.cart_id || pending?.orderId || 'MEPS';
    const paidAmount = verified.cart_amount != null ? `${Number(verified.cart_amount).toFixed(2)} د.أ` : '';
    const cardInfo = [verified.card_scheme, verified.payment_description].filter(Boolean).join(' • ');

    if (pending && pending.flow === 'subscription') {
      return (
        `مرحباً شِ هيلثي، تم إتمام الدفع الإلكتروني بنجاح عبر MEPS للاشتراك:\n` +
        `----------------------------\n` +
        `رقم الطلب: #${orderId}\n` +
        `مرجع الدفع (MEPS): ${verified.tran_ref}\n` +
        `حالة الدفع: مدفوع إلكترونياً عبر MEPS ✓${cardInfo ? ` (${cardInfo})` : ''}\n` +
        `المبلغ المدفوع: ${paidAmount}\n` +
        `الخطة: ${pending.plan?.title || ''}\n` +
        `الاسم: ${pending.customer?.name || ''}\n` +
        `الهاتف: ${pending.customer?.phone || ''}\n` +
        `البريد: ${pending.customer?.email || ''}\n` +
        `المنطقة: ${pending.customer?.area || ''}\n` +
        `العنوان: ${pending.customer?.address || ''}\n` +
        (pending.notes ? `ملاحظات: ${pending.notes}\n` : '') +
        `التوصيل: ${pending.deliveryLabel || 'حسب المنطقة'}`
      );
    }

    if (pending && pending.flow === 'order') {
      const itemsLines = (pending.items || []).map(line => {
        const catPart = line.categoryAr ? ` (${line.categoryAr})` : '';
        const sizePart = line.sizeCode !== 'S' && line.sizeLabel ? ` [${line.sizeLabel}]` : '';
        const carbPart = line.selectedCarb ? ` [كارب: ${line.selectedCarb}]` : '';
        return `• ${line.name}${catPart}${sizePart}${carbPart} × ${line.qty} = ${(line.price * line.qty).toFixed(2)} د.أ` +
          (line.note ? ` (ملاحظة: ${line.note})` : '');
      }).join('\n');

      return (
        `مرحباً مطبخ شِ هيلثي، طلب مدفوع عبر MEPS (#${orderId}):\n` +
        `----------------------------\n` +
        `مرجع الدفع (MEPS): ${verified.tran_ref}\n` +
        `حالة الدفع: مدفوع إلكترونياً عبر MEPS ✓${cardInfo ? ` (${cardInfo})` : ''}\n` +
        `المبلغ المدفوع: ${paidAmount}\n` +
        `----------------------------\n` +
        `الاسم: ${pending.customer?.name || ''}\n` +
        `الهاتف: ${pending.customer?.phone || ''}\n` +
        `نوع الطلب: ${pending.orderType === 'pickup' ? 'استلام من الفرع' : 'توصيل'}\n` +
        `الموقع: ${pending.customer?.locationText || ''}\n` +
        `أدوات الطعام: ${pending.needCutlery ? 'نعم' : 'لا'}\n` +
        (pending.notes ? `ملاحظات: ${pending.notes}\n` : '') +
        `----------------------------\n` +
        `الأصناف (${pending.totalQty || 0}):\n${itemsLines}\n` +
        `----------------------------\n` +
        `التوصيل: ${pending.deliveryLabel || 'حسب المنطقة'}`
      );
    }

    return (
      `مرحباً شِ هيلثي، قمت بالدفع إلكترونياً عبر بوابة MEPS:\n` +
      `رقم الطلب: #${orderId}\n` +
      `مرجع العملية: ${verified.tran_ref}\n` +
      `المبلغ المدفوع: ${paidAmount}`
    );
  }

  function renderSuccess(verified, pending) {
    const orderId = verified.cart_id || pending?.orderId || '';
    const amountMatches = pending && verified.cart_amount != null && pending.total != null
      ? Math.abs(Number(verified.cart_amount) - Number(pending.total)) <= 0.01
      : true;
    const isMatchedPending = Boolean(
      pending &&
      amountMatches &&
      ((pending.orderId && verified.cart_id && pending.orderId === verified.cart_id) ||
        (pending.tranRef && verified.tran_ref && pending.tranRef === verified.tran_ref))
    );
    const activePending = isMatchedPending ? pending : null;

    if (activePending && activePending.flow === 'order' && !activePending.cartCleared) {
      try {
        localStorage.removeItem(CART_STORAGE_KEY);
      } catch {
        // ignore
      }
      savePendingOrder({ ...activePending, paid: true, cartCleared: true, tranRef: verified.tran_ref });
      window.dispatchEvent(new Event('shi-cart-updated'));
    } else if (activePending && !activePending.paid) {
      savePendingOrder({ ...activePending, paid: true, tranRef: verified.tran_ref });
    }

    if (activePending && !activePending.firestoreSaved && window.SHI_FIREBASE) {
      if (activePending.flow === 'order' && typeof window.SHI_FIREBASE.saveWebsiteOrder === 'function') {
        window.SHI_FIREBASE.saveWebsiteOrder({
          orderNumber: orderId || activePending.orderId,
          customerName: activePending.customer?.name || '',
          customerPhone: activePending.customer?.phone || '',
          deliveryArea: activePending.orderType === 'pickup' ? 'استلام من الفرع' : (activePending.customer?.area || ''),
          deliveryAddress: activePending.customer?.locationText || activePending.customer?.address || '',
          customerNotes: (activePending.notes || '') + (activePending.needCutlery ? ' [مع أدوات طعام]' : ''),
          paymentMethod: 'البطاقة الائتمانية (MEPS)',
          paymentStatus: 'paid',
          transactionReference: verified.tran_ref || '',
          subtotalAmount: activePending.subtotal || 0,
          deliveryFee: activePending.deliveryFee || 0,
          totalAmount: Number(verified.cart_amount || activePending.total || 0),
          items: activePending.items || []
        }).then(() => {
          savePendingOrder({ ...activePending, paid: true, cartCleared: true, firestoreSaved: true, tranRef: verified.tran_ref });
        });
      } else if (activePending.flow === 'subscription' && typeof window.SHI_FIREBASE.saveWebsiteSubscription === 'function') {
        window.SHI_FIREBASE.saveWebsiteSubscription({
          orderNumber: orderId || activePending.orderId,
          planId: activePending.plan?.id || '',
          planName: activePending.plan?.title || '',
          planMealsCount: activePending.plan?.mealsTotal ? `${activePending.plan.mealsTotal} وجبة` : '',
          customerName: activePending.customer?.name || '',
          customerPhone: activePending.customer?.phone || '',
          area: activePending.customer?.area || '',
          address: activePending.customer?.address || '',
          notes: activePending.notes || '',
          paymentMethod: 'البطاقة الائتمانية (MEPS)',
          paymentStatus: 'paid',
          transactionReference: verified.tran_ref || '',
          totalAmount: Number(verified.cart_amount || activePending.total || 0),
          subDeliveryFee: activePending.deliveryConfirmed ? activePending.deliveryFee : null
        }).then(() => {
          savePendingOrder({ ...activePending, paid: true, firestoreSaved: true, tranRef: verified.tran_ref });
        });
      }
    }

    const receiptText = buildWhatsAppReceiptText(verified, activePending);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(receiptText)}`;
    const backHref = activePending?.returnPage || 'index.html';

    let detailsHtml = '';
    if (activePending?.flow === 'order' && Array.isArray(activePending.items)) {
      const itemsHtml = activePending.items.map(line => `
        <div class="summary-row">
          <span>
            <strong class="font-en">${escapeHtml(line.name)}</strong>
            ${line.categoryAr ? `<small style="color: var(--text-muted);">(${escapeHtml(line.categoryAr)})</small>` : ''}
            ${line.sizeCode !== 'S' && line.sizeLabel ? `<small>(${escapeHtml(line.sizeLabel)})</small>` : ''}
            ${line.selectedCarb ? `<small style="color: var(--fresh-green); font-weight: 700;">• كارب: ${escapeHtml(line.selectedCarb)}</small>` : ''}
            × ${line.qty}
          </span>
          <strong class="num-tabular">${formatJD(line.price * line.qty)}</strong>
        </div>
      `).join('');
      detailsHtml = `
        <div class="summary-row"><span>العميل:</span><span>${escapeHtml(activePending.customer?.name)}</span></div>
        <div class="summary-row"><span>الهاتف:</span><span dir="ltr">${escapeHtml(activePending.customer?.phone)}</span></div>
        <div class="summary-row"><span>الموقع:</span><span>${escapeHtml(activePending.customer?.locationText)}</span></div>
        <div style="margin-top: 10px; padding-top: 8px; border-top: 2px solid var(--border-light);">
          <div style="font-weight: 800; color: var(--primary-dark); margin-bottom: 6px;">الأصناف المطلوبة (${activePending.totalQty}):</div>
          ${itemsHtml}
        </div>
        <div class="summary-row"><span>رسوم التوصيل:</span><span>${escapeHtml(activePending.deliveryLabel)}</span></div>
      `;
    } else if (activePending?.flow === 'subscription') {
      detailsHtml = `
        <div class="summary-row"><span>الاشتراك:</span><strong>${escapeHtml(activePending.plan?.title)}</strong></div>
        <div class="summary-row"><span>العميل:</span><span>${escapeHtml(activePending.customer?.name)}</span></div>
        <div class="summary-row"><span>الهاتف:</span><span dir="ltr">${escapeHtml(activePending.customer?.phone)}</span></div>
        <div class="summary-row"><span>المنطقة:</span><span>${escapeHtml(activePending.customer?.area)}</span></div>
        <div class="summary-row"><span>رسوم التوصيل:</span><span>${escapeHtml(activePending.deliveryLabel)}</span></div>
      `;
    }

    container.innerHTML = `
      <div class="payment-status-icon success">✓</div>
      <h1 style="font-size: 1.65rem; color: var(--primary-dark); margin-bottom: 8px;">تم الدفع الإلكتروني بنجاح عبر MEPS!</h1>
      <p style="color: var(--text-muted); font-size: 0.96rem;">
        تم التحقق من العملية بنجاح. اضغط على زر واتساب أدناه لإرسال تأكيد الطلب المدفوع فوراً لمطبخ <strong>شِ هيلثي</strong>.
      </p>
      <div class="order-summary-card">
        ${orderId ? `<div class="summary-row"><span>رقم الطلب:</span><strong>#${escapeHtml(orderId)}</strong></div>` : ''}
        <div class="summary-row"><span>مرجع MEPS:</span><strong dir="ltr">${escapeHtml(verified.tran_ref)}</strong></div>
        <div class="summary-row"><span>حالة العملية:</span><strong style="color: var(--fresh-green);">مدفوعة ومؤكدة ✓</strong></div>
        ${verified.card_scheme || verified.payment_description ? `<div class="summary-row"><span>البطاقة:</span><span dir="ltr">${escapeHtml([verified.card_scheme, verified.payment_description].filter(Boolean).join(' • '))}</span></div>` : ''}
        ${detailsHtml}
        <div class="summary-row total"><span>المبلغ المدفوع:</span><span>${formatJD(verified.cart_amount)}</span></div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 10px;">
        <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-lime btn-lg" style="width: 100%;">
          إرسال تأكيد الطلب المدفوع عبر واتساب (0770071023)
        </a>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button type="button" class="btn btn-secondary" id="meps-copy-receipt-btn" style="flex: 1;">نسخ الفاتورة</button>
          <a href="${escapeHtml(backHref)}" class="btn btn-secondary" style="flex: 1;">العودة للموقع</a>
        </div>
      </div>
    `;

    const copyBtn = document.getElementById('meps-copy-receipt-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(receiptText);
          copyBtn.textContent = 'تم نسخ الفاتورة ✓';
        } catch {
          copyBtn.textContent = 'استخدم زر واتساب للإرسال';
        }
      });
    }
  }

  function renderPending(verified, pending) {
    const orderId = verified.cart_id || pending?.orderId || '';
    const waText = encodeURIComponent(
      `مرحباً شِ هيلثي، أجريت محاولة دفع عبر MEPS وحالتها قيد المراجعة (${verified.response_status}):\n` +
      `رقم الطلب: #${orderId}\n` +
      `مرجع العملية: ${verified.tran_ref}`
    );
    container.innerHTML = `
      <div class="payment-status-icon pending">!</div>
      <h1 style="font-size: 1.55rem; color: var(--primary-dark); margin-bottom: 8px;">العملية قيد المراجعة لدى البنك</h1>
      <p style="color: var(--text-muted); font-size: 0.96rem;">
        حالة العملية الحالية هي (${escapeHtml(verified.response_message || verified.response_status)}). تواصل معنا عبر واتساب مع رقم المرجع للتأكد قبل إعادة المحاولة.
      </p>
      <div class="order-summary-card">
        ${orderId ? `<div class="summary-row"><span>رقم الطلب:</span><strong>#${escapeHtml(orderId)}</strong></div>` : ''}
        <div class="summary-row"><span>مرجع MEPS:</span><strong dir="ltr">${escapeHtml(verified.tran_ref)}</strong></div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 10px;">
        <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener" class="btn btn-lime btn-lg" style="width: 100%;">
          تواصل مع فريق شِ هيلثي عبر واتساب
        </a>
        <a href="index.html" class="btn btn-secondary" style="width: 100%;">العودة للرئيسية</a>
      </div>
    `;
  }

  function renderFailure({ title, message, tranRef, pending }) {
    const canRetry = Boolean(pending && pending.createPayload);
    const backHref = pending?.returnPage || 'meals.html';
    container.innerHTML = `
      <div class="payment-status-icon error">✕</div>
      <h1 style="font-size: 1.55rem; color: #991B1B; margin-bottom: 8px;">${escapeHtml(title)}</h1>
      <p style="color: var(--text-muted); font-size: 0.96rem;">${escapeHtml(message)}</p>
      ${tranRef ? `
        <div class="order-summary-card">
          <div class="summary-row"><span>مرجع المحاولة:</span><strong dir="ltr">${escapeHtml(tranRef)}</strong></div>
          <div class="summary-row"><span>حالة السلة:</span><strong style="color: var(--fresh-green);">سلتك وبياناتك محفوظة كما هي</strong></div>
        </div>
      ` : ''}
      <div class="meps-error-banner" id="meps-retry-error" style="display: none;"></div>
      <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px;">
        ${canRetry ? '<button type="button" class="btn btn-lime btn-lg" id="meps-retry-btn" style="width: 100%;">إعادة المحاولة والدفع عبر MEPS ←</button>' : ''}
        <a href="${escapeHtml(backHref)}" class="btn btn-secondary" style="width: 100%;">العودة للموقع</a>
      </div>
    `;

    const retryBtn = document.getElementById('meps-retry-btn');
    if (retryBtn && canRetry) {
      retryBtn.addEventListener('click', async () => {
        retryBtn.disabled = true;
        retryBtn.textContent = 'جاري إعادة تجهيز رابط الدفع...';
        const errBox = document.getElementById('meps-retry-error');
        try {
          const newOrderId = (pending.flow === 'subscription' ? 'SHI-' : 'ORD-') + Math.floor(100000 + Math.random() * 900000);
          const retryPayload = { ...pending.createPayload, orderId: newOrderId };
          const res = await fetch('/api/meps-create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(retryPayload)
          });
          const data = await res.json().catch(() => null);
          if (!res.ok || !data?.ok || !data?.redirect_url) {
            throw new Error(data?.error || 'تعذر إنشاء جلسة دفع جديدة.');
          }
          savePendingOrder({
            ...pending,
            orderId: newOrderId,
            createPayload: retryPayload,
            tranRef: data.tran_ref
          });
          window.location.href = data.redirect_url;
        } catch (err) {
          retryBtn.disabled = false;
          retryBtn.textContent = 'إعادة المحاولة والدفع عبر MEPS ←';
          if (errBox) {
            errBox.textContent = err.message || 'تعذر إعادة المحاولة حالياً.';
            errBox.style.display = 'block';
          }
        }
      });
    }
  }

  const params = new URLSearchParams(window.location.search);
  const tranRef = params.get('tran_ref') || params.get('tranRef') || '';
  const hintStatus = (params.get('hint_status') || '').toUpperCase();
  const pending = loadPendingOrder();

  if (!tranRef) {
    renderFailure({
      title: 'لم يتم استلام مرجع الدفع',
      message: 'يبدو أن العملية لم تكتمل أو تم فتح الصفحة مباشرة. سلتك لا تزال محفوظة ويمكنك المحاولة من جديد.',
      tranRef: '',
      pending
    });
    return;
  }

  try {
    const res = await fetch(`/api/meps-verify?tran_ref=${encodeURIComponent(tranRef)}`, {
      cache: 'no-store'
    });
    const data = await res.json().catch(() => null);

    if (!res.ok || !data || !data.ok) {
      renderFailure({
        title: 'تعذر التحقق من عملية الدفع',
        message: data?.error || 'حدث خطأ أثناء التحقق من بوابة MEPS. لم يتم تفريغ سلتك.',
        tranRef,
        pending
      });
      return;
    }

    if (data.verified && data.response_status === 'A') {
      renderSuccess(data, pending);
      return;
    }

    if (data.response_status === 'H' || data.response_status === 'P') {
      renderPending(data, pending);
      return;
    }

    const cancelled = data.response_status === 'C' || hintStatus === 'C';
    renderFailure({
      title: cancelled ? 'تم إلغاء عملية الدفع' : 'لم تكتمل عملية الدفع بالبطاقة',
      message: cancelled
        ? 'تم إلغاء الدفع قبل خصم أي مبلغ. يمكنك إعادة المحاولة أو اختيار الدفع عند الاستلام.'
        : `رد البوابة: ${data.response_message || data.response_status || 'تم رفض البطاقة'}. تأكد من رصيد البطاقة وتفعيل الدفع الإلكتروني وحاول مجدداً.`,
      tranRef: data.tran_ref || tranRef,
      pending
    });
  } catch {
    renderFailure({
      title: 'تعذر الاتصال بخادم التحقق',
      message: 'يرجى تحديث الصفحة للتحقق من حالة الدفع أو التواصل معنا عبر واتساب مع رقم المرجع.',
      tranRef,
      pending
    });
  }
});
