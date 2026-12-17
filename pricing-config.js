/**
 * شِ هيلثي | Shi Healthy - Shared Pricing, Subscription Plans & Delivery Areas
 * Single source of truth used by both the browser UI and Vercel MEPS API functions.
 */

(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.SHI_PRICING = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  // Exact Amman delivery zones & fees (JOD) from "توصيل" sheet
  const ammanAreas = [
    // شفا بدران
    { name: 'شفا بدران — أم حجير', group: 'شفا بدران', label: 'أم حجير', note: '', fee: 0.75, subFee: null },
    { name: 'شفا بدران — طاب كراع', group: 'شفا بدران', label: 'طاب كراع', note: '', fee: 0.75, subFee: null },
    { name: 'شفا بدران — القصبات', group: 'شفا بدران', label: 'القصبات', note: '', fee: 0.75, subFee: null },
    { name: 'شفا بدران — الذهبية', group: 'شفا بدران', label: 'الذهبية', note: '', fee: 0.75, subFee: null },
    { name: 'شفا بدران — الكوم', group: 'شفا بدران', label: 'الكوم', note: '', fee: 2, subFee: null },
    { name: 'شفا بدران — مرج الفرس', group: 'شفا بدران', label: 'مرج الفرس', note: '', fee: 2, subFee: null },
    { name: 'شفا بدران — الكوم الغربي', group: 'شفا بدران', label: 'الكوم الغربي', note: '', fee: 2, subFee: null },
    { name: 'شفا بدران — حي الأمير حمزة', group: 'شفا بدران', label: 'حي الأمير حمزة', note: '', fee: 2, subFee: null },
    { name: 'شفا بدران — عيون الذيب', group: 'شفا بدران', label: 'عيون الذيب', note: '', fee: 2, subFee: null },
    { name: 'شفا بدران — باقي مناطق الشفا', group: 'شفا بدران', label: 'شفا بدران (باقي مناطق الشفا غير المذكورة أعلاه)', note: 'باقي مناطق الشفا الغير مذكورة اعلاه', fee: 1.5, subFee: null },

    // أبو نصير
    { name: 'أبو نصير — حي الفاروق', group: 'أبو نصير', label: 'حي الفاروق', note: '', fee: 0.75, subFee: null },
    { name: 'أبو نصير — حي المحبة', group: 'أبو نصير', label: 'حي المحبة', note: '', fee: 0.75, subFee: null },
    { name: 'أبو نصير — باقي مناطق أبو نصير', group: 'أبو نصير', label: 'أبو نصير (باقي المناطق غير المذكورة أعلاه)', note: 'باقي مناطق ابو نصير الغير مذكورة اعلاه', fee: 1.25, subFee: null },

    // باقي مناطق عمّان
    { name: 'أم زويتينية', group: 'مناطق عمّان وضواحيها', label: 'أم زويتينية', note: '', fee: 1, subFee: null },
    { name: 'الجبيهة', group: 'مناطق عمّان وضواحيها', label: 'الجبيهة', note: '', fee: 1.5, subFee: null },
    { name: 'ضاحية الرشيد', group: 'مناطق عمّان وضواحيها', label: 'ضاحية الرشيد', note: '', fee: 2, subFee: null },
    { name: 'طبربور', group: 'مناطق عمّان وضواحيها', label: 'طبربور', note: '', fee: 2.5, subFee: null },
    { name: 'الجاردنز', group: 'مناطق عمّان وضواحيها', label: 'الجاردنز', note: '', fee: 2.5, subFee: null },
    { name: 'تلاع العلي', group: 'مناطق عمّان وضواحيها', label: 'تلاع العلي', note: '', fee: 2.5, subFee: null },
    { name: 'صويلح', group: 'مناطق عمّان وضواحيها', label: 'صويلح', note: '', fee: 2.5, subFee: null },
    { name: 'شارع الجامعة', group: 'مناطق عمّان وضواحيها', label: 'شارع الجامعة', note: '', fee: 2.5, subFee: null },
    { name: 'حي الروضة', group: 'مناطق عمّان وضواحيها', label: 'حي الروضة', note: '', fee: 2.5, subFee: null },
    { name: 'صافوط', group: 'مناطق عمّان وضواحيها', label: 'صافوط', note: '', fee: 2.5, subFee: null },
    { name: 'عرجان', group: 'مناطق عمّان وضواحيها', label: 'عرجان', note: '', fee: 2.75, subFee: null },
    { name: 'المدينة الرياضية', group: 'مناطق عمّان وضواحيها', label: 'المدينة الرياضية', note: '', fee: 2.75, subFee: null },
    { name: 'عين غزال', group: 'مناطق عمّان وضواحيها', label: 'عين غزال', note: '', fee: 3, subFee: null },
    { name: 'العبدلي', group: 'مناطق عمّان وضواحيها', label: 'العبدلي', note: '', fee: 3, subFee: null },
    { name: 'الشميساني', group: 'مناطق عمّان وضواحيها', label: 'الشميساني', note: '', fee: 3, subFee: null },
    { name: 'الرابية', group: 'مناطق عمّان وضواحيها', label: 'الرابية', note: '', fee: 3, subFee: null },
    { name: 'شارع مكة', group: 'مناطق عمّان وضواحيها', label: 'شارع مكة', note: '', fee: 3, subFee: null },
    { name: 'شارع المدينة', group: 'مناطق عمّان وضواحيها', label: 'شارع المدينة', note: '', fee: 3, subFee: null },
    { name: 'أم السماق', group: 'مناطق عمّان وضواحيها', label: 'أم السماق', note: '', fee: 3, subFee: null },
    { name: 'خلدا', group: 'مناطق عمّان وضواحيها', label: 'خلدا', note: '', fee: 3, subFee: null },
    { name: 'الهاشمي الجنوبي', group: 'مناطق عمّان وضواحيها', label: 'الهاشمي الجنوبي', note: '', fee: 3.5, subFee: null },
    { name: 'ضاحية الأمير حسن', group: 'مناطق عمّان وضواحيها', label: 'ضاحية الأمير حسن', note: '', fee: 3.5, subFee: null },
    { name: 'الدوار الثالث', group: 'مناطق عمّان وضواحيها', label: 'الدوار الثالث', note: '', fee: 3.5, subFee: null },
    { name: 'الدوار الرابع', group: 'مناطق عمّان وضواحيها', label: 'الدوار الرابع', note: '', fee: 3.5, subFee: null },
    { name: 'دابوق', group: 'مناطق عمّان وضواحيها', label: 'دابوق', note: '', fee: 3.5, subFee: null },
    { name: 'الهاشمي الشمالي', group: 'مناطق عمّان وضواحيها', label: 'الهاشمي الشمالي', note: '', fee: 4, subFee: null },
    { name: 'الدوار الأول', group: 'مناطق عمّان وضواحيها', label: 'الدوار الأول', note: '', fee: 4, subFee: null },
    { name: 'الدوار الثاني', group: 'مناطق عمّان وضواحيها', label: 'الدوار الثاني', note: '', fee: 4, subFee: null },
    { name: 'وسط البلد', group: 'مناطق عمّان وضواحيها', label: 'وسط البلد', note: '', fee: 4, subFee: null },
    { name: 'عبدون الشمالي', group: 'مناطق عمّان وضواحيها', label: 'عبدون الشمالي', note: '', fee: 4, subFee: null },
    { name: 'الصويفية', group: 'مناطق عمّان وضواحيها', label: 'الصويفية', note: '', fee: 4, subFee: null },
    { name: 'الدوار الخامس', group: 'مناطق عمّان وضواحيها', label: 'الدوار الخامس', note: '', fee: 4, subFee: null },
    { name: 'الدوار السادس', group: 'مناطق عمّان وضواحيها', label: 'الدوار السادس', note: '', fee: 4, subFee: null },
    { name: 'الدوار السابع', group: 'مناطق عمّان وضواحيها', label: 'الدوار السابع', note: '', fee: 4, subFee: null },
    { name: 'أم أذينة', group: 'مناطق عمّان وضواحيها', label: 'أم أذينة', note: '', fee: 4, subFee: null },
    { name: 'ماحص', group: 'مناطق عمّان وضواحيها', label: 'ماحص', note: '', fee: 4, subFee: null },
    { name: 'الدوار الثامن', group: 'مناطق عمّان وضواحيها', label: 'الدوار الثامن', note: '', fee: 4, subFee: null },
    { name: 'الجندويل', group: 'مناطق عمّان وضواحيها', label: 'الجندويل', note: '', fee: 4, subFee: null },
    { name: 'حي الكرسي', group: 'مناطق عمّان وضواحيها', label: 'حي الكرسي', note: '', fee: 4, subFee: null },
    { name: 'بيادر وادي السير', group: 'مناطق عمّان وضواحيها', label: 'بيادر وادي السير', note: '', fee: 5, subFee: null },
    { name: 'منطقة أخرى في عمّان', group: 'مناطق أخرى', label: 'منطقة أخرى في عمّان (تُحدد عند التأكيد)', note: 'يرجى التحديد مع المنسق', fee: null, subFee: null }
  ].map(area => ({
    ...area,
    delivery: typeof area.fee === 'number'
      ? `توصيل ${area.fee.toFixed(2)} د.أ`
      : (area.note || 'يرجى التحديد مع المنسق')
  }));

  const plansData = {
    'plan-m-3': {
      id: 'plan-m-3', type: 'monthly', title: '3 وجبات يوميًا', mealsTotal: 78,
      price: 260, priceFormatted: '260 دينار / شهريًا',
      breakdown: { chicken: 48, beef: 15, fish: 15 },
      breakdownText: '48 وجبة دجاج • 15 وجبة لحمة • 15 وجبة سمك'
    },
    'plan-m-2': {
      id: 'plan-m-2', type: 'monthly', title: 'وجبتين يوميًا (الأكثر طلبًا)', mealsTotal: 52,
      price: 175, priceFormatted: '175 دينار / شهريًا',
      breakdown: { chicken: 32, beef: 10, fish: 10 },
      breakdownText: '32 وجبة دجاج • 10 وجبات لحمة • 10 وجبات سمك'
    },
    'plan-m-1': {
      id: 'plan-m-1', type: 'monthly', title: 'وجبة يوميًا', mealsTotal: 26,
      price: 90, priceFormatted: '90 دينار / شهريًا',
      breakdown: { chicken: 16, beef: 5, fish: 5 },
      breakdownText: '16 وجبة دجاج • 5 وجبات لحمة • 5 وجبات سمك'
    },
    'plan-m-chicken': {
      id: 'plan-m-chicken', type: 'monthly', title: 'اشتراك الدجاج', mealsTotal: 26,
      price: 75, priceFormatted: '75 دينار / شهريًا',
      breakdown: { chicken: 26, beef: 0, fish: 0 },
      breakdownText: '26 وجبة دجاج متنوعة'
    },
    'plan-m-salad': {
      id: 'plan-m-salad', type: 'monthly', title: 'اشتراك السلطات', mealsTotal: 26,
      price: 55, priceFormatted: '55 دينار / شهريًا',
      breakdown: { salad: 26 },
      breakdownText: '26 سلطة حجم كبير مع بروتين'
    },
    'plan-w-14': {
      id: 'plan-w-14', type: 'weekly', title: '14 وجبة أسبوعية', mealsTotal: 14,
      price: 65, priceFormatted: '65 دينار / أسبوعيًا',
      breakdown: { chicken: 8, beef: 3, fish: 3 },
      breakdownText: '8 وجبات دجاج • 3 وجبات لحمة • 3 وجبات سمك'
    },
    'plan-w-7': {
      id: 'plan-w-7', type: 'weekly', title: '7 وجبات أسبوعية', mealsTotal: 7,
      price: 35, priceFormatted: '35 دينار / أسبوعيًا',
      breakdown: { chicken: 5, beef: 1, fish: 1 },
      breakdownText: '5 وجبات دجاج • 1 وجبة لحمة • 1 وجبة سمك'
    }
  };

  function roundJOD(val) {
    return Math.round((Number(val || 0) + Number.EPSILON) * 1000) / 1000;
  }

  /**
   * Computes delivery fee metadata for a given orderType, area name, and flow ('order' | 'subscription').
   */
  function getDeliveryFeeInfo(orderType, areaName, flow) {
    if (orderType === 'pickup') {
      return { fee: 0, isConfirmed: true, label: 'مجاناً (استلام من الفرع)' };
    }
    const areaObj = ammanAreas.find(a => a.name === areaName);
    const rawFee = areaObj
      ? (flow === 'subscription' ? areaObj.subFee : areaObj.fee)
      : null;

    if (typeof rawFee === 'number' && Number.isFinite(rawFee) && rawFee >= 0) {
      const rounded = roundJOD(rawFee);
      return {
        fee: rounded,
        isConfirmed: true,
        label: rounded === 0 ? 'توصيل مجاني' : `${rounded.toFixed(2)} د.أ`
      };
    }

    const perOrderHint = flow === 'subscription'
      ? 'تُحسب حسب جدول توصيل الاشتراكات (تختلف عن توصيل الطلبات المباشرة)'
      : 'تُضاف حسب الموقع عند التأكيد';

    return {
      fee: 0,
      isConfirmed: false,
      label: perOrderHint
    };
  }

  let subscriptionDeliveryNote =
    'ملاحظة التوصيل للاشتراكات: تختلف تكلفة توصيل الاشتراكات الشهرية والأسبوعية عن رسوم توصيل الطلبات الفردية المباشرة، وتُحدد حسب جدول مناطق الاشتراكات المعتمد من الإدارة.';

  function getSubscriptionDeliveryNote() {
    return subscriptionDeliveryNote;
  }

  function applyRemotePricingOverrides(overrides) {
    if (!overrides || typeof overrides !== 'object') return;
    if (typeof overrides.subscriptionDeliveryNote === 'string' && overrides.subscriptionDeliveryNote.trim()) {
      subscriptionDeliveryNote = overrides.subscriptionDeliveryNote.trim();
    }
    if (Array.isArray(overrides.zones)) {
      overrides.zones.forEach(z => {
        if (!z || !z.name) return;
        const target = ammanAreas.find(a => a.name === z.name);
        if (!target) return;
        if (typeof z.fee === 'number' && Number.isFinite(z.fee) && z.fee >= 0) {
          target.fee = roundJOD(z.fee);
          target.delivery = `توصيل ${target.fee.toFixed(2)} د.أ`;
        } else if (z.fee === null) {
          target.fee = null;
          target.delivery = target.note || 'يرجى التحديد مع المنسق';
        }
        if (typeof z.subFee === 'number' && Number.isFinite(z.subFee) && z.subFee >= 0) {
          target.subFee = roundJOD(z.subFee);
        } else if (z.subFee === null) {
          target.subFee = null;
        }
      });
    }
  }

  return {
    ammanAreas,
    plansData,
    roundJOD,
    getDeliveryFeeInfo,
    getSubscriptionDeliveryNote,
    applyRemotePricingOverrides
  };
});
