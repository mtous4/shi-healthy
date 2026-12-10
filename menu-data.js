/**
 * شِ هيلثي | Shi Healthy - Complete Restaurant Menu Catalog (Sheet 2)
 * Contains 30 categories and 346 menu items with M / L size pricing in JD.
 */

if (typeof window === 'undefined') {
  globalThis.window = globalThis;
}

window.SHI_MENU_GROUPS = [
  {
    "id": "all",
    "label": "كل المنيو"
  },
  {
    "id": "mains",
    "label": "وجبات رئيسية"
  },
  {
    "id": "burgers-sandwiches",
    "label": "برجر وساندويتش"
  },
  {
    "id": "pasta-rice",
    "label": "باستا وأرز"
  },
  {
    "id": "pizza-manakeesh",
    "label": "بيتزا ومناقيش"
  },
  {
    "id": "salads-soups",
    "label": "سلطات وشوربات"
  },
  {
    "id": "sides",
    "label": "إضافات وجانبيات"
  },
  {
    "id": "breakfast",
    "label": "فطور وشوفان"
  },
  {
    "id": "drinks-desserts",
    "label": "مشروبات وحلويات"
  }
];

window.SHI_MENU_CATEGORIES = [
  {
    "id": "chicken-meal",
    "key": "chicken meal",
    "ar": "وجبات الدجاج",
    "en": "Chicken Meals",
    "group": "mains",
    "groupAr": "وجبات رئيسية",
    "img": "assets/images/meal_chicken_herb.png",
    "desc": "تشكيلة غنية من صدور الدجاج الصحية بتتبيلات عالمية مختلفة",
    "count": 37
  },
  {
    "id": "meat-meal",
    "key": "meat meal",
    "ar": "وجبات اللحوم",
    "en": "Meat Meals",
    "group": "mains",
    "groupAr": "وجبات رئيسية",
    "img": "assets/images/meal_beef.jpg",
    "desc": "وجبات لحم بقري صافي قليل الدهون محضرة بعناية",
    "count": 17
  },
  {
    "id": "fish-meal",
    "key": "fish meal",
    "ar": "وجبات السمك والمأكولات البحرية",
    "en": "Fish & Seafood Meals",
    "group": "mains",
    "groupAr": "وجبات رئيسية",
    "img": "assets/images/meal_salmon.jpg",
    "desc": "فيليه سلمون وسمك وجمبري طازج بتتبيلات صحية",
    "count": 19
  },
  {
    "id": "daily-meal",
    "key": "daily meal",
    "ar": "الوجبات اليومية والطبخ البيتي",
    "en": "Daily Home Meals",
    "group": "mains",
    "groupAr": "وجبات رئيسية",
    "img": "assets/images/variety_chicken.jpg",
    "desc": "أكلاتنا الشرقية والأردنية المحضرة بطريقة صحية وخفيفة",
    "count": 9
  },
  {
    "id": "bbq",
    "key": "BBQ",
    "ar": "المشاوي (BBQ)",
    "en": "Healthy BBQ",
    "group": "mains",
    "groupAr": "وجبات رئيسية",
    "img": "assets/images/meal_beef_kofta.png",
    "desc": "مشاوي صحية على الفحم والغريل بتتبيلات تندوري وأعشاب",
    "count": 3
  },
  {
    "id": "vegetarian",
    "key": "vegetarian",
    "ar": "الوجبات النباتية",
    "en": "Vegetarian Meals",
    "group": "mains",
    "groupAr": "وجبات رئيسية",
    "img": "assets/images/meal_quinoa_salad.png",
    "desc": "خيارات نباتية متوازنة غنية بالألياف والبروتين النباتي",
    "count": 4
  },
  {
    "id": "chicken-burger",
    "key": "chicken burger",
    "ar": "برجر الدجاج",
    "en": "Chicken Burgers",
    "group": "burgers-sandwiches",
    "groupAr": "برجر وساندويتش",
    "img": "assets/images/variety_chicken.jpg",
    "desc": "برجر دجاج صحي مشوي وصوصات دايت خفيفة",
    "count": 8
  },
  {
    "id": "beef-burger",
    "key": "beef burger",
    "ar": "برجر اللحم",
    "en": "Beef Burgers",
    "group": "burgers-sandwiches",
    "groupAr": "برجر وساندويتش",
    "img": "assets/images/meal_beef.jpg",
    "desc": "برجر لحم عجل صافي محضر على الطريقة الصحية",
    "count": 9
  },
  {
    "id": "chicken-sandwich",
    "key": "chicken sandwich",
    "ar": "ساندويتش وراب الدجاج",
    "en": "Chicken Sandwiches & Wraps",
    "group": "burgers-sandwiches",
    "groupAr": "برجر وساندويتش",
    "img": "assets/images/hero_dish.jpg",
    "desc": "ساندويتشات وراب بخبز صحي محشوة بالدجاج المشوي",
    "count": 20
  },
  {
    "id": "beef-sandwich",
    "key": "beef sandwich",
    "ar": "ساندويتش وراب اللحم والبحري",
    "en": "Beef & Shrimp Sandwiches",
    "group": "burgers-sandwiches",
    "groupAr": "برجر وساندويتش",
    "img": "assets/images/meal_beef_kofta.png",
    "desc": "ساندويتشات وراب ستيك ولحم بقري وجمبري بنكهات متنوعة",
    "count": 14
  },
  {
    "id": "fried-rice",
    "key": "fried rice",
    "ar": "الأرز المقلي الصحي (Fried Rice)",
    "en": "Healthy Fried Rice",
    "group": "pasta-rice",
    "groupAr": "باستا وأرز",
    "img": "assets/images/food_experience.jpg",
    "desc": "أرز محضر بدون زيوت مهدرجة مع الخضار والبروتين",
    "count": 5
  },
  {
    "id": "chicken-pasta",
    "key": "chicken pasta",
    "ar": "باستا الدجاج",
    "en": "Chicken Pasta",
    "group": "pasta-rice",
    "groupAr": "باستا وأرز",
    "img": "assets/images/meal_next_plate.png",
    "desc": "باستا صحية مع قطع الدجاج وصوصات خفيفة الدسم",
    "count": 6
  },
  {
    "id": "beef-pasta",
    "key": "beef pasta",
    "ar": "باستا اللحم",
    "en": "Beef Pasta",
    "group": "pasta-rice",
    "groupAr": "باستا وأرز",
    "img": "assets/images/meal_next_plate.png",
    "desc": "باستا ونودلز باللحم البقري الصافي",
    "count": 3
  },
  {
    "id": "shrimp-pasta",
    "key": "shrimp pasta",
    "ar": "باستا الجمبري",
    "en": "Shrimp Pasta",
    "group": "pasta-rice",
    "groupAr": "باستا وأرز",
    "img": "assets/images/meal_salmon.png",
    "desc": "باستا ونودلز بالجمبري الطازج بصوص روزيه أو بيستو",
    "count": 4
  },
  {
    "id": "pizza",
    "key": "pizza",
    "ar": "البيتزا الصحية",
    "en": "Healthy Pizza",
    "group": "pizza-manakeesh",
    "groupAr": "بيتزا ومناقيش",
    "img": "assets/images/meal_hero_detail.png",
    "desc": "عجينة صحية مقرمشة مع أجبان خفيفة الدسم وبروتين",
    "count": 12
  },
  {
    "id": "manakeesh",
    "key": "manakeesh",
    "ar": "المناقيش الصحية",
    "en": "Healthy Manakeesh",
    "group": "pizza-manakeesh",
    "groupAr": "بيتزا ومناقيش",
    "img": "assets/images/meal_hero_detail.png",
    "desc": "مناقيش صحية محضرة بعجينة خفيفة ونكهات أصيلة",
    "count": 6
  },
  {
    "id": "salad-m",
    "key": "salad M",
    "ar": "سلطات — حجم وسط (M)",
    "en": "Salads — Medium",
    "group": "salads-soups",
    "groupAr": "سلطات وشوربات",
    "img": "assets/images/meal_salad.jpg",
    "desc": "سلطات طازجة حجم وسط بصوصات صحية خفيفة",
    "count": 26
  },
  {
    "id": "salad-l",
    "key": "salad L",
    "ar": "سلطات — حجم كبير (L)",
    "en": "Salads — Large",
    "group": "salads-soups",
    "groupAr": "سلطات وشوربات",
    "img": "assets/images/meal_quinoa_salad.png",
    "desc": "سلطات مشبعة حجم كبير غنية بالخضار والبروتين",
    "count": 26
  },
  {
    "id": "soup",
    "key": "soup",
    "ar": "الشوربات الصحية",
    "en": "Healthy Soups",
    "group": "salads-soups",
    "groupAr": "سلطات وشوربات",
    "img": "assets/images/meal_hero_detail.png",
    "desc": "شوربات دافئة طازجة قليلة السعرات بدون إضافات صناعية",
    "count": 9
  },
  {
    "id": "carbs",
    "key": "carbs",
    "ar": "إضافات الكارب والخضار",
    "en": "Carbs & Healthy Sides",
    "group": "sides",
    "groupAr": "إضافات وجانبيات",
    "img": "assets/images/meal_hero_detail.png",
    "desc": "مصادر كارب معقدة وخضار سوتيه لتكملة وجبتك",
    "count": 15
  },
  {
    "id": "breakfast-meal",
    "key": "breakfast meal",
    "ar": "وجبات الفطور",
    "en": "Breakfast Meals",
    "group": "breakfast",
    "groupAr": "فطور وشوفان",
    "img": "assets/images/hero_dish.jpg",
    "desc": "وجبات فطور صباحية عالية البروتين لبداية يوم نشيط",
    "count": 10
  },
  {
    "id": "breakfast-sandwich",
    "key": "breakfast sandwich",
    "ar": "ساندويتش الفطور",
    "en": "Breakfast Sandwiches",
    "group": "breakfast",
    "groupAr": "فطور وشوفان",
    "img": "assets/images/meal_chicken_herb.png",
    "desc": "ساندويتشات فطور صحية بالبيض والأجبان الخفيفة والتيركي",
    "count": 18
  },
  {
    "id": "american-breakfast",
    "key": "american breakfast",
    "ar": "الفطور الأمريكي",
    "en": "American Breakfast",
    "group": "breakfast",
    "groupAr": "فطور وشوفان",
    "img": "assets/images/hero_dish.jpg",
    "desc": "أطباق فطور أمريكي صحي مع الأفوكادو والبيض",
    "count": 8
  },
  {
    "id": "oats",
    "key": "oats",
    "ar": "الشوفان الصحي (Oats)",
    "en": "Healthy Oats",
    "group": "breakfast",
    "groupAr": "فطور وشوفان",
    "img": "assets/images/meal_quinoa_salad.png",
    "desc": "وجبات شوفان مشبعة مع الفواكه والمكسرات وزبدة الفول السوداني",
    "count": 8
  },
  {
    "id": "pancake",
    "key": "pancake",
    "ar": "البانكيك الصحي",
    "en": "Healthy Pancakes",
    "group": "breakfast",
    "groupAr": "فطور وشوفان",
    "img": "assets/images/food_experience.jpg",
    "desc": "بانكيك صحي خفيف بدون سكر مضاف بنكهات متعددة",
    "count": 6
  },
  {
    "id": "protein-shake",
    "key": "protien shake",
    "ar": "مشروبات البروتين (Protein Shake)",
    "en": "Protein Shakes",
    "group": "drinks-desserts",
    "groupAr": "مشروبات وحلويات",
    "img": "assets/images/food_experience.jpg",
    "desc": "شيك بروتين منعش لدعم الاستشفاء العضلي بعد التمرين",
    "count": 5
  },
  {
    "id": "bulking-drinks",
    "key": "bulking drinks",
    "ar": "مشروبات التضخيم (Bulking Drinks)",
    "en": "Bulking Drinks",
    "group": "drinks-desserts",
    "groupAr": "مشروبات وحلويات",
    "img": "assets/images/food_experience.jpg",
    "desc": "مشروبات عالية السعرات والبروتين لزيادة الوزن والكتلة",
    "count": 3
  },
  {
    "id": "juice",
    "key": "juice",
    "ar": "العصائر الطبيعية",
    "en": "Fresh Juices",
    "group": "drinks-desserts",
    "groupAr": "مشروبات وحلويات",
    "img": "assets/images/meal_salad.jpg",
    "desc": "عصائر طبيعية 100% بدون سكر مضاف",
    "count": 14
  },
  {
    "id": "dessert",
    "key": "dessert",
    "ar": "الحلويات الصحية",
    "en": "Healthy Desserts",
    "group": "drinks-desserts",
    "groupAr": "مشروبات وحلويات",
    "img": "assets/images/food_experience.jpg",
    "desc": "حلويات دايت زاكية بدون تأنيب ضمير",
    "count": 7
  },
  {
    "id": "ice-cream",
    "key": "ice cream",
    "ar": "الآيس كريم الصحي",
    "en": "Healthy Ice Cream",
    "group": "drinks-desserts",
    "groupAr": "مشروبات وحلويات",
    "img": "assets/images/food_experience.jpg",
    "desc": "آيس كريم صحي بنكهات التوت والشوكولاتة والمانجو والفستق",
    "count": 15
  }
];

