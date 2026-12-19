(function (global) {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyBer8GiHrRKkkXAOers-8FquXxzfqDBNSQ',
    appId: '1:343030044622:web:24579294892e67bb2a3d9f',
    messagingSenderId: '343030044622',
    projectId: 'shi-415e4',
    authDomain: 'shi-415e4.firebaseapp.com',
    storageBucket: 'shi-415e4.firebasestorage.app',
    measurementId: 'G-C4B2HYE034'
  };

  let appInstance = null;
  let authInstance = null;
  let dbInstance = null;

  function ensureFirebase() {
    if (typeof global.firebase === 'undefined') {
      return null;
    }
    if (!appInstance) {
      appInstance = global.firebase.apps && global.firebase.apps.length > 0
        ? global.firebase.app()
        : global.firebase.initializeApp(FIREBASE_CONFIG);
      authInstance = global.firebase.auth ? global.firebase.auth() : null;
      dbInstance = global.firebase.firestore ? global.firebase.firestore() : null;
    }
    return { app: appInstance, auth: authInstance, db: dbInstance };
  }

  function mapMealDocToCatalogItem(docId, data) {
    if (!data || !data.name) return null;
    const categoryId = String(data.categoryId || data.category || 'other').trim();
    const categories = global.SHI_MENU_CATEGORIES || global.MENU_CATEGORIES || [];
    const catMatch = categories.find(c => c.id === categoryId);
    const categoryAr = data.categoryAr || (catMatch ? (catMatch.ar || catMatch.nameAr) : 'أصناف إضافية');
    const isSalad = categoryId === 'salads' || categoryId === 'salad-m' || categoryId === 'salad-l';

    const rawPrice = Number(data.price || 0);
    const rawLarge = data.largePrice !== undefined && data.largePrice !== null ? Number(data.largePrice) : null;
    const sizes = isSalad && rawLarge && rawLarge > rawPrice
      ? [
          { code: 'M', label: 'وسط (M)', price: rawPrice },
          { code: 'L', label: 'كبير (L)', price: rawLarge }
        ]
      : [{ code: 'S', label: 'قياسي', price: rawPrice }];

    const kcal = data.calories !== undefined && data.calories !== null ? Number(data.calories) : null;
    const pro = data.protein !== undefined && data.protein !== null ? Number(data.protein) : null;
    const cho = data.carbs !== undefined && data.carbs !== null ? Number(data.carbs) : null;
    const fat = data.fat !== undefined && data.fat !== null ? Number(data.fat) : null;
    const descText = String(data.description || data.desc || '').trim();
    const hasImageField = Object.prototype.hasOwnProperty.call(data, 'imagePath') ||
      Object.prototype.hasOwnProperty.call(data, 'img');
    const resolvedImg = hasImageField
      ? String(data.imagePath !== undefined ? data.imagePath : (data.img || '')).trim()
      : null;

    return {
      id: data.id || docId,
      name: String(data.name).trim(),
      desc: descText,
      description: descText,
      categoryId,
      categoryAr,
      group: catMatch ? catMatch.group : 'mains',
      macros: { kcal, pro, cho, fat },
      calories: kcal,
      protein: pro,
      carbs: cho,
      fat,
      hasImageField,
      img: resolvedImg,
      sizes,
      supportsCarb: Boolean(data.supportsCarb || ['chicken-meal', 'meat-meal', 'fish-meal', 'bbq', 'vegetarian'].includes(categoryId)),
      isAvailable: data.isAvailable !== false
    };
  }

  function applyRemoteMealsToCatalog(mealDocs) {
    const itemsList = global.SHI_MENU_ITEMS || global.MENU_ITEMS;
    const catsList = global.SHI_MENU_CATEGORIES || global.MENU_CATEGORIES;
    if (!Array.isArray(itemsList) || !Array.isArray(mealDocs) || mealDocs.length === 0) {
      return { updated: 0, added: 0, deleted: 0 };
    }
    const existingById = {};
    itemsList.forEach(item => {
      existingById[item.id] = item;
    });

    let updated = 0;
    let added = 0;
    let deleted = 0;

    mealDocs.forEach(({ docId, data }) => {
      const id = (data && data.id) || docId;
      if (!id) return;

      if (data && data.isDeleted === true) {
        const idx = itemsList.findIndex(item => item.id === id);
        if (idx !== -1) {
          itemsList.splice(idx, 1);
          deleted += 1;
        }
        return;
      }

      const mapped = mapMealDocToCatalogItem(docId, data);
      if (!mapped) return;

      const existing = existingById[mapped.id];
      if (existing) {
        const prevMacros = existing.macros || {};
        Object.assign(existing, {
          name: mapped.name || existing.name,
          desc: mapped.desc || existing.desc || '',
          categoryId: mapped.categoryId || existing.categoryId,
          categoryAr: mapped.categoryAr || existing.categoryAr,
          macros: {
            kcal: mapped.calories !== null ? mapped.calories : prevMacros.kcal ?? null,
            pro: mapped.protein !== null ? mapped.protein : prevMacros.pro ?? null,
            cho: mapped.carbs !== null ? mapped.carbs : prevMacros.cho ?? null,
            fat: mapped.fat !== null ? mapped.fat : prevMacros.fat ?? null
          },
          img: mapped.hasImageField ? mapped.img : existing.img,
          sizes: mapped.sizes && mapped.sizes.length ? mapped.sizes : existing.sizes,
          supportsCarb: mapped.supportsCarb,
          isAvailable: mapped.isAvailable
        });
        updated += 1;
      } else {
        mapped.img = mapped.img || '';
        itemsList.unshift(mapped);
        existingById[mapped.id] = mapped;
        added += 1;
      }
    });

    // Keep category counts synced
    if (Array.isArray(catsList)) {
      const counts = {};
      itemsList.forEach(item => {
        if (item.isAvailable !== false) {
          counts[item.categoryId] = (counts[item.categoryId] || 0) + 1;
        }
      });
      catsList.forEach(cat => {
        cat.count = counts[cat.id] || 0;
      });
    }

    return { updated, added, deleted };
  }

  async function loadPublicStoreState() {
    const fb = ensureFirebase();
    if (!fb || !fb.db) {
      return { loaded: false };
    }
    try {
      const [mealsSnap, zonesSnap, settingsDoc] = await Promise.all([
        fb.db.collection('website_meals').get(),
        fb.db.collection('delivery_zones').get(),
        fb.db.collection('settings').doc('website_config').get().catch(() => null)
      ]);

      const mealDocs = mealsSnap.docs.map(doc => ({ docId: doc.id, data: doc.data() }));
      const mealResult = applyRemoteMealsToCatalog(mealDocs);

      const zoneOverrides = zonesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const configData = settingsDoc && settingsDoc.exists ? settingsDoc.data() : {};

      if (typeof global.applyRemotePricingOverrides === 'function') {
        global.applyRemotePricingOverrides({
          zones: zoneOverrides,
          subscriptionDeliveryNote: configData.subscriptionDeliveryNote
        });
      }

      return {
        loaded: true,
        mealResult,
        zoneCount: zoneOverrides.length,
        config: configData
      };
    } catch (err) {
      console.warn('loadPublicStoreState warning:', err && err.message ? err.message : err);
      return { loaded: false, error: err && err.message ? err.message : String(err) };
    }
  }

  async function saveWebsiteOrder(payload) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) return null;
    try {
      const docId = payload.orderNumber || payload.orderId || ('WEB-' + Date.now());
      const items = (payload.items || []).map(item => {
        const carbNote = item.selectedCarb ? `كارب: ${item.selectedCarb}` : '';
        const userNote = String(item.notes || item.note || '').trim();
        return {
          mealId: item.itemId || '',
          mealName: `${item.name || ''} (${item.categoryAr || ''})`,
          rawName: item.name || '',
          categoryAr: item.categoryAr || '',
          sizeCode: item.sizeCode || 'S',
          sizeLabel: item.sizeLabel || '',
          selectedCarb: item.selectedCarb || '',
          quantity: Number(item.qty || item.quantity || 1),
          price: Number(item.unitPrice || item.price || 0),
          notes: [carbNote, userNote].filter(Boolean).join(' • ')
        };
      });

      const docData = {
        orderNumber: docId,
        source: 'website',
        customerName: String(payload.customerName || '').trim(),
        customerPhone: String(payload.customerPhone || '').trim(),
        orderType: 'delivery',
        orderTypeLabel: 'توصيل - الموقع الإلكتروني',
        status: 'pending',
        totalAmount: Number(payload.totalAmount || 0),
        subtotalAmount: Number(payload.subtotalAmount || 0),
        deliveryFee: Number(payload.deliveryFee || 0),
        deliveryArea: String(payload.deliveryArea || '').trim(),
        deliveryAddress: String(payload.deliveryAddress || '').trim(),
        customerNotes: String(payload.customerNotes || '').trim(),
        paymentMethod: String(payload.paymentMethod || 'cod'),
        paymentStatus: String(payload.paymentStatus || (payload.paymentMethod === 'card' ? 'pending' : 'pending')),
        transactionReference: String(payload.transactionReference || ''),
        items,
        createdAt: global.firebase.firestore.FieldValue.serverTimestamp(),
        createdAtIso: new Date().toISOString()
      };

      await fb.db.collection('orders').doc(docId).set(docData, { merge: true });
      return docId;
    } catch (err) {
      console.warn('saveWebsiteOrder failed:', err);
      return null;
    }
  }

  async function saveWebsiteSubscription(payload) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) return null;
    try {
      const docId = payload.orderNumber || payload.orderId || ('SUB-' + Date.now());
      const docData = {
        orderNumber: docId,
        source: 'website',
        planId: String(payload.planId || ''),
        planName: String(payload.planName || ''),
        planDuration: String(payload.planDuration || ''),
        planMealsCount: String(payload.planMealsCount || ''),
        customerName: String(payload.customerName || '').trim(),
        customerPhone: String(payload.customerPhone || '').trim(),
        area: String(payload.area || '').trim(),
        address: String(payload.address || '').trim(),
        notes: String(payload.notes || '').trim(),
        paymentMethod: String(payload.paymentMethod || 'cod'),
        paymentStatus: String(payload.paymentStatus || 'pending'),
        totalAmount: Number(payload.totalAmount || 0),
        paidNowAmount: Number(payload.paidNowAmount || 0),
        remainingAmount: Number(payload.remainingAmount || 0),
        subDeliveryFee: payload.subDeliveryFee !== undefined && payload.subDeliveryFee !== null ? Number(payload.subDeliveryFee) : null,
        transactionReference: String(payload.transactionReference || ''),
        status: 'pending',
        createdAt: global.firebase.firestore.FieldValue.serverTimestamp(),
        createdAtIso: new Date().toISOString()
      };

      await fb.db.collection('subscriptions').doc(docId).set(docData, { merge: true });
      return docId;
    } catch (err) {
      console.warn('saveWebsiteSubscription failed:', err);
      return null;
    }
  }

  async function checkUserIsAdmin(user) {
    if (!user) return { allowed: false, role: null };
    const fb = ensureFirebase();
    if (!fb || !fb.db) return { allowed: false, role: null };

    try {
      const userDoc = await fb.db.collection('users').doc(user.uid).get();
      if (userDoc.exists) {
        const data = userDoc.data() || {};
        const role = String(data.role || '').toLowerCase();
        if (role === 'admin' || role === 'restaurant' || role === 'kitchen') {
          return { allowed: true, role, name: data.name || user.email };
        }
      }
      const email = String(user.email || '').toLowerCase();
      if (email.includes('admin') || email.includes('restaurant') || email.includes('kitchen') || email.includes('shi')) {
        return { allowed: true, role: 'admin', name: user.email };
      }
      return { allowed: false, role: 'user' };
    } catch (err) {
      const email = String(user.email || '').toLowerCase();
      if (email.includes('admin') || email.includes('restaurant') || email.includes('shi')) {
        return { allowed: true, role: 'admin', name: user.email };
      }
      return { allowed: false, role: null, error: err.message };
    }
  }

  async function signInAdmin(email, password) {
    const fb = ensureFirebase();
    if (!fb || !fb.auth) throw new Error('خدمة تسجيل الدخول غير متوفرة حالياً.');
    const cred = await fb.auth.signInWithEmailAndPassword(String(email).trim(), password);
    const check = await checkUserIsAdmin(cred.user);
    if (!check.allowed) {
      await fb.auth.signOut();
      throw new Error('هذا الحساب لا يملك صلاحيات الإدارة (Admin).');
    }
    return { user: cred.user, role: check.role, name: check.name };
  }

  async function signOutAdmin() {
    const fb = ensureFirebase();
    if (fb && fb.auth) {
      await fb.auth.signOut();
    }
  }

  function onAdminAuthChanged(cb) {
    const fb = ensureFirebase();
    if (!fb || !fb.auth) return function () {};
    return fb.auth.onAuthStateChanged(async user => {
      if (!user) {
        cb(null);
        return;
      }
      const check = await checkUserIsAdmin(user);
      if (!check.allowed) {
        cb({ unauthorized: true, email: user.email });
        return;
      }
      cb({ user, role: check.role, name: check.name });
    });
  }

  function subscribeOrders(onData, onError) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) return function () {};
    return fb.db.collection('orders').onSnapshot(
      snap => {
        const list = snap.docs.map(doc => ({ docId: doc.id, ...doc.data() }));
        list.sort((a, b) => String(b.createdAtIso || '').localeCompare(String(a.createdAtIso || '')));
        onData(list);
      },
      err => onError && onError(err)
    );
  }

  function subscribeSubscriptions(onData, onError) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) return function () {};
    return fb.db.collection('subscriptions').onSnapshot(
      snap => {
        const list = snap.docs.map(doc => ({ docId: doc.id, ...doc.data() }));
        list.sort((a, b) => String(b.createdAtIso || '').localeCompare(String(a.createdAtIso || '')));
        onData(list);
      },
      err => onError && onError(err)
    );
  }

  async function updateOrderStatus(docId, status) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) return;
    await fb.db.collection('orders').doc(docId).update({
      status,
      updatedAtIso: new Date().toISOString()
    });
  }

  async function updateSubscriptionStatus(docId, status) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) return;
    await fb.db.collection('subscriptions').doc(docId).update({
      status,
      updatedAtIso: new Date().toISOString()
    });
  }

  async function toggleMealAvailability(item, isAvailable) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) throw new Error('Firestore غير متاح');
    const basePrice = item.sizes && item.sizes[0] ? Number(item.sizes[0].price) : Number(item.price || 0);
    const largeSize = item.sizes && item.sizes.length > 1 ? item.sizes[1] : null;
    const m = item.macros || {};
    const imgVal = String(item.img !== undefined && item.img !== null ? item.img : (item.imagePath || '')).trim();
    await fb.db.collection('website_meals').doc(item.id).set({
      id: item.id,
      name: item.name,
      description: item.desc || item.description || '',
      categoryId: item.categoryId,
      category: item.categoryId,
      categoryAr: item.categoryAr || '',
      calories: m.kcal !== undefined ? m.kcal : (item.calories !== undefined ? item.calories : null),
      protein: m.pro !== undefined ? m.pro : (item.protein !== undefined ? item.protein : null),
      carbs: m.cho !== undefined ? m.cho : (item.carbs !== undefined ? item.carbs : null),
      fat: m.fat !== undefined ? m.fat : (item.fat !== undefined ? item.fat : null),
      price: basePrice,
      largePrice: largeSize ? Number(largeSize.price) : null,
      imagePath: imgVal,
      img: imgVal,
      supportsCarb: Boolean(item.supportsCarb),
      isAvailable: Boolean(isAvailable),
      isDeleted: false,
      updatedAtIso: new Date().toISOString()
    }, { merge: true });
  }

  async function upsertMeal(mealData) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) throw new Error('Firestore غير متاح');
    const docId = mealData.id && String(mealData.id).trim()
      ? String(mealData.id).trim()
      : ('custom_' + Date.now());
    const categoryId = String(mealData.categoryId || 'other').trim();
    const categories = global.SHI_MENU_CATEGORIES || global.MENU_CATEGORIES || [];
    const catMatch = categories.find(c => c.id === categoryId);
    const categoryAr = mealData.categoryAr || (catMatch ? (catMatch.ar || catMatch.nameAr) : 'أصناف إضافية');
    const isSalad = categoryId === 'salads';
    const imgVal = String(mealData.img !== undefined && mealData.img !== null ? mealData.img : '').trim();

    const docPayload = {
      id: docId,
      name: String(mealData.name || '').trim(),
      description: String(mealData.description || '').trim(),
      categoryId,
      category: categoryId,
      categoryAr,
      calories: mealData.calories !== '' && mealData.calories !== null && mealData.calories !== undefined ? Number(mealData.calories) : null,
      protein: mealData.protein !== '' && mealData.protein !== null && mealData.protein !== undefined ? Number(mealData.protein) : null,
      carbs: mealData.carbs !== '' && mealData.carbs !== null && mealData.carbs !== undefined ? Number(mealData.carbs) : null,
      fat: mealData.fat !== '' && mealData.fat !== null && mealData.fat !== undefined ? Number(mealData.fat) : null,
      price: Number(mealData.price || 0),
      largePrice: isSalad && mealData.largePrice ? Number(mealData.largePrice) : null,
      imagePath: imgVal,
      img: imgVal,
      supportsCarb: Boolean(mealData.supportsCarb),
      isAvailable: mealData.isAvailable !== false,
      isDeleted: false,
      updatedAtIso: new Date().toISOString()
    };

    await fb.db.collection('website_meals').doc(docId).set(docPayload, { merge: true });
    return docPayload;
  }

  async function deleteMealFromMenu(mealId) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) throw new Error('Firestore غير متاح');
    await fb.db.collection('website_meals').doc(mealId).set({
      id: mealId,
      isAvailable: false,
      isDeleted: true,
      updatedAtIso: new Date().toISOString()
    }, { merge: true });
  }

  async function syncSeedMealsToFirestore(items) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) throw new Error('Firestore غير متاح');
    const list = items || global.SHI_MENU_ITEMS || global.MENU_ITEMS || [];
    const existingSnap = await fb.db.collection('website_meals').get();
    const existingIds = new Set(existingSnap.docs.map(d => d.id));
    const missing = list.filter(it => !existingIds.has(it.id));
    if (missing.length === 0) return 0;

    // Batch in chunks of 400
    let synced = 0;
    for (let i = 0; i < missing.length; i += 400) {
      const batch = fb.db.batch();
      const chunk = missing.slice(i, i + 400);
      chunk.forEach(item => {
        const ref = fb.db.collection('website_meals').doc(item.id);
        const basePrice = item.sizes && item.sizes[0] ? Number(item.sizes[0].price) : 0;
        const largePrice = item.sizes && item.sizes.length > 1 ? Number(item.sizes[1].price) : null;
        const m = item.macros || {};
        batch.set(ref, {
          id: item.id,
          name: item.name,
          description: item.desc || item.description || '',
          categoryId: item.categoryId,
          category: item.categoryId,
          categoryAr: item.categoryAr || '',
          calories: m.kcal !== undefined ? m.kcal : (item.calories !== undefined ? item.calories : null),
          protein: m.pro !== undefined ? m.pro : (item.protein !== undefined ? item.protein : null),
          carbs: m.cho !== undefined ? m.cho : (item.carbs !== undefined ? item.carbs : null),
          fat: m.fat !== undefined ? m.fat : (item.fat !== undefined ? item.fat : null),
          price: basePrice,
          largePrice,
          imagePath: item.img || '',
          supportsCarb: Boolean(item.supportsCarb),
          isAvailable: item.isAvailable !== false,
          isDeleted: false,
          updatedAtIso: new Date().toISOString()
        }, { merge: true });
      });
      await batch.commit();
      synced += chunk.length;
    }
    return synced;
  }

  async function saveDeliveryZonesAndConfig(zones, subscriptionDeliveryNote) {
    const fb = ensureFirebase();
    if (!fb || !fb.db) throw new Error('Firestore غير متاح');
    const batch = fb.db.batch();
    zones.forEach((zone, index) => {
      const docId = zone.id || ('zone_' + String(index + 1).padStart(3, '0'));
      const ref = fb.db.collection('delivery_zones').doc(docId);
      batch.set(ref, {
        id: docId,
        name: zone.name,
        fee: zone.fee !== null && zone.fee !== '' && zone.fee !== undefined ? Number(zone.fee) : null,
        subFee: zone.subFee !== null && zone.subFee !== '' && zone.subFee !== undefined ? Number(zone.subFee) : null,
        updatedAtIso: new Date().toISOString()
      }, { merge: true });
    });

    if (subscriptionDeliveryNote !== undefined) {
      const cfgRef = fb.db.collection('settings').doc('website_config');
      batch.set(cfgRef, {
        subscriptionDeliveryNote: String(subscriptionDeliveryNote || '').trim(),
        updatedAtIso: new Date().toISOString()
      }, { merge: true });
    }

    await batch.commit();
  }

  global.SHI_FIREBASE = {
    FIREBASE_CONFIG,
    ensureFirebase,
    loadPublicStoreState,
    saveWebsiteOrder,
    saveWebsiteSubscription,
    signInAdmin,
    signOutAdmin,
    onAdminAuthChanged,
    subscribeOrders,
    subscribeSubscriptions,
    updateOrderStatus,
    updateSubscriptionStatus,
    toggleMealAvailability,
    upsertMeal,
    deleteMealFromMenu,
    syncSeedMealsToFirestore,
    saveDeliveryZonesAndConfig,
    mapMealDocToCatalogItem
  };
})(typeof window !== 'undefined' ? window : globalThis);
