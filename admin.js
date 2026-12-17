document.addEventListener('DOMContentLoaded', () => {
  const FB = window.SHI_FIREBASE;
  const MENU_CATEGORIES = window.SHI_MENU_CATEGORIES || [];
  const MENU_ITEMS = window.SHI_MENU_ITEMS || [];
  const PRICING = window.SHI_PRICING || {};

  const loginSection = document.getElementById('admin-login-section');
  const dashSection = document.getElementById('admin-dashboard-section');
  const loginForm = document.getElementById('admin-login-form');
  const loginError = document.getElementById('admin-login-error');
  const loginBtn = document.getElementById('admin-login-submit');
  const logoutBtn = document.getElementById('admin-logout-btn');
  const userEmailSpan = document.getElementById('admin-user-email');

  let unsubOrders = null;
  let unsubSubs = null;
  let liveOrders = [];
  let liveSubs = [];
  let editableZones = (PRICING.ammanAreas || []).map((a, idx) => ({
    id: a.id || ('zone_' + String(idx + 1).padStart(3, '0')),
    name: a.name,
    group: a.group || '',
    fee: a.fee,
    subFee: a.subFee
  }));

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showAdminToast(msg) {
    let toast = document.getElementById('shi-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'shi-toast';
      toast.className = 'shi-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  // Tab switching
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-admin-tab');
      document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      ['orders', 'subscriptions', 'menu', 'delivery'].forEach(panel => {
        const el = document.getElementById(`tab-panel-${panel}`);
        if (el) el.style.display = panel === target ? 'block' : 'none';
      });
    });
  });

  // Auth handlers
  if (loginForm) {
    loginForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (!FB) return;
      loginError.style.display = 'none';
      loginBtn.disabled = true;
      loginBtn.textContent = 'جاري التحقق...';
      try {
        const email = document.getElementById('admin-email-input').value;
        const pass = document.getElementById('admin-password-input').value;
        await FB.signInAdmin(email, pass);
      } catch (err) {
        loginError.textContent = err && err.message ? err.message : 'تعذر تسجيل الدخول.';
        loginError.style.display = 'block';
      } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = 'دخول للوحة التحكم';
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => FB && FB.signOutAdmin());
  }

  function formatStatusSelect(currentStatus) {
    const statuses = [
      { value: 'pending', label: 'قيد الانتظار (جديد)' },
      { value: 'preparing', label: 'قيد التحضير' },
      { value: 'ready', label: 'جاهز' },
      { value: 'out_for_delivery', label: 'مع السائق' },
      { value: 'delivered', label: 'تم التسليم' },
      { value: 'cancelled', label: 'ملغي' }
    ];
    return statuses.map(s => `<option value="${s.value}" ${s.value === currentStatus ? 'selected' : ''}>${s.label}</option>`).join('');
  }

  function renderOrders() {
    const container = document.getElementById('admin-orders-list');
    const filter = (document.getElementById('orders-status-filter') || {}).value || 'all';
    const countEl = document.getElementById('count-orders');
    if (countEl) countEl.textContent = liveOrders.length;
    if (!container) return;

    const list = filter === 'all' ? liveOrders : liveOrders.filter(o => (o.status || 'pending') === filter);
    if (list.length === 0) {
      container.innerHTML = '<p style="color: var(--text-muted); padding: 20px 0;">لا توجد طلبات ضمن هذا الفلتر حالياً.</p>';
      return;
    }

    container.innerHTML = list.map(o => {
      const itemsHtml = Array.isArray(o.items)
        ? o.items.map(it => `
            <li>
              <strong>${escapeHtml(it.mealName || it.rawName || '')}</strong>
              ${it.sizeCode && it.sizeCode !== 'S' && it.sizeLabel ? `[${escapeHtml(it.sizeLabel)}]` : ''}
              × ${it.quantity || 1} — ${(Number(it.price || 0) * Number(it.quantity || 1)).toFixed(2)} د.أ
              ${it.notes ? `<small style="color: var(--fresh-green);">(${escapeHtml(it.notes)})</small>` : ''}
            </li>
          `).join('')
        : '';

      return `
        <div class="admin-order-card">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 10px;">
            <div>
              <strong style="font-size: 1.05rem; color: var(--primary-dark);">#${escapeHtml(o.orderNumber || o.docId)}</strong>
              <span class="admin-status-badge">${escapeHtml(o.paymentStatus === 'paid' ? 'مدفوع إلكترونياً ✓' : o.paymentMethod || 'كاش')}</span>
              ${o.transactionReference ? `<small dir="ltr" style="color: var(--text-muted); margin-right: 8px;">MEPS: ${escapeHtml(o.transactionReference)}</small>` : ''}
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <select class="form-input js-order-status-select" data-doc-id="${escapeHtml(o.docId)}" style="padding: 6px 10px; font-size: 0.85rem;">
                ${formatStatusSelect(o.status || 'pending')}
              </select>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px; font-size: 0.88rem; margin-bottom: 10px;">
            <div><strong>العميل:</strong> ${escapeHtml(o.customerName)}</div>
            <div><strong>الهاتف:</strong> <a href="tel:${escapeHtml(o.customerPhone)}" dir="ltr">${escapeHtml(o.customerPhone)}</a></div>
            <div><strong>المنطقة:</strong> ${escapeHtml(o.deliveryArea)}</div>
            <div><strong>الإجمالي:</strong> <strong>${Number(o.totalAmount || 0).toFixed(2)} د.أ</strong> (توصيل: ${Number(o.deliveryFee || 0).toFixed(2)})</div>
          </div>
          ${o.deliveryAddress ? `<div style="font-size: 0.85rem; margin-bottom: 6px;"><strong>العنوان:</strong> ${escapeHtml(o.deliveryAddress)}</div>` : ''}
          ${o.customerNotes ? `<div style="font-size: 0.85rem; color: #8A5A00; margin-bottom: 8px;"><strong>ملاحظات:</strong> ${escapeHtml(o.customerNotes)}</div>` : ''}
          <ul style="padding-right: 18px; margin: 6px 0 0; font-size: 0.88rem; line-height: 1.7;">${itemsHtml}</ul>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.js-order-status-select').forEach(sel => {
      sel.addEventListener('change', async () => {
        const docId = sel.getAttribute('data-doc-id');
        try {
          await FB.updateOrderStatus(docId, sel.value);
          showAdminToast('تم تحديث حالة الطلب.');
        } catch {
          showAdminToast('تعذر تحديث حالة الطلب.');
        }
      });
    });
  }

  function renderSubscriptions() {
    const container = document.getElementById('admin-subs-list');
    const countEl = document.getElementById('count-subs');
    if (countEl) countEl.textContent = liveSubs.length;
    if (!container) return;

    if (liveSubs.length === 0) {
      container.innerHTML = '<p style="color: var(--text-muted); padding: 20px 0;">لا توجد اشتراكات مسجلة عبر الموقع حتى الآن.</p>';
      return;
    }

    container.innerHTML = liveSubs.map(s => `
      <div class="admin-order-card">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 8px;">
          <div>
            <strong style="color: var(--primary-dark);">#${escapeHtml(s.orderNumber || s.docId)} • ${escapeHtml(s.planName)}</strong>
            <span class="admin-status-badge">${escapeHtml(s.paymentStatus === 'paid' ? 'مدفوع إلكترونياً ✓' : s.paymentMethod || '')}</span>
          </div>
          <select class="form-input js-sub-status-select" data-doc-id="${escapeHtml(s.docId)}" style="max-width: 190px; padding: 6px 10px; font-size: 0.85rem;">
            ${formatStatusSelect(s.status || 'pending')}
          </select>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px; font-size: 0.88rem;">
          <div><strong>المشترك:</strong> ${escapeHtml(s.customerName)}</div>
          <div><strong>الهاتف:</strong> <a href="tel:${escapeHtml(s.customerPhone)}" dir="ltr">${escapeHtml(s.customerPhone)}</a></div>
          <div><strong>المنطقة:</strong> ${escapeHtml(s.area)}</div>
          <div><strong>الإجمالي:</strong> <strong>${Number(s.totalAmount || 0).toFixed(2)} د.أ</strong></div>
        </div>
        ${s.address ? `<div style="font-size: 0.85rem; margin-top: 6px;"><strong>العنوان:</strong> ${escapeHtml(s.address)}</div>` : ''}
        ${s.notes ? `<div style="font-size: 0.85rem; color: #8A5A00; margin-top: 4px;"><strong>ملاحظات:</strong> ${escapeHtml(s.notes)}</div>` : ''}
      </div>
    `).join('');

    container.querySelectorAll('.js-sub-status-select').forEach(sel => {
      sel.addEventListener('change', async () => {
        try {
          await FB.updateSubscriptionStatus(sel.getAttribute('data-doc-id'), sel.value);
          showAdminToast('تم تحديث حالة الاشتراك.');
        } catch {
          showAdminToast('تعذر تحديث حالة الاشتراك.');
        }
      });
    });
  }

  function populateMenuCategorySelects() {
    const editCat = document.getElementById('meal-cat-select');
    const filterCat = document.getElementById('admin-menu-cat-filter');
    if (editCat && editCat.options.length === 0) {
      editCat.innerHTML = MENU_CATEGORIES.map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.ar)} (${escapeHtml(c.en)})</option>`).join('');
      editCat.addEventListener('change', () => {
        const grp = document.getElementById('meal-large-price-group');
        if (grp) grp.style.display = editCat.value === 'salads' ? 'block' : 'none';
      });
    }
    if (filterCat && filterCat.options.length <= 1) {
      filterCat.insertAdjacentHTML('beforeend', MENU_CATEGORIES.map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.ar)}</option>`).join(''));
    }
  }

  function renderAdminMenuTable() {
    const tbody = document.getElementById('admin-menu-tbody');
    if (!tbody) return;
    const q = (document.getElementById('admin-menu-search')?.value || '').trim().toLowerCase();
    const catFilter = document.getElementById('admin-menu-cat-filter')?.value || 'all';

    let list = MENU_ITEMS.filter(item => {
      if (catFilter !== 'all' && item.categoryId !== catFilter) return false;
      if (q && !item.name.toLowerCase().includes(q) && !(item.categoryAr || '').toLowerCase().includes(q)) return false;
      return true;
    });

    tbody.innerHTML = list.map(item => {
      const priceText = item.sizes.length > 1
        ? `وسط ${item.sizes[0].price.toFixed(2)} / كبير ${item.sizes[1].price.toFixed(2)} د.أ`
        : `${item.sizes[0].price.toFixed(2)} د.أ`;
      const isAvail = item.isAvailable !== false;
      const thumbHtml = item.img
        ? `<img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" class="admin-meal-thumb" loading="lazy">`
        : `<span class="admin-meal-no-thumb">بدون صورة</span>`;
      return `
        <tr>
          <td>${thumbHtml}</td>
          <td>
            <strong class="font-en">${escapeHtml(item.name)}</strong>
            ${item.supportsCarb ? '<br><small style="color: var(--fresh-green);">يدعم إضافة كارب</small>' : ''}
          </td>
          <td>${escapeHtml(item.categoryAr)}</td>
          <td class="num-tabular">${priceText}</td>
          <td>
            <label class="admin-switch">
              <input type="checkbox" class="js-toggle-meal" data-id="${escapeHtml(item.id)}" ${isAvail ? 'checked' : ''}>
              <span>${isAvail ? 'متوفر' : 'مطفأ'}</span>
            </label>
          </td>
          <td>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <button type="button" class="btn btn-secondary btn-sm js-edit-meal" data-id="${escapeHtml(item.id)}">تعديل</button>
              <button type="button" class="btn btn-secondary btn-sm js-delete-meal" data-id="${escapeHtml(item.id)}" style="color: #B42318;">حذف</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.js-toggle-meal').forEach(chk => {
      chk.addEventListener('change', async () => {
        const id = chk.getAttribute('data-id');
        const item = MENU_ITEMS.find(x => x.id === id);
        if (!item) return;
        const checked = chk.checked;
        try {
          await FB.toggleMealAvailability(item, checked);
          item.isAvailable = checked;
          showAdminToast(checked ? `تم تشغيل ${item.name}` : `تم إطفاء ${item.name}`);
          renderAdminMenuTable();
        } catch (err) {
          chk.checked = !checked;
          showAdminToast('فشل الحفظ: ' + (err.message || ''));
        }
      });
    });

    tbody.querySelectorAll('.js-edit-meal').forEach(btn => {
      btn.addEventListener('click', () => openMealEditor(btn.getAttribute('data-id')));
    });

    tbody.querySelectorAll('.js-delete-meal').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const item = MENU_ITEMS.find(x => x.id === id);
        if (!item) return;
        if (!window.confirm(`هل تريد حذف "${item.name}" من المنيو نهائياً؟`)) return;
        try {
          await FB.deleteMealFromMenu(id);
          const idx = MENU_ITEMS.findIndex(x => x.id === id);
          if (idx !== -1) MENU_ITEMS.splice(idx, 1);
          renderAdminMenuTable();
          showAdminToast(`تم حذف ${item.name} من المنيو.`);
        } catch (err) {
          showAdminToast('تعذر الحذف: ' + (err.message || ''));
        }
      });
    });
  }

  function syncMealImgPreview() {
    const val = (document.getElementById('meal-img-input')?.value || '').trim();
    const imgEl = document.getElementById('meal-img-preview');
    const emptyEl = document.getElementById('meal-img-empty-text');
    const removeBtn = document.getElementById('meal-img-remove-btn');
    if (imgEl && emptyEl) {
      if (val) {
        imgEl.src = val;
        imgEl.style.display = 'block';
        emptyEl.style.display = 'none';
      } else {
        imgEl.removeAttribute('src');
        imgEl.style.display = 'none';
        emptyEl.style.display = 'inline';
      }
    }
    if (removeBtn) {
      removeBtn.style.display = val ? 'inline-flex' : 'none';
    }
  }

  function compressImageFileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('ملف الصورة غير صالح.'));
        img.onload = () => {
          const maxW = 720;
          const maxH = 540;
          const scale = Math.min(1, maxW / img.width, maxH / img.height);
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          let dataUrl = canvas.toDataURL('image/jpeg', 0.78);
          if (dataUrl.length > 350000) {
            dataUrl = canvas.toDataURL('image/jpeg', 0.58);
          }
          resolve(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function openMealEditor(mealId) {
    const card = document.getElementById('admin-meal-form-card');
    const titleEl = document.getElementById('admin-meal-form-title');
    const item = mealId ? MENU_ITEMS.find(x => x.id === mealId) : null;

    document.getElementById('meal-edit-id').value = item ? item.id : '';
    document.getElementById('meal-name-input').value = item ? item.name : '';
    document.getElementById('meal-cat-select').value = item ? item.categoryId : (MENU_CATEGORIES[0]?.id || 'chicken-meal');
    document.getElementById('meal-price-input').value = item && item.sizes[0] ? item.sizes[0].price : '';
    document.getElementById('meal-large-price-input').value = item && item.sizes.length > 1 ? item.sizes[1].price : '';
    document.getElementById('meal-img-input').value = item ? (item.img || '') : '';
    const fileInput = document.getElementById('meal-img-file');
    if (fileInput) fileInput.value = '';
    syncMealImgPreview();
    document.getElementById('meal-kcal-input').value = item && item.macros?.kcal ? item.macros.kcal : '';
    document.getElementById('meal-desc-input').value = item ? (item.desc || item.description || '') : '';
    document.getElementById('meal-available-check').checked = item ? item.isAvailable !== false : true;
    document.getElementById('meal-carb-check').checked = item ? Boolean(item.supportsCarb) : false;

    const largeGrp = document.getElementById('meal-large-price-group');
    if (largeGrp) largeGrp.style.display = document.getElementById('meal-cat-select').value === 'salads' ? 'block' : 'none';

    if (titleEl) titleEl.textContent = item ? `تعديل: ${item.name}` : 'إضافة وجبة / كارب جديد';
    card.style.display = 'block';
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderAdminZonesTable() {
    const tbody = document.getElementById('admin-zones-tbody');
    if (!tbody) return;
    const q = (document.getElementById('admin-zone-search')?.value || '').trim().toLowerCase();
    const noteEl = document.getElementById('admin-sub-delivery-note');
    if (noteEl && !noteEl.value && typeof PRICING.getSubscriptionDeliveryNote === 'function') {
      noteEl.value = PRICING.getSubscriptionDeliveryNote();
    }

    const filtered = editableZones.filter(z => !q || z.name.toLowerCase().includes(q) || (z.group || '').toLowerCase().includes(q));
    tbody.innerHTML = filtered.map(z => `
      <tr>
        <td><strong>${escapeHtml(z.name)}</strong></td>
        <td><small style="color: var(--text-muted);">${escapeHtml(z.group)}</small></td>
        <td>
          <input type="number" step="0.25" min="0" class="form-input js-zone-fee" data-zone-name="${escapeHtml(z.name)}"
            value="${typeof z.fee === 'number' ? z.fee : ''}" placeholder="غير محدد" style="max-width: 130px; padding: 6px 10px;">
        </td>
        <td>
          <input type="number" step="0.25" min="0" class="form-input js-zone-sub-fee" data-zone-name="${escapeHtml(z.name)}"
            value="${typeof z.subFee === 'number' ? z.subFee : ''}" placeholder="حسب المنطقة" style="max-width: 130px; padding: 6px 10px;">
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.js-zone-fee').forEach(inp => {
      inp.addEventListener('input', () => {
        const z = editableZones.find(a => a.name === inp.getAttribute('data-zone-name'));
        if (z) z.fee = inp.value === '' ? null : Number(inp.value);
      });
    });
    tbody.querySelectorAll('.js-zone-sub-fee').forEach(inp => {
      inp.addEventListener('input', () => {
        const z = editableZones.find(a => a.name === inp.getAttribute('data-zone-name'));
        if (z) z.subFee = inp.value === '' ? null : Number(inp.value);
      });
    });
  }

  // Bind Admin interactive buttons
  document.getElementById('orders-status-filter')?.addEventListener('change', renderOrders);
  document.getElementById('admin-menu-search')?.addEventListener('input', renderAdminMenuTable);
  document.getElementById('admin-menu-cat-filter')?.addEventListener('change', renderAdminMenuTable);
  document.getElementById('admin-zone-search')?.addEventListener('input', renderAdminZonesTable);

  document.getElementById('admin-open-add-meal-btn')?.addEventListener('click', () => openMealEditor(null));
  document.getElementById('admin-cancel-meal-btn')?.addEventListener('click', () => {
    document.getElementById('admin-meal-form-card').style.display = 'none';
  });

  document.getElementById('meal-img-upload-btn')?.addEventListener('click', () => {
    document.getElementById('meal-img-file')?.click();
  });

  document.getElementById('meal-img-file')?.addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      document.getElementById('meal-img-input').value = dataUrl;
      syncMealImgPreview();
      showAdminToast('تم تجهيز الصورة — اضغط حفظ التغييرات لتثبيتها بالموقع.');
    } catch (err) {
      showAdminToast(err.message || 'تعذر معالجة الصورة.');
    }
  });

  document.getElementById('meal-img-remove-btn')?.addEventListener('click', () => {
    document.getElementById('meal-img-input').value = '';
    const fileInput = document.getElementById('meal-img-file');
    if (fileInput) fileInput.value = '';
    syncMealImgPreview();
    showAdminToast('تمت إزالة الصورة — اضغط حفظ التغييرات لتطبيق الحذف.');
  });

  document.getElementById('admin-meal-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const id = document.getElementById('meal-edit-id').value.trim();
    const categoryId = document.getElementById('meal-cat-select').value;
    const catMatch = MENU_CATEGORIES.find(c => c.id === categoryId);
    const payload = {
      id: id || undefined,
      name: document.getElementById('meal-name-input').value.trim(),
      categoryId,
      categoryAr: catMatch ? catMatch.ar : '',
      price: Number(document.getElementById('meal-price-input').value || 0),
      largePrice: categoryId === 'salads' && document.getElementById('meal-large-price-input').value
        ? Number(document.getElementById('meal-large-price-input').value)
        : null,
      img: document.getElementById('meal-img-input').value.trim(),
      calories: document.getElementById('meal-kcal-input').value ? Number(document.getElementById('meal-kcal-input').value) : null,
      description: document.getElementById('meal-desc-input').value.trim(),
      isAvailable: document.getElementById('meal-available-check').checked,
      supportsCarb: document.getElementById('meal-carb-check').checked
    };

    try {
      const saved = await FB.upsertMeal(payload);
      const existingIdx = MENU_ITEMS.findIndex(x => x.id === saved.id);
      const mapped = FB.mapMealDocToCatalogItem(saved.id, saved);
      if (existingIdx !== -1) {
        Object.assign(MENU_ITEMS[existingIdx], mapped, { desc: mapped.description });
      } else {
        MENU_ITEMS.unshift({ ...mapped, desc: mapped.description, macros: { kcal: mapped.calories, pro: null, cho: null, fat: null } });
      }
      document.getElementById('admin-meal-form-card').style.display = 'none';
      renderAdminMenuTable();
      showAdminToast('تم حفظ الصنف بنجاح وتحديث المنيو.');
    } catch (err) {
      showAdminToast('تعذر حفظ الصنف: ' + (err.message || ''));
    }
  });

  document.getElementById('admin-save-delivery-btn')?.addEventListener('click', async () => {
    const note = document.getElementById('admin-sub-delivery-note')?.value || '';
    try {
      await FB.saveDeliveryZonesAndConfig(editableZones, note);
      if (typeof PRICING.applyRemotePricingOverrides === 'function') {
        PRICING.applyRemotePricingOverrides({ zones: editableZones, subscriptionDeliveryNote: note });
      }
      showAdminToast('تم حفظ أسعار التوصيل وملاحظات الاشتراكات بنجاح.');
    } catch (err) {
      showAdminToast('تعذر الحفظ: ' + (err.message || ''));
    }
  });

  // Subscribe to Auth State
  if (FB) {
    FB.onAdminAuthChanged(async session => {
      if (unsubOrders) { unsubOrders(); unsubOrders = null; }
      if (unsubSubs) { unsubSubs(); unsubSubs = null; }

      if (!session || session.unauthorized) {
        loginSection.style.display = 'block';
        dashSection.style.display = 'none';
        logoutBtn.style.display = 'none';
        userEmailSpan.style.display = 'none';
        if (session && session.unauthorized) {
          loginError.textContent = 'الحساب المسجل ليس حساب إدارة (Admin).';
          loginError.style.display = 'block';
        }
        return;
      }

      loginSection.style.display = 'none';
      dashSection.style.display = 'block';
      logoutBtn.style.display = 'inline-flex';
      userEmailSpan.textContent = session.name || session.user?.email || '';
      userEmailSpan.style.display = 'inline';

      await FB.loadPublicStoreState();
      editableZones = (PRICING.ammanAreas || []).map((a, idx) => ({
        id: a.id || ('zone_' + String(idx + 1).padStart(3, '0')),
        name: a.name,
        group: a.group || '',
        fee: a.fee,
        subFee: a.subFee
      }));
      if (document.getElementById('admin-sub-delivery-note') && typeof PRICING.getSubscriptionDeliveryNote === 'function') {
        document.getElementById('admin-sub-delivery-note').value = PRICING.getSubscriptionDeliveryNote();
      }

      populateMenuCategorySelects();
      renderAdminMenuTable();
      renderAdminZonesTable();

      unsubOrders = FB.subscribeOrders(list => {
        liveOrders = list;
        renderOrders();
      });
      unsubSubs = FB.subscribeSubscriptions(list => {
        liveSubs = list;
        renderSubscriptions();
      });
    });
  }
});
