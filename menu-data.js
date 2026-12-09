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
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_002",
    "name": "BBQ chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_003",
    "name": "cajun chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_004",
    "name": "cashew chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_005",
    "name": "chicken masala",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_006",
    "name": "chinese chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_007",
    "name": "chipotle chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_008",
    "name": "creamy broccoli chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_009",
    "name": "creamy chicken balls",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_010",
    "name": "creamy chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_011",
    "name": "creamy chicken with spinach",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_012",
    "name": "curry chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_013",
    "name": "honey mustard chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_014",
    "name": "italian chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_015",
    "name": "mushroom chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_016",
    "name": "mushroom gravy chicken balls",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_017",
    "name": "mexican chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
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
    ]
  },
  {
    "id": "menu_018",
    "name": "peanut butter chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_019",
    "name": "shi chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_020",
    "name": "sizzling chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_021",
    "name": "smoked chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_022",
    "name": "stroganoff chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_023",
    "name": "sweet chili chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_024",
    "name": "tandoori chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_025",
    "name": "teriyaki chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_026",
    "name": "tikka chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_027",
    "name": "white lemon chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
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
    "id": "menu_028",
    "name": "grilled chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_029",
    "name": "pesto chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_030",
    "name": "peri peri chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_031",
    "name": "chicken with dried tomato",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_032",
    "name": "buffalo chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_033",
    "name": "stew chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_034",
    "name": "chili lime chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_035",
    "name": "shawerma chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_036",
    "name": "chicken roll",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_037",
    "name": "butter chicken",
    "categoryId": "chicken-meal",
    "categoryAr": "وجبات الدجاج",
    "group": "mains",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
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
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_039",
    "name": "broccoli",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_040",
    "name": "chipotle",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_041",
    "name": "curry",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_042",
    "name": "herbs",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_043",
    "name": "lemon",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_044",
    "name": "mushroom",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_045",
    "name": "meat balls with thini",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_046",
    "name": "meat balls with tomato",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_047",
    "name": "sizzling",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_048",
    "name": "smoked",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_049",
    "name": "stew",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_050",
    "name": "stroganoff",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_051",
    "name": "teriyaki",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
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
    "id": "menu_052",
    "name": "grilled",
    "categoryId": "meat-meal",
    "categoryAr": "وجبات اللحوم",
    "group": "mains",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.0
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
    "img": "assets/images/meal_beef.jpg",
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
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_055",
    "name": "broccoli fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_056",
    "name": "cashew salmon",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_057",
    "name": "chinese shrimp",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_058",
    "name": "fish masala",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_059",
    "name": "fish saydieh",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_060",
    "name": "grilled fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_061",
    "name": "lemon fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_062",
    "name": "lemon salmon",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_063",
    "name": "peanut butter shrimp",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_064",
    "name": "salmon saydieh",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_065",
    "name": "buffalo shrimp",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_066",
    "name": "shrimp masala",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_067",
    "name": "shrimp saydieh",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_068",
    "name": "singai fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_069",
    "name": "spinach salmon",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_070",
    "name": "sweet chili salmon",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_071",
    "name": "sweet chili shrimp",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_072",
    "name": "thini fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_073",
    "name": "vegetables fish",
    "categoryId": "fish-meal",
    "categoryAr": "وجبات السمك والمأكولات البحرية",
    "group": "mains",
    "img": "assets/images/meal_salmon.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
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
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_075",
    "name": "beef bamiyeh",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_076",
    "name": "beef kabseh",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_077",
    "name": "beef mlokheyeh",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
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
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_079",
    "name": "chicken mlokheyeh",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_080",
    "name": "green beans",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_081",
    "name": "musakan roll",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_082",
    "name": "spinach",
    "categoryId": "daily-meal",
    "categoryAr": "الوجبات اليومية والطبخ البيتي",
    "group": "mains",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_083",
    "name": "tandoori beef kabab",
    "categoryId": "bbq",
    "categoryAr": "المشاوي (BBQ)",
    "group": "mains",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_084",
    "name": "tandoori chicken kabab",
    "categoryId": "bbq",
    "categoryAr": "المشاوي (BBQ)",
    "group": "mains",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_085",
    "name": "chicken&thyme",
    "categoryId": "bbq",
    "categoryAr": "المشاوي (BBQ)",
    "group": "mains",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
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
        "price": 5.0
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
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_089",
    "name": "tofu with sauteed mushroom",
    "categoryId": "vegetarian",
    "categoryAr": "الوجبات النباتية",
    "group": "mains",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_090",
    "name": "zinger chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_091",
    "name": "buffalo chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_092",
    "name": "classic chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_093",
    "name": "mexican chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_094",
    "name": "chinese mushroom chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_095",
    "name": "roca honeymaster chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_096",
    "name": "shi chicken burger",
    "categoryId": "chicken-burger",
    "categoryAr": "برجر الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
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
    "img": "assets/images/variety_chicken.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_098",
    "name": "avocado",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_099",
    "name": "buffalo",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_100",
    "name": "classic",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_101",
    "name": "mexican",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_102",
    "name": "chinese mushroom",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_103",
    "name": "roca",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_104",
    "name": "steak",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_105",
    "name": "american",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_106",
    "name": "creamy mushroom",
    "categoryId": "beef-burger",
    "categoryAr": "برجر اللحم",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_107",
    "name": "BBQ chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_108",
    "name": "chipotle chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_109",
    "name": "honey mustard chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_110",
    "name": "italian chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_111",
    "name": "kabab rab chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_112",
    "name": "mushroom chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_113",
    "name": "peri peri rab chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_114",
    "name": "quesadilla chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_115",
    "name": "shawerma chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_116",
    "name": "smoked chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_117",
    "name": "taco chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_118",
    "name": "tandoori rab chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_119",
    "name": "zinger chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_120",
    "name": "mexican chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_121",
    "name": "buffalo chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_122",
    "name": "pesto chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_123",
    "name": "grilled chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_124",
    "name": "fajita chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_126",
    "name": "tikka chicken",
    "categoryId": "chicken-sandwich",
    "categoryAr": "ساندويتش وراب الدجاج",
    "group": "burgers-sandwiches",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_127",
    "name": "BBQ",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_128",
    "name": "chipotle",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_129",
    "name": "mushroom",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_130",
    "name": "quesadilla",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_131",
    "name": "shawerma",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_132",
    "name": "shi",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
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
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_134",
    "name": "taco",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_135",
    "name": "teriyaki",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_136",
    "name": "tandoori kabab rab",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_137",
    "name": "smoked",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_138",
    "name": "grilled rab",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_139",
    "name": "philly cheese steak",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_140",
    "name": "mexican",
    "categoryId": "beef-sandwich",
    "categoryAr": "ساندويتش وراب اللحم والبحري",
    "group": "burgers-sandwiches",
    "img": "assets/images/meal_beef_kofta.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_141",
    "name": "beef steak fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_142",
    "name": "chicken fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_143",
    "name": "salmon fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 6.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_144",
    "name": "shrimp fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_145",
    "name": "vegetables fried rice",
    "categoryId": "fried-rice",
    "categoryAr": "الأرز المقلي الصحي (Fried Rice)",
    "group": "pasta-rice",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_146",
    "name": "peri peri pasta",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/meal_next_plate.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_147",
    "name": "chicken chinese noodles",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/meal_next_plate.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_148",
    "name": "fettuccine",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/meal_next_plate.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_149",
    "name": "penne arabiata",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/meal_next_plate.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_150",
    "name": "pesto pasta",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/meal_next_plate.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_151",
    "name": "shi pasta",
    "categoryId": "chicken-pasta",
    "categoryAr": "باستا الدجاج",
    "group": "pasta-rice",
    "img": "assets/images/meal_next_plate.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_152",
    "name": "beef chinese noodles",
    "categoryId": "beef-pasta",
    "categoryAr": "باستا اللحم",
    "group": "pasta-rice",
    "img": "assets/images/meal_next_plate.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_153",
    "name": "beef taco pasta",
    "categoryId": "beef-pasta",
    "categoryAr": "باستا اللحم",
    "group": "pasta-rice",
    "img": "assets/images/meal_next_plate.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_154",
    "name": "spaghetti bolognese",
    "categoryId": "beef-pasta",
    "categoryAr": "باستا اللحم",
    "group": "pasta-rice",
    "img": "assets/images/meal_next_plate.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_155",
    "name": "roze shrimp pasta",
    "categoryId": "shrimp-pasta",
    "categoryAr": "باستا الجمبري",
    "group": "pasta-rice",
    "img": "assets/images/meal_salmon.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_156",
    "name": "shrimp chinese noodles",
    "categoryId": "shrimp-pasta",
    "categoryAr": "باستا الجمبري",
    "group": "pasta-rice",
    "img": "assets/images/meal_salmon.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_157",
    "name": "shrimp fettccine",
    "categoryId": "shrimp-pasta",
    "categoryAr": "باستا الجمبري",
    "group": "pasta-rice",
    "img": "assets/images/meal_salmon.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_158",
    "name": "shrimp pesto",
    "categoryId": "shrimp-pasta",
    "categoryAr": "باستا الجمبري",
    "group": "pasta-rice",
    "img": "assets/images/meal_salmon.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_159",
    "name": "alfredo pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_160",
    "name": "BBQ pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_161",
    "name": "beef pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_162",
    "name": "daynamite shrimp pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_163",
    "name": "margherita pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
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
    ]
  },
  {
    "id": "menu_164",
    "name": "pesto pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_165",
    "name": "stroganof pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_166",
    "name": "vegetables pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_167",
    "name": "zinger pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_168",
    "name": "shrimp pesto pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 5.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_169",
    "name": "salami pizza",
    "categoryId": "pizza",
    "categoryAr": "البيتزا الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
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
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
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
    "img": "assets/images/meal_hero_detail.png",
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
    ]
  },
  {
    "id": "menu_172",
    "name": "meat manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_173",
    "name": "mix cheese manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_174",
    "name": "zaatar manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.0
      }
    ]
  },
  {
    "id": "menu_175",
    "name": "turkey manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_176",
    "name": "zaatar&cheese manakeesh",
    "categoryId": "manakeesh",
    "categoryAr": "المناقيش الصحية",
    "group": "pizza-manakeesh",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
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
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.0
      }
    ]
  },
  {
    "id": "menu_178",
    "name": "caesar",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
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
    ]
  },
  {
    "id": "menu_179",
    "name": "chinese",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_180",
    "name": "crab",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_181",
    "name": "egg",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_182",
    "name": "fruits",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.0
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
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_184",
    "name": "grilled chicken",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_185",
    "name": "hallom",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_186",
    "name": "jikawa",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_187",
    "name": "lebanese",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_188",
    "name": "pasta",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_189",
    "name": "quinoa",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_190",
    "name": "rocca",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_191",
    "name": "russian",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_192",
    "name": "shi",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.0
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
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_194",
    "name": "smoked salmon",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 6.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 7.0
      }
    ]
  },
  {
    "id": "menu_195",
    "name": "steak",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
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
    "id": "menu_196",
    "name": "tabuleh",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1.2
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.0
      }
    ]
  },
  {
    "id": "menu_197",
    "name": "tuna",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_198",
    "name": "greek",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_199",
    "name": "taco",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_200",
    "name": "taco beef",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_201",
    "name": "beetroot",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_202",
    "name": "vegeetable",
    "categoryId": "salad-m",
    "categoryAr": "سلطات — حجم وسط (M)",
    "group": "salads-soups",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_203",
    "name": "arabian",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_204",
    "name": "caesar",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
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
    ]
  },
  {
    "id": "menu_205",
    "name": "chinese",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_206",
    "name": "crab",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_207",
    "name": "egg",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_208",
    "name": "fruits",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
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
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_210",
    "name": "grilled chicken",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_211",
    "name": "hallom",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_212",
    "name": "jikawa",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_213",
    "name": "lebanese",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_214",
    "name": "pasta",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_215",
    "name": "quinoa",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_216",
    "name": "rocca",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_217",
    "name": "russian",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_218",
    "name": "shi",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_219",
    "name": "shrimp",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_220",
    "name": "smoked salmon",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8.0
      }
    ]
  },
  {
    "id": "menu_221",
    "name": "steak",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 5.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_222",
    "name": "tabuleh",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 2.7
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_223",
    "name": "tuna",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.5
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_224",
    "name": "greek",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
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
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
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
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 5.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 6.0
      }
    ]
  },
  {
    "id": "menu_227",
    "name": "beetroot",
    "categoryId": "salad-l",
    "categoryAr": "سلطات — حجم كبير (L)",
    "group": "salads-soups",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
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
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 4.0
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
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_230",
    "name": "broccoli soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_231",
    "name": "chicken soup with broccoli",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_232",
    "name": "lentil soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 1.5
      }
    ]
  },
  {
    "id": "menu_233",
    "name": "mushroom soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_234",
    "name": "shi soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/meal_hero_detail.png",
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
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_236",
    "name": "tomato soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_237",
    "name": "vegetables soup",
    "categoryId": "soup",
    "categoryAr": "الشوربات الصحية",
    "group": "salads-soups",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_238",
    "name": "brown toast",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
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
    ]
  },
  {
    "id": "menu_239",
    "name": "freekeh",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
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
    ]
  },
  {
    "id": "menu_240",
    "name": "grilled potato",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.0
      }
    ]
  },
  {
    "id": "menu_241",
    "name": "groats",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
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
    ]
  },
  {
    "id": "menu_242",
    "name": "mashed potato",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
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
    ]
  },
  {
    "id": "menu_243",
    "name": "mashed potato&beetroot",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_244",
    "name": "mashed potato&cheese",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_245",
    "name": "mashed potato&herbs",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_246",
    "name": "salad",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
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
    ]
  },
  {
    "id": "menu_247",
    "name": "sauteed vegetables",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ]
  },
  {
    "id": "menu_248",
    "name": "white rice",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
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
    ]
  },
  {
    "id": "menu_249",
    "name": "white rice & vegetables",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ]
  },
  {
    "id": "menu_250",
    "name": "wedges chicken L",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_251",
    "name": "wedges chicken S",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.0
      }
    ]
  },
  {
    "id": "menu_252",
    "name": "greek mashed potato",
    "categoryId": "carbs",
    "categoryAr": "إضافات الكارب والخضار",
    "group": "sides",
    "img": "assets/images/meal_hero_detail.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 1.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_253",
    "name": "omellete&spinach",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_254",
    "name": "breakfast box",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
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
    ]
  },
  {
    "id": "menu_255",
    "name": "omellete&spinach&mushroom",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_256",
    "name": "omellete",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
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
    "id": "menu_257",
    "name": "omellete&cheese",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_258",
    "name": "omellete&mushroom",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_259",
    "name": "omellete&turkey",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_260",
    "name": "omellete&vegetables",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.25
      }
    ]
  },
  {
    "id": "menu_261",
    "name": "mix cheese",
    "categoryId": "breakfast-meal",
    "categoryAr": "وجبات الفطور",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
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
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_264",
    "name": "egg sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ]
  },
  {
    "id": "menu_265",
    "name": "hallom sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_266",
    "name": "omellete",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.25
      }
    ]
  },
  {
    "id": "menu_267",
    "name": "omellete&cheese",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_268",
    "name": "omellete&mushroom",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_269",
    "name": "omellete&spinach",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_270",
    "name": "omellete&turkey",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_271",
    "name": "omellete&vegetables",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_272",
    "name": "omellete&mushroom&spinach",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_273",
    "name": "tuna sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.6
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_274",
    "name": "turkey sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_275",
    "name": "turkey&labanneh",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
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
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_276",
    "name": "boiled egg",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_277",
    "name": "club sandwich",
    "categoryId": "breakfast-sandwich",
    "categoryAr": "ساندويتش الفطور",
    "group": "breakfast",
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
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
    "img": "assets/images/meal_chicken_herb.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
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
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_281",
    "name": "boiled egg with avocado",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_282",
    "name": "cheery tomatoes with feta",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_283",
    "name": "mushroom with avocado",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_284",
    "name": "vegetables with avocado",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_285",
    "name": "peanut butter & strawberry",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_286",
    "name": "scrambled egg",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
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
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_288",
    "name": "avocado&chickpeas",
    "categoryId": "american-breakfast",
    "categoryAr": "الفطور الأمريكي",
    "group": "breakfast",
    "img": "assets/images/hero_dish.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_289",
    "name": "banana&honey",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_290",
    "name": "chocolate",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/meal_quinoa_salad.png",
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
    ]
  },
  {
    "id": "menu_291",
    "name": "dates & peanut butter",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.75
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_292",
    "name": "fruits",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ]
  },
  {
    "id": "menu_293",
    "name": "nuts",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ]
  },
  {
    "id": "menu_294",
    "name": "shi",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.5
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_295",
    "name": "strawberry",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/meal_quinoa_salad.png",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.5
      }
    ]
  },
  {
    "id": "menu_296",
    "name": "tiramisu",
    "categoryId": "oats",
    "categoryAr": "الشوفان الصحي (Oats)",
    "group": "breakfast",
    "img": "assets/images/meal_quinoa_salad.png",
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
    ]
  },
  {
    "id": "menu_297",
    "name": "banana",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.8
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_298",
    "name": "chocolate",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ]
  },
  {
    "id": "menu_299",
    "name": "cinnamon",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.8
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_300",
    "name": "mango",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ]
  },
  {
    "id": "menu_301",
    "name": "shi",
    "categoryId": "pancake",
    "categoryAr": "البانكيك الصحي",
    "group": "breakfast",
    "img": "assets/images/food_experience.jpg",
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
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 4.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.25
      }
    ]
  },
  {
    "id": "menu_303",
    "name": "shi",
    "categoryId": "protein-shake",
    "categoryAr": "مشروبات البروتين (Protein Shake)",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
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
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_305",
    "name": "mix berries",
    "categoryId": "protein-shake",
    "categoryAr": "مشروبات البروتين (Protein Shake)",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_306",
    "name": "nuts",
    "categoryId": "protein-shake",
    "categoryAr": "مشروبات البروتين (Protein Shake)",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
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
    "id": "menu_307",
    "name": "strawberry",
    "categoryId": "protein-shake",
    "categoryAr": "مشروبات البروتين (Protein Shake)",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.0
      }
    ]
  },
  {
    "id": "menu_308",
    "name": "boom",
    "categoryId": "bulking-drinks",
    "categoryAr": "مشروبات التضخيم (Bulking Drinks)",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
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
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_310",
    "name": "XXL",
    "categoryId": "bulking-drinks",
    "categoryAr": "مشروبات التضخيم (Bulking Drinks)",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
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
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.75
      }
    ]
  },
  {
    "id": "menu_312",
    "name": "avocado",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_313",
    "name": "kiwi&lemon",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.25
      }
    ]
  },
  {
    "id": "menu_314",
    "name": "lemon&basil",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.0
      }
    ]
  },
  {
    "id": "menu_315",
    "name": "lemon&ment",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 1.5
      }
    ]
  },
  {
    "id": "menu_316",
    "name": "mango",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_317",
    "name": "orange",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 1.5
      }
    ]
  },
  {
    "id": "menu_318",
    "name": "pineapple&coconut",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_319",
    "name": "strawberry&mango",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_320",
    "name": "strawberry",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_321",
    "name": "V.C.S",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.0
      }
    ]
  },
  {
    "id": "menu_322",
    "name": "vitamin C",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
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
    "img": "assets/images/meal_salad.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.0
      }
    ]
  },
  {
    "id": "menu_324",
    "name": "pomegranate",
    "categoryId": "juice",
    "categoryAr": "العصائر الطبيعية",
    "group": "drinks-desserts",
    "img": "assets/images/meal_salad.jpg",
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
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_326",
    "name": "chocolate balls",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_327",
    "name": "chocolate bar",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_328",
    "name": "lazy cake",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_329",
    "name": "pudding",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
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
    ]
  },
  {
    "id": "menu_330",
    "name": "snickers bar",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 3.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 3.5
      }
    ]
  },
  {
    "id": "menu_331",
    "name": "brownie",
    "categoryId": "dessert",
    "categoryAr": "الحلويات الصحية",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "M",
        "label": "وسط (M)",
        "price": 2.0
      },
      {
        "code": "L",
        "label": "كبير (L)",
        "price": 2.5
      }
    ]
  },
  {
    "id": "menu_332",
    "name": "berry S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1.0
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
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_334",
    "name": "berry XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8.0
      }
    ]
  },
  {
    "id": "menu_335",
    "name": "chocolate S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1.0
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
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_337",
    "name": "chocolate XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8.0
      }
    ]
  },
  {
    "id": "menu_338",
    "name": "mango S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1.0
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
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_340",
    "name": "mango XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8.0
      }
    ]
  },
  {
    "id": "menu_341",
    "name": "pistachio S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 1.0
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
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 3.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 4.0
      }
    ]
  },
  {
    "id": "menu_343",
    "name": "pistachio XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "R",
        "label": "عادي",
        "price": 7.0
      },
      {
        "code": "D",
        "label": "إكسترا / كبير",
        "price": 8.0
      }
    ]
  },
  {
    "id": "menu_344",
    "name": "shi S",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 2.0
      }
    ]
  },
  {
    "id": "menu_345",
    "name": "shi M",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 5.0
      }
    ]
  },
  {
    "id": "menu_346",
    "name": "shi XXL",
    "categoryId": "ice-cream",
    "categoryAr": "الآيس كريم الصحي",
    "group": "drinks-desserts",
    "img": "assets/images/food_experience.jpg",
    "sizes": [
      {
        "code": "S",
        "label": "حجم قياسي",
        "price": 10.0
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
