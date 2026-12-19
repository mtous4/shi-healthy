/**
 * شِ هيلثي | Shi Healthy - Unified Interactive Engine
 * Handles:
 * 1. Navigation, Scroll Header & Mobile Drawer
 * 2. Direct Restaurant Ordering (346-item Menu, Sizes M/L, Search, Filters)
 * 3. Persistent Shopping Cart Drawer + Inline Basket + Item Notes
 * 4. Restaurant Checkout Modal (Delivery/Pickup, Amman Area, GPS/Maps Link, Time, Cutlery, Notes, Live JD Total, WhatsApp Receipt)
 * 5. Multi-step Subscription Checkout Flow (FLOW B), Delivery Checker, FAQ & Lead Form
 */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '962770071023';
  const CART_STORAGE_KEY = 'shi_healthy_cart_v1';
  const PENDING_MEPS_STORAGE_KEY = 'shi_pending_meps_order_v1';
  const CARD_PAYMENT_VALUE = 'البطاقة الائتمانية (Visa / Mastercard)';
  const CARD_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const MENU_GROUPS = window.SHI_MENU_GROUPS || [];
  const MENU_CATEGORIES = window.SHI_MENU_CATEGORIES || [];
  const MENU_ITEMS = window.SHI_MENU_ITEMS || [];
  const PRICING = window.SHI_PRICING || {};

  // Build quick lookup maps (refreshable after Firebase overrides load)
  const itemById = {};
  const categoryById = {};
  const selectedSizeByItem = {};

  function rebuildCatalogLookups() {
    Object.keys(itemById).forEach(k => { delete itemById[k]; });
    Object.keys(categoryById).forEach(k => { delete categoryById[k]; });
    MENU_ITEMS.forEach(item => {
      itemById[item.id] = item;
      if (item.sizes && item.sizes.length > 0 && !selectedSizeByItem[item.id]) {
        selectedSizeByItem[item.id] = item.sizes[0].code;
      } else if (item.sizes && item.sizes.length > 0 && !item.sizes.some(s => s.code === selectedSizeByItem[item.id])) {
        selectedSizeByItem[item.id] = item.sizes[0].code;
      }
    });
    MENU_CATEGORIES.forEach(cat => { categoryById[cat.id] = cat; });
  }
  rebuildCatalogLookups();

  function formatSizeSuffix(line) {
    if (!line || line.sizeCode === 'S' || !line.sizeLabel) return '';
    return ` [${line.sizeLabel}]`;
  }

  function formatLineLabelHtml(line) {
    const catHtml = line.categoryAr ? ` <small style="color: var(--text-muted);">(${escapeHtml(line.categoryAr)})</small>` : '';
    const sizeHtml = line.sizeCode !== 'S' && line.sizeLabel ? ` <small>(${escapeHtml(line.sizeLabel)})</small>` : '';
    const carbHtml = line.selectedCarb ? ` <small style="color: var(--fresh-green); font-weight: 700;">• كارب: ${escapeHtml(line.selectedCarb)}</small>` : '';
    return `<strong class="font-en">${escapeHtml(line.name)}</strong>${catHtml}${sizeHtml}${carbHtml}`;
  }

  const CARB_ARABIC_HINTS = {
    'White Rice': 'أرز أبيض',
    'White Rice With Vegetables': 'أرز بالخضار',
    'Freekeh': 'فريكة',
    'Groats (Jareesh)': 'جريش',
    'Grilled Potato': 'بطاطا مشوية',
    'Mashed Potatoes': 'بطاطا مهروسة',
    'Mashed Potato & Beetroot': 'مهروسة بالشمندر',
    'Mashed Potato & Cheese': 'مهروسة بالجبن',
    'Herbed Mashed Potato': 'مهروسة بالأعشاب',
    'Greek Mashed Potatoes': 'مهروسة يونانية',
    'Brown Toast': 'توست أسمر',
    'Sauteed Vegetables': 'خضار سوتيه',
    'Side Green Salad': 'سلطة خضراء'
  };

  function getFreeMealCarbChoices() {
    const rawCarbs = MENU_ITEMS.filter(c =>
      c.categoryId === 'carbs' &&
      c.isAvailable !== false &&
      c.id !== 'menu_250' &&
      c.id !== 'menu_251'
    );
    const whiteRice = rawCarbs.find(c => c.id === 'menu_248' || c.name === 'White Rice');
    const others = rawCarbs.filter(c => c !== whiteRice);
    const ordered = whiteRice ? [whiteRice, ...others] : others;

    const list = ordered.map(c => {
      const arHint = CARB_ARABIC_HINTS[c.name] ? ` (${CARB_ARABIC_HINTS[c.name]})` : '';
      return `${c.name}${arHint}`;
    });
    if (list.length === 0) {
      list.push('White Rice (أرز أبيض)', 'Freekeh (فريكة)', 'Grilled Potato (بطاطا مشوية)', 'Mashed Potatoes (بطاطا مهروسة)');
    }
    list.push('بدون كارب');
    return list;
  }

  function getDefaultCarbLabel() {
    const choices = getFreeMealCarbChoices();
    return choices[0] || 'White Rice (أرز أبيض)';
  }

  // Amman Delivery Areas & Subscription Plans (from shared pricing-config.js)
  const ammanAreas = PRICING.ammanAreas || [];
  const plansData = PRICING.plansData || {};
  const getDeliveryFeeInfo = PRICING.getDeliveryFeeInfo || ((orderType) => (
    orderType === 'pickup'
      ? { fee: 0, isConfirmed: true, label: 'مجاناً (استلام من الفرع)' }
      : { fee: 0, isConfirmed: false, label: 'تُضاف حسب الموقع عند التأكيد' }
  ));

  // Sample meals for subscription picker
  const subMealsList = [
    { id: 'm1', name: 'دجاج مشوي بالأعشاب', type: 'chicken', cal: 420, protein: 36, desc: 'صدر دجاج مشوي مع كينوا وخضار مشوية سوتيه' },
    { id: 'm2', name: 'دجاج ترياكي صحي', type: 'chicken', cal: 430, protein: 35, desc: 'صلصة ترياكي دايت، سمسم، بروكلي وأرز أسمر' },
    { id: 'm3', name: 'دجاج بصلصة الفطر الصحية', type: 'chicken', cal: 440, protein: 38, desc: 'صوص فطر طازج خفيف مع بارميزان خفيفة الدسم' },
    { id: 'm4', name: 'دجاج مسالا هندي صحي', type: 'chicken', cal: 410, protein: 35, desc: 'بهارات مسالا مع كوسا وجزر وفلفل حلو' },
    { id: 'm5', name: 'دجاج كاري خضار', type: 'chicken', cal: 425, protein: 36, desc: 'صوص كاري صحي مع بطاطا وجزر وفليفلة ملونة' },
    { id: 'm6', name: 'دجاج مكسيكي حار', type: 'chicken', cal: 415, protein: 36, desc: 'صلصة مكسيكية مع هالبينو وذرة وفاصوليا حمراء' },
    { id: 'm7', name: 'ستيك لحم بقر مشوي', type: 'beef', cal: 460, protein: 38, desc: 'لحم بقري صافي مع كوسا وجزر وبروكلي' },
    { id: 'm8', name: 'كفتة لحم مشوية', type: 'beef', cal: 480, protein: 34, desc: 'كفتة مشوية ببهارات شِ هيلثي مع أرز بني' },
    { id: 'm9', name: 'بيف ستروجانوف دايت', type: 'beef', cal: 470, protein: 37, desc: 'صلصة ستروجانوف صحية مع فطر وبصل' },
    { id: 'm10', name: 'سلمون مشوي بالليمون', type: 'fish', cal: 520, protein: 40, desc: 'فيليه سلمون نرويجي مع بطاطا حلوة وبروكلي' },
    { id: 'm11', name: 'جمبري سويت تشيلي', type: 'fish', cal: 380, protein: 32, desc: 'جمبري مشوي مع بروكلي وفلفل ملون صوص خفيف' },
    { id: 'm12', name: 'سلطة كينوا مع حلوم', type: 'salad', cal: 350, protein: 22, desc: 'جرجير، كينوا، حلوم مشوي لايت، أفوكادو ورمان' }
  ];

  // ==========================================
  // Utility Helpers
  // ==========================================
  function formatJD(val) {
    const num = Number(val) || 0;
    return `${num.toFixed(2)} د.أ`;
  }

  function buildAreaOptionsHtml() {
    const groupOrder = ['شفا بدران', 'أبو نصير', 'مناطق عمّان وضواحيها', 'مناطق أخرى'];
    const grouped = new Map();
    ammanAreas.forEach(area => {
      const grp = area.group || 'مناطق عمّان وضواحيها';
      if (!grouped.has(grp)) grouped.set(grp, []);
      grouped.get(grp).push(area);
    });

    const orderedGroups = [
      ...groupOrder.filter(g => grouped.has(g)),
      ...[...grouped.keys()].filter(g => !groupOrder.includes(g))
    ];

    return orderedGroups.map(groupName => {
      const optionsHtml = grouped.get(groupName).map(area => {
        const displayLabel = area.label || area.name;
        const suffix = typeof area.fee === 'number'
          ? ` — ${area.fee.toFixed(2)} د.أ`
          : '';
        return `<option value="${escapeHtml(area.name)}">${escapeHtml(displayLabel + suffix)}</option>`;
      }).join('');
      return `<optgroup label="${escapeHtml(groupName)}">${optionsHtml}</optgroup>`;
    }).join('');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    let toast = document.getElementById('shi-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'shi-toast';
      toast.className = 'shi-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  /**
   * Shared MEPS session initiator used by both direct orders and subscription checkouts.
   */
  async function startMepsPaymentSession({ payload, pendingSnapshot, errorBannerEl, submitBtn, idleBtnText }) {
    if (errorBannerEl) {
      errorBannerEl.style.display = 'none';
      errorBannerEl.textContent = '';
    }
    try {
      localStorage.setItem(PENDING_MEPS_STORAGE_KEY, JSON.stringify({
        ...pendingSnapshot,
        createPayload: payload,
        createdAt: new Date().toISOString()
      }));
    } catch {
      // ignore storage errors
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'جاري التحويل لبوابة MEPS الآمنة...';
    }

    try {
      const response = await fetch('/api/meps-create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json().catch(() => null);

      if (!response.ok || !data || !data.ok || !data.redirect_url) {
        const errMsg = data?.error || 'تعذر بدء جلسة الدفع الإلكتروني عبر MEPS. يرجى المحاولة مرة أخرى.';
        if (errorBannerEl) {
          errorBannerEl.textContent = errMsg;
          errorBannerEl.style.display = 'block';
        }
        showToast(errMsg);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = idleBtnText;
        }
        return false;
      }

      try {
        localStorage.setItem(PENDING_MEPS_STORAGE_KEY, JSON.stringify({
          ...pendingSnapshot,
          createPayload: payload,
          tranRef: data.tran_ref,
          verifiedAmount: data.amount,
          currency: data.currency || 'JOD',
          createdAt: new Date().toISOString()
        }));
      } catch {
        // ignore storage errors
      }

      window.location.href = data.redirect_url;
      return true;
    } catch {
      const netMsg = 'تعذر الاتصال بخادم الدفع الإلكتروني. تأكد من اتصالك بالإنترنت أو استخدم الدفع عند الاستلام.';
      if (errorBannerEl) {
        errorBannerEl.textContent = netMsg;
        errorBannerEl.style.display = 'block';
      }
      showToast(netMsg);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = idleBtnText;
      }
      return false;
    }
  }

  // ==========================================
  // 1. Sticky Header & Mobile Drawer
  // ==========================================
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 36) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    });
  }

  function getMobileNav() {
    return document.getElementById('mobile-drawer-nav') || document.querySelector('.mobile-nav');
  }

  function openMobileNav() {
    const nav = getMobileNav();
    if (nav) {
      nav.classList.add('open');
      nav.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMobileNav() {
    const nav = getMobileNav();
    if (nav) {
      nav.classList.remove('open');
      nav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.hamburger-btn, #hamburger-menu-btn').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); openMobileNav(); });
  });

  document.querySelectorAll('.mobile-close-btn, #mobile-drawer-close').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); closeMobileNav(); });
  });

  document.querySelectorAll('.mobile-nav').forEach(nav => {
    nav.addEventListener('click', e => { if (e.target === nav) closeMobileNav(); });
  });

  document.querySelectorAll('.mobile-links a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // ==========================================
  // 2. Cart State & Persistence
  // ==========================================
  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      const fallbackCarb = getDefaultCarbLabel();
      return parsed.map(line => {
        const item = itemById[line.itemId];
        const supportsCarb = Boolean(line.supportsCarb || (item && item.supportsCarb));
        return {
          ...line,
          supportsCarb,
          selectedCarb: supportsCarb ? (line.selectedCarb || fallbackCarb) : ''
        };
      });
    } catch {
      return [];
    }
  }

  let cart = loadCart();

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }

  function getCartTotals() {
    let totalQty = 0;
    let subtotal = 0;
    cart.forEach(line => {
      totalQty += line.qty;
      subtotal += line.price * line.qty;
    });
    return { totalQty, subtotal: Math.round(subtotal * 100) / 100 };
  }

  function getCartQtyFor(itemId, sizeCode) {
    const key = `${itemId}__${sizeCode}`;
    const found = cart.find(line => line.cartKey === key);
    return found ? found.qty : 0;
  }

  function addToCart(itemId, sizeCode, qtyToAdd = 1, customNote = '', chosenCarb = null) {
    const item = itemById[itemId];
    if (!item || !item.sizes || !item.sizes.length) return;
    const count = Math.max(1, parseInt(qtyToAdd, 10) || 1);
    const sizeObj = item.sizes.find(s => s.code === sizeCode) || item.sizes[0];
    const cartKey = `${item.id}__${sizeObj.code}`;
    const supportsCarb = Boolean(item.supportsCarb);
    const resolvedCarb = supportsCarb
      ? (chosenCarb !== null && chosenCarb !== undefined ? chosenCarb : getDefaultCarbLabel())
      : '';

    const existing = cart.find(line => line.cartKey === cartKey);
    if (existing) {
      existing.qty += count;
      existing.supportsCarb = supportsCarb;
      if (supportsCarb && chosenCarb !== null && chosenCarb !== undefined) {
        existing.selectedCarb = chosenCarb;
      } else if (supportsCarb && !existing.selectedCarb) {
        existing.selectedCarb = getDefaultCarbLabel();
      }
      if (customNote) {
        existing.note = customNote;
      }
    } else {
      cart.push({
        cartKey,
        itemId: item.id,
        name: item.name,
        categoryAr: item.categoryAr,
        sizeCode: sizeObj.code,
        sizeLabel: sizeObj.label,
        price: sizeObj.price,
        qty: count,
        note: customNote || '',
        supportsCarb,
        selectedCarb: resolvedCarb
      });
    }
    saveCart();
    syncAllCartUI();
    const sizeToast = sizeObj.code !== 'S' ? ` (${sizeObj.label})` : '';
    showToast(`تمت إضافة ${item.name}${sizeToast} للسلة`);
  }

  function updateCartCarb(cartKey, carbValue) {
    const line = cart.find(l => l.cartKey === cartKey);
    if (line) {
      line.selectedCarb = carbValue;
      saveCart();
      syncAllCartUI();
    }
  }

  function updateCartQty(cartKey, delta) {
    const idx = cart.findIndex(line => line.cartKey === cartKey);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    syncAllCartUI();
  }

  function updateCartNote(cartKey, note) {
    const line = cart.find(l => l.cartKey === cartKey);
    if (line) {
      line.note = note;
      saveCart();
    }
  }

  function clearCart() {
    cart = [];
    saveCart();
    syncAllCartUI();
  }

  // ==========================================
  // 3. Inject Global Cart Drawer & Order Checkout Modal
  // ==========================================
  function ensureGlobalOrderingShell() {
    if (!document.getElementById('shi-cart-drawer')) {
      const drawer = document.createElement('div');
      drawer.id = 'shi-cart-drawer';
      drawer.className = 'cart-drawer-overlay';
      drawer.setAttribute('aria-hidden', 'true');
      drawer.innerHTML = `
        <div class="cart-drawer-panel" role="dialog" aria-label="سلة الطلبات">
          <div class="cart-drawer-header">
            <div>
              <h3>سلة طلباتك</h3>
              <p id="drawer-cart-subtitle">اختر وجباتك من منيو شِ هيلثي</p>
            </div>
            <button type="button" class="cart-drawer-close" id="cart-drawer-close-btn" aria-label="إغلاق السلة">✕</button>
          </div>
          <div class="cart-drawer-body" id="drawer-cart-body"></div>
          <div class="cart-upsell-strip" id="drawer-upsell-strip"></div>
          <div class="cart-drawer-footer" id="drawer-cart-footer"></div>
        </div>
      `;
      document.body.appendChild(drawer);

      drawer.addEventListener('click', e => {
        if (e.target === drawer) closeCartDrawer();
      });
      document.getElementById('cart-drawer-close-btn').addEventListener('click', closeCartDrawer);
    }

    if (!document.getElementById('order-checkout-modal')) {
      const areaOptions = buildAreaOptionsHtml();
      const modal = document.createElement('div');
      modal.id = 'order-checkout-modal';
      modal.className = 'modal-overlay';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="checkout-modal-card">
          <div class="modal-header">
            <h3 id="ord-modal-title">إتمام الطلب المباشر</h3>
            <button type="button" class="modal-close-btn" id="ord-modal-close-btn" aria-label="إغلاق">✕</button>
          </div>

          <div class="modal-body">
            <!-- Step 1: Details & Location -->
            <div class="checkout-step-panel active" id="ord-step-form">
              <div class="order-type-switch" role="group" aria-label="نوع الطلب">
                <button type="button" class="order-type-btn active" data-order-type="delivery">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                  توصيل لموقعك
                </button>
                <button type="button" class="order-type-btn" data-order-type="pickup">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                  استلام من الفرع (شفا بدران)
                </button>
              </div>

              <div class="lead-form-grid" style="margin-top: 0;">
                <div>
                  <label for="ord-name" class="form-label">الاسم الكامل *</label>
                  <input type="text" id="ord-name" class="form-input" placeholder="مثال: أحمد العلي" required>
                </div>
                <div>
                  <label for="ord-phone" class="form-label">رقم الهاتف (للتواصل والتوصيل) *</label>
                  <input type="tel" id="ord-phone" class="form-input" placeholder="07XXXXXXXX" dir="ltr" required>
                </div>
              </div>

              <div id="ord-delivery-fields" style="margin-top: 16px;">
                <div class="lead-form-grid" style="margin-top: 0;">
                  <div class="form-group-full">
                    <label for="ord-area" class="form-label">المنطقة في عمّان *</label>
                    <select id="ord-area" class="form-select">
                      <option value="">-- اختر منطقتك --</option>
                      ${areaOptions}
                    </select>
                  </div>
                  <div class="form-group-full">
                    <label for="ord-address" class="form-label">العنوان بالتفصيل *</label>
                    <input type="text" id="ord-address" class="form-input" placeholder="اسم الشارع، رقم البناية، الطابق، رقم الشقة، أقرب معلم">
                  </div>
                </div>
              </div>

              <div id="ord-pickup-info" class="delivery-location-card" style="display: none; margin-top: 14px;">
                <div class="location-icon-box">📍</div>
                <div class="location-info">
                  <h4>الاستلام المباشر من فرع شِ هيلثي</h4>
                  <p>شفا بدران، شارع العرب، عمّان • بدون رسوم توصيل</p>
                </div>
              </div>

              <div class="lead-form-grid" style="margin-top: 16px;">
                <div class="form-group-full">
                  <label for="ord-payment" class="form-label">طريقة الدفع</label>
                  <select id="ord-payment" class="form-select">
                    <option value="الدفع عند الاستلام (كاش)">الدفع عند الاستلام (كاش)</option>
                    <option value="كليك أو محفظة إلكترونية (CliQ / ZainCash)">كليك أو محفظة إلكترونية (CliQ / ZainCash)</option>
                    <option value="البطاقة الائتمانية (Visa / Mastercard)">الدفع الإلكتروني بالبطاقة — MEPS (Visa / Mastercard)</option>
                  </select>
                </div>
                <div class="form-group-full" id="ord-meps-panel" style="display: none;">
                  <div class="meps-card-panel">
                    <div class="meps-badge-row">
                      <strong style="color: var(--primary-dark); font-size: 0.94rem;">الدفع الإلكتروني الآمن عبر MEPS Jordan</strong>
                      <span class="meps-badge-pill">Visa / Mastercard</span>
                    </div>
                    <p style="font-size: 0.83rem; color: var(--text-muted); margin-bottom: 10px;">
                      سيتم تحويلك إلى صفحة الدفع المشفرة التابعة لبوابة MEPS ثم إرجاعك تلقائياً لتأكيد الطلب.
                    </p>
                    <label for="ord-email" class="form-label">البريد الإلكتروني لإيصال الدفع *</label>
                    <input type="email" id="ord-email" class="form-input" placeholder="name@example.com" dir="ltr">
                  </div>
                </div>
                <div class="form-group-full">
                  <label for="ord-notes" class="form-label">ملاحظات على الطلب / الحساسية أو طريقة التحضير</label>
                  <textarea id="ord-notes" class="form-textarea" rows="2" placeholder="مثال: الصوص على جنب، بدون بصل، حساسية من المكسرات، رن الجرس عند الوصول..."></textarea>
                </div>
              </div>

              <label class="cutlery-toggle-row">
                <span>
                  <strong style="display: block; font-size: 0.92rem; color: var(--primary-dark);">إضافة أدوات طعام ومناديل (ملعقة وشوكة)</strong>
                  <span style="font-size: 0.8rem; color: var(--text-muted);">ضع علامة إذا كنت بحاجة لأدوات طعام مع الطلب</span>
                </span>
                <input type="checkbox" id="ord-cutlery" checked>
              </label>

              <div class="checkout-invoice-preview" id="ord-checkout-preview"></div>
              <div class="meps-error-banner" id="ord-meps-error" style="display: none;"></div>
            </div>

            <!-- Step 2: Confirmation Receipt -->
            <div class="checkout-step-panel" id="ord-step-confirm">
              <div class="order-success-box">
                <div class="success-icon-animated">✓</div>
                <h3 style="font-size: 1.5rem; color: var(--primary-dark); margin-bottom: 6px;">تم تجهيز فاتورة طلبك بنجاح!</h3>
                <p style="font-size: 0.98rem; color: var(--text-muted);">
                  راجع التفاصيل أدناه، واضغط على زر واتساب لإرسال الطلب مباشرة لمطبخ <strong>شِ هيلثي</strong> وتأكيده فوراً.
                </p>
                <div class="order-summary-card" id="ord-final-receipt"></div>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                  <a href="#" id="ord-whatsapp-send-btn" target="_blank" rel="noopener" class="btn btn-lime btn-lg" style="width: 100%;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.04 20.16C10.61 20.16 9.22 19.78 8.01 19.07L7.72 18.9L4.62 19.71L5.45 16.69L5.26 16.38C4.47 15.13 4.05 13.54 4.05 11.91C4.05 7.37 7.75 3.67 12.05 3.67ZM8.84 7.33C8.65 7.33 8.35 7.4 8.1 7.67C7.85 7.94 7.15 8.6 7.15 9.94C7.15 11.28 8.13 12.57 8.27 12.75C8.41 12.94 10.19 15.69 12.92 16.86C15.18 17.84 15.65 17.64 16.14 17.6C16.64 17.55 17.75 16.94 17.98 16.3C18.21 15.65 18.21 15.1 18.14 14.98C18.07 14.87 17.88 14.8 17.6 14.66C17.32 14.52 15.96 13.85 15.71 13.76C15.45 13.67 15.27 13.62 15.08 13.9C14.9 14.18 14.38 14.8 14.22 14.98C14.06 15.17 13.9 15.19 13.62 15.05C13.35 14.91 12.45 14.61 11.39 13.67C10.57 12.94 10.01 12.03 9.87 11.79C9.73 11.54 9.85 11.41 9.99 11.27C10.12 11.14 10.27 10.94 10.41 10.78C10.55 10.62 10.6 10.5 10.69 10.32C10.78 10.13 10.74 9.97 10.67 9.83C10.6 9.69 10.05 8.34 9.82 7.78C9.6 7.24 9.37 7.31 9.2 7.31L8.84 7.33Z"/></svg>
                    إرسال الطلب الآن عبر واتساب (0770071023)
                  </a>
                  <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <button type="button" class="btn btn-secondary" id="ord-copy-receipt-btn" style="flex: 1;">
                      نسخ تفاصيل الطلب
                    </button>
                    <button type="button" class="btn btn-secondary" id="ord-done-close-btn" style="flex: 1;">
                      إغلاق والعودة للمنيو
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="modal-footer" id="ord-modal-footer">
            <button type="button" class="btn btn-secondary btn-sm" id="ord-back-to-cart-btn">
              → تعديل السلة
            </button>
            <button type="button" class="btn btn-lime" id="ord-submit-btn">
              تأكيد الطلب وعرض الفاتورة ←
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      bindOrderCheckoutEvents();
    }
  }

  let currentOrderType = 'delivery';
  let lastReceiptText = '';

  function openCartDrawer() {
    ensureGlobalOrderingShell();
    renderCartDrawer();
    const drawer = document.getElementById('shi-cart-drawer');
    if (drawer) {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('shi-cart-drawer');
    if (drawer) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  function openOrderCheckoutModal() {
    if (cart.length === 0) {
      showToast('سلتك فارغة! أضف وجبة واحدة على الأقل لإتمام الطلب.');
      openCartDrawer();
      return;
    }
    ensureGlobalOrderingShell();
    closeCartDrawer();
    document.getElementById('ord-step-form').classList.add('active');
    document.getElementById('ord-step-confirm').classList.remove('active');
    document.getElementById('ord-modal-footer').style.display = 'flex';
    document.getElementById('ord-modal-title').textContent = 'إتمام الطلب المباشر';
    renderCheckoutPreview();

    const modal = document.getElementById('order-checkout-modal');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeOrderCheckoutModal() {
    const modal = document.getElementById('order-checkout-modal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function renderCheckoutPreview() {
    const preview = document.getElementById('ord-checkout-preview');
    if (!preview) return;
    const { totalQty, subtotal } = getCartTotals();
    const selectedArea = (document.getElementById('ord-area') || {}).value || '';
    const deliveryInfo = getDeliveryFeeInfo(currentOrderType, selectedArea, 'order');
    const totalWithDelivery = Math.round((subtotal + deliveryInfo.fee) * 1000) / 1000;

    const rows = cart.map(line => `
      <div class="invoice-mini-row">
        <span>
          ${formatLineLabelHtml(line)}
          <small style="color: var(--text-muted);">× ${line.qty}</small>
          ${line.note ? `<br><small style="color: var(--fresh-green);">ملاحظة: ${escapeHtml(line.note)}</small>` : ''}
        </span>
        <strong class="num-tabular">${formatJD(line.price * line.qty)}</strong>
      </div>
    `).join('');

    const deliveryText = deliveryInfo.isConfirmed
      ? `<span style="color: var(--fresh-green); font-weight: 800;">${escapeHtml(deliveryInfo.label)}</span>`
      : `<span style="color: #8A5A00; font-weight: 700;">${escapeHtml(deliveryInfo.label)}</span>`;

    preview.innerHTML = `
      <h4>ملخص الفاتورة (${totalQty} ${totalQty === 1 ? 'وجبة' : 'وجبات'})</h4>
      <div class="invoice-mini-items">${rows}</div>
      <div class="summary-row">
        <span>مجموع الوجبات:</span>
        <strong class="num-tabular">${formatJD(subtotal)}</strong>
      </div>
      <div class="summary-row">
        <span>رسوم التوصيل:</span>
        <span>${deliveryText}</span>
      </div>
      <div class="summary-row total">
        <span>${deliveryInfo.isConfirmed && deliveryInfo.fee > 0 ? 'المجموع شامل التوصيل:' : 'المبلغ الظاهر للوجبات:'}</span>
        <span>${formatJD(totalWithDelivery)}</span>
      </div>
    `;
  }

  function bindOrderCheckoutEvents() {
    const modal = document.getElementById('order-checkout-modal');
    const paymentSelect = document.getElementById('ord-payment');
    const mepsPanel = document.getElementById('ord-meps-panel');
    const mepsError = document.getElementById('ord-meps-error');
    const ordSubmitBtn = document.getElementById('ord-submit-btn');
    const areaSelect = document.getElementById('ord-area');

    function syncOrderPaymentUI() {
      const isCard = paymentSelect && paymentSelect.value === CARD_PAYMENT_VALUE;
      if (mepsPanel) mepsPanel.style.display = isCard ? 'block' : 'none';
      if (mepsError) {
        mepsError.style.display = 'none';
        mepsError.textContent = '';
      }
      if (ordSubmitBtn) {
        ordSubmitBtn.disabled = false;
        ordSubmitBtn.textContent = isCard ? 'المتابعة للدفع عبر MEPS ←' : 'تأكيد الطلب وعرض الفاتورة ←';
      }
    }

    if (paymentSelect) {
      paymentSelect.addEventListener('change', syncOrderPaymentUI);
      syncOrderPaymentUI();
    }
    if (areaSelect) {
      areaSelect.addEventListener('change', renderCheckoutPreview);
    }

    document.getElementById('ord-modal-close-btn').addEventListener('click', closeOrderCheckoutModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeOrderCheckoutModal(); });

    document.getElementById('ord-back-to-cart-btn').addEventListener('click', () => {
      closeOrderCheckoutModal();
      openCartDrawer();
    });

    // Order Type toggle (Delivery vs Pickup)
    modal.querySelectorAll('.order-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modal.querySelectorAll('.order-type-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentOrderType = btn.getAttribute('data-order-type');
        document.getElementById('ord-delivery-fields').style.display = currentOrderType === 'delivery' ? 'block' : 'none';
        document.getElementById('ord-pickup-info').style.display = currentOrderType === 'pickup' ? 'flex' : 'none';
        renderCheckoutPreview();
      });
    });

    // Submit & Show Final Receipt or Redirect to MEPS
    ordSubmitBtn.addEventListener('click', async () => {
      const name = document.getElementById('ord-name').value.trim();
      const phone = document.getElementById('ord-phone').value.trim();
      const area = document.getElementById('ord-area').value;
      const address = document.getElementById('ord-address').value.trim();
      const payment = document.getElementById('ord-payment').value;
      const email = (document.getElementById('ord-email') || {}).value?.trim() || '';
      const notes = document.getElementById('ord-notes').value.trim();
      const needCutlery = document.getElementById('ord-cutlery').checked;

      if (!name || !phone) {
        showToast('يرجى إدخال الاسم الكامل ورقم الهاتف.');
        return;
      }

      if (currentOrderType === 'delivery' && (!area || !address)) {
        showToast('يرجى اختيار المنطقة وكتابة العنوان بالتفصيل للتوصيل.');
        return;
      }

      const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      const { totalQty, subtotal } = getCartTotals();
      const deliveryInfo = getDeliveryFeeInfo(currentOrderType, area, 'order');
      const totalAmount = Math.round((subtotal + deliveryInfo.fee) * 1000) / 1000;
      const snapshot = cart.map(l => ({ ...l }));
      const locationText = currentOrderType === 'pickup'
        ? 'استلام من الفرع (شفا بدران، شارع العرب)'
        : `${area} — ${address}`;

      if (payment === CARD_PAYMENT_VALUE) {
        if (!CARD_EMAIL_REGEX.test(email)) {
          showToast('يرجى إدخال بريد إلكتروني صحيح لإيصال الدفع عبر MEPS.');
          document.getElementById('ord-email')?.focus();
          return;
        }

        const createPayload = {
          flow: 'order',
          orderId,
          orderType: currentOrderType,
          area,
          items: snapshot.map(line => ({
            itemId: line.itemId,
            sizeCode: line.sizeCode,
            qty: line.qty
          })),
          customer: { name, phone, email, area, address }
        };

        await startMepsPaymentSession({
          payload: createPayload,
          pendingSnapshot: {
            flow: 'order',
            orderId,
            orderType: currentOrderType,
            customer: { name, phone, email, area, address, locationText },
            needCutlery,
            notes,
            items: snapshot,
            totalQty,
            subtotal,
            deliveryFee: deliveryInfo.fee,
            deliveryLabel: deliveryInfo.label,
            deliveryConfirmed: deliveryInfo.isConfirmed,
            total: totalAmount,
            returnPage: window.location.href
          },
          errorBannerEl: mepsError,
          submitBtn: ordSubmitBtn,
          idleBtnText: 'المتابعة للدفع عبر MEPS ←'
        });
        return;
      }

      const itemsSummaryHtml = snapshot.map(line => `
        <div class="summary-row">
          <span>
            ${formatLineLabelHtml(line)} × ${line.qty}
            ${line.note ? `<br><small style="color: var(--fresh-green);">ملاحظة: ${escapeHtml(line.note)}</small>` : ''}
          </span>
          <strong class="num-tabular">${formatJD(line.price * line.qty)}</strong>
        </div>
      `).join('');

      document.getElementById('ord-final-receipt').innerHTML = `
        <div class="summary-row"><span>رقم الطلب:</span><strong>#${orderId}</strong></div>
        <div class="summary-row"><span>نوع الطلب:</span><strong>${currentOrderType === 'pickup' ? 'استلام من الفرع' : 'توصيل'}</strong></div>
        <div class="summary-row"><span>العميل:</span><span>${escapeHtml(name)}</span></div>
        <div class="summary-row"><span>الهاتف:</span><span dir="ltr">${escapeHtml(phone)}</span></div>
        <div class="summary-row"><span>الموقع:</span><span>${escapeHtml(locationText)}</span></div>
        <div class="summary-row"><span>أدوات الطعام:</span><span>${needCutlery ? 'نعم (مع أدوات طعام ومناديل)' : 'لا، بدون أدوات طعام'}</span></div>
        <div class="summary-row"><span>طريقة الدفع:</span><span>${escapeHtml(payment)}</span></div>
        ${notes ? `<div class="summary-row"><span>ملاحظات الطلب:</span><span>${escapeHtml(notes)}</span></div>` : ''}
        <div style="margin-top: 10px; padding-top: 8px; border-top: 2px solid var(--border-light);">
          <div style="font-weight: 800; color: var(--primary-dark); margin-bottom: 6px;">الأصناف المطلوبة (${totalQty}):</div>
          ${itemsSummaryHtml}
        </div>
        <div class="summary-row"><span>رسوم التوصيل:</span><span>${escapeHtml(deliveryInfo.label)}</span></div>
        <div class="summary-row total"><span>${deliveryInfo.isConfirmed && deliveryInfo.fee > 0 ? 'المجموع شامل التوصيل:' : 'المجموع للوجبات:'}</span><span>${formatJD(totalAmount)}</span></div>
      `;

      // Format WhatsApp & Copy text (includes full name + category type + included carb)
      const itemsTextLines = snapshot.map(line => {
        const carbPart = line.selectedCarb ? ` [كارب: ${line.selectedCarb}]` : '';
        return `• ${line.name} (${line.categoryAr || ''})${formatSizeSuffix(line)}${carbPart} × ${line.qty} = ${(line.price * line.qty).toFixed(2)} د.أ` +
          (line.note ? ` (ملاحظة: ${line.note})` : '');
      }).join('\n');

      lastReceiptText =
        `مرحباً مطبخ شِ هيلثي، طلب جديد من الموقع (#${orderId}):\n` +
        `----------------------------\n` +
        `الاسم: ${name}\n` +
        `الهاتف: ${phone}\n` +
        `نوع الطلب: ${currentOrderType === 'pickup' ? 'استلام من الفرع' : 'توصيل'}\n` +
        `الموقع: ${locationText}\n` +
        `أدوات الطعام: ${needCutlery ? 'نعم' : 'لا'}\n` +
        `طريقة الدفع: ${payment}\n` +
        (notes ? `ملاحظات على الطلب: ${notes}\n` : '') +
        `----------------------------\n` +
        `الأصناف (${totalQty}):\n${itemsTextLines}\n` +
        `----------------------------\n` +
        `مجموع الوجبات: ${subtotal.toFixed(2)} د.أ\n` +
        `التوصيل: ${deliveryInfo.label}` +
        (deliveryInfo.isConfirmed && deliveryInfo.fee > 0 ? `\nالإجمالي: ${totalAmount.toFixed(2)} د.أ` : '');

      // Save direct order to Firebase Admin dashboard in the background
      if (window.SHI_FIREBASE && typeof window.SHI_FIREBASE.saveWebsiteOrder === 'function') {
        window.SHI_FIREBASE.saveWebsiteOrder({
          orderNumber: orderId,
          customerName: name,
          customerPhone: phone,
          deliveryArea: currentOrderType === 'pickup' ? 'استلام من الفرع' : area,
          deliveryAddress: locationText,
          customerNotes: notes + (needCutlery ? ' [مع أدوات طعام]' : ' [بدون أدوات طعام]'),
          paymentMethod: payment,
          paymentStatus: 'pending',
          subtotalAmount: subtotal,
          deliveryFee: deliveryInfo.fee,
          totalAmount,
          items: snapshot
        });
      }

      document.getElementById('ord-whatsapp-send-btn').href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lastReceiptText)}`;

      document.getElementById('ord-step-form').classList.remove('active');
      document.getElementById('ord-step-confirm').classList.add('active');
      document.getElementById('ord-modal-footer').style.display = 'none';
      document.getElementById('ord-modal-title').textContent = `تأكيد الطلب #${orderId}`;

      clearCart();
    });

    document.getElementById('ord-copy-receipt-btn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(lastReceiptText);
        showToast('تم نسخ تفاصيل الفاتورة!');
      } catch {
        showToast('يمكنك إرسال الفاتورة مباشرة عبر زر واتساب.');
      }
    });

    document.getElementById('ord-done-close-btn').addEventListener('click', closeOrderCheckoutModal);
  }

  // ==========================================
  // 4. Render Cart UI (Drawer + Inline Sidebar + Nav Badges)
  // ==========================================
  function renderCartLinesHtml() {
    if (cart.length === 0) {
      return `
        <div class="cart-empty-box">
          <div class="cart-empty-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          </div>
          <h4 style="margin-bottom: 6px;">سلة الطلبات فارغة</h4>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 16px;">اختر وجبتك المفضلة وأضفها للسلة لبدء الطلب.</p>
          <a href="meals.html" class="btn btn-primary btn-sm">تصفح المنيو الكامل</a>
        </div>
      `;
    }

    const carbChoices = getFreeMealCarbChoices();

    return cart.map(line => {
      const supportsCarb = Boolean(line.supportsCarb || itemById[line.itemId]?.supportsCarb);
      const activeCarb = line.selectedCarb || carbChoices[0];
      const carbOptions = carbChoices.includes(activeCarb) ? carbChoices : [activeCarb, ...carbChoices];
      const carbPickerHtml = supportsCarb
        ? `<div class="cart-carb-picker-row">
            <label class="cart-carb-label">الكارب (شامل الوجبة):</label>
            <select class="cart-carb-select" data-carb-key="${escapeHtml(line.cartKey)}">
              ${carbOptions.map(c => `<option value="${escapeHtml(c)}" ${c === activeCarb ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
            </select>
          </div>`
        : '';

      return `
        <div class="cart-line-item" data-cart-key="${escapeHtml(line.cartKey)}">
          <div class="cart-line-top">
            <div>
              <div class="cart-line-title">${escapeHtml(line.name)}</div>
              <span class="cart-line-size">${escapeHtml(line.categoryAr || '')}${line.sizeCode !== 'S' ? ` • ${escapeHtml(line.sizeLabel)}` : ''} • ${formatJD(line.price)}</span>
            </div>
            <button type="button" class="cart-line-remove" data-remove-key="${escapeHtml(line.cartKey)}">حذف</button>
          </div>
          ${carbPickerHtml}
          <div class="cart-line-controls">
            <div class="inline-qty-stepper">
              <button type="button" class="inline-qty-btn cart-qty-minus" data-key="${escapeHtml(line.cartKey)}">−</button>
              <span class="inline-qty-val">${line.qty}</span>
              <button type="button" class="inline-qty-btn cart-qty-plus" data-key="${escapeHtml(line.cartKey)}">+</button>
            </div>
            <span class="cart-line-price">${formatJD(line.price * line.qty)}</span>
          </div>
          <input type="text" class="cart-item-note-input" data-note-key="${escapeHtml(line.cartKey)}"
            value="${escapeHtml(line.note)}"
            placeholder="ملاحظة للصنف (مثال: بدون بصل، الصوص على جنب...)">
        </div>
      `;
    }).join('');
  }

  function bindCartLineEvents(container) {
    if (!container) return;
    container.querySelectorAll('.cart-qty-plus').forEach(btn => {
      btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-key'), 1));
    });
    container.querySelectorAll('.cart-qty-minus').forEach(btn => {
      btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-key'), -1));
    });
    container.querySelectorAll('[data-remove-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-remove-key');
        cart = cart.filter(l => l.cartKey !== key);
        saveCart();
        syncAllCartUI();
      });
    });
    container.querySelectorAll('.cart-carb-select').forEach(sel => {
      sel.addEventListener('change', () => {
        updateCartCarb(sel.getAttribute('data-carb-key'), sel.value);
      });
    });
    container.querySelectorAll('[data-note-key]').forEach(input => {
      input.addEventListener('input', () => {
        updateCartNote(input.getAttribute('data-note-key'), input.value);
      });
    });
  }

  function renderCartDrawer() {
    const body = document.getElementById('drawer-cart-body');
    const upsell = document.getElementById('drawer-upsell-strip');
    const footer = document.getElementById('drawer-cart-footer');
    const subtitle = document.getElementById('drawer-cart-subtitle');
    if (!body || !footer) return;

    const { totalQty, subtotal } = getCartTotals();
    if (subtitle) {
      subtitle.textContent = totalQty > 0 ? `${totalQty} وجبات في السلة` : 'أضف وجباتك المفضلة للطلب';
    }

    body.innerHTML = renderCartLinesHtml();
    bindCartLineEvents(body);

    if (upsell) {
      upsell.style.display = 'none';
      upsell.innerHTML = '';
    }

    if (cart.length === 0) {
      footer.innerHTML = '';
      return;
    }

    footer.innerHTML = `
      <div class="cart-summary-line">
        <span>عدد القطع:</span>
        <strong>${totalQty}</strong>
      </div>
      <div class="cart-summary-total">
        <span>مجموع الوجبات:</span>
        <span>${formatJD(subtotal)}</span>
      </div>
      <div class="delivery-fee-callout">
        * رسوم التوصيل تُحسب تلقائياً حسب منطقتك في عمّان (بدءاً من 0.75 د.أ)، أو مجاناً عند الاستلام من الفرع.
      </div>
      <div style="display: flex; gap: 10px;">
        <button type="button" class="btn btn-lime" id="drawer-checkout-btn" style="flex: 1;">
          إتمام الطلب وتحديد الموقع ←
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="drawer-clear-btn" title="إفراغ السلة">
          تفريغ
        </button>
      </div>
    `;

    document.getElementById('drawer-checkout-btn').addEventListener('click', openOrderCheckoutModal);
    document.getElementById('drawer-clear-btn').addEventListener('click', () => {
      clearCart();
      showToast('تم تفريغ السلة');
    });
  }

  function renderInlineSidebarCart() {
    const sidebar = document.getElementById('inline-cart-sidebar');
    if (!sidebar) return;

    const { totalQty, subtotal } = getCartTotals();
    const countEl = sidebar.querySelector('#sidebar-cart-count');
    const bodyEl = sidebar.querySelector('#sidebar-cart-body');
    const footerEl = sidebar.querySelector('#sidebar-cart-footer');

    if (countEl) countEl.textContent = `${totalQty} أصناف`;
    if (bodyEl) {
      bodyEl.innerHTML = renderCartLinesHtml();
      bindCartLineEvents(bodyEl);
    }
    if (footerEl) {
      if (cart.length === 0) {
        footerEl.innerHTML = `
          <div style="font-size: 0.85rem; color: var(--text-muted); text-align: center;">
            اختر حجم الوجبة واضغط على «+ أضف» لتجهيز طلبك.
          </div>
        `;
      } else {
        footerEl.innerHTML = `
          <div class="cart-summary-total" style="margin-bottom: 8px;">
            <span>مجموع الوجبات:</span>
            <span>${formatJD(subtotal)}</span>
          </div>
          <div class="delivery-fee-callout" style="margin-bottom: 10px;">
            تُحسب رسوم التوصيل حسب منطقتك عند إتمام الطلب (بدءاً من 0.75 د.أ).
          </div>
          <button type="button" class="btn btn-lime" id="sidebar-checkout-btn" style="width: 100%;">
            إتمام الطلب الآن ←
          </button>
        `;
        document.getElementById('sidebar-checkout-btn').addEventListener('click', openOrderCheckoutModal);
      }
    }
  }

  function syncNavCartBadges() {
    const { totalQty, subtotal } = getCartTotals();

    document.querySelectorAll('.js-cart-count').forEach(el => {
      el.textContent = totalQty;
    });
    document.querySelectorAll('.js-cart-subtotal').forEach(el => {
      el.textContent = totalQty > 0 ? formatJD(subtotal) : 'السلة';
    });
    document.querySelectorAll('.nav-cart-btn, .mobile-cart-trigger').forEach(btn => {
      btn.classList.toggle('has-items', totalQty > 0);
    });

    const stickyCartBtn = document.getElementById('mobile-sticky-cart-btn');
    if (stickyCartBtn) {
      stickyCartBtn.innerHTML = totalQty > 0
        ? `السلة (${totalQty}) • ${formatJD(subtotal)}`
        : `اطلب من المنيو`;
    }
  }

  function syncVisibleMenuCards() {
    document.querySelectorAll('.menu-item-card[data-item-id]').forEach(card => {
      const itemId = card.getAttribute('data-item-id');
      const item = itemById[itemId];
      if (!item) return;

      const sizeCode = selectedSizeByItem[itemId] || item.sizes[0].code;
      const sizeObj = item.sizes.find(s => s.code === sizeCode) || item.sizes[0];
      const qty = getCartQtyFor(itemId, sizeObj.code);

      // Update size pill selection
      card.querySelectorAll('.size-option-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.getAttribute('data-size') === sizeObj.code);
      });

      // Update price readout
      const priceEl = card.querySelector('.menu-active-price');
      if (priceEl) {
        priceEl.innerHTML = `${sizeObj.price.toFixed(2)} <span>د.أ</span>`;
      }

      // Update add button / qty stepper
      const actionSlot = card.querySelector('.menu-action-slot');
      card.classList.toggle('in-cart', qty > 0);
      if (actionSlot) {
        if (qty > 0) {
          actionSlot.innerHTML = `
            <div class="inline-qty-stepper">
              <button type="button" class="inline-qty-btn js-card-minus" data-id="${itemId}" data-size="${sizeObj.code}">−</button>
              <span class="inline-qty-val">${qty}</span>
              <button type="button" class="inline-qty-btn js-card-plus" data-id="${itemId}" data-size="${sizeObj.code}">+</button>
            </div>
          `;
        } else {
          actionSlot.innerHTML = `
            <button type="button" class="add-to-cart-btn js-card-add" data-id="${itemId}" data-size="${sizeObj.code}">
              + أضف للطلب
            </button>
          `;
        }
      }
    });
  }

  function syncAllCartUI() {
    syncNavCartBadges();
    renderInlineSidebarCart();
    renderCartDrawer();
    syncVisibleMenuCards();
  }

  // Bind all cart trigger buttons across headers/bars
  document.querySelectorAll('.js-open-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      openCartDrawer();
    });
  });

  // ==========================================
  // 5. Menu Card Builder, Meal Popup Modal & Event Delegation
  // ==========================================
  let activeMealModalItemId = null;
  let mealModalSizeCode = 'S';
  let mealModalQty = 1;
  let mealModalCarbValue = '';

  function createMenuItemCardHtml(item, showCategoryTag = false) {
    const activeSizeCode = selectedSizeByItem[item.id] || item.sizes[0].code;
    const activeSize = item.sizes.find(s => s.code === activeSizeCode) || item.sizes[0];
    const qty = getCartQtyFor(item.id, activeSize.code);
    const hasMultipleSizes = item.sizes.length > 1;

    const sizePillsHtml = hasMultipleSizes
      ? `<div class="menu-size-pills" style="margin-top: 8px;">
          ${item.sizes.map(s => `
            <button type="button" class="size-option-btn ${s.code === activeSize.code ? 'selected' : ''}" data-item="${item.id}" data-size="${s.code}">
              <span>${escapeHtml(s.label)}</span>
              <span class="size-option-price">${s.price.toFixed(2)} د.أ</span>
            </button>
          `).join('')}
        </div>`
      : '';

    const actionHtml = qty > 0
      ? `<div class="inline-qty-stepper">
           <button type="button" class="inline-qty-btn js-card-minus" data-id="${item.id}" data-size="${activeSize.code}">−</button>
           <span class="inline-qty-val">${qty}</span>
           <button type="button" class="inline-qty-btn js-card-plus" data-id="${item.id}" data-size="${activeSize.code}">+</button>
         </div>`
      : `<button type="button" class="add-to-cart-btn js-card-add" data-id="${item.id}" data-size="${activeSize.code}">
           + أضف للطلب
         </button>`;

    const kcalBadge = item.macros?.kcal
      ? `<span class="menu-item-kcal-badge">${Math.round(item.macros.kcal)} سعرة</span>`
      : '';

    const mediaHtml = item.img
      ? `<img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" class="menu-item-photo" loading="lazy">`
      : `<div class="menu-item-no-photo"><span>لا توجد صورة</span></div>`;

    return `
      <div class="menu-item-card ${qty > 0 ? 'in-cart' : ''}" data-item-id="${item.id}">
        <button type="button" class="menu-item-media js-open-meal-modal" data-id="${item.id}" aria-label="عرض تفاصيل ${escapeHtml(item.name)}">
          ${mediaHtml}
          ${kcalBadge}
          <span class="menu-item-zoom-hint">عرض التفاصيل</span>
        </button>
        <div class="menu-item-body">
          <div class="menu-item-top">
            <button type="button" class="menu-item-name menu-item-name-btn js-open-meal-modal" data-id="${item.id}">${escapeHtml(item.name)}</button>
            ${showCategoryTag ? `<span class="menu-item-cat-tag">${escapeHtml(item.categoryAr)}</span>` : ''}
          </div>
          ${sizePillsHtml}
        </div>
        <div class="menu-item-actions">
          <div class="menu-active-price">${activeSize.price.toFixed(2)} <span>د.أ</span></div>
          <div class="menu-action-slot">${actionHtml}</div>
        </div>
      </div>
    `;
  }

  function ensureMealDetailModal() {
    let modal = document.getElementById('meal-detail-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'meal-detail-modal';
    modal.className = 'modal-overlay';
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-labelledby', 'meal-modal-title');
    modal.innerHTML = `
      <div class="checkout-modal-card meal-detail-card">
        <div class="meal-modal-hero">
          <img id="meal-modal-img" src="assets/images/variety_chicken.jpg" alt="" class="meal-modal-photo">
          <span id="meal-modal-cat" class="meal-modal-cat-pill"></span>
          <button type="button" class="meal-modal-close-btn" id="meal-modal-close-btn" aria-label="إغلاق تفاصيل الوجبة">✕</button>
        </div>
        <div class="modal-body meal-modal-body">
          <h3 id="meal-modal-title" class="meal-modal-title font-en"></h3>
          <p id="meal-modal-desc" class="meal-modal-desc"></p>
          <div id="meal-modal-macros" class="meal-modal-macros"></div>

          <div class="meal-modal-section" id="meal-modal-sizes-wrap">
            <div class="meal-modal-label">اختر الحجم</div>
            <div id="meal-modal-sizes" class="meal-modal-sizes"></div>
          </div>

          <div class="meal-modal-section" id="meal-modal-carbs-wrap" style="display: none;">
            <div class="meal-modal-label">اختر نوع الكارب المرافق (مجاناً • شامل الوجبة)</div>
            <div id="meal-modal-carbs" class="meal-modal-carbs-grid"></div>
          </div>

          <div class="meal-modal-controls-row">
            <div>
              <div class="meal-modal-label">الكمية</div>
              <div class="inline-qty-stepper meal-modal-stepper">
                <button type="button" class="inline-qty-btn" id="meal-modal-qty-minus">−</button>
                <span class="inline-qty-val" id="meal-modal-qty-val">1</span>
                <button type="button" class="inline-qty-btn" id="meal-modal-qty-plus">+</button>
              </div>
            </div>
            <div style="flex: 1; min-width: 180px;">
              <label for="meal-modal-note" class="meal-modal-label">ملاحظة للوجبة (اختياري)</label>
              <input type="text" id="meal-modal-note" class="form-input meal-modal-note-input" placeholder="مثال: الصوص على جنب، بدون بصل...">
            </div>
          </div>
        </div>
        <div class="modal-footer meal-modal-footer">
          <button type="button" class="btn btn-lime btn-lg" id="meal-modal-add-btn" style="width: 100%;"></button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('meal-modal-close-btn').addEventListener('click', closeMealDetailModal);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeMealDetailModal();
    });

    document.getElementById('meal-modal-qty-minus').addEventListener('click', () => {
      if (mealModalQty > 1) {
        mealModalQty -= 1;
        syncMealModalState();
      }
    });
    document.getElementById('meal-modal-qty-plus').addEventListener('click', () => {
      mealModalQty += 1;
      syncMealModalState();
    });

    document.getElementById('meal-modal-add-btn').addEventListener('click', () => {
      if (!activeMealModalItemId) return;
      const item = itemById[activeMealModalItemId];
      const baseNote = (document.getElementById('meal-modal-note')?.value || '').trim();
      const chosenCarb = item && item.supportsCarb ? (mealModalCarbValue || getDefaultCarbLabel()) : null;

      addToCart(activeMealModalItemId, mealModalSizeCode, mealModalQty, baseNote, chosenCarb);
      closeMealDetailModal();
    });

    return modal;
  }

  function syncMealModalState() {
    const item = itemById[activeMealModalItemId];
    if (!item) return;
    const sizeObj = item.sizes.find(s => s.code === mealModalSizeCode) || item.sizes[0];

    document.getElementById('meal-modal-qty-val').textContent = mealModalQty;
    const addBtn = document.getElementById('meal-modal-add-btn');
    const total = sizeObj.price * mealModalQty;
    addBtn.textContent = `+ أضف إلى السلة • ${formatJD(total)}`;

    const sizesWrap = document.getElementById('meal-modal-sizes-wrap');
    const sizesEl = document.getElementById('meal-modal-sizes');
    if (sizesWrap && sizesEl) {
      if (item.sizes.length > 1) {
        sizesWrap.style.display = 'block';
        sizesEl.innerHTML = item.sizes.map(s => `
          <button type="button" class="size-option-btn js-meal-modal-size ${s.code === sizeObj.code ? 'selected' : ''}" data-size="${s.code}">
            <span>${escapeHtml(s.label)}</span>
            <span class="size-option-price">${s.price.toFixed(2)} د.أ</span>
          </button>
        `).join('');

        sizesEl.querySelectorAll('.js-meal-modal-size').forEach(btn => {
          btn.addEventListener('click', () => {
            mealModalSizeCode = btn.getAttribute('data-size');
            selectedSizeByItem[item.id] = mealModalSizeCode;
            syncVisibleMenuCards();
            syncMealModalState();
          });
        });
      } else {
        sizesWrap.style.display = 'none';
        sizesEl.innerHTML = '';
      }
    }

    const carbsWrap = document.getElementById('meal-modal-carbs-wrap');
    const carbsEl = document.getElementById('meal-modal-carbs');
    if (carbsWrap && carbsEl) {
      const carbChoices = getFreeMealCarbChoices();
      if (item.supportsCarb && carbChoices.length > 0) {
        if (!mealModalCarbValue) mealModalCarbValue = carbChoices[0];
        carbsWrap.style.display = 'block';
        carbsEl.innerHTML = carbChoices.map((label, idx) => `
          <button type="button" class="carb-chip-btn ${mealModalCarbValue === label ? 'selected' : ''}" data-carb-label="${escapeHtml(label)}">
            <span class="font-en">${escapeHtml(label)}</span>
            <strong>${idx === 0 ? 'الافتراضي • شامل الوجبة' : 'مجاناً • شامل الوجبة'}</strong>
          </button>
        `).join('');

        carbsEl.querySelectorAll('.carb-chip-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            mealModalCarbValue = btn.getAttribute('data-carb-label') || carbChoices[0];
            syncMealModalState();
          });
        });
      } else {
        carbsWrap.style.display = 'none';
        carbsEl.innerHTML = '';
      }
    }
  }

  function openMealDetailModal(itemId) {
    const item = itemById[itemId];
    if (!item) return;

    const modal = ensureMealDetailModal();
    activeMealModalItemId = item.id;
    mealModalSizeCode = selectedSizeByItem[item.id] || item.sizes[0].code;
    mealModalQty = 1;
    const existingForModal = cart.find(l => l.cartKey === `${item.id}__${mealModalSizeCode}`);
    mealModalCarbValue = item.supportsCarb
      ? (existingForModal?.selectedCarb || getDefaultCarbLabel())
      : '';

    const imgEl = document.getElementById('meal-modal-img');
    if (item.img) {
      imgEl.src = item.img;
      imgEl.classList.remove('is-empty');
    } else {
      imgEl.src = 'assets/logo.png';
      imgEl.classList.add('is-empty');
    }
    imgEl.alt = item.name;
    document.getElementById('meal-modal-cat').textContent = item.categoryAr;
    document.getElementById('meal-modal-title').textContent = item.name;

    const descEl = document.getElementById('meal-modal-desc');
    if (item.desc) {
      descEl.textContent = item.desc;
      descEl.style.display = 'block';
    } else {
      descEl.textContent = '';
      descEl.style.display = 'none';
    }

    const macrosEl = document.getElementById('meal-modal-macros');
    if (item.macros && (item.macros.kcal != null || item.macros.pro != null)) {
      const m = item.macros;
      macrosEl.innerHTML = `
        ${m.kcal != null ? `<div class="macro-chip"><span>السعرات</span><strong>${m.kcal} kcal</strong></div>` : ''}
        ${m.pro != null ? `<div class="macro-chip"><span>البروتين</span><strong>${m.pro} g</strong></div>` : ''}
        ${m.cho != null ? `<div class="macro-chip"><span>الكارب</span><strong>${m.cho} g</strong></div>` : ''}
        ${m.fat != null ? `<div class="macro-chip"><span>الدهون</span><strong>${m.fat} g</strong></div>` : ''}
      `;
      macrosEl.style.display = 'grid';
    } else {
      macrosEl.innerHTML = '';
      macrosEl.style.display = 'none';
    }

    const existingLine = cart.find(l => l.cartKey === `${item.id}__${mealModalSizeCode}`);
    document.getElementById('meal-modal-note').value = existingLine?.note || '';

    syncMealModalState();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMealDetailModal() {
    const modal = document.getElementById('meal-detail-modal');
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Single event delegation handler for all menu grids
  document.addEventListener('click', e => {
    const sizeBtn = e.target.closest('.size-option-btn:not(.js-meal-modal-size)');
    if (sizeBtn) {
      const itemId = sizeBtn.getAttribute('data-item');
      const sizeCode = sizeBtn.getAttribute('data-size');
      if (itemId && sizeCode) {
        selectedSizeByItem[itemId] = sizeCode;
        syncVisibleMenuCards();
      }
      return;
    }

    const addBtn = e.target.closest('.js-card-add');
    if (addBtn) {
      addToCart(addBtn.getAttribute('data-id'), addBtn.getAttribute('data-size'));
      return;
    }

    const plusBtn = e.target.closest('.js-card-plus');
    if (plusBtn) {
      addToCart(plusBtn.getAttribute('data-id'), plusBtn.getAttribute('data-size'));
      return;
    }

    const minusBtn = e.target.closest('.js-card-minus');
    if (minusBtn) {
      const key = `${minusBtn.getAttribute('data-id')}__${minusBtn.getAttribute('data-size')}`;
      updateCartQty(key, -1);
      return;
    }

    const modalTrigger = e.target.closest('.js-open-meal-modal');
    if (modalTrigger) {
      openMealDetailModal(modalTrigger.getAttribute('data-id'));
      return;
    }

    const cardEl = e.target.closest('.menu-item-card[data-item-id]');
    if (cardEl && !e.target.closest('button, a, input, select, textarea')) {
      openMealDetailModal(cardEl.getAttribute('data-item-id'));
    }
  });

  // ==========================================
  // 6. Homepage Featured Menu Showcase (#featured-menu-section)
  // ==========================================
  const featuredGrid = document.getElementById('featured-menu-grid');
  const featuredPills = document.getElementById('featured-cat-pills');
  const featuredSearch = document.getElementById('home-menu-search');

  let refreshHomeMenuUI = null;
  let refreshFullMenuUI = null;

  if (featuredGrid && featuredPills && MENU_ITEMS.length > 0) {
    const popularIds = [
      'menu_025', 'menu_050', 'menu_056', 'menu_090', 'menu_159', 'menu_171',
      'menu_178', 'menu_184', 'menu_289', 'menu_298', 'menu_305', 'menu_325'
    ];

    function getFeaturedTabs() {
      return [
        { id: 'popular', label: 'الأكثر طلباً', count: popularIds.filter(id => itemById[id]?.isAvailable !== false).length },
        { id: 'chicken-meal', label: 'وجبات الدجاج', count: categoryById['chicken-meal']?.count || 0 },
        { id: 'meat-meal', label: 'وجبات اللحوم', count: categoryById['meat-meal']?.count || 0 },
        { id: 'fish-meal', label: 'السمك والبحري', count: categoryById['fish-meal']?.count || 0 },
        { id: 'chicken-burger', label: 'برجر الدجاج', count: categoryById['chicken-burger']?.count || 0 },
        { id: 'beef-burger', label: 'برجر اللحم', count: categoryById['beef-burger']?.count || 0 },
        { id: 'pizza', label: 'البيتزا الصحية', count: categoryById['pizza']?.count || 0 },
        { id: 'manakeesh', label: 'المناقيش', count: categoryById['manakeesh']?.count || 0 },
        { id: 'salads', label: 'السلطات الطازجة', count: categoryById['salads']?.count || 0 },
        { id: 'carbs', label: 'الكارب والإضافات', count: categoryById['carbs']?.count || 0 },
        { id: 'oats', label: 'الشوفان', count: categoryById['oats']?.count || 0 },
        { id: 'protein-shake', label: 'بروتين شيك', count: categoryById['protein-shake']?.count || 0 }
      ];
    }

    let activeHomeTab = 'popular';
    let homeSearchTerm = '';

    function renderHomePills() {
      featuredPills.innerHTML = getFeaturedTabs().map(tab => `
        <button type="button" class="cat-pill-btn ${tab.id === activeHomeTab ? 'active' : ''}" data-home-tab="${tab.id}">
          <span>${tab.label}</span>
          <span class="cat-pill-count">${tab.count}</span>
        </button>
      `).join('');

      featuredPills.querySelectorAll('[data-home-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeHomeTab = btn.getAttribute('data-home-tab');
          homeSearchTerm = '';
          if (featuredSearch) featuredSearch.value = '';
          renderHomePills();
          renderHomeMenuGrid();
        });
      });
    }

    function renderHomeMenuGrid() {
      let list = [];
      if (homeSearchTerm) {
        const q = homeSearchTerm.toLowerCase();
        list = MENU_ITEMS.filter(item =>
          item.isAvailable !== false &&
          (item.name.toLowerCase().includes(q) || item.categoryAr.toLowerCase().includes(q))
        ).slice(0, 12);
      } else if (activeHomeTab === 'popular') {
        list = popularIds.map(id => itemById[id]).filter(item => item && item.isAvailable !== false);
      } else {
        list = MENU_ITEMS.filter(item => item.isAvailable !== false && item.categoryId === activeHomeTab).slice(0, 12);
      }

      if (list.length === 0) {
        featuredGrid.innerHTML = `
          <div class="menu-empty-state" style="grid-column: 1 / -1;">
            <h4 style="margin-bottom: 6px;">لا توجد نتائج مطابقة لـ "${escapeHtml(homeSearchTerm)}"</h4>
            <p style="font-size: 0.92rem; color: var(--text-muted);">جرب البحث بكلمة أخرى أو استعرض جميع الأقسام في صفحة المنيو الكامل.</p>
          </div>
        `;
        return;
      }

      featuredGrid.innerHTML = list.map(item => createMenuItemCardHtml(item, true)).join('');
    }

    if (featuredSearch) {
      featuredSearch.addEventListener('input', () => {
        homeSearchTerm = featuredSearch.value.trim();
        renderHomeMenuGrid();
      });
    }

    renderHomePills();
    renderHomeMenuGrid();
    refreshHomeMenuUI = () => {
      renderHomePills();
      renderHomeMenuGrid();
    };
  }

  // ==========================================
  // 7. Full Menu Page Controller (meals.html)
  // ==========================================
  const fullMenuContainer = document.getElementById('full-menu-sections-container');
  const fullGroupTabs = document.getElementById('menu-group-tabs');
  const fullCategoryChips = document.getElementById('menu-category-chips');
  const fullSearchInput = document.getElementById('full-menu-search');

  if (fullMenuContainer && MENU_CATEGORIES.length > 0) {
    let activeGroup = 'all';
    let activeCategoryId = 'all';
    let searchTerm = '';

    function renderGroupTabs() {
      if (!fullGroupTabs) return;
      fullGroupTabs.innerHTML = MENU_GROUPS.map(g => `
        <button type="button" class="menu-group-btn ${g.id === activeGroup ? 'active' : ''}" data-group-id="${g.id}">
          ${g.label}
        </button>
      `).join('');

      fullGroupTabs.querySelectorAll('[data-group-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeGroup = btn.getAttribute('data-group-id');
          activeCategoryId = 'all';
          renderGroupTabs();
          renderCategoryChips();
          renderFullMenuSections();
        });
      });
    }

    function renderCategoryChips() {
      if (!fullCategoryChips) return;
      const cats = activeGroup === 'all'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter(c => c.group === activeGroup);

      fullCategoryChips.innerHTML = `
        <button type="button" class="cat-pill-btn ${activeCategoryId === 'all' ? 'active' : ''}" data-cat-id="all">
          <span>الكل</span>
          <span class="cat-pill-count">${cats.reduce((s, c) => s + c.count, 0)}</span>
        </button>
      ` + cats.map(c => `
        <button type="button" class="cat-pill-btn ${activeCategoryId === c.id ? 'active' : ''}" data-cat-id="${c.id}">
          <span>${escapeHtml(c.ar)}</span>
          <span class="cat-pill-count">${c.count}</span>
        </button>
      `).join('');

      fullCategoryChips.querySelectorAll('[data-cat-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCategoryId = btn.getAttribute('data-cat-id');
          renderCategoryChips();
          renderFullMenuSections();
        });
      });
    }

    function renderFullMenuSections() {
      const q = searchTerm.toLowerCase();
      let catsToRender = activeGroup === 'all'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter(c => c.group === activeGroup);

      if (activeCategoryId !== 'all') {
        catsToRender = catsToRender.filter(c => c.id === activeCategoryId);
      }

      const sectionsHtml = [];
      catsToRender.forEach(cat => {
        let items = MENU_ITEMS.filter(item => item.isAvailable !== false && item.categoryId === cat.id);
        if (q) {
          items = items.filter(item =>
            item.name.toLowerCase().includes(q) ||
            cat.ar.toLowerCase().includes(q) ||
            cat.en.toLowerCase().includes(q)
          );
        }
        if (items.length === 0) return;

        sectionsHtml.push(`
          <section class="menu-category-block" id="cat-${cat.id}">
            <div class="menu-category-header">
              <img src="${escapeHtml(cat.img)}" alt="${escapeHtml(cat.ar)}" class="menu-category-thumb" loading="lazy">
              <div class="menu-category-info">
                <div class="menu-category-title-row">
                  <h3>${escapeHtml(cat.ar)}</h3>
                  <span class="menu-category-en">${escapeHtml(cat.en)}</span>
                  <span class="cat-pill-count">${items.length} صنف</span>
                </div>
                <p>${escapeHtml(cat.desc)}</p>
              </div>
            </div>
            <div class="menu-items-grid">
              ${items.map(item => createMenuItemCardHtml(item, false)).join('')}
            </div>
          </section>
        `);
      });

      if (sectionsHtml.length === 0) {
        const availableCount = MENU_ITEMS.filter(item => item.isAvailable !== false).length;
        fullMenuContainer.innerHTML = `
          <div class="menu-empty-state">
            <h3 style="margin-bottom: 8px;">لم يتم العثور على وجبات مطابقة</h3>
            <p style="color: var(--text-muted); margin-bottom: 16px;">جرب البحث باسم آخر باللغة الإنجليزية أو امسح نص البحث لعرض كل الـ ${availableCount} صنف.</p>
            <button type="button" class="btn btn-primary btn-sm" id="reset-menu-filters-btn">عرض المنيو بالكامل</button>
          </div>
        `;
        const resetBtn = document.getElementById('reset-menu-filters-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            activeGroup = 'all';
            activeCategoryId = 'all';
            searchTerm = '';
            if (fullSearchInput) fullSearchInput.value = '';
            renderGroupTabs();
            renderCategoryChips();
            renderFullMenuSections();
          });
        }
      } else {
        fullMenuContainer.innerHTML = sectionsHtml.join('');
      }
    }

    if (fullSearchInput) {
      fullSearchInput.addEventListener('input', () => {
        searchTerm = fullSearchInput.value.trim();
        renderFullMenuSections();
      });
    }

    renderGroupTabs();
    renderCategoryChips();
    renderFullMenuSections();
    refreshFullMenuUI = () => {
      renderGroupTabs();
      renderCategoryChips();
      renderFullMenuSections();
    };

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }

  // Initial Cart Sync across page
  ensureGlobalOrderingShell();
  syncAllCartUI();

  // ==========================================
  // 8. Subscription Tabs (Monthly vs Weekly)
  // ==========================================
  const toggleMonthlyBtn = document.getElementById('toggle-monthly');
  const toggleWeeklyBtn = document.getElementById('toggle-weekly');
  const monthlyPlansContainer = document.getElementById('monthly-plans-wrapper');
  const weeklyPlansContainer = document.getElementById('weekly-plans-wrapper');

  if (toggleMonthlyBtn && toggleWeeklyBtn && monthlyPlansContainer && weeklyPlansContainer) {
    toggleMonthlyBtn.addEventListener('click', () => {
      toggleMonthlyBtn.classList.add('active');
      toggleWeeklyBtn.classList.remove('active');
      monthlyPlansContainer.style.display = 'block';
      weeklyPlansContainer.style.display = 'none';
    });

    toggleWeeklyBtn.addEventListener('click', () => {
      toggleWeeklyBtn.classList.add('active');
      toggleMonthlyBtn.classList.remove('active');
      monthlyPlansContainer.style.display = 'none';
      weeklyPlansContainer.style.display = 'block';
    });
  }

  // ==========================================
  // 9. FAQ Accordion
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question-btn');
    const answerContent = item.querySelector('.faq-answer-content');
    if (!questionBtn || !answerContent) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherBtn = otherItem.querySelector('.faq-question-btn');
        const otherAnswer = otherItem.querySelector('.faq-answer-content');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
        answerContent.style.maxHeight = answerContent.scrollHeight + 'px';
      }
    });
  });

  if (faqItems[0]) {
    faqItems[0].classList.add('active');
    const firstBtn = faqItems[0].querySelector('.faq-question-btn');
    const firstAnswer = faqItems[0].querySelector('.faq-answer-content');
    if (firstBtn) firstBtn.setAttribute('aria-expanded', 'true');
    if (firstAnswer) firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
  }

  // ==========================================
  // 10. Lead Form Submission (reviews-faq.html)
  // ==========================================
  const leadForm = document.getElementById('lead-consultation-form');
  const leadSuccessMsg = document.getElementById('lead-success-message');

  if (leadForm) {
    leadForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('lead-name').value.trim();
      const phone = document.getElementById('lead-phone').value.trim();
      const goal = document.getElementById('lead-goal').value;
      const meals = document.getElementById('lead-meals').value;
      const area = document.getElementById('lead-area').value.trim();

      if (!name || !phone) {
        showToast('يرجى إدخال الاسم ورقم الهاتف.');
        return;
      }

      leadForm.style.display = 'none';
      if (leadSuccessMsg) leadSuccessMsg.classList.add('show');

      const whatsappLeadBtn = document.getElementById('lead-whatsapp-instant');
      if (whatsappLeadBtn) {
        const text = encodeURIComponent(
          `مرحباً شِ هيلثي، أنا ${name}، رقمي ${phone}، مهتم باستشارة لاختيار اشتراك مناسب (${meals}) لهدفي (${goal}) في منطقة (${area || 'عمّان'}).`
        );
        whatsappLeadBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
      }
    });
  }

  // ==========================================
  // 11. FLOW B: Multi-Step Subscription Checkout Modal
  // ==========================================
  const checkoutState = {
    selectedPlanId: 'plan-m-2',
    currentStep: 1,
    selectedMeals: {},
    customerInfo: { fullName: '', phone: '', area: '', address: '', notes: '' },
    paymentMethod: 'cod'
  };

  const checkoutModal = document.getElementById('checkout-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const stepPanels = checkoutModal ? checkoutModal.querySelectorAll('.checkout-step-panel') : [];
  const stepIndicators = checkoutModal ? checkoutModal.querySelectorAll('.step-indicator') : [];
  const nextStepBtn = document.getElementById('modal-next-btn');
  const prevStepBtn = document.getElementById('modal-prev-btn');

  document.querySelectorAll('.trigger-subscription-flow').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      closeMobileNav();
      const planId = btn.getAttribute('data-plan-id') || 'plan-m-2';
      openCheckoutModal(planId);
    });
  });

  function updateSubscriptionAreaHint() {
    const hintEl = document.getElementById('sub-area-fee-hint');
    const areaSelect = document.getElementById('cust-area');
    if (!hintEl) return;
    const areaVal = areaSelect ? areaSelect.value : '';
    const subNote = typeof PRICING.getSubscriptionDeliveryNote === 'function'
      ? PRICING.getSubscriptionDeliveryNote()
      : 'ملاحظة: سعر توصيل الاشتراكات يختلف عن توصيل الطلبات المباشرة.';
    if (areaVal) {
      const info = getDeliveryFeeInfo('delivery', areaVal, 'subscription');
      hintEl.textContent = info.isConfirmed && info.fee > 0
        ? `توصيل الاشتراك لمنطقة ${areaVal}: ${formatJD(info.fee)} — (${subNote})`
        : `${info.label} — (${subNote})`;
    } else {
      hintEl.textContent = subNote;
    }
  }

  function refreshSubscriptionDeliveryCopy() {
    const subNote = typeof PRICING.getSubscriptionDeliveryNote === 'function'
      ? PRICING.getSubscriptionDeliveryNote()
      : 'ملاحظة: سعر توصيل الاشتراكات يختلف عن توصيل الطلبات المباشرة ويتم تحديده حسب المنطقة.';
    document.querySelectorAll('.js-sub-delivery-note').forEach(el => {
      el.textContent = subNote;
    });
    const subPageNoteEl = document.getElementById('subscription-delivery-note-text');
    if (subPageNoteEl) {
      subPageNoteEl.textContent = subNote;
    }
    updateSubscriptionAreaHint();
  }

  function openCheckoutModal(planId) {
    if (!checkoutModal) return;
    checkoutState.selectedPlanId = planId in plansData ? planId : 'plan-m-2';
    checkoutState.currentStep = 1;
    checkoutState.selectedMeals = {};
    renderModalPlansList();
    populateAreaDropdown();
    refreshSubscriptionDeliveryCopy();
    goToStep(1);
    checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCheckoutModal() {
    if (checkoutModal) {
      checkoutModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCheckoutModal);

  function ensureSubMepsPanel() {
    if (!checkoutModal) return null;
    const step3Panel = checkoutModal.querySelector('.checkout-step-panel[data-step="3"]');
    if (!step3Panel) return null;

    let panel = document.getElementById('sub-meps-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'sub-meps-panel';
      panel.className = 'meps-card-panel';
      panel.style.display = 'none';
      panel.innerHTML = `
        <div class="meps-badge-row">
          <strong style="color: var(--primary-dark); font-size: 0.94rem;">الدفع الإلكتروني الآمن عبر MEPS Jordan</strong>
          <span class="meps-badge-pill">Visa / Mastercard</span>
        </div>
        <p id="sub-meps-amount-hint" style="font-size: 0.85rem; color: var(--text-dark); font-weight: 700; margin-bottom: 10px;"></p>
        <label for="sub-card-email" class="form-label">البريد الإلكتروني لإيصال الدفع *</label>
        <input type="email" id="sub-card-email" class="form-input" placeholder="name@example.com" dir="ltr">
        <div class="meps-error-banner" id="sub-meps-error" style="display: none;"></div>
      `;
      step3Panel.appendChild(panel);
    }
    return panel;
  }

  function syncSubscriptionPaymentUI() {
    if (!checkoutModal) return;
    ensureSubMepsPanel();
    const selectedRadio = checkoutModal.querySelector('input[name="payment_choice"]:checked');
    const method = selectedRadio ? selectedRadio.value : 'cod';
    checkoutState.paymentMethod = method;

    const subMepsPanel = document.getElementById('sub-meps-panel');
    const subMepsHint = document.getElementById('sub-meps-amount-hint');
    const subMepsError = document.getElementById('sub-meps-error');
    const plan = plansData[checkoutState.selectedPlanId];

    if (subMepsPanel) {
      subMepsPanel.style.display = method === 'card' ? 'block' : 'none';
    }
    if (subMepsHint && plan) {
      const deliveryInfo = getDeliveryFeeInfo('delivery', checkoutState.customerInfo.area, 'subscription');
      const total = Math.round((plan.price + deliveryInfo.fee) * 1000) / 1000;
      subMepsHint.textContent = deliveryInfo.isConfirmed && deliveryInfo.fee > 0
        ? `سيتم تحويلك لبوابة MEPS لدفع مبلغ ${formatJD(total)} (شامل التوصيل).`
        : `سيتم تحويلك لبوابة MEPS لدفع قيمة الاشتراك ${formatJD(total)}.`;
    }
    if (subMepsError) {
      subMepsError.style.display = 'none';
      subMepsError.textContent = '';
    }
    if (nextStepBtn && checkoutState.currentStep === 3) {
      nextStepBtn.disabled = false;
      nextStepBtn.textContent = method === 'card' ? 'المتابعة للدفع عبر MEPS ←' : 'تأكيد الاشتراك الآن';
    }
  }

  if (checkoutModal) {
    ensureSubMepsPanel();
    checkoutModal.addEventListener('click', e => {
      if (e.target === checkoutModal) closeCheckoutModal();
    });
    checkoutModal.querySelectorAll('.payment-option-row input').forEach(radio => {
      radio.addEventListener('change', () => {
        checkoutModal.querySelectorAll('.payment-option-row').forEach(r => r.classList.remove('selected'));
        radio.closest('.payment-option-row')?.classList.add('selected');
        syncSubscriptionPaymentUI();
      });
    });
    const custAreaEl = document.getElementById('cust-area');
    if (custAreaEl) {
      custAreaEl.addEventListener('change', updateSubscriptionAreaHint);
    }
    const closeBackBtn = checkoutModal.querySelector('[data-step="4"] .btn-secondary');
    if (closeBackBtn) {
      closeBackBtn.removeAttribute('onclick');
      closeBackBtn.addEventListener('click', closeCheckoutModal);
    }
  }

  function goToStep(stepNumber) {
    checkoutState.currentStep = stepNumber;
    stepPanels.forEach(panel => {
      const panelStep = parseInt(panel.getAttribute('data-step'), 10);
      panel.classList.toggle('active', panelStep === stepNumber);
    });
    stepIndicators.forEach(indicator => {
      const indStep = parseInt(indicator.getAttribute('data-step'), 10);
      indicator.classList.remove('active', 'completed');
      if (indStep === stepNumber) indicator.classList.add('active');
      else if (indStep < stepNumber) indicator.classList.add('completed');
    });

    if (prevStepBtn) {
      prevStepBtn.style.display = (stepNumber > 1 && stepNumber < 4) ? 'inline-flex' : 'none';
    }
    if (nextStepBtn) {
      const labels = {
        1: 'المتابعة للبيانات الشخصية ←',
        2: 'المتابعة للدفع ←',
        3: 'تأكيد الاشتراك الآن'
      };
      if (stepNumber === 4) {
        nextStepBtn.style.display = 'none';
        renderOrderConfirmation();
      } else {
        nextStepBtn.style.display = 'inline-flex';
        nextStepBtn.disabled = false;
        nextStepBtn.textContent = labels[stepNumber] || 'التالي';
        if (stepNumber === 3) syncSubscriptionPaymentUI();
      }
    }
  }

  if (nextStepBtn) {
    nextStepBtn.addEventListener('click', async () => {
      const current = checkoutState.currentStep;
      if (current === 1) {
        goToStep(2);
      } else if (current === 2) {
        const nameInput = document.getElementById('cust-name');
        const phoneInput = document.getElementById('cust-phone');
        const areaSelect = document.getElementById('cust-area');
        const addrInput = document.getElementById('cust-address');
        if (!nameInput.value.trim() || !phoneInput.value.trim() || !areaSelect.value || !addrInput.value.trim()) {
          showToast('يرجى إدخال الاسم ورقم الهاتف واختيار المنطقة والعنوان بالتفصيل.');
          return;
        }
        checkoutState.customerInfo = {
          fullName: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          area: areaSelect.value,
          address: addrInput.value.trim(),
          notes: (document.getElementById('cust-notes') || {}).value || ''
        };
        goToStep(3);
      } else if (current === 3) {
        const selectedPaymentRadio = checkoutModal.querySelector('input[name="payment_choice"]:checked');
        if (selectedPaymentRadio) checkoutState.paymentMethod = selectedPaymentRadio.value;

        if (checkoutState.paymentMethod === 'card') {
          const emailInput = document.getElementById('sub-card-email');
          const email = emailInput ? emailInput.value.trim() : '';
          if (!CARD_EMAIL_REGEX.test(email)) {
            showToast('يرجى إدخال بريد إلكتروني صحيح لإيصال الدفع عبر MEPS.');
            emailInput?.focus();
            return;
          }

          const plan = plansData[checkoutState.selectedPlanId];
          const orderId = 'SHI-' + Math.floor(100000 + Math.random() * 900000);
          const deliveryInfo = getDeliveryFeeInfo('delivery', checkoutState.customerInfo.area, 'subscription');
          const totalAmount = Math.round((plan.price + deliveryInfo.fee) * 1000) / 1000;

          const createPayload = {
            flow: 'subscription',
            orderId,
            planId: plan.id,
            area: checkoutState.customerInfo.area,
            customer: {
              name: checkoutState.customerInfo.fullName,
              phone: checkoutState.customerInfo.phone,
              email,
              area: checkoutState.customerInfo.area,
              address: checkoutState.customerInfo.address
            }
          };

          await startMepsPaymentSession({
            payload: createPayload,
            pendingSnapshot: {
              flow: 'subscription',
              orderId,
              plan: {
                id: plan.id,
                title: plan.title,
                mealsTotal: plan.mealsTotal,
                price: plan.price,
                priceFormatted: plan.priceFormatted
              },
              customer: {
                name: checkoutState.customerInfo.fullName,
                phone: checkoutState.customerInfo.phone,
                email,
                area: checkoutState.customerInfo.area,
                address: checkoutState.customerInfo.address
              },
              notes: checkoutState.customerInfo.notes,
              subtotal: plan.price,
              deliveryFee: deliveryInfo.fee,
              deliveryLabel: deliveryInfo.label,
              deliveryConfirmed: deliveryInfo.isConfirmed,
              total: totalAmount,
              returnPage: window.location.href
            },
            errorBannerEl: document.getElementById('sub-meps-error'),
            submitBtn: nextStepBtn,
            idleBtnText: 'المتابعة للدفع عبر MEPS ←'
          });
          return;
        }

        goToStep(4);
      }
    });
  }

  if (prevStepBtn) {
    prevStepBtn.addEventListener('click', () => {
      if (checkoutState.currentStep > 1) goToStep(checkoutState.currentStep - 1);
    });
  }

  function renderModalPlansList() {
    const container = document.getElementById('modal-plans-list-container');
    if (!container) return;
    container.innerHTML = '';
    Object.values(plansData).forEach(plan => {
      const isSelected = plan.id === checkoutState.selectedPlanId;
      const card = document.createElement('div');
      card.className = `modal-plan-option ${isSelected ? 'selected' : ''}`;
      card.innerHTML = `
        <div>
          <h4>${plan.title}</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 6px;">${plan.breakdownText}</p>
        </div>
        <div class="plan-price">${plan.priceFormatted}</div>
      `;
      card.addEventListener('click', () => {
        checkoutState.selectedPlanId = plan.id;
        renderModalPlansList();
      });
      container.appendChild(card);
    });
  }

  function renderMealPicker() {
    const plan = plansData[checkoutState.selectedPlanId];
    const counterBar = document.getElementById('modal-meals-counter-bar');
    const grid = document.getElementById('modal-meals-grid');

    if (counterBar) {
      let breakdownHtml = '';
      if (plan.breakdown.chicken) breakdownHtml += `<span class="counter-item"><span class="type-badge chicken">دجاج</span> <strong class="counter-tag">${plan.breakdown.chicken} وجبة</strong></span>`;
      if (plan.breakdown.beef) breakdownHtml += `<span class="counter-item"><span class="type-badge beef">لحمة</span> <strong class="counter-tag">${plan.breakdown.beef} وجبة</strong></span>`;
      if (plan.breakdown.fish) breakdownHtml += `<span class="counter-item"><span class="type-badge fish">سمك</span> <strong class="counter-tag">${plan.breakdown.fish} وجبة</strong></span>`;
      if (plan.breakdown.salad) breakdownHtml += `<span class="counter-item"><span class="type-badge salad">سلطات</span> <strong class="counter-tag">${plan.breakdown.salad} سلطة</strong></span>`;

      counterBar.innerHTML = `
        <div style="font-size: 0.94rem; font-weight: 700; color: var(--primary-dark);">
          الخطة المختارة: <strong>${plan.title}</strong> (${plan.mealsTotal} وجبة)
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">${breakdownHtml}</div>
      `;
    }

    if (grid) {
      grid.innerHTML = '';
      subMealsList.forEach(meal => {
        const count = checkoutState.selectedMeals[meal.id] || 0;
        const item = document.createElement('div');
        item.className = `modal-meal-item ${count > 0 ? 'selected' : ''}`;
        item.innerHTML = `
          <div>
            <div class="modal-meal-name">${meal.name}</div>
            <div class="modal-meal-meta">${meal.desc}</div>
            <div style="font-size: 0.76rem; color: var(--fresh-green); font-weight: 700; margin-top: 4px;">
              ${meal.cal} سعرة • ${meal.protein}g بروتين
            </div>
          </div>
          <div class="meal-qty-controls">
            <button type="button" class="qty-btn btn-minus" data-id="${meal.id}">−</button>
            <span class="qty-val" id="qty-${meal.id}">${count}</span>
            <button type="button" class="qty-btn btn-plus" data-id="${meal.id}">+</button>
          </div>
        `;
        grid.appendChild(item);
      });

      grid.querySelectorAll('.btn-plus').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          checkoutState.selectedMeals[id] = (checkoutState.selectedMeals[id] || 0) + 1;
          renderMealPicker();
        });
      });
      grid.querySelectorAll('.btn-minus').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          if (checkoutState.selectedMeals[id] > 0) {
            checkoutState.selectedMeals[id] -= 1;
            renderMealPicker();
          }
        });
      });
    }
  }

  function populateAreaDropdown(forceRefresh = false) {
    const select = document.getElementById('cust-area');
    if (!select) return;
    if (!forceRefresh && select.options.length > 1) return;
    const prevVal = select.value;
    const firstOpt = select.options[0] ? select.options[0].outerHTML : '<option value="">-- اختر منطقتك في عمّان --</option>';
    select.innerHTML = firstOpt + buildAreaOptionsHtml();
    if (prevVal) select.value = prevVal;
  }

  function renderOrderConfirmation() {
    const plan = plansData[checkoutState.selectedPlanId];
    const container = document.getElementById('order-summary-content');
    const orderId = 'SHI-' + Math.floor(100000 + Math.random() * 900000);
    const paymentLabels = {
      'cod': 'الدفع كاش عند الاستلام',
      'card': 'البطاقة الائتمانية (Visa / Mastercard)',
      'cliq': 'كليك أو محفظة إلكترونية (CliQ / ZainCash)',
      'split': 'الدفع مقسم على دفعتين'
    };

    const deliveryInfo = getDeliveryFeeInfo('delivery', checkoutState.customerInfo.area, 'subscription');
    const subTotalWithDelivery = deliveryInfo.isConfirmed && deliveryInfo.fee > 0
      ? Math.round((plan.price + deliveryInfo.fee) * 1000) / 1000
      : plan.price;

    if (container) {
      container.innerHTML = `
        <div class="summary-row"><span>رقم الطلب:</span><strong>#${orderId}</strong></div>
        <div class="summary-row"><span>الاشتراك:</span><strong>${plan.title} (${plan.mealsTotal} وجبة)</strong></div>
        <div class="summary-row"><span>الاسم الكامل:</span><span>${escapeHtml(checkoutState.customerInfo.fullName)}</span></div>
        <div class="summary-row"><span>رقم الهاتف:</span><span dir="ltr">${escapeHtml(checkoutState.customerInfo.phone)}</span></div>
        <div class="summary-row"><span>المنطقة:</span><span>${escapeHtml(checkoutState.customerInfo.area)}</span></div>
        ${checkoutState.customerInfo.notes ? `<div class="summary-row"><span>ملاحظات:</span><span>${escapeHtml(checkoutState.customerInfo.notes)}</span></div>` : ''}
        <div class="summary-row"><span>طريقة الدفع:</span><span>${paymentLabels[checkoutState.paymentMethod] || 'كاش عند الاستلام'}</span></div>
        ${deliveryInfo.isConfirmed && deliveryInfo.fee > 0 ? `<div class="summary-row"><span>رسوم توصيل الاشتراك:</span><span>${formatJD(deliveryInfo.fee)}</span></div>` : ''}
        <div class="summary-row total"><span>المجموع:</span><span>${formatJD(subTotalWithDelivery)}</span></div>
      `;
    }

    if (window.SHI_FIREBASE && typeof window.SHI_FIREBASE.saveWebsiteSubscription === 'function') {
      window.SHI_FIREBASE.saveWebsiteSubscription({
        orderNumber: orderId,
        planId: plan.id,
        planName: plan.title,
        planMealsCount: `${plan.mealsTotal} وجبة`,
        customerName: checkoutState.customerInfo.fullName,
        customerPhone: checkoutState.customerInfo.phone,
        area: checkoutState.customerInfo.area,
        address: checkoutState.customerInfo.address,
        notes: checkoutState.customerInfo.notes,
        paymentMethod: paymentLabels[checkoutState.paymentMethod] || checkoutState.paymentMethod,
        paymentStatus: 'pending',
        totalAmount: subTotalWithDelivery,
        subDeliveryFee: deliveryInfo.isConfirmed ? deliveryInfo.fee : null
      });
    }

    const waBtn = document.getElementById('confirm-whatsapp-btn');
    if (waBtn) {
      const msg = encodeURIComponent(
        `مرحباً شِ هيلثي، قمت بطلب اشتراك جديد عبر الموقع:\n` +
        `رقم الطلب: #${orderId}\n` +
        `الخطة: ${plan.title} (${plan.priceFormatted})\n` +
        `الاسم: ${checkoutState.customerInfo.fullName}\n` +
        `الهاتف: ${checkoutState.customerInfo.phone}\n` +
        `المنطقة: ${checkoutState.customerInfo.area}\n` +
        `العنوان: ${checkoutState.customerInfo.address}\n` +
        (checkoutState.customerInfo.notes ? `ملاحظات: ${checkoutState.customerInfo.notes}\n` : '') +
        (deliveryInfo.isConfirmed && deliveryInfo.fee > 0 ? `توصيل الاشتراك: ${deliveryInfo.fee.toFixed(2)} د.أ\n` : '') +
        `طريقة الدفع: ${paymentLabels[checkoutState.paymentMethod] || 'كاش'}`
      );
      waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    }
  }

  // ==========================================
  // 12. Delivery Area Checker (how-it-works.html)
  // ==========================================
  const deliveryAreaSelect = document.getElementById('calc-area-select');
  const deliveryResultBox = document.getElementById('calc-result-box');

  if (deliveryAreaSelect && deliveryAreaSelect.options.length <= 1) {
    deliveryAreaSelect.insertAdjacentHTML('beforeend', buildAreaOptionsHtml());

    deliveryAreaSelect.addEventListener('change', () => {
      const val = deliveryAreaSelect.value;
      if (val && deliveryResultBox) {
        const areaObj = ammanAreas.find(a => a.name === val);
        const feeText = areaObj && typeof areaObj.fee === 'number'
          ? `رسوم التوصيل للطلب المباشر: <strong>${formatJD(areaObj.fee)}</strong>`
          : 'رسوم التوصيل تُحدد مع المنسق عند تأكيد الطلب.';
        const noteLine = areaObj && areaObj.note
          ? `<p style="font-size: 0.85rem; color: var(--fresh-green); font-weight: 700; margin-bottom: 6px;">ملاحظة: ${escapeHtml(areaObj.note)}</p>`
          : '';
        deliveryResultBox.style.display = 'block';
        deliveryResultBox.innerHTML = `
          <div style="background-color: var(--lime-subtle); border: 1.5px solid var(--fresh-green); padding: 16px 20px; border-radius: var(--radius-md); text-align: right;">
            <h4 style="color: var(--primary-dark); margin-bottom: 6px; font-size: 1.05rem;">منطقة: ${escapeHtml(val)}</h4>
            <p style="font-size: 0.96rem; color: var(--text-dark); margin-bottom: 6px;">${feeText}</p>
            ${noteLine}
            <p style="font-size: 0.84rem; color: var(--text-muted); margin-bottom: 12px;">
              توصيل يومي مباشر من مطبخنا في شفا بدران لضمان وصول الوجبات طازجة وفي موعدها (ويمكن الاستلام من الفرع مجاناً).
            </p>
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('مرحباً، أود الاستفسار عن التوصيل لمنطقة ' + val)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
              استفسر عن اشتراك أو توصيل منطقتك عبر واتساب
            </a>
          </div>
        `;
      }
    });
  }

  // ==========================================
  // 13. Nutritionist Consultation Trigger & Escape Key
  // ==========================================
  document.querySelectorAll('.open-nutritionist-chat').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const text = encodeURIComponent('مرحباً، أود استشارة أخصائية التغذية في شِ هيلثي لاختيار الخطة الأنسب لاحتياجاتي ونمط حياتي.');
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener');
    });
  });

  window.addEventListener('shi-cart-updated', () => {
    cart = loadCart();
    syncAllCartUI();
  });

  function refreshDynamicAreaDropdowns() {
    const ordArea = document.getElementById('ord-area');
    if (ordArea) {
      const prev = ordArea.value;
      const first = ordArea.options[0] ? ordArea.options[0].outerHTML : '<option value="">-- اختر منطقتك في عمّان --</option>';
      ordArea.innerHTML = first + buildAreaOptionsHtml();
      if (prev) ordArea.value = prev;
    }
    populateAreaDropdown(true);
    if (deliveryAreaSelect) {
      const prevCalc = deliveryAreaSelect.value;
      const firstCalc = deliveryAreaSelect.options[0] ? deliveryAreaSelect.options[0].outerHTML : '<option value="">-- اختر منطقتك في عمّان --</option>';
      deliveryAreaSelect.innerHTML = firstCalc + buildAreaOptionsHtml();
      if (prevCalc) deliveryAreaSelect.value = prevCalc;
    }
  }

  refreshSubscriptionDeliveryCopy();

  // Load live admin overrides from Firebase (disabled meals, custom meals, updated delivery fees)
  if (window.SHI_FIREBASE && typeof window.SHI_FIREBASE.loadPublicStoreState === 'function') {
    window.SHI_FIREBASE.loadPublicStoreState().then(res => {
      if (!res || !res.loaded) return;
      rebuildCatalogLookups();
      refreshDynamicAreaDropdowns();
      refreshSubscriptionDeliveryCopy();
      if (typeof refreshHomeMenuUI === 'function') refreshHomeMenuUI();
      if (typeof refreshFullMenuUI === 'function') refreshFullMenuUI();
      syncAllCartUI();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeMobileNav();
      closeMealDetailModal();
      closeCartDrawer();
      closeOrderCheckoutModal();
      closeCheckoutModal();
    }
  });
});