window.SHI_MENU_ITEMS = [
  {
    "id": "menu_001",
    "name": "A.M chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ]
  },
  {
    "id": "menu_002",
    "name": "BBQ chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_bbq_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 grams chicken, healthy BBQ sauce, carbohydrates.",
    "macros": {
      "kcal": 424,
      "pro": 52,
      "cho": null,
      "fat": 5.5
    }
  },
  {
    "id": "menu_003",
    "name": "cajun chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_cajun_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150g chicken, onion, mushrooms, bell peppers.",
    "macros": {
      "kcal": 364,
      "pro": 52,
      "cho": 42,
      "fat": 5
    }
  },
  {
    "id": "menu_004",
    "name": "cashew chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_cashew_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150g chicken, healthy cashew sauce, onions, zucchini, carrots, bell peppers.",
    "macros": {
      "kcal": 411,
      "pro": 52,
      "cho": 43,
      "fat": 5.5
    }
  },
  {
    "id": "menu_005",
    "name": "chicken masala",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chicken_masala.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 grams chicken, onion, zucchini, carrots, sweet bell peppers.",
    "macros": {
      "kcal": 330,
      "pro": 52,
      "cho": 43,
      "fat": 4
    }
  },
  {
    "id": "menu_006",
    "name": "chinese chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chinese_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 g chicken, healthy Chinese sauce, carbohydrates, onion, carrots, zucchini, sweet bell pepper.",
    "macros": {
      "kcal": 386,
      "pro": 52,
      "cho": 42,
      "fat": 5.5
    }
  },
  {
    "id": "menu_007",
    "name": "chipotle chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chipotle_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 g chicken, healthy sauce, carbohydrates, onions, mushrooms, sweet bell peppers.",
    "macros": {
      "kcal": 380,
      "pro": 52,
      "cho": 40,
      "fat": 5.5
    }
  },
  {
    "id": "menu_008",
    "name": "creamy broccoli chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_creamy_broccoli_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 grams chicken, broccoli, carbohydrates.",
    "macros": {
      "kcal": 408,
      "pro": 37,
      "cho": null,
      "fat": 6.5
    }
  },
  {
    "id": "menu_009",
    "name": "creamy chicken balls",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_creamy_chicken_balls.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150g chicken balls,mushroom,carbs.",
    "macros": {
      "kcal": 323,
      "pro": 37,
      "cho": 42,
      "fat": 4
    }
  },
  {
    "id": "menu_010",
    "name": "creamy chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_creamy_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150g chicken, Parmesan cheese, healthy cream sauce.",
    "macros": {
      "kcal": 405,
      "pro": 52,
      "cho": 43,
      "fat": 6.5
    }
  },
  {
    "id": "menu_011",
    "name": "creamy chicken with spinach",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_creamy_chicken_with_spinach.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 grams of perfectly cooked chicken breast with fresh spinach and a rich, healthy creamy sauce, served with ideal carbohydrates for a complete meal."
  },
  {
    "id": "menu_012",
    "name": "curry chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chicken_curry.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 grams chicken, healthy curry sauce, carrots, potatoes, zucchini, onions, carbohydrates, sweet peppers.",
    "macros": {
      "kcal": 351,
      "pro": 52,
      "cho": 43,
      "fat": 4.5
    }
  },
  {
    "id": "menu_013",
    "name": "honey mustard chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chicken_with_mustard_and_honey.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 g chicken, healthy mustard sauce. carbohydrates.",
    "macros": {
      "kcal": 512.5,
      "pro": 52,
      "cho": 42,
      "fat": 15
    }
  },
  {
    "id": "menu_014",
    "name": "italian chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_italian_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150g chicken, onion, mushroom, bell peppers, corn, olives.",
    "macros": {
      "kcal": 409,
      "pro": 52,
      "cho": 42,
      "fat": 7
    }
  },
  {
    "id": "menu_015",
    "name": "mushroom chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chicken_with_mushrooms.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150g chicken, healthy mushroom sauce, mushrooms, carbohydrates.",
    "macros": {
      "kcal": 407,
      "pro": 52,
      "cho": null,
      "fat": 6.5
    }
  },
  {
    "id": "menu_016",
    "name": "mushroom gravy chicken balls",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chicken_balls_with_mushroom_sauce.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 grams of chicken balls, mushrooms, onions, carbohydrates, healthy brown sauce.",
    "macros": {
      "kcal": 347,
      "pro": 38,
      "cho": 44,
      "fat": 6.5
    }
  },
  {
    "id": "menu_017",
    "name": "mexican chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_mexican_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.5
      }
    ],
    "desc": "150g chicken, healthy sauce, onion, jalapeno, sweet bell peppers, corn, olives.",
    "macros": {
      "kcal": 414,
      "pro": 52,
      "cho": 44,
      "fat": null
    }
  },
  {
    "id": "menu_018",
    "name": "peanut butter chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_peanut_butter_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150gram chicken,healthy sauce, onion, carrot, zucchini, bell pepper.",
    "macros": {
      "kcal": 500,
      "pro": 52,
      "cho": 43,
      "fat": 15.5
    }
  },
  {
    "id": "menu_019",
    "name": "shi chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ]
  },
  {
    "id": "menu_020",
    "name": "sizzling chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_sizzling_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150 grams chicken, onion, bell peppers, corn, low-fat cheese, spices, carbohydrates.",
    "macros": {
      "kcal": 389,
      "pro": 52,
      "cho": null,
      "fat": 5.5
    }
  },
  {
    "id": "menu_021",
    "name": "smoked chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_smoked_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150 grams chicken, healthy sauce, carbohydrates, onion, mushrooms, bell peppers.",
    "macros": {
      "kcal": 366,
      "pro": 52,
      "cho": 42,
      "fat": null
    }
  },
  {
    "id": "menu_022",
    "name": "stroganoff chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_stroganoff.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150g chicken, healthy Stroganoff sauce, mushrooms, onions, bell peppers.",
    "macros": {
      "kcal": 430,
      "pro": 52,
      "cho": 43,
      "fat": 5
    }
  },
  {
    "id": "menu_023",
    "name": "sweet chili chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_sweet_chilli_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150 grams chicken, sweet pepper sauce, onion, carrots, zucchini, roumi bell pepper, broccoli.",
    "macros": {
      "kcal": 400,
      "pro": 52,
      "cho": 43,
      "fat": 6.5
    }
  },
  {
    "id": "menu_024",
    "name": "tandoori chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_tandoori_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150g chicken, healthy tandoori sauce, carbohydrates.",
    "macros": {
      "kcal": 339,
      "pro": 52,
      "cho": null,
      "fat": 4
    }
  },
  {
    "id": "menu_025",
    "name": "teriyaki chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_teriyaki_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150 grams chicken, healthy teriyaki sauce, onion, carrots, zucchini, bell pepper, broccoli.",
    "macros": {
      "kcal": 400,
      "pro": 52,
      "cho": 43,
      "fat": 5.5
    }
  },
  {
    "id": "menu_026",
    "name": "tikka chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chicken_tikka.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150g chicken, healthy tikka sauce, onions, carbohydrates.",
    "macros": {
      "kcal": 341,
      "pro": 52,
      "cho": null,
      "fat": 4
    }
  },
  {
    "id": "menu_027",
    "name": "white lemon chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_white_lemon_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150g chicken, healthy sauce.",
    "macros": {
      "kcal": 378.5,
      "pro": 52,
      "cho": 40,
      "fat": 5.5
    }
  },
  {
    "id": "menu_028",
    "name": "grilled chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_grilled_chicken_meal.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "150g chicken.",
    "macros": {
      "kcal": 451,
      "pro": 52,
      "cho": 48,
      "fat": 5.5
    }
  },
  {
    "id": "menu_029",
    "name": "pesto chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_pesto_chicken_meal.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150g chicken with pesto sauce.",
    "macros": {
      "kcal": 343,
      "pro": 52,
      "cho": 42,
      "fat": 4
    }
  },
  {
    "id": "menu_030",
    "name": "peri peri chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_piri_piri_chicken_meal.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150g chicken, piri piri sauce.",
    "macros": {
      "kcal": 346,
      "pro": 52,
      "cho": 42,
      "fat": 4
    }
  },
  {
    "id": "menu_031",
    "name": "chicken with dried tomato",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chicken_with_sun_dried_tomatoes.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "150g chicken, lemon sauce, sun-dried tomatoes.",
    "macros": {
      "kcal": 379,
      "pro": 52,
      "cho": 40,
      "fat": 5.5
    }
  },
  {
    "id": "menu_032",
    "name": "buffalo chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_buffalo_chicken_meal.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150g Chicken with Buffalo SauceCalories 371Protein 52Carbohydrates 40Fats 5.5.",
    "macros": {
      "kcal": 371,
      "pro": 52,
      "cho": 40,
      "fat": 5.5
    }
  },
  {
    "id": "menu_033",
    "name": "stew chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_cooked_chicken_meal.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "150g chicken, stew sauce, onions, zucchini, carrots, bell peppers.",
    "macros": {
      "kcal": 252,
      "pro": 52,
      "cho": 42,
      "fat": 2
    }
  },
  {
    "id": "menu_034",
    "name": "chili lime chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chili_lemon_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "150g chicken with chili and lemon sauce.",
    "macros": {
      "kcal": 475,
      "pro": 45,
      "cho": 40,
      "fat": null
    }
  },
  {
    "id": "menu_035",
    "name": "shawerma chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_sandwich_chicken_shawarma_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_036",
    "name": "chicken roll",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chicken_with_mushrooms.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ]
  },
  {
    "id": "menu_037",
    "name": "butter chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/talabat/t_chicken_meals_chicken_curry.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_038",
    "name": "black pepper",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_black_pepper_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150g beef, black pepper, special sauce.",
    "macros": {
      "kcal": 366,
      "pro": 42,
      "cho": 42,
      "fat": 8.5
    }
  },
  {
    "id": "menu_039",
    "name": "broccoli",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_beef_with_broccoli.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150g beef, zucchini, carrots, bell peppers, broccoli.",
    "macros": {
      "kcal": 400,
      "pro": 42,
      "cho": 43,
      "fat": 8
    }
  },
  {
    "id": "menu_040",
    "name": "chipotle",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_chipotle_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150g beef, bell peppers, mushrooms, onions.",
    "macros": {
      "kcal": 399,
      "pro": 35,
      "cho": 40,
      "fat": 11
    }
  },
  {
    "id": "menu_041",
    "name": "curry",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_beef_curry.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150g beef, bell peppers, onions, zucchini, carrots, potatoes.",
    "macros": {
      "kcal": 371,
      "pro": 42,
      "cho": 43,
      "fat": 7.5
    }
  },
  {
    "id": "menu_042",
    "name": "herbs",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_herbed_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150 grams beef, special sauce.",
    "macros": {
      "kcal": 309,
      "pro": 38,
      "cho": 42,
      "fat": 8
    }
  },
  {
    "id": "menu_043",
    "name": "lemon",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_lemon_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150 grams of beef with lemon sauce.",
    "macros": {
      "kcal": 400,
      "pro": 42,
      "cho": 43,
      "fat": 8
    }
  },
  {
    "id": "menu_044",
    "name": "mushroom",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_beef_with_mushroom.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150 grams beef with mushroom.",
    "macros": {
      "kcal": 427,
      "pro": 42,
      "cho": 43,
      "fat": 9.5
    }
  },
  {
    "id": "menu_045",
    "name": "meat balls with thini",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_meatballs_with_tahini_sauce.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150g meatballs, thini sauce, potato.",
    "macros": {
      "kcal": 475,
      "pro": 65,
      "cho": 43,
      "fat": 13
    }
  },
  {
    "id": "menu_046",
    "name": "meat balls with tomato",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_meatballs_with_tomato_sauce.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150g meatballs, tomato sauce, onions, zucchini, carrots, bell peppers.",
    "macros": {
      "kcal": 303,
      "pro": 33,
      "cho": 40,
      "fat": 10
    }
  },
  {
    "id": "menu_047",
    "name": "sizzling",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_sizzling_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150 grams of beef, onions, bell peppers, corn, olives, low-fat mozzarella cheese, special spices.",
    "macros": {
      "kcal": 409,
      "pro": 42,
      "cho": 43,
      "fat": 8.5
    }
  },
  {
    "id": "menu_048",
    "name": "smoked",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_smoked_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "Fresh smoked beef 150g with onions, mushrooms, and colored bell peppers.",
    "macros": {
      "kcal": 386,
      "pro": 42,
      "cho": 43,
      "fat": 8.5
    }
  },
  {
    "id": "menu_049",
    "name": "stew",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_beef_stew.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150g beef,onions,zucchini,carrot,bell pepper.",
    "macros": {
      "kcal": 272,
      "pro": 42,
      "cho": 42,
      "fat": 5
    }
  },
  {
    "id": "menu_050",
    "name": "stroganoff",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_beef_stroganoff.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "150 grams beef, healthy Stroganoff sauce, mushrooms, onions, carbohydrates.",
    "macros": {
      "kcal": 445,
      "pro": 42,
      "cho": null,
      "fat": 8
    }
  },
  {
    "id": "menu_051",
    "name": "teriyaki",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_teriyaki.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ],
    "desc": "A delicious Teriyaki meal containing 150 grams of tender beef with fresh broccoli, bell peppers, onions, zucchini, and carrots. The meal provides.",
    "macros": {
      "kcal": null,
      "pro": null,
      "cho": null,
      "fat": null
    }
  },
  {
    "id": "menu_052",
    "name": "grilled",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_herbed_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.75
      }
    ]
  },
  {
    "id": "menu_053",
    "name": "mexican",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_meals_chipotle_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.25
      }
    ]
  },
  {
    "id": "menu_054",
    "name": "shawerma",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/talabat/t_beef_sandwich_beef_shawarma_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ]
  },
  {
    "id": "menu_055",
    "name": "broccoli fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_broccoli_fish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120 grams fish, broccoli.",
    "macros": {
      "kcal": 310,
      "pro": 31,
      "cho": 37,
      "fat": 6
    }
  },
  {
    "id": "menu_056",
    "name": "cashew salmon",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_salmon_with_cashew.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "110 grams salmon, cashew sauce, onion, bell pepper, carrots, zucchini.",
    "macros": {
      "kcal": 390,
      "pro": 31,
      "cho": 45,
      "fat": 11
    }
  },
  {
    "id": "menu_057",
    "name": "chinese shrimp",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_chinese_shrimp.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120 shrimp, onion, bell pepper, carrots, zucchini.",
    "macros": {
      "kcal": 343,
      "pro": 31,
      "cho": 40,
      "fat": 5
    }
  },
  {
    "id": "menu_058",
    "name": "fish masala",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_fish_masala.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120g fish, masala sauce, onions, bell peppers, carrots, zucchini.",
    "macros": {
      "kcal": 423,
      "pro": 31,
      "cho": 43,
      "fat": 6
    }
  },
  {
    "id": "menu_059",
    "name": "fish saydieh",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_fish_sayadieh.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120g fish, Sayadieh rice.",
    "macros": {
      "kcal": 320,
      "pro": 45,
      "cho": 43,
      "fat": 0.5
    }
  },
  {
    "id": "menu_060",
    "name": "grilled fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_grilled_fish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120g fish, carbs.",
    "macros": {
      "kcal": 489,
      "pro": 45,
      "cho": 43,
      "fat": 0.5
    }
  },
  {
    "id": "menu_061",
    "name": "lemon fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_lemon_fish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120 grams fish, lemon sauce.",
    "macros": {
      "kcal": 290,
      "pro": 31,
      "cho": 40,
      "fat": 2
    }
  },
  {
    "id": "menu_062",
    "name": "lemon salmon",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_lemon_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "150 grams salmon, lemon sauce.",
    "macros": {
      "kcal": 380,
      "pro": 31,
      "cho": 40,
      "fat": 12
    }
  },
  {
    "id": "menu_063",
    "name": "peanut butter shrimp",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_peanut_butter_shrimp.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120 grams shrimp, onions, colorful bell peppers, carrots, zucchini.",
    "macros": {
      "kcal": 371,
      "pro": 43,
      "cho": 42,
      "fat": 5
    }
  },
  {
    "id": "menu_064",
    "name": "salmon saydieh",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_sayadieh_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "120g Salmon, Sayadieh Rice.",
    "macros": {
      "kcal": 465,
      "pro": 47,
      "cho": 43,
      "fat": 15.5
    }
  },
  {
    "id": "menu_065",
    "name": "buffalo shrimp",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_buffalo_shrimp.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120 grams shrimp, buffalo sauce.",
    "macros": {
      "kcal": 323,
      "pro": 31,
      "cho": 40,
      "fat": 9
    }
  },
  {
    "id": "menu_066",
    "name": "shrimp masala",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_shrimp_masala.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120g shrimp, masala sauce, onions, bell peppers, carrots, zucchini.",
    "macros": {
      "kcal": 275,
      "pro": 43,
      "cho": 43,
      "fat": 1.5
    }
  },
  {
    "id": "menu_067",
    "name": "shrimp saydieh",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_shrimp_sayadieh.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120g shrimp, saydieh rice.",
    "macros": {
      "kcal": 320,
      "pro": 48,
      "cho": 43,
      "fat": 0.5
    }
  },
  {
    "id": "menu_068",
    "name": "singai fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_sinjari_fish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120g fish, hot sauce, garlic.",
    "macros": {
      "kcal": 147,
      "pro": 30,
      "cho": 42,
      "fat": 0.5
    }
  },
  {
    "id": "menu_069",
    "name": "spinach salmon",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_salmon_spinach.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "150g salmon, healthy Spanish sauce.",
    "macros": {
      "kcal": 471,
      "pro": 31,
      "cho": 40,
      "fat": 15
    }
  },
  {
    "id": "menu_070",
    "name": "sweet chili salmon",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_sweet_chili_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "120 grams salmon, sweet chili sauce, onion, bell pepper, carrots, zucchini, broccoli.",
    "macros": {
      "kcal": 490,
      "pro": 42,
      "cho": 43,
      "fat": 18.5
    }
  },
  {
    "id": "menu_071",
    "name": "sweet chili shrimp",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_sweet_chili_shrimp.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120 grams shrimp, sweet chili sauce, onions, bell peppers, carrots, zucchini, broccoli.",
    "macros": {
      "kcal": 345,
      "pro": 43,
      "cho": 43,
      "fat": 3.5
    }
  },
  {
    "id": "menu_072",
    "name": "thini fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_fish_with_tahini.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120g fish, thini sauce.",
    "macros": {
      "kcal": 337,
      "pro": 48,
      "cho": 43,
      "fat": 6
    }
  },
  {
    "id": "menu_073",
    "name": "vegetables fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/talabat/t_fish_meal_fish_with_vegetables.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120g fish, broccoli, zucchini, carrots, bell peppers.",
    "macros": {
      "kcal": 166,
      "pro": 30,
      "cho": 45,
      "fat": 1
    }
  },
  {
    "id": "menu_074",
    "name": "asian mandi",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_075",
    "name": "beef bamiyeh",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ]
  },
  {
    "id": "menu_076",
    "name": "beef kabseh",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ]
  },
  {
    "id": "menu_077",
    "name": "beef mlokheyeh",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ]
  },
  {
    "id": "menu_078",
    "name": "chicken kabseh",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_079",
    "name": "chicken mlokheyeh",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_080",
    "name": "green beans",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_081",
    "name": "musakan roll",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_082",
    "name": "spinach",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_083",
    "name": "tandoori beef kabab",
    "categoryId": "bbq",
    "categoryAr": "المشاوي (BBQ)",
    "group": "mains",
    "img": "assets/images/talabat/t_bbq_tandoori_beef_kebab.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.5
      }
    ],
    "desc": "Grilled beef kebab marinated with tandoori spices."
  },
  {
    "id": "menu_084",
    "name": "tandoori chicken kabab",
    "categoryId": "bbq",
    "categoryAr": "المشاوي (BBQ)",
    "group": "mains",
    "img": "assets/images/talabat/t_bbq_tandoori_chicken_kebab.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "Grilled chicken kebab marinated with tandoori spices."
  },
  {
    "id": "menu_085",
    "name": "chicken&thyme",
    "categoryId": "bbq",
    "categoryAr": "المشاوي (BBQ)",
    "group": "mains",
    "img": "assets/images/talabat/t_bbq_thyme_chicken.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "Grilled chicken marinated with thyme."
  },
  {
    "id": "menu_086",
    "name": "A.M",
    "categoryId": "vegetarian",
    "categoryAr": "الوجبات النباتية",
    "group": "mains",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5
      }
    ]
  },
  {
    "id": "menu_087",
    "name": "shi",
    "categoryId": "vegetarian",
    "categoryAr": "الوجبات النباتية",
    "group": "mains",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5.5
      }
    ]
  },
  {
    "id": "menu_088",
    "name": "spring roll",
    "categoryId": "vegetarian",
    "categoryAr": "الوجبات النباتية",
    "group": "mains",
    "img": "assets/images/talabat/t_vegetarian_dishes_spring_roll.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5
      }
    ],
    "desc": "Bell pepper, corn, olives, green onion.",
    "macros": {
      "kcal": 116,
      "pro": 2,
      "cho": 21,
      "fat": 3.4
    }
  },
  {
    "id": "menu_089",
    "name": "tofu with sauteed mushroom",
    "categoryId": "vegetarian",
    "categoryAr": "الوجبات النباتية",
    "group": "mains",
    "img": "assets/images/talabat/t_vegetarian_dishes_tofu_with_saut_ed_mushrooms.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5
      }
    ],
    "desc": "Tofu, mushrooms, carrots, zucchini, broccoli.",
    "macros": {
      "kcal": 114,
      "pro": 12.2,
      "cho": 9,
      "fat": 3.8
    }
  },
  {
    "id": "menu_090",
    "name": "zinger chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_burger_zinger_chicken_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150gram of chicken before cooking,lettuce,tomato,cheese,turkie,150g of potato wedges.",
    "macros": {
      "kcal": 357,
      "pro": 46,
      "cho": 48,
      "fat": 7
    }
  },
  {
    "id": "menu_091",
    "name": "buffalo chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_burger_buffalo_chicken_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150gram of chicken before cooking,lettuce,tomato,cheese,turkie,chili sauce, 150gram of potato wedges.",
    "macros": {
      "kcal": 379,
      "pro": 46,
      "cho": 53,
      "fat": 8
    }
  },
  {
    "id": "menu_092",
    "name": "classic chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_burger_classic_chicken_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150gram of Chicken before cooking ,lettuce,tomato,cheese,turkie,potato wedges.",
    "macros": {
      "kcal": 357,
      "pro": 46,
      "cho": 48,
      "fat": 7
    }
  },
  {
    "id": "menu_093",
    "name": "mexican chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_burger_mexican_chicken_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150gram of chicken before cooking,lettuce,tomato, cheese,turkie, onion, corn, olive, pepper halppino,bell pepper Rome, 150 gram of potato wedges.",
    "macros": {
      "kcal": 379,
      "pro": 46,
      "cho": 53,
      "fat": 8
    }
  },
  {
    "id": "menu_094",
    "name": "chinese mushroom chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_burger_chinese_mushroom_chicken_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150gram of chicken before cooking ,lettuce,tomato,cheese,turkie,onion,mushroom,Chinese sauce,150g of potato wedges.",
    "macros": {
      "kcal": 393,
      "pro": 49,
      "cho": 55,
      "fat": 8
    }
  },
  {
    "id": "menu_095",
    "name": "roca honeymaster chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_burger_roca_honey_mustard_chicken_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150g of chicken before cooking,roca,tomato,turkie,honey mustard sauce, potato wedges.",
    "macros": {
      "kcal": 434,
      "pro": 46,
      "cho": 65,
      "fat": 8
    }
  },
  {
    "id": "menu_096",
    "name": "shi chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_burger_grilled_chicken_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_097",
    "name": "creamy mushroom chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_burger_creamy_mushroom_chicken_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150g chicken, lettuce, tomato, cheese, turkey, onion and mushroom with creamy sauce, served with 150g potato wedges."
  },
  {
    "id": "menu_098",
    "name": "avocado",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_burger_beef_burger_with_avocado.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 Grams of Beef Before Cooking, Lettuce, Avocado, Cheese, Grilled Potatoes.",
    "macros": {
      "kcal": 413,
      "pro": 43,
      "cho": 50,
      "fat": 14.5
    }
  },
  {
    "id": "menu_099",
    "name": "buffalo",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_burger_buffalo_beef_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 grams beef before cooking, lettuce, tomato, cheese, chili sauce, grilled potatoes.",
    "macros": {
      "kcal": 388,
      "pro": 43,
      "cho": 53,
      "fat": 10
    }
  },
  {
    "id": "menu_100",
    "name": "classic",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_burger_classic_beef_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 Grams of Beef Before Cooking, Lettuce, Tomato, Cheese, Grilled Potatoes.",
    "macros": {
      "kcal": 365.5,
      "pro": 43,
      "cho": 48,
      "fat": 10
    }
  },
  {
    "id": "menu_101",
    "name": "mexican",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_burger_mexican_beef_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 Grams of Beef Before Cooking, Lettuce, Tomatoes, Cheese, Onions, Corn, Olives, Jalapeño Pepper, Bell Pepper, Grilled Potatoes.",
    "macros": {
      "kcal": 388,
      "pro": 43,
      "cho": 53,
      "fat": 10
    }
  },
  {
    "id": "menu_102",
    "name": "chinese mushroom",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_burger_chinese_style_mushroom_beef_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 G Pre-cooked Beef, Lettuce, Tomato, Onion, Mushroom, Cheese, Chinese Sauce, Grilled Potatoes.",
    "macros": {
      "kcal": 402,
      "pro": 43,
      "cho": 55,
      "fat": 10
    }
  },
  {
    "id": "menu_103",
    "name": "roca",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_burger_rocca_beef_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 Grams Beef Before Cooking, Arugula, Tomato, Cheese, Onion, Grilled Potatoes.",
    "macros": {
      "kcal": 365.5,
      "pro": 43,
      "cho": 48,
      "fat": 10
    }
  },
  {
    "id": "menu_104",
    "name": "steak",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_burger_beef_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 Grams of Pre-cooked Beef, Lettuce, Tomatoes, Cheese, Onions, Mushrooms, Grilled Potatoes.",
    "macros": {
      "kcal": 377,
      "pro": 43,
      "cho": 51,
      "fat": 10
    }
  },
  {
    "id": "menu_105",
    "name": "american",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_burger_american_beef_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 grams of beef before cooking, lettuce, cheese, BBQ sauce, pineapple, grilled potatoesCalories 381 CAL PER SANDProtein 43Carbohydrates 52 Fats 10.",
    "macros": {
      "kcal": 381,
      "pro": 43,
      "cho": 52,
      "fat": 10
    }
  },
  {
    "id": "menu_106",
    "name": "creamy mushroom",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_burger_creamy_mushroom_beef_burger.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150g of chicken before cooking,lettuce,tomato,cheese,turkie,onion,mushroom,creamy sauce,of potato wedges.",
    "macros": {
      "kcal": 372,
      "pro": 46,
      "cho": 53,
      "fat": 8
    }
  },
  {
    "id": "menu_107",
    "name": "BBQ chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_bbq_chicken_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100 g chicken, lettuce, tomato, BBQ sauce.",
    "macros": {
      "kcal": 624,
      "pro": 37,
      "cho": 55,
      "fat": 6.6
    }
  },
  {
    "id": "menu_108",
    "name": "chipotle chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_chipotle_chicken_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100g chicken, lettuce, tomato, bell peppers, onion, mushroom, chipotle sauce.",
    "macros": {
      "kcal": 470,
      "pro": 37,
      "cho": 44,
      "fat": 4
    }
  },
  {
    "id": "menu_109",
    "name": "honey mustard chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_chicken_sandwich_with_honey_mustard.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100 g chicken, lettuce, tomato, honey mustard sauce.",
    "macros": {
      "kcal": 773,
      "pro": 37,
      "cho": 46,
      "fat": 24
    }
  },
  {
    "id": "menu_110",
    "name": "italian chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_italian_chicken_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100 grams chicken, lettuce, tomatoes, bell peppers, onions, mushrooms, corn, olives, cream sauce.",
    "macros": {
      "kcal": 596,
      "pro": 37,
      "cho": 43,
      "fat": 6
    }
  },
  {
    "id": "menu_111",
    "name": "kabab rab chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_kebab_wrap.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100g chicken, lettuce, tomato, grilled potatoes.",
    "macros": {
      "kcal": 429,
      "pro": 37,
      "cho": 35,
      "fat": 10
    }
  },
  {
    "id": "menu_112",
    "name": "mushroom chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_chicken_mushroom_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100g chicken, lettuce, tomato, mushroom, cream sauce.",
    "macros": {
      "kcal": 594,
      "pro": 37,
      "cho": 48,
      "fat": 6
    }
  },
  {
    "id": "menu_113",
    "name": "peri peri rab chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_piri_piri_wrap.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100 grams chicken, lettuce, tomatoes, Piri Piri sauce, grilled potatoes.",
    "macros": {
      "kcal": 540,
      "pro": 37,
      "cho": 48,
      "fat": 4
    }
  },
  {
    "id": "menu_114",
    "name": "quesadilla chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_chicken_quesadilla.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100gram chicken, carrots, zucchini, cheese.",
    "macros": {
      "kcal": 419,
      "pro": 37,
      "cho": 48,
      "fat": 7
    }
  },
  {
    "id": "menu_115",
    "name": "shawerma chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_chicken_shawarma_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3
      }
    ],
    "desc": "100 g chicken, cheese, sauce, grilled potato.",
    "macros": {
      "kcal": 351,
      "pro": 45,
      "cho": 32,
      "fat": 5
    }
  },
  {
    "id": "menu_116",
    "name": "smoked chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_smoked_chicken_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100 grams chicken, lettuce, tomatoes, bell peppers, onions, mushrooms, smoked sauce.",
    "macros": {
      "kcal": 498,
      "pro": 37,
      "cho": 44,
      "fat": 5.5
    }
  },
  {
    "id": "menu_117",
    "name": "taco chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_chicken_taco_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ],
    "desc": "100g chicken, cherry tomatoes, olives, corn, beans, cheese.",
    "macros": {
      "kcal": 405,
      "pro": 37,
      "cho": 48,
      "fat": 4
    }
  },
  {
    "id": "menu_118",
    "name": "tandoori rab chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_tandoori_wrap.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100g chicken, lettuce, tomato, grilled potatoes.",
    "macros": {
      "kcal": 390,
      "pro": 45,
      "cho": 16,
      "fat": 5
    }
  },
  {
    "id": "menu_119",
    "name": "zinger chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_zinger_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100g chicken, lettuce, tomato, cheese, turkey, grilled potatoes.",
    "macros": {
      "kcal": 445,
      "pro": 45,
      "cho": 55,
      "fat": 5
    }
  },
  {
    "id": "menu_120",
    "name": "mexican chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_mexican_chicken_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100g chicken, lettuce, tomatoes, bell peppers, onions, jalapenos, corn, olives.",
    "macros": {
      "kcal": 453,
      "pro": 45,
      "cho": 57,
      "fat": 5
    }
  },
  {
    "id": "menu_121",
    "name": "buffalo chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_buffalo_chicken_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100g chicken, Buffalo sauce.",
    "macros": {
      "kcal": 613,
      "pro": 37,
      "cho": 44,
      "fat": 5
    }
  },
  {
    "id": "menu_122",
    "name": "pesto chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_pesto_chicken_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100gram chicken, pesto sauce, cheese.",
    "macros": {
      "kcal": 536,
      "pro": 37,
      "cho": 48,
      "fat": 4
    }
  },
  {
    "id": "menu_123",
    "name": "grilled chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_grilled_chicken_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3
      }
    ],
    "desc": "100 grams chicken, lettuce, tomatoes, cheese.",
    "macros": {
      "kcal": 509,
      "pro": 37,
      "cho": 48,
      "fat": 5
    }
  },
  {
    "id": "menu_124",
    "name": "fajita chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_mexican_chicken_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_125",
    "name": "grilled chicken rab",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_grilled_chicken_wrap.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100g chicken, lettuce, tomato,cheese,grilled potato.",
    "macros": {
      "kcal": 379,
      "pro": 37,
      "cho": 48,
      "fat": 4.5
    }
  },
  {
    "id": "menu_126",
    "name": "tikka chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_chicken_tikka_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "100g chicken, lettuce, tomato, tikka sauce.",
    "macros": {
      "kcal": 475,
      "pro": 45,
      "cho": 50,
      "fat": 8
    }
  },
  {
    "id": "menu_127",
    "name": "BBQ",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_bbq_beef_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "120 grams beef, lettuce, tomato.",
    "macros": {
      "kcal": 528,
      "pro": 32,
      "cho": 48,
      "fat": 8.5
    }
  },
  {
    "id": "menu_128",
    "name": "chipotle",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_chipotle_beef_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "120 grams beef, lettuce, tomato, bell peppers, onion, mushroom.",
    "macros": {
      "kcal": 450,
      "pro": 43,
      "cho": 52,
      "fat": 7
    }
  },
  {
    "id": "menu_129",
    "name": "mushroom",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_mushroom_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "120 grams beef, lettuce, tomatoes, mushrooms.",
    "macros": {
      "kcal": 422,
      "pro": 43,
      "cho": 42,
      "fat": 3
    }
  },
  {
    "id": "menu_130",
    "name": "quesadilla",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_quesadilla.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "120g beef, carrots, zucchini.",
    "macros": {
      "kcal": 346,
      "pro": 43,
      "cho": 22,
      "fat": 5
    }
  },
  {
    "id": "menu_131",
    "name": "shawerma",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_shawarma_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "120gram beef, onion, cherry tomatoes.",
    "macros": {
      "kcal": 480,
      "pro": 38,
      "cho": 76,
      "fat": 8
    }
  },
  {
    "id": "menu_132",
    "name": "shi",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_shawarma_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_133",
    "name": "shrimp rab",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_shrimp_rap.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150g shrimp, lettuce, tomato, bell pepper, onion, mushroom.",
    "macros": {
      "kcal": 325,
      "pro": 33,
      "cho": 43,
      "fat": 7
    }
  },
  {
    "id": "menu_134",
    "name": "taco",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_taco_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "150 grams beef, cherry tomatoes, olives, corn, beans.",
    "macros": {
      "kcal": 420,
      "pro": 32,
      "cho": 48,
      "fat": 5
    }
  },
  {
    "id": "menu_135",
    "name": "teriyaki",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_quesadilla.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_136",
    "name": "tandoori kabab rab",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_chicken_sandwich_kebab_wrap.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_137",
    "name": "smoked",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_mushroom_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_138",
    "name": "grilled rab",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_shawarma_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_139",
    "name": "philly cheese steak",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_mushroom_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_140",
    "name": "mexican",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/talabat/t_beef_sandwich_beef_taco_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_141",
    "name": "beef steak fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_fried_meals_beef_steak.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "Beef steak 120 gram, zucchini, carrot, broccoli.",
    "macros": {
      "kcal": 488,
      "pro": 43,
      "cho": 53,
      "fat": 11.2
    }
  },
  {
    "id": "menu_142",
    "name": "chicken fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_fried_meals_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "150 grams chicken, zucchini, carrots, broccoli.",
    "macros": {
      "kcal": 393,
      "pro": 36,
      "cho": 53,
      "fat": 3.6
    }
  },
  {
    "id": "menu_143",
    "name": "salmon fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_fried_meals_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "Salmon 150 grams, zucchini, broccoli, carrots.",
    "macros": {
      "kcal": 534,
      "pro": 34,
      "cho": 53,
      "fat": 20
    }
  },
  {
    "id": "menu_144",
    "name": "shrimp fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_fried_meals_shrimp.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "120 grams of shrimp, zucchini, broccoli, and carrots.",
    "macros": {
      "kcal": 393,
      "pro": 36,
      "cho": 53,
      "fat": 3.6
    }
  },
  {
    "id": "menu_145",
    "name": "vegetables fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_fried_meals_vegetables.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "Vegetables, zucchini, carrot, broccoli.",
    "macros": {
      "kcal": 69,
      "pro": 0.8,
      "cho": 9.7,
      "fat": 2.8
    }
  },
  {
    "id": "menu_146",
    "name": "peri peri pasta",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_piri_piri_pasta.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "Chicken 150 gram, peri peri sauce.",
    "macros": {
      "kcal": 511,
      "pro": 56,
      "cho": 50,
      "fat": 7.4
    }
  },
  {
    "id": "menu_147",
    "name": "chicken chinese noodles",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_chinese_chicken_noodles.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "Chicken 150 gram, onions, zucchini, carrot, bell pepper.",
    "macros": {
      "kcal": 528,
      "pro": 56.6,
      "cho": 60,
      "fat": 6
    }
  },
  {
    "id": "menu_148",
    "name": "fettuccine",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_fettuccine.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "Chicken 150 gram, creamy sauce.",
    "macros": {
      "kcal": 509,
      "pro": 57,
      "cho": 49,
      "fat": 8.4
    }
  },
  {
    "id": "menu_149",
    "name": "penne arabiata",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_penne_arrabiata.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "Bell pepper, olive, chili flakes.",
    "macros": {
      "kcal": 523,
      "pro": 56.6,
      "cho": 49.4,
      "fat": 9.9
    }
  },
  {
    "id": "menu_150",
    "name": "pesto pasta",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_pesto_pasta.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "Chicken 150 gram, pesto sauce.",
    "macros": {
      "kcal": 509,
      "pro": 56,
      "cho": 48,
      "fat": 9.2
    }
  },
  {
    "id": "menu_151",
    "name": "shi pasta",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_fettuccine.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ]
  },
  {
    "id": "menu_152",
    "name": "beef chinese noodles",
    "categoryId": "beef-pasta",
    "categoryAr": "باستا اللحم",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_chinese_beef_noodles.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "Beef 120 gram, onions, zucchini, carrot, bell pepper.",
    "macros": {
      "kcal": 512,
      "pro": 46.5,
      "cho": 57,
      "fat": 9
    }
  },
  {
    "id": "menu_153",
    "name": "beef taco pasta",
    "categoryId": "beef-pasta",
    "categoryAr": "باستا اللحم",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_beef_taco_pasta.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "150gram beef, cherry tomato, red beans, corn, olive.",
    "macros": {
      "kcal": 496,
      "pro": 46.6,
      "cho": 51,
      "fat": 11.3
    }
  },
  {
    "id": "menu_154",
    "name": "spaghetti bolognese",
    "categoryId": "beef-pasta",
    "categoryAr": "باستا اللحم",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_spaghetti_bolognese.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "150gram beef,Cherry Tomatoes,Kidney Beans,Corn,Olive, stew sauce.",
    "macros": {
      "kcal": 469,
      "pro": 46.2,
      "cho": 48,
      "fat": 9.4
    }
  },
  {
    "id": "menu_155",
    "name": "roze shrimp pasta",
    "categoryId": "shrimp-pasta",
    "categoryAr": "باستا الجمبري",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_rose_shrimp_pasta.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "Shrimp 120 gram, rose sauce.",
    "macros": {
      "kcal": 407,
      "pro": 43.3,
      "cho": 50,
      "fat": 2.8
    }
  },
  {
    "id": "menu_156",
    "name": "shrimp chinese noodles",
    "categoryId": "shrimp-pasta",
    "categoryAr": "باستا الجمبري",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_chinese_shrimp_noodles.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "120 grams shrimp, onion, zucchini, carrots, bell peppers.",
    "macros": {
      "kcal": 458,
      "pro": 43,
      "cho": 64.8,
      "fat": 2.8
    }
  },
  {
    "id": "menu_157",
    "name": "shrimp fettccine",
    "categoryId": "shrimp-pasta",
    "categoryAr": "باستا الجمبري",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_shrimp_fettuccine.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "Shrimp 120 gram, creamy sauce.",
    "macros": {
      "kcal": 394,
      "pro": 43.3,
      "cho": 49,
      "fat": 2
    }
  },
  {
    "id": "menu_158",
    "name": "shrimp pesto",
    "categoryId": "shrimp-pasta",
    "categoryAr": "باستا الجمبري",
    "group": "pasta-rice",
    "img": "assets/images/talabat/t_pasta_shrimp_pesto.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "120 gram shrimp, pesto sauce.",
    "macros": {
      "kcal": 412,
      "pro": 43,
      "cho": 48,
      "fat": 4.5
    }
  },
  {
    "id": "menu_159",
    "name": "alfredo pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_alfredo_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "Creamy Alfredo sauce with chicken and mozzarella cheese.",
    "macros": {
      "kcal": 642,
      "pro": 68,
      "cho": 61,
      "fat": 8
    }
  },
  {
    "id": "menu_160",
    "name": "BBQ pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_bbq_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "Chicken with BBQ sauce and mozzarella.",
    "macros": {
      "kcal": 389,
      "pro": 20,
      "cho": 55,
      "fat": 7
    }
  },
  {
    "id": "menu_161",
    "name": "beef pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_beef_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6
      }
    ],
    "desc": "Minced beef with tomato sauce and mozzarella.",
    "macros": {
      "kcal": 452,
      "pro": 34.5,
      "cho": 70,
      "fat": 5
    }
  },
  {
    "id": "menu_162",
    "name": "daynamite shrimp pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_dynamite_shrimp_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ],
    "desc": "Crispy shrimp with dynamite sauce and mozzarella.",
    "macros": {
      "kcal": 600,
      "pro": 60,
      "cho": 67,
      "fat": 5
    }
  },
  {
    "id": "menu_163",
    "name": "margherita pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_margherita_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.9
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "Classic tomato sauce, mozzarella, and fresh basil.",
    "macros": {
      "kcal": 426,
      "pro": 29,
      "cho": 62,
      "fat": 4
    }
  },
  {
    "id": "menu_164",
    "name": "pesto pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_pesto_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "Basil pesto sauce with mozzarella and chicken.",
    "macros": {
      "kcal": 566,
      "pro": 50,
      "cho": 44,
      "fat": 5
    }
  },
  {
    "id": "menu_165",
    "name": "stroganof pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_stroganoff_pizza.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5
      }
    ],
    "desc": "Chicken pieces in creamy Stroganoff sauce with mozzarella cheese.",
    "macros": {
      "kcal": 665,
      "pro": 68,
      "cho": 71,
      "fat": 8
    }
  },
  {
    "id": "menu_166",
    "name": "vegetables pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_vegetable_pizza.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 3.5
      }
    ],
    "desc": "Mixed fresh vegetables with mozzarella cheese.",
    "macros": {
      "kcal": 436,
      "pro": 29.5,
      "cho": 64,
      "fat": 4
    }
  },
  {
    "id": "menu_167",
    "name": "zinger pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_zinger_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ],
    "desc": "Spicy crispy chicken with mozzarella.",
    "macros": {
      "kcal": 639,
      "pro": 67.5,
      "cho": 66,
      "fat": 8
    }
  },
  {
    "id": "menu_168",
    "name": "shrimp pesto pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_pesto_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7
      }
    ]
  },
  {
    "id": "menu_169",
    "name": "salami pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_beef_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_170",
    "name": "ranch pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_pizza_alfredo_pizza.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_171",
    "name": "hallom manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_manakeesh_halloumi_manakish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.8
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ],
    "desc": "Brown flour, 100g low-fat cheese, 80g Halloumi cheese.",
    "macros": {
      "kcal": 429,
      "pro": 35,
      "cho": 45,
      "fat": 10
    }
  },
  {
    "id": "menu_172",
    "name": "meat manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_manakeesh_meat_manakish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "brown flour, 120g meat , 100g low fat cheese.",
    "macros": {
      "kcal": 573,
      "pro": 65,
      "cho": 46,
      "fat": 14
    }
  },
  {
    "id": "menu_173",
    "name": "mix cheese manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_manakeesh_mixed_cheese_manakish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ],
    "desc": "brown flour, cheddar cheese, 100g low fat cheese.",
    "macros": {
      "kcal": 489,
      "pro": 49,
      "cho": 46,
      "fat": 12
    }
  },
  {
    "id": "menu_174",
    "name": "zaatar manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_manakeesh_za_atar_manakeesh.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2
      }
    ],
    "desc": "brown flour , thyme , olive oil.",
    "macros": {
      "kcal": 557,
      "pro": 14,
      "cho": 60,
      "fat": 29
    }
  },
  {
    "id": "menu_175",
    "name": "turkey manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_manakeesh_mixed_cheese_manakish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_176",
    "name": "zaatar&cheese manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/talabat/t_manakeesh_za_atar_manakeesh.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_177",
    "name": "arabian",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_arabian_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2
      }
    ],
    "desc": "Lettuce, rocca, cherry tomato, bell pepper, olive, cucumber, Size: L.",
    "macros": {
      "kcal": 100,
      "pro": 8,
      "cho": 14.5,
      "fat": 2
    }
  },
  {
    "id": "menu_178",
    "name": "caesar",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_caesar_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1.75
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ],
    "desc": "150g chicken, lettuce, Caesar dressing, bread. Size: L.",
    "macros": {
      "kcal": 218,
      "pro": 35.5,
      "cho": 8.5,
      "fat": 4.4
    }
  },
  {
    "id": "menu_179",
    "name": "chinese",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_chinese_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ],
    "desc": "Lettuce, bell pepper, mushrooms, cashews, sesame. Nutritional information:.",
    "macros": {
      "kcal": 272,
      "pro": 12,
      "cho": 26,
      "fat": null
    }
  },
  {
    "id": "menu_180",
    "name": "crab",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_crab_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.5
      }
    ],
    "desc": "Crab, corn, carrots, lettuce, olives, bell pepper.\\nSize: L\\nCalories 304\\nProtein 43\\nCarbohydrates 12\\nFats 10\\nSize: M\\nCalories 155\\nProtein 21.5\\nCarbohydrates.",
    "macros": {
      "kcal": 304,
      "pro": 43,
      "cho": 12,
      "fat": 10
    }
  },
  {
    "id": "menu_181",
    "name": "egg",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_egg_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ],
    "desc": "3 eggs, lettuce, cucumber, cherry tomatoes, sweet peppers, olives, lemon slices.Size: LCalories 197Protein 17Carbohydrates 9Fat 11.5Size: MCalories 101.",
    "macros": {
      "kcal": 197,
      "pro": 17,
      "cho": 9,
      "fat": 11.5
    }
  },
  {
    "id": "menu_182",
    "name": "fruits",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_fruit_salad_with_nuts.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_183",
    "name": "fruits with nuts",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_fruit_salad_with_nuts.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ],
    "desc": "Fruit salad with nuts."
  },
  {
    "id": "menu_184",
    "name": "grilled chicken",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_grilled_chicken_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ],
    "desc": "150 grams chicken, lettuce, cucumber, cherry tomatoes, sweet pepper, olives. Size: L.",
    "macros": {
      "kcal": 236,
      "pro": 36,
      "cho": 11,
      "fat": 5
    }
  },
  {
    "id": "menu_185",
    "name": "hallom",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_halloumi_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ],
    "desc": "Halloumi cheese, lettuce, olives, cherry tomatoes, sweet pepper, sun-dried tomatoes, pesto sauce, arugula. Size: L.",
    "macros": {
      "kcal": 332,
      "pro": 41,
      "cho": 14,
      "fat": 11
    }
  },
  {
    "id": "menu_186",
    "name": "jikawa",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_jigawa_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ],
    "desc": "Rocket, almonds, apple, cranberries, feta, flax seeds. Size: L.",
    "macros": {
      "kcal": 173,
      "pro": 13,
      "cho": 22.4,
      "fat": 5
    }
  },
  {
    "id": "menu_187",
    "name": "lebanese",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_lebanese_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ],
    "desc": "Parsley, pomegranate, walnuts, cherry tomatoes, olive oil, pomegranate molasses, lemon juice. Size: L.",
    "macros": {
      "kcal": 246,
      "pro": 8.5,
      "cho": 29,
      "fat": 13
    }
  },
  {
    "id": "menu_188",
    "name": "pasta",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_pasta_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ],
    "desc": "150g chicken, pasta, cherry tomatoes, corn, olives, red beans, sweet peppers. Size: L.",
    "macros": {
      "kcal": 417,
      "pro": 40,
      "cho": 49,
      "fat": 6
    }
  },
  {
    "id": "menu_189",
    "name": "quinoa",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_quinoa_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ],
    "desc": "Lettuce, cucumber, cherry tomatoes, sweet peppers, olives, quinoa. Size: L.",
    "macros": {
      "kcal": 173,
      "pro": 7.7,
      "cho": 31,
      "fat": 3
    }
  },
  {
    "id": "menu_190",
    "name": "rocca",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_rocca_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ],
    "desc": "Rocca onion mushroom cherry tomatoes Size L.",
    "macros": {
      "kcal": 63,
      "pro": 6,
      "cho": 9,
      "fat": 1.5
    }
  },
  {
    "id": "menu_191",
    "name": "russian",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_russian_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ],
    "desc": "150 grams chicken, pineapple, curry, mushrooms, light mayonnaise.",
    "macros": {
      "kcal": null,
      "pro": 38,
      "cho": 10.5,
      "fat": 5
    }
  },
  {
    "id": "menu_192",
    "name": "shi",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_caesar_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_193",
    "name": "shrimp",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_shrimp_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ],
    "desc": "150 grams of shrimp, lettuce, cherry tomatoes, olives, carrots, corn.Size: LCalories 178Protein 34Carbohydrates 11Fats 1.5Size: MPrice.",
    "macros": {
      "kcal": 178,
      "pro": 34,
      "cho": 11,
      "fat": 1.5
    }
  },
  {
    "id": "menu_194",
    "name": "smoked salmon",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_smoked_salmon_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 6
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 7
      }
    ],
    "desc": "Smoked salmon, lettuce, spinach, cucumber, onion, cherry tomatoes, avocado. Size: L.",
    "macros": {
      "kcal": 513,
      "pro": 29,
      "cho": 23.5,
      "fat": 36
    }
  },
  {
    "id": "menu_195",
    "name": "steak",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_steak_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ],
    "desc": "120g steak, lettuce, mushrooms, tomatoes, cucumber, bell peppers, cheddar cheese, olives, avocado. Size: L.",
    "macros": {
      "kcal": 305,
      "pro": 43.5,
      "cho": 12,
      "fat": 10
    }
  },
  {
    "id": "menu_196",
    "name": "tabuleh",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_tabbouleh_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1.2
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2
      }
    ],
    "desc": "Parsley, cherry tomatoes, onion, quinoa. Size: L.",
    "macros": {
      "kcal": 187,
      "pro": 10,
      "cho": 35,
      "fat": 3
    }
  },
  {
    "id": "menu_197",
    "name": "tuna",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_tuna_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ],
    "desc": "140 grams tuna, lettuce, red beans, corn, olives, cherry tomatoes, sweet pepper. Size: L.",
    "macros": {
      "kcal": 221,
      "pro": 30,
      "cho": 10.7,
      "fat": 5
    }
  },
  {
    "id": "menu_198",
    "name": "greek",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_halloumi_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ]
  },
  {
    "id": "menu_199",
    "name": "taco",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_grilled_chicken_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ]
  },
  {
    "id": "menu_200",
    "name": "taco beef",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_steak_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_201",
    "name": "beetroot",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_rocca_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ]
  },
  {
    "id": "menu_202",
    "name": "vegeetable",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_arabian_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ]
  },
  {
    "id": "menu_203",
    "name": "arabian",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_arabian_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.5
      }
    ],
    "desc": "Lettuce, rocca, cherry tomato, bell pepper, olive, cucumber, Size: L.",
    "macros": {
      "kcal": 100,
      "pro": 8,
      "cho": 14.5,
      "fat": 2
    }
  },
  {
    "id": "menu_204",
    "name": "caesar",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_caesar_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.25
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.75
      }
    ],
    "desc": "150g chicken, lettuce, Caesar dressing, bread. Size: L.",
    "macros": {
      "kcal": 218,
      "pro": 35.5,
      "cho": 8.5,
      "fat": 4.4
    }
  },
  {
    "id": "menu_205",
    "name": "chinese",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_chinese_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ],
    "desc": "Lettuce, bell pepper, mushrooms, cashews, sesame. Nutritional information:.",
    "macros": {
      "kcal": 272,
      "pro": 12,
      "cho": 26,
      "fat": null
    }
  },
  {
    "id": "menu_206",
    "name": "crab",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_crab_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 5
      }
    ],
    "desc": "Crab, corn, carrots, lettuce, olives, bell pepper.\\nSize: L\\nCalories 304\\nProtein 43\\nCarbohydrates 12\\nFats 10\\nSize: M\\nCalories 155\\nProtein 21.5\\nCarbohydrates.",
    "macros": {
      "kcal": 304,
      "pro": 43,
      "cho": 12,
      "fat": 10
    }
  },
  {
    "id": "menu_207",
    "name": "egg",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_egg_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ],
    "desc": "3 eggs, lettuce, cucumber, cherry tomatoes, sweet peppers, olives, lemon slices.Size: LCalories 197Protein 17Carbohydrates 9Fat 11.5Size: MCalories 101.",
    "macros": {
      "kcal": 197,
      "pro": 17,
      "cho": 9,
      "fat": 11.5
    }
  },
  {
    "id": "menu_208",
    "name": "fruits",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_fruit_salad_with_nuts.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_209",
    "name": "fruits with nuts",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_fruit_salad_with_nuts.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 5
      }
    ],
    "desc": "Fruit salad with nuts."
  },
  {
    "id": "menu_210",
    "name": "grilled chicken",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_grilled_chicken_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ],
    "desc": "150 grams chicken, lettuce, cucumber, cherry tomatoes, sweet pepper, olives. Size: L.",
    "macros": {
      "kcal": 236,
      "pro": 36,
      "cho": 11,
      "fat": 5
    }
  },
  {
    "id": "menu_211",
    "name": "hallom",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_halloumi_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ],
    "desc": "Halloumi cheese, lettuce, olives, cherry tomatoes, sweet pepper, sun-dried tomatoes, pesto sauce, arugula. Size: L.",
    "macros": {
      "kcal": 332,
      "pro": 41,
      "cho": 14,
      "fat": 11
    }
  },
  {
    "id": "menu_212",
    "name": "jikawa",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_jigawa_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ],
    "desc": "Rocket, almonds, apple, cranberries, feta, flax seeds. Size: L.",
    "macros": {
      "kcal": 173,
      "pro": 13,
      "cho": 22.4,
      "fat": 5
    }
  },
  {
    "id": "menu_213",
    "name": "lebanese",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_lebanese_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ],
    "desc": "Parsley, pomegranate, walnuts, cherry tomatoes, olive oil, pomegranate molasses, lemon juice. Size: L.",
    "macros": {
      "kcal": 246,
      "pro": 8.5,
      "cho": 29,
      "fat": 13
    }
  },
  {
    "id": "menu_214",
    "name": "pasta",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_pasta_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ],
    "desc": "150g chicken, pasta, cherry tomatoes, corn, olives, red beans, sweet peppers. Size: L.",
    "macros": {
      "kcal": 417,
      "pro": 40,
      "cho": 49,
      "fat": 6
    }
  },
  {
    "id": "menu_215",
    "name": "quinoa",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_quinoa_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ],
    "desc": "Lettuce, cucumber, cherry tomatoes, sweet peppers, olives, quinoa. Size: L.",
    "macros": {
      "kcal": 173,
      "pro": 7.7,
      "cho": 31,
      "fat": 3
    }
  },
  {
    "id": "menu_216",
    "name": "rocca",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_rocca_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ],
    "desc": "Rocca onion mushroom cherry tomatoes Size L.",
    "macros": {
      "kcal": 63,
      "pro": 6,
      "cho": 9,
      "fat": 1.5
    }
  },
  {
    "id": "menu_217",
    "name": "russian",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_russian_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ],
    "desc": "150 grams chicken, pineapple, curry, mushrooms, light mayonnaise.",
    "macros": {
      "kcal": null,
      "pro": 38,
      "cho": 10.5,
      "fat": 5
    }
  },
  {
    "id": "menu_218",
    "name": "shi",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_caesar_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 5
      }
    ]
  },
  {
    "id": "menu_219",
    "name": "shrimp",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_shrimp_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 5
      }
    ],
    "desc": "150 grams of shrimp, lettuce, cherry tomatoes, olives, carrots, corn.Size: LCalories 178Protein 34Carbohydrates 11Fats 1.5Size: MPrice.",
    "macros": {
      "kcal": 178,
      "pro": 34,
      "cho": 11,
      "fat": 1.5
    }
  },
  {
    "id": "menu_220",
    "name": "smoked salmon",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_smoked_salmon_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8
      }
    ],
    "desc": "Smoked salmon, lettuce, spinach, cucumber, onion, cherry tomatoes, avocado. Size: L.",
    "macros": {
      "kcal": 513,
      "pro": 29,
      "cho": 23.5,
      "fat": 36
    }
  },
  {
    "id": "menu_221",
    "name": "steak",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_steak_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 6
      }
    ],
    "desc": "120g steak, lettuce, mushrooms, tomatoes, cucumber, bell peppers, cheddar cheese, olives, avocado. Size: L.",
    "macros": {
      "kcal": 305,
      "pro": 43.5,
      "cho": 12,
      "fat": 10
    }
  },
  {
    "id": "menu_222",
    "name": "tabuleh",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_tabbouleh_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.7
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3
      }
    ],
    "desc": "Parsley, cherry tomatoes, onion, quinoa. Size: L.",
    "macros": {
      "kcal": 187,
      "pro": 10,
      "cho": 35,
      "fat": 3
    }
  },
  {
    "id": "menu_223",
    "name": "tuna",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_tuna_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ],
    "desc": "140 grams tuna, lettuce, red beans, corn, olives, cherry tomatoes, sweet pepper. Size: L.",
    "macros": {
      "kcal": 221,
      "pro": 30,
      "cho": 10.7,
      "fat": 5
    }
  },
  {
    "id": "menu_224",
    "name": "greek",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_halloumi_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_225",
    "name": "taco",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_grilled_chicken_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_226",
    "name": "taco beef",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_steak_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 6
      }
    ]
  },
  {
    "id": "menu_227",
    "name": "beetroot",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_rocca_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_228",
    "name": "vegeetable",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_salad_arabian_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_229",
    "name": "curry soup with vegetables",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_soup_curry_soup_with_vegetables.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 3.5
      }
    ],
    "desc": "onions, broccoli, potatoes, zucchini, carrot, healthy white sauce.",
    "macros": {
      "kcal": 13,
      "pro": 0.3,
      "cho": 2,
      "fat": 0.5
    }
  },
  {
    "id": "menu_230",
    "name": "broccoli soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_soup_broccoli_soup.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "Broccoli, Onion, Healthy White Sauce.",
    "macros": {
      "kcal": 15,
      "pro": 0,
      "cho": 1,
      "fat": 0
    }
  },
  {
    "id": "menu_231",
    "name": "chicken soup with broccoli",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_soup_chicken_soup_with_broccoli.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.5
      }
    ],
    "desc": "chicken 150g, onion, broccoli, white sauce.",
    "macros": {
      "kcal": 179,
      "pro": 32,
      "cho": 2,
      "fat": 4.8
    }
  },
  {
    "id": "menu_232",
    "name": "lentil soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_soup_lentil_soup.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 1.5
      }
    ],
    "desc": "lentil soup, lemon, brown toasted bread.",
    "macros": {
      "kcal": 23,
      "pro": 2,
      "cho": 4,
      "fat": 0
    }
  },
  {
    "id": "menu_233",
    "name": "mushroom soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_soup_mushroom_soup.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "mushroom, onion, healthy white sauce.",
    "macros": {
      "kcal": 11,
      "pro": 0.3,
      "cho": 0.4,
      "fat": 1
    }
  },
  {
    "id": "menu_234",
    "name": "shi soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_soup_vegetables_soup.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.25
      }
    ]
  },
  {
    "id": "menu_235",
    "name": "tofu soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_soup_tofu_soup.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "Tofu, green onions, sesame, ginger, garlic, red pepper.",
    "macros": {
      "kcal": 163,
      "pro": 5,
      "cho": 13,
      "fat": 10
    }
  },
  {
    "id": "menu_236",
    "name": "tomato soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_soup_tomato_soup.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ],
    "desc": "tomato, garlic, basil.",
    "macros": {
      "kcal": 2,
      "pro": 0,
      "cho": 0,
      "fat": 0
    }
  },
  {
    "id": "menu_237",
    "name": "vegetables soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/talabat/t_soup_vegetables_soup.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 3
      }
    ],
    "desc": "vegetables, zucchini, carrot, green onion, mushroom.",
    "macros": {
      "kcal": 9,
      "pro": 0.5,
      "cho": 2,
      "fat": 0.1
    }
  },
  {
    "id": "menu_238",
    "name": "brown toast",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_brown_toast.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 1.75
      }
    ],
    "desc": "Toasted Brown Bread, Warm and Crunchy.",
    "macros": {
      "kcal": 88,
      "pro": 3.5,
      "cho": 16.5,
      "fat": 1
    }
  },
  {
    "id": "menu_239",
    "name": "freekeh",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_freekeh.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 1.75
      }
    ],
    "desc": "Nutty freekeh grains, lightly roasted and cooked."
  },
  {
    "id": "menu_240",
    "name": "grilled potato",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_grilled_potato.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2
      }
    ],
    "desc": "Roasted potato wedges slices Smoky flavour.",
    "macros": {
      "kcal": 132,
      "pro": 3,
      "cho": 31,
      "fat": 0.2
    }
  },
  {
    "id": "menu_241",
    "name": "groats",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_jareesh.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 1.75
      }
    ],
    "desc": "Whole Jareesh, hearty and nutritious grains.",
    "macros": {
      "kcal": 125,
      "pro": 4.5,
      "cho": 28.2,
      "fat": 0
    }
  },
  {
    "id": "menu_242",
    "name": "mashed potato",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_mashed_potatoes.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 1.75
      }
    ],
    "desc": "Creamy, smooth, and buttery mashed potatoes.",
    "macros": {
      "kcal": 165,
      "pro": 3.5,
      "cho": 27,
      "fat": 5
    }
  },
  {
    "id": "menu_243",
    "name": "mashed potato&beetroot",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_mashed_potatoes_with_beetroot.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ],
    "desc": "Mashed potatoes mixed with sweet beetroot.",
    "macros": {
      "kcal": 169,
      "pro": null,
      "cho": 28,
      "fat": 5
    }
  },
  {
    "id": "menu_244",
    "name": "mashed potato&cheese",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_mashed_potato_with_cheese.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ],
    "desc": "Mashed potatoes mixed with melted cheese.",
    "macros": {
      "kcal": 180,
      "pro": 6.5,
      "cho": 28,
      "fat": 5
    }
  },
  {
    "id": "menu_245",
    "name": "mashed potato&herbs",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_herbed_mashed_potatoes.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ],
    "desc": "Mashed potatoes flavored with fresh herbs."
  },
  {
    "id": "menu_246",
    "name": "salad",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_salad.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 1.75
      }
    ],
    "desc": "Fresh mixed salad with seasonal vegetables.",
    "macros": {
      "kcal": 18,
      "pro": 0.7,
      "cho": 2.6,
      "fat": 0.8
    }
  },
  {
    "id": "menu_247",
    "name": "sauteed vegetables",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_saut_ed_vegetables.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ],
    "desc": "Carefully selected fresh vegetables including corn, broccoli, zucchini, and carrots, sautéed with light spices to preserve their natural flavor.",
    "macros": {
      "kcal": 25,
      "pro": 1.3,
      "cho": 5.2,
      "fat": 0.2
    }
  },
  {
    "id": "menu_248",
    "name": "white rice",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_white_rice.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 1.75
      }
    ],
    "desc": "Fluffy, steamed, and tender white rice.",
    "macros": {
      "kcal": 195,
      "pro": 4,
      "cho": 43,
      "fat": 0.5
    }
  },
  {
    "id": "menu_249",
    "name": "white rice & vegetables",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_white_rice_with_vegetables.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ],
    "desc": "White Rice Cooked With Mixed Vegetables.",
    "macros": {
      "kcal": 200,
      "pro": 4.2,
      "cho": 45,
      "fat": 0.5
    }
  },
  {
    "id": "menu_250",
    "name": "wedges chicken L",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_large_chicken_wedges.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ],
    "desc": "100g chicken, 150g potatoes, special sauce.",
    "macros": {
      "kcal": 424,
      "pro": 50,
      "cho": 21,
      "fat": null
    }
  },
  {
    "id": "menu_251",
    "name": "wedges chicken S",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_small_chicken_wedges.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2
      }
    ],
    "desc": "50g chicken, 100g potatoes, special sauce."
  },
  {
    "id": "menu_252",
    "name": "greek mashed potato",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/talabat/t_carbs_greek_mashed_potatoes.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3
      }
    ],
    "desc": "Smooth mashed potatoes in a traditional Greek style with fresh cherry tomatoes, colorful bell peppers, and delicious black olives.",
    "macros": {
      "kcal": 190,
      "pro": 3.8,
      "cho": 30,
      "fat": 6
    }
  },
  {
    "id": "menu_253",
    "name": "omellete&spinach",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_meals_spinach_omelette_meal.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "4 eggs, spinach, cucumber, tomato, toast.",
    "macros": {
      "kcal": 422,
      "pro": 30,
      "cho": 23,
      "fat": 23
    }
  },
  {
    "id": "menu_254",
    "name": "breakfast box",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_meals_breakfast_box.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.75
      }
    ],
    "desc": "Turkey, Halloumi cheese, salad, two eggs, toast bread.",
    "macros": {
      "kcal": 509,
      "pro": 41.5,
      "cho": 22,
      "fat": 29
    }
  },
  {
    "id": "menu_255",
    "name": "omellete&spinach&mushroom",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_meals_mushroom_and_spinach_omelette_meal.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "4 eggs, mushrooms, spinach, turkey, vegetable box (cucumber and tomatoes), toast.",
    "macros": {
      "kcal": 424,
      "pro": 31,
      "cho": 23,
      "fat": 23
    }
  },
  {
    "id": "menu_256",
    "name": "omellete",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_meals_omelette_meal.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "4 eggs, vegetable box (cucumber, tomato), toast.",
    "macros": {
      "kcal": 413,
      "pro": 29,
      "cho": 21,
      "fat": 22.5
    }
  },
  {
    "id": "menu_257",
    "name": "omellete&cheese",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_meals_omelette_meal_with_cheese.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "4 eggs, cheese, vegetable box (cucumber, tomato), toast.",
    "macros": {
      "kcal": 459,
      "pro": 35,
      "cho": 22,
      "fat": 23
    }
  },
  {
    "id": "menu_258",
    "name": "omellete&mushroom",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_meals_omelet_meal_with_mushrooms.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "4 eggs, mushrooms, vegetable box (cucumber, tomatoes), toast.",
    "macros": {
      "kcal": 415,
      "pro": 29,
      "cho": 21,
      "fat": 22.5
    }
  },
  {
    "id": "menu_259",
    "name": "omellete&turkey",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_meals_omelette_meal_with_turkey.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "4 eggs, Turkey, vegetable box (cucumber and tomato), toasted breadcalories 436protein 34carbohydrates 21.5fat 23.",
    "macros": {
      "kcal": 436,
      "pro": 34,
      "cho": 21.5,
      "fat": 23
    }
  },
  {
    "id": "menu_260",
    "name": "omellete&vegetables",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_meals_vegetable_omelet_meal.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "4 eggs, vegetables, side of cucumber, tomatoes, toasted bread.",
    "macros": {
      "kcal": 414,
      "pro": 29,
      "cho": 22,
      "fat": 22.5
    }
  },
  {
    "id": "menu_261",
    "name": "mix cheese",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_meals_omelette_meal_with_cheese.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_262",
    "name": "hallom",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_halloumi_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_263",
    "name": "areesh",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_areesh_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "80g Areesh, sauce, tomatoes, cucumber, lettuce, toasted bread.",
    "macros": {
      "kcal": 286,
      "pro": 12,
      "cho": null,
      "fat": 4.5
    }
  },
  {
    "id": "menu_264",
    "name": "egg sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_egg_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ],
    "desc": "3 eggs, sauce, lettuce, French bread.",
    "macros": {
      "kcal": 467,
      "pro": 24,
      "cho": 48,
      "fat": 18
    }
  },
  {
    "id": "menu_265",
    "name": "hallom sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_halloumi_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "80 grams halloumi, cucumber, tomato, olives, pesto sauce, arugula, toasted bread.",
    "macros": {
      "kcal": 353,
      "pro": 14,
      "cho": 47.5,
      "fat": 13
    }
  },
  {
    "id": "menu_266",
    "name": "omellete",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_omelette_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ],
    "desc": "3 eggs, lettuce, French bread.",
    "macros": {
      "kcal": 460,
      "pro": 24,
      "cho": 48,
      "fat": 18
    }
  },
  {
    "id": "menu_267",
    "name": "omellete&cheese",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_cheese_omelette_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "3 eggs, lettuce, cheese, French bread.",
    "macros": {
      "kcal": 509,
      "pro": 30,
      "cho": 48.5,
      "fat": 18.5
    }
  },
  {
    "id": "menu_268",
    "name": "omellete&mushroom",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_omelette_sandwich_with_mushrooms.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "3 eggs, lettuce, mushrooms, French bread.",
    "macros": {
      "kcal": 471,
      "pro": 24,
      "cho": 49,
      "fat": 18
    }
  },
  {
    "id": "menu_269",
    "name": "omellete&spinach",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_omelette_with_spinach_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "3 eggs ,lettuce ,spinach ,french bread.",
    "macros": {
      "kcal": 471,
      "pro": 24,
      "cho": 48.5,
      "fat": 18
    }
  },
  {
    "id": "menu_270",
    "name": "omellete&turkey",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_omelet_sandwich_with_turkey.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "3 eggs, lettuce, turkey, French bread.",
    "macros": {
      "kcal": 477,
      "pro": 27.8,
      "cho": 48,
      "fat": 18
    }
  },
  {
    "id": "menu_271",
    "name": "omellete&vegetables",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_vegetable_omelette_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "3 eggs, lettuce, vegetables, and French bread.",
    "macros": {
      "kcal": 464,
      "pro": 24,
      "cho": 48.5,
      "fat": 18
    }
  },
  {
    "id": "menu_272",
    "name": "omellete&mushroom&spinach",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_omelette_sandwich_with_mushrooms_and_spinach.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "3 eggs, lettuce, mushrooms, spinach, French bread.",
    "macros": {
      "kcal": 461,
      "pro": 24,
      "cho": 48,
      "fat": 18
    }
  },
  {
    "id": "menu_273",
    "name": "tuna sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_tuna_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.6
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3
      }
    ],
    "desc": "140 grams tuna, sauce, cucumber, olives, beans, corn, French bread.",
    "macros": {
      "kcal": 392,
      "pro": 32,
      "cho": 47.8,
      "fat": 6.5
    }
  },
  {
    "id": "menu_274",
    "name": "turkey sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_turkey_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "63g turkey, sauce, tomatoes, lettuce, cheddar cheese, French bread.",
    "macros": {
      "kcal": 305,
      "pro": 21,
      "cho": 47,
      "fat": 4.5
    }
  },
  {
    "id": "menu_275",
    "name": "turkey&labanneh",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_turkey_and_labneh_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "63g turkey, labneh, olives, tomatoes, lettuce, baguette.",
    "macros": {
      "kcal": 326,
      "pro": 22,
      "cho": 48,
      "fat": 6
    }
  },
  {
    "id": "menu_276",
    "name": "boiled egg",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_boiled_egg_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ],
    "desc": "3 eggs, sauce, lettuce, tomatoes, French bread.",
    "macros": {
      "kcal": 412,
      "pro": 17.5,
      "cho": 48,
      "fat": 25
    }
  },
  {
    "id": "menu_277",
    "name": "club sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_turkey_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_278",
    "name": "mix cheese",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_cheese_omelette_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_279",
    "name": "labneh&zaatar",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_turkey_and_labneh_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ]
  },
  {
    "id": "menu_280",
    "name": "hallom&turkey",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/talabat/t_breakfast_sandwiches_halloumi_sandwich.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3
      }
    ]
  },
  {
    "id": "menu_281",
    "name": "boiled egg with avocado",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_american_breakfast_poached_egg_with_avocado_and_toast.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "Brown toast, 50g avocado, poached egg.",
    "macros": {
      "kcal": 180,
      "pro": 12,
      "cho": 15,
      "fat": 9
    }
  },
  {
    "id": "menu_282",
    "name": "cheery tomatoes with feta",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_american_breakfast_cherry_tomatoes_with_feta_cheese_and_toast.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "Brown toast, 50 grams avocado, feta cheese, cherry tomatoes.",
    "macros": {
      "kcal": 135,
      "pro": 4,
      "cho": 14,
      "fat": 6
    }
  },
  {
    "id": "menu_283",
    "name": "mushroom with avocado",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_american_breakfast_mushroom_with_avocado_and_toast.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "Brown toast, 50 grams avocado, mushrooms.",
    "macros": {
      "kcal": 130,
      "pro": 7,
      "cho": 17,
      "fat": 6
    }
  },
  {
    "id": "menu_284",
    "name": "vegetables with avocado",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_american_breakfast_vegetables_with_avocado_and_toast.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ],
    "desc": "brown toast, 50g avocado, vegetables.",
    "macros": {
      "kcal": 233,
      "pro": 6,
      "cho": 26.5,
      "fat": 13
    }
  },
  {
    "id": "menu_285",
    "name": "peanut butter & strawberry",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_american_breakfast_cherry_tomatoes_with_feta_cheese_and_toast.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_286",
    "name": "scrambled egg",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_american_breakfast_poached_egg_with_avocado_and_toast.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_287",
    "name": "cream cheese&honey",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_american_breakfast_cherry_tomatoes_with_feta_cheese_and_toast.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_288",
    "name": "avocado&chickpeas",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_american_breakfast_vegetables_with_avocado_and_toast.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_289",
    "name": "banana&honey",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/talabat/t_oats_oats_with_banana_and_honey.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ],
    "desc": "150g oats, milk.",
    "macros": {
      "kcal": 250,
      "pro": 14,
      "cho": 38,
      "fat": 7
    }
  },
  {
    "id": "menu_290",
    "name": "chocolate",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/talabat/t_oats_oats_with_chocolate.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.75
      }
    ],
    "desc": "150 grams of oats, milk.",
    "macros": {
      "kcal": 289,
      "pro": 5,
      "cho": 30,
      "fat": 13
    }
  },
  {
    "id": "menu_291",
    "name": "dates & peanut butter",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/talabat/t_oats_oats_with_dates_and_peanut_butter.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "150 grams of oats, milk.",
    "macros": {
      "kcal": 611,
      "pro": 45,
      "cho": 72,
      "fat": 17
    }
  },
  {
    "id": "menu_292",
    "name": "fruits",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/talabat/t_oats_oats_fruits.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ],
    "desc": "150g oats, milk.",
    "macros": {
      "kcal": 451,
      "pro": 39.5,
      "cho": 56,
      "fat": 7
    }
  },
  {
    "id": "menu_293",
    "name": "nuts",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/talabat/t_oats_nutty_oats.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ],
    "desc": "150 grams of oats, milk.",
    "macros": {
      "kcal": 567,
      "pro": 43,
      "cho": 59,
      "fat": 17.5
    }
  },
  {
    "id": "menu_294",
    "name": "shi",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/talabat/t_oats_oats_fruits.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5
      }
    ]
  },
  {
    "id": "menu_295",
    "name": "strawberry",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/talabat/t_oats_oats_strawberry.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ],
    "desc": "150g oats, milk.",
    "macros": {
      "kcal": 456,
      "pro": 40,
      "cho": 57.5,
      "fat": 7
    }
  },
  {
    "id": "menu_296",
    "name": "tiramisu",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/talabat/t_oats_oats_tiramisu.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.25
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.75
      }
    ],
    "desc": "150g oats, milk.",
    "macros": {
      "kcal": 445,
      "pro": 39.5,
      "cho": 55,
      "fat": 7
    }
  },
  {
    "id": "menu_297",
    "name": "banana",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_pancakes_banana_pancakes.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.8
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "150g oats, 3 eggs.",
    "macros": {
      "kcal": 591,
      "pro": 53,
      "cho": 70,
      "fat": 20
    }
  },
  {
    "id": "menu_298",
    "name": "chocolate",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_pancakes_chocolate_pancakes.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ],
    "desc": "150 grams oats, 3 eggs.",
    "macros": {
      "kcal": 360,
      "pro": 49,
      "cho": 18,
      "fat": 17
    }
  },
  {
    "id": "menu_299",
    "name": "cinnamon",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_pancakes_cinnamon_pancakes.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.8
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ],
    "desc": "150g oats, 3 eggs.",
    "macros": {
      "kcal": 598,
      "pro": 52.5,
      "cho": 49,
      "fat": 20
    }
  },
  {
    "id": "menu_300",
    "name": "mango",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_pancakes_mango_pancakes.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ],
    "desc": "150g Oats, 3 Eggs.",
    "macros": {
      "kcal": 652,
      "pro": 53,
      "cho": 62.5,
      "fat": 20
    }
  },
  {
    "id": "menu_301",
    "name": "shi",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_pancakes_chocolate_pancakes.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.75
      }
    ]
  },
  {
    "id": "menu_302",
    "name": "strawberry",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/talabat/t_pancakes_strawberry_pancakes.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ],
    "desc": "150g oats, 3 eggs.",
    "macros": {
      "kcal": 534,
      "pro": 53,
      "cho": 55,
      "fat": 20
    }
  },
  {
    "id": "menu_303",
    "name": "shi",
    "categoryId": "protein-shake",
    "categoryAr": "مشروبات البروتين (Protein Shake)",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_protein_shakes_mix_berry_protein_shake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_304",
    "name": "banana",
    "categoryId": "protein-shake",
    "categoryAr": "مشروبات البروتين (Protein Shake)",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_protein_shakes_banana_protein_shake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "Creamy banana.",
    "macros": {
      "kcal": 250,
      "pro": 30,
      "cho": 21,
      "fat": 0
    }
  },
  {
    "id": "menu_305",
    "name": "mix berries",
    "categoryId": "protein-shake",
    "categoryAr": "مشروبات البروتين (Protein Shake)",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_protein_shakes_mix_berry_protein_shake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ],
    "desc": "Mixed berry.",
    "macros": {
      "kcal": 227,
      "pro": 35.5,
      "cho": 20,
      "fat": 0.8
    }
  },
  {
    "id": "menu_306",
    "name": "nuts",
    "categoryId": "protein-shake",
    "categoryAr": "مشروبات البروتين (Protein Shake)",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_protein_shakes_nut_protein_shake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ],
    "desc": "Nutty.",
    "macros": {
      "kcal": 160,
      "pro": 35,
      "cho": 20,
      "fat": 3
    }
  },
  {
    "id": "menu_307",
    "name": "strawberry",
    "categoryId": "protein-shake",
    "categoryAr": "مشروبات البروتين (Protein Shake)",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_protein_shakes_strawberry_protein_shake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3
      }
    ],
    "desc": "Sweet and fruity strawberry.",
    "macros": {
      "kcal": 226,
      "pro": 35.5,
      "cho": 20,
      "fat": 0.8
    }
  },
  {
    "id": "menu_308",
    "name": "boom",
    "categoryId": "bulking-drinks",
    "categoryAr": "مشروبات التضخيم (Bulking Drinks)",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_protein_shakes_banana_protein_shake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_309",
    "name": "strong",
    "categoryId": "bulking-drinks",
    "categoryAr": "مشروبات التضخيم (Bulking Drinks)",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_protein_shakes_nut_protein_shake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_310",
    "name": "XXL",
    "categoryId": "bulking-drinks",
    "categoryAr": "مشروبات التضخيم (Bulking Drinks)",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_protein_shakes_mix_berry_protein_shake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_311",
    "name": "avocado&dates",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_avocado_and_dates.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.75
      }
    ],
    "desc": "Avocado Juice Sweetened Naturally With Dates.",
    "macros": {
      "kcal": 301,
      "pro": 8,
      "cho": 40.5,
      "fat": 15
    }
  },
  {
    "id": "menu_312",
    "name": "avocado",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_avocado.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ],
    "desc": "Creamy and Smooth Avocado Juice.",
    "macros": {
      "kcal": 232,
      "pro": 7,
      "cho": 22,
      "fat": 15
    }
  },
  {
    "id": "menu_313",
    "name": "kiwi&lemon",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_kiwi_and_lemon.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.25
      }
    ],
    "desc": "Kiwi and Lemon.",
    "macros": {
      "kcal": 90,
      "pro": 2.5,
      "cho": 25,
      "fat": 1
    }
  },
  {
    "id": "menu_314",
    "name": "lemon&basil",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_lemon_and_basil.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2
      }
    ],
    "desc": "Lemon Juice Infused With Aromatic Basil Leaves.",
    "macros": {
      "kcal": 44,
      "pro": 1.7,
      "cho": 14,
      "fat": 0.5
    }
  },
  {
    "id": "menu_315",
    "name": "lemon&ment",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_lemon_and_mint_juice.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 1.5
      }
    ],
    "desc": "Lemon and Mint.",
    "macros": {
      "kcal": 44,
      "pro": 1.5,
      "cho": 14,
      "fat": 0.5
    }
  },
  {
    "id": "menu_316",
    "name": "mango",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_mango_juice.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ],
    "desc": "Fresh and Sweet Mango Juice.",
    "macros": {
      "kcal": 174,
      "pro": 5,
      "cho": 37.5,
      "fat": 1
    }
  },
  {
    "id": "menu_317",
    "name": "orange",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_orange_juice.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 1.5
      }
    ],
    "desc": "Orange Juice.",
    "macros": {
      "kcal": 254,
      "pro": 5,
      "cho": 64,
      "fat": 0.5
    }
  },
  {
    "id": "menu_318",
    "name": "pineapple&coconut",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_pineapple_and_coconut_juice.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ],
    "desc": "Refreshing Tropical Juice Blend Combining Sweet Pineapple With Creamy Coconut for a Delightful and Invigorating Beverage.",
    "macros": {
      "kcal": 166,
      "pro": 1,
      "cho": 24.5,
      "fat": 2
    }
  },
  {
    "id": "menu_319",
    "name": "strawberry&mango",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_strawberry_and_mango.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ],
    "desc": "Strawberry and Mango."
  },
  {
    "id": "menu_320",
    "name": "strawberry",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_strawberry_juice.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ],
    "desc": "A sweet and vibrant strawberry juice.",
    "macros": {
      "kcal": 120,
      "pro": 6,
      "cho": 25,
      "fat": 0.7
    }
  },
  {
    "id": "menu_321",
    "name": "V.C.S",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_orange_juice.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2
      }
    ]
  },
  {
    "id": "menu_322",
    "name": "vitamin C",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_orange_juice.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_323",
    "name": "lemon",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_lemon_and_mint_juice.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2
      }
    ]
  },
  {
    "id": "menu_324",
    "name": "pomegranate",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_juice_strawberry_juice.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 1.75
      }
    ]
  },
  {
    "id": "menu_325",
    "name": "cheese cake",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_cheesecake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ],
    "desc": "Based on an oat crust, and a cream made from light cream cheese with natural sweetener. Topped with a layer of fresh fruits.",
    "macros": {
      "kcal": 272,
      "pro": 2,
      "cho": 25,
      "fat": 15
    }
  },
  {
    "id": "menu_326",
    "name": "chocolate balls",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_chocolate_balls.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ],
    "desc": "Bite-sized chocolate balls covered in cocoa or nuts.",
    "macros": {
      "kcal": 487,
      "pro": 9,
      "cho": 21,
      "fat": 43
    }
  },
  {
    "id": "menu_327",
    "name": "chocolate bar",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_chocolate_bar.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ],
    "desc": "Healthy chocolate bar with oats and nut butter, covered in dark chocolate.",
    "macros": {
      "kcal": 544,
      "pro": 7.5,
      "cho": 22,
      "fat": 50
    }
  },
  {
    "id": "menu_328",
    "name": "lazy cake",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_lazy_cake.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ],
    "desc": "Digestive biscuits, dark chocolate, milk.",
    "macros": {
      "kcal": 1,
      "pro": 4,
      "cho": 41,
      "fat": 15.8
    }
  },
  {
    "id": "menu_329",
    "name": "pudding",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.8
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ],
    "desc": "A creamy, silky, and sweet pudding dessert."
  },
  {
    "id": "menu_330",
    "name": "snickers bar",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_snickers_bar.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ],
    "desc": "Healthy and delicious Snickers bar made from peanut butter, premium nuts, and fresh dates, dipped in a rich dark chocolate coating."
  },
  {
    "id": "menu_331",
    "name": "brownie",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_chocolate_brownie.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ],
    "desc": "A healthy and rich chocolate brownie, prepared with cocoa, almonds, and milk."
  },
  {
    "id": "menu_332",
    "name": "berry S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 1.5
      }
    ]
  },
  {
    "id": "menu_333",
    "name": "berry M",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_334",
    "name": "berry XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8
      }
    ]
  },
  {
    "id": "menu_335",
    "name": "chocolate S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 1.5
      }
    ]
  },
  {
    "id": "menu_336",
    "name": "chocolate M",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_337",
    "name": "chocolate XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8
      }
    ]
  },
  {
    "id": "menu_338",
    "name": "mango S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 1.5
      }
    ]
  },
  {
    "id": "menu_339",
    "name": "mango M",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_340",
    "name": "mango XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8
      }
    ]
  },
  {
    "id": "menu_341",
    "name": "pistachio S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 1.5
      }
    ]
  },
  {
    "id": "menu_342",
    "name": "pistachio M",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4
      }
    ]
  },
  {
    "id": "menu_343",
    "name": "pistachio XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8
      }
    ]
  },
  {
    "id": "menu_344",
    "name": "shi S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2
      }
    ]
  },
  {
    "id": "menu_345",
    "name": "shi M",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5
      }
    ]
  },
  {
    "id": "menu_346",
    "name": "shi XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/talabat/t_dessert_pudding.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 10
      }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    SHI_MENU_GROUPS: window.SHI_MENU_GROUPS,
    SHI_MENU_CATEGORIES: window.SHI_MENU_CATEGORIES,
    SHI_MENU_ITEMS: window.SHI_MENU_ITEMS
  };
}
