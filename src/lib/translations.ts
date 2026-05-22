export type Language = "en" | "ar";

export const translations = {
  en: {
    // Navigation
    nav: {
      home: "Home",
      activities: "Activities",
      pricing: "Pricing & Passes",
      parties: "Parties & Events",
      cafe: "Parents' Cafe",
      visit: "Plan Visit",
      contactBtn: "Contact on WhatsApp 💬",
      toggleLang: "العربية 🌐",
    },
    // Footer
    footer: {
      desc: "The place where your child discovers his WORLD! A leading indoor and outdoor kids' entertainment center in Amman.",
      quickLinks: "Quick Links",
      contactUs: "Contact Us",
      address: "Khalda, Amman, Jordan (near Khalda Circle)",
      phone: "+962 7 9191 1362",
      email: "worldofwonders.jo@gmail.com",
      rights: "All rights reserved.",
    },
    // Home Page
    home: {
      badge: "AMMAN'S PREMIER KIDS ADVENTURE HUB",
      heroTitlePart1: "The place where your child",
      heroTitlePart2: "discovers his WORLD!",
      heroDesc: "Unleashing joy, active play, and healthy development in our state-of-the-art indoor and outdoor playground in Khalda, Amman.",
      heroCtaVisit: "Plan Your Visit Now",
      heroCtaExplore: "Explore Wonder Zones",
      promoTitle: "WOW MONDAY DISCOUNT!",
      promoDesc: "50% discount on playground entry every single Monday (Only 4 JD instead of 8 JD).",
      promoCta: "Chat on WhatsApp 💬",
      aboutBadge: "Healthy Growth & Fun",
      aboutTitlePart1: "Where Active Play Meets",
      aboutTitlePart2: "Developmental Magic",
      aboutDesc: "World of Wonders (WoW) Amman is designed from the ground up to support safety, premium cleanliness, and healthy physical play. From our interactive soft play areas to the custom-fit Gym, we encourage kids to build confidence while having the time of their lives.",
      aboutPoints: [
        "Safe Multi-Level Soft Play Zone",
        "Enclosed Outdoor Adventure Zone",
        "WOW Gym (boxing & gymnastics)",
        "Comfortable parent lounges & menu"
      ],
      aboutCtaExplore: "Explore Activities",
      aboutCtaAsk: "Ask on WhatsApp",
      offerTitle: "What We Offer",
      offerSub: "Every facility crafted for safety and boundless entertainment",
      offerCards: [
        {
          title: "Soft Play & Trampolines",
          desc: "Colorful obstacles, multi-level maze slides, giant ball pits, and safety trampolines.",
        },
        {
          title: "WOW Gym Fit Classes",
          desc: "Gymnastics, boxing, and junior athletics supporting motor skills and confidence.",
        },
        {
          title: "Gourmet Parents Cafe",
          desc: "Comfortable line of sight seating, fresh brews, desserts, and free high-speed Wi-Fi.",
        }
      ],
      offerCta: "Learn More",
      instaBadge: "Instagram Grid",
      instaTitle: "Follow The Fun @ WoW",
      instaHandle: "@worldofwonders_jo",
      instaCta: "Chat on WA",
      instaWaText: "Hello World of Wonders Amman! I saw your Instagram posts on the website and want to learn more.",
    },
    // Activities Page
    activities: {
      badge: "Where Magic Happens",
      titlePart1: "Explore Our",
      titlePart2: "Wonder Zones",
      desc: "Every corner of World of Wonders is designed to encourage active, safe, and developmental play. Click any zone to ask about entries or class subscriptions on WhatsApp!",
      bestFor: "Best for",
      safetyPriority: "Safety Priority",
      cta: "Inquire on WhatsApp 💬",
      galleryTitle: "Wonder Gallery",
      gallerySub: "Smiles, adventures, and happy memories captured at WoW Amman",
      galleryCta: "Ask on WA",
      galleryWaText: "Hello WoW Amman! I saw your activities gallery on the website and want to know more.",
      zones: [
        {
          title: "Soft Play & Trampoline Area",
          desc: "A magical multi-level soft play arena designed to inspire creativity, active play, and social interaction. Equipped with slides, climbing obstacles, and a massive colorful ball pit. Our safe, high-quality trampoline zone lets kids bounce away their energy safely.",
          age: "2 - 12 years",
          safety: "Thick padding, safety nets, soft materials, and trained supervisors at all times.",
          waText: "Hello WoW Amman! I would like to inquire about standard playground entry tickets or multi-visit packages for the Soft Play & Trampoline area."
        },
        {
          title: "WOW Gym Fit Classes",
          desc: "Healthy body, healthy mind! Our specialized WOW Gym features kids' boxing, junior gymnastics, and obstacle training. Designed by fitness experts to improve flexibility, strength, hand-eye coordination, and confidence under friendly guidance.",
          age: "4 - 14 years",
          safety: "Anti-slip matting, child-sized premium safety gear, professional coaches.",
          waText: "Hello WoW Amman! I would like to inquire about monthly subscriptions and timings for the WOW Gym Fit gymnastics or boxing classes."
        },
        {
          title: "Outdoor Adventure Zone",
          desc: "Enjoy Amman's beautiful weather in our open-air adventure zone! Features safe climbing walls, outdoor play castles, slide tunnels, and interactive games that get children close to nature and active in the sunshine.",
          age: "3 - 12 years",
          safety: "Fenced parameter, soft outdoor landing surfaces, UV-protected play structures.",
          waText: "Hello WoW Amman! I would like to inquire about the Outdoor Adventure Zone play policies or school group bookings."
        }
      ]
    },
    // Cafe Page
    cafe: {
      badge: "Designed for Parents",
      titlePart1: "Relax & Recharge at the",
      titlePart2: "Parents' Cafe",
      desc: "We understand that parents need a playground too! Our spacious, air-conditioned parents' lounge features premium coffee, delicious gourmet bites, high-speed Wi-Fi, and comfortable seating—all with a direct, clear view of all kid-play areas.",
      points: [
        "Perfect Line of Sight",
        "Relaxing & Cozy Ambient",
        "Free High-Speed Wi-Fi",
        "Child-Friendly Snacks"
      ],
      cta: "Inquire on WhatsApp 💬",
      menuTitle: "Gourmet Cafe Menu",
      menuSub: "Prepared fresh daily with premium local ingredients",
      note: "Note: All allergen information is available upon request. We maintain strict hygiene policies in our food prep area. No outside food or drinks are allowed inside WoW Amman playground.",
      waText: "Hello WoW Amman! I have a question about your Parents Café menu or food policies.",
      categories: [
        {
          name: "Freshly Brewed Coffee",
          items: [
            { name: "Espresso (Single/Double)", price: "2.0 / 2.5 JD" },
            { name: "Café Latte / Cappuccino", price: "3.5 JD" },
            { name: "Spanish Latte (Hot/Iced)", price: "4.0 JD" },
            { name: "Caramel Macchiato", price: "4.2 JD" },
            { name: "Americano / Turkish Coffee", price: "3.0 JD" }
          ]
        },
        {
          name: "Coolers & Smoothies",
          items: [
            { name: "Mixed Berry Blast Smoothie", price: "4.5 JD" },
            { name: "Mango & Passionfruit Cooler", price: "4.5 JD" },
            { name: "Iced Caramel Frappé", price: "4.8 JD" },
            { name: "Fresh Lemonade with Mint", price: "3.5 JD" }
          ]
        },
        {
          name: "Snacks & Sandwiches",
          items: [
            { name: "Grilled Turkey & Cheese Panini", price: "4.8 JD" },
            { name: "Four-Cheese Toastie", price: "4.2 JD" },
            { name: "Fresh Halloumi & Mint Wrap", price: "3.8 JD" },
            { name: "Fruit Salad Cup with Honey", price: "3.0 JD" }
          ]
        },
        {
          name: "Sweet Delights",
          items: [
            { name: "Warm Chocolate Fudge Cake", price: "4.5 JD" },
            { name: "Baked New York Cheesecake", price: "4.5 JD" },
            { name: "Freshly Baked Croissant (Cheese/Thyme)", price: "2.8 JD" },
            { name: "Homemade Cookies (Double Chocolate)", price: "2.0 JD" }
          ]
        }
      ]
    },
    // Parties Page
    parties: {
      badge: "Unforgettable Birthday Parties",
      titlePart1: "Explore Birthday",
      titlePart2: "Packages & Pricing",
      desc: "Compare our pre-built packages or use our live custom builder below to estimate costs and contact us instantly on WhatsApp.",
      mostPopular: "Most Popular ✨",
      featuresTitle: "Features included:",
      selectedBuilder: "Selected in Builder Below ✓",
      configureCta: "Configure",
      calcTitle: "1. Customize & Build Your Plan",
      calcSub: "Select options to estimate your pricing, then request date availability on WhatsApp",
      lblBasePkg: "Selected Package Base:",
      lblKids: "Expected Children:",
      lblAddons: "Magic Add-ons (Optional):",
      lblSummary: "Calculation Summary",
      lblSelPkg: "Selected Package:",
      lblBasePrice: "Package Base Price:",
      lblExtraAddons: "Extra Add-ons:",
      lblEstTotal: "Estimated Total:",
      calcCta: "Submit Inquiry on WhatsApp 💬",
      calcNote: "No online payment or credit card required. Clicking above pre-fills a message summarizing your choices to WoW Amman staff on WhatsApp.",
      gradBadge: "Nurseries & Schools Outings",
      gradTitle: "Special Graduation Ceremonies",
      gradDesc: "Celebrate your little graduates! World of Wonders Amman provides all-inclusive nursery and kindergarten graduation party hosting. Enjoy private morning use of all areas, interactive stages, customized audio setups, customized certificates, kids meals, and full coordination.",
      gradCta: "Inquire via WhatsApp 💬",
      waGradText: "Hello WoW Amman! I want to inquire about hosting a school or nursery graduation party.",
      packages: [
        {
          id: "basic",
          name: "Basic WoW",
          price: "150 JD",
          capacity: "Up to 15 kids",
          features: [
            "2 hours private party room",
            "Dedicated party host",
            "Standard digital invitations",
            "Full access to Soft Play & Outdoor areas",
            "Basic sound system & happy music",
            "Water & juice box for every child"
          ]
        },
        {
          id: "standard",
          name: "Standard Magic",
          price: "240 JD",
          capacity: "Up to 20 kids",
          features: [
            "2.5 hours private party room",
            "Dedicated party host & game organizer",
            "Themed digital invitations",
            "Full access to all zones (including Gym)",
            "WoW themed standard room decorations",
            "Face painting session (1 hour)",
            "Kids meals included (pizza or nuggets)",
            "Special gift for the birthday child"
          ]
        },
        {
          id: "premium",
          name: "Premium Wonder",
          price: "380 JD",
          capacity: "Up to 25 kids",
          features: [
            "3 hours premium private venue booking",
            "2 professional hosts & animators",
            "Custom animations & mascot appearance (1 hour)",
            "Full unlimited access to all zones",
            "Deluxe customized themed decorations",
            "Face painting & balloon twisting",
            "Deluxe meals & themed cupcakes",
            "WoW premium goodie bags for all guests",
            "Piñata with candy fill"
          ]
        }
      ],
      addons: [
        { id: "mascot", name: "WoW Mascot Appearance (30 mins)", price: 40 },
        { id: "facepaint", name: "Extended Face Painting", price: 25 },
        { id: "balloons", name: "Premium Balloon Arch & Columns", price: 60 },
        { id: "goodiebags", name: "Extra Premium Goodie Bags (per child)", price: 5 },
        { id: "meal", name: "Extra Child Meal (Pizza/Nuggets + Drink)", price: 6 },
        { id: "pinata", name: "Custom Pinata with Candy", price: 35 }
      ]
    },
    // Subscriptions (Pricing) Page
    pricingPage: {
      badge: "Admission & Classes",
      titlePart1: "Subscriptions &",
      titlePart2: "Entry Passes",
      desc: "World of Wonders Amman is a showcase-only website. Below are our official playground tickets, pass cards, and Gym subscriptions. Click any card to instantly purchase or subscribe via WhatsApp!",
      section1: "1. Playground Admission Tickets",
      section2: "2. Multi-Visit Wonder Passes",
      section3: "3. Gym Subscriptions & Classes",
      popular: "Best Value ✨",
      siblingBonus: "Shareable among siblings & friends!",
      validity: "Validity",
      months: "months",
      save: "Save",
      classes: "classes",
      perMonth: "per month",
      inquireCta: "Subscribe on WhatsApp 💬",
      buyCta: "Buy Pass on WhatsApp 💬",
      ticketCta: "Inquire via WhatsApp 💬",
      gripSockNote: "Note: Grip socks are required for playground entry. You may bring your own or purchase grip socks at our reception desk for 1.5 JD.",
      tickets: [
        {
          title: "Standard Admission",
          price: "8 JD",
          sub: "per child",
          desc: "Full unlimited play time on standard days. Accompanying adults enter for FREE (maximum 2 adults per child group).",
          features: ["Unlimited play time", "Soft play & trampolines", "Outdoor zones access", "Accompanying adults FREE"],
          waText: "Hello WoW Amman! I would like to inquire about the Standard Daily Admission ticket for a child."
        },
        {
          title: "WOW Monday Special",
          price: "4 JD",
          sub: "every Monday",
          desc: "Enjoy a flat 50% discount on playground entry every single Monday. No booking needed, simply show up and play!",
          features: ["50% flat discount", "Unlimited play time", "All zones included", "Every Monday, all day"],
          waText: "Hello WoW Amman! I am planning a visit on WoW Monday for the 50% discount entry."
        }
      ],
      passes: [
        {
          title: "5-Visit Wonder Pass",
          price: "30 JD",
          original: "40 JD",
          savings: "10 JD (25%)",
          valid: "6 Months Validity",
          desc: "A shareable, pre-paid card containing 5 entries. Perfect for siblings, playdates, and regular fun-lovers.",
          features: ["5 unlimited play entries", "Fully shareable with friends/siblings", "Valid for 6 full months", "Priority reception entry"],
          waText: "Hello WoW Amman! I would like to buy the 5-Visit Wonder Pass Card for 30 JD."
        },
        {
          title: "10-Visit Wonder Pass",
          price: "50 JD",
          original: "80 JD",
          savings: "30 JD (37%)",
          valid: "12 Months Validity",
          desc: "Our best value play pass. Valid for a full year and completely shareable. Saves a whopping 30 JD on entry fees!",
          features: ["10 unlimited play entries", "Fully shareable with friends/siblings", "Valid for 12 full months", "Priority reception entry", "Free WoW balloon on first visit"],
          waText: "Hello WoW Amman! I would like to buy the 10-Visit Wonder Pass Card for 50 JD."
        }
      ],
      gym: [
        {
          title: "Bronze Gym Monthly",
          price: "45 JD",
          sub: "8 classes / month",
          desc: "Specialized gymnastics or boxing coaching twice a week. Focuses on motor skills, flexibility, and physical health.",
          features: ["8 active classes per month", "2 professional classes per week", "Choose Gymnastics or Boxing", "Accredited fitness coach", "Ages 4 to 14 years"],
          waText: "Hello WoW Amman! I would like to subscribe my child to the Bronze Gym Monthly program (8 classes) for 45 JD."
        },
        {
          title: "Gold Gym Monthly",
          price: "60 JD",
          sub: "12 classes / month",
          desc: "Our intensive junior athletic development program. Structured classes three times a week for boxing & gymnastics.",
          features: ["12 active classes per month", "3 professional classes per week", "Dual gymnastics & boxing option", "Dedicated coach mentoring", "Progress certificate upon completion"],
          waText: "Hello WoW Amman! I would like to subscribe my child to the Gold Gym Monthly program (12 classes) for 60 JD."
        }
      ]
    },
    // Visit Page
    visit: {
      badge: "Everything You Need To Know",
      titlePart1: "Plan Your",
      titlePart2: "WoW Visit",
      desc: "Find opening hours, pricing, safety details, and maps. Khalda, Amman is ready to welcome your family!",
      hoursTitle: "Operating Hours",
      quickContact: "Quick Contact",
      email: "worldofwonders.jo@gmail.com",
      phone: "+962 7 9191 1362 (Chat on WA 💬)",
      address: "Amman, Khalda, near Khalda Circle",
      mapTitle: "WoW Amman, Khalda",
      mapCta: "Open in Google Maps \u2192",
      safetyBadge: "Highest Standards",
      safetyTitle: "Safety, Hygiene & Security",
      safetySub: "Providing a cleaner, safer, and highly secure playing environment",
      faqTitle: "Frequently Asked Questions",
      faqSub: "Answers to all your top questions about World of Wonders",
      waText: "Hello WoW Amman! I have a question about visiting your center.",
      hours: [
        { day: "Sunday - Wednesday", time: "10:00 AM - 10:00 PM" },
        { day: "Thursday - Friday", time: "10:00 AM - 11:00 PM" },
        { day: "Saturday", time: "10:00 AM - 10:00 PM" },
        { day: "WOW Monday (50% Off)", time: "10:00 AM - 10:00 PM" }
      ],
      safety: [
        {
          title: "Full Sanitization",
          desc: "Every single structure, slide, and ball pit is completely sanitized using baby-safe organic disinfectant solutions twice daily."
        },
        {
          title: "Anti-Slip Grip Socks",
          desc: "Required for all children in the play zones to prevent slipping. Can be purchased at the reception desk for 1.5 JD."
        },
        {
          title: "First Aid & CPR",
          desc: "Our full-time safety supervisors and hosts are fully trained in first-aid response and pediatric CPR."
        }
      ],
      faqs: [
        {
          q: "What are the entry ticket prices?",
          a: "Our standard playground entry fee is 8 JD per child for unlimited play time. Adults accompanying children enter free of charge (maximum 2 adults per child group). On WoW Mondays, entry tickets are 50% off (only 4 JD per child)!"
        },
        {
          q: "Are there any age restrictions for children?",
          a: "Yes! World of Wonders is designed for children aged 1 to 12 years. We have a dedicated soft zone with extra padding and sensory toys for toddlers under 3 years old, and advanced climbing/gym structures for older kids."
        },
        {
          q: "Is booking in advance required?",
          a: "For daily play, advance booking is not required; you can walk in and buy tickets at the desk. However, for birthday parties, school trips, or group packages, you must coordinate at least 5 days in advance via WhatsApp."
        },
        {
          q: "What is your safety and hygiene policy?",
          a: "Safety and hygiene are our absolute top priorities. All play areas are fully sanitized twice daily. Children and supervisors must wear anti-slip Grip Socks at all times. Grip socks are available for purchase at the entry desk for 1.5 JD."
        },
        {
          q: "Can we bring outside food or drinks?",
          a: "To ensure absolute food safety, hygiene, and to protect children with severe allergies, outside food and beverages are strictly not allowed. Our premium parents' cafe offers a wide range of hot/cold beverages, sandwiches, and child-friendly snacks."
        }
      ]
    },
    // Contact Page
    contact: {
      badge: "Direct Support Hub",
      titlePart1: "Get In Touch",
      titlePart2: "Instantly",
      desc: "World of Wonders Amman is a read-only showcase site. For all bookings, inquiries, and class subscriptions, contact us directly on WhatsApp by selecting your topic below!",
      lblTitle: "Choose Your Inquiry Topic",
      lblPhoneTitle: "Call Us Directly",
      lblPhoneDesc: "Our reservation desk is happy to assist with urgent calls.",
      lblEmailTitle: "Email Support",
      lblEmailDesc: "Send us an email for school contracts or feedback.",
      lblVisitTitle: "Visit Our Venue",
      lblVisitDesc: "Amman, Khalda, near Khalda Circle.",
      options: [
        {
          title: "General Inquiries",
          desc: "Have a quick question about entry fees, opening hours, or policies?",
          btnText: "Chat on WhatsApp 💬",
          waText: "Hello World of Wonders Amman! I have a general inquiry about playground entry rules, socks, or café pricing."
        },
        {
          title: "Birthday & Party Booking",
          desc: "Planning a birthday party or graduation? Get package schedules and availability.",
          btnText: "Book via WhatsApp 🎉",
          waText: "Hello World of Wonders Amman! I am interested in booking a birthday/graduation party package and would like to check availability."
        },
        {
          title: "WOW Gym & Subscriptions",
          desc: "Interested in monthly gymnastics, boxing, or physical fitness classes?",
          btnText: "Subscribe on WhatsApp 🏋️",
          waText: "Hello World of Wonders Amman! I would like to inquire about monthly subscriptions, schedules, and ages for WOW Gym Fit classes."
        },
        {
          title: "School & Nursery Trips",
          desc: "Organizing an morning outing or kindergarten graduation ceremony?",
          btnText: "Plan Outing on WhatsApp 🏫",
          waText: "Hello World of Wonders Amman! I am a school/nursery coordinator and want to plan a custom morning outing or graduation package."
        }
      ]
    }
  },
  ar: {
    // Navigation
    nav: {
      home: "الرئيسية",
      activities: "مناطق الألعاب",
      pricing: "الاشتراكات والأسعار",
      parties: "الحفلات والمناسبات",
      cafe: "كافيه الأهالي",
      visit: "خطط لزيارتك",
      contactBtn: "تواصل معنا عبر الواتساب 💬",
      toggleLang: "English 🌐",
    },
    // Footer
    footer: {
      desc: "المكان الذي يكتشف فيه طفلك عالمه الخاص! مركز ألعاب داخلي وخارجي رائد للأطفال في خلدا، عمان.",
      quickLinks: "روابط سريعة",
      contactUs: "تواصل معنا",
      address: "خلدا، عمان، الأردن (بالقرب من دوار خلدا)",
      phone: "+962 7 9191 1362",
      email: "worldofwonders.jo@gmail.com",
      rights: "جميع الحقوق محفوظة.",
    },
    // Home Page
    home: {
      badge: "ملتقى المغامرات الأول للأطفال في عمان",
      heroTitlePart1: "المكان الذي يكتشف فيه طفلك",
      heroTitlePart2: "عالمـه الخـاص!",
      heroDesc: "أطلق العنان للمرح، اللعب النشط، والنمو البدني السليم في مركز الألعاب المتطور والآمن داخلياً وخارجياً في خلدا، عمان.",
      heroCtaVisit: "خطط لزيارتك الآن",
      heroCtaExplore: "استكشف مناطق العجائب",
      promoTitle: "خصم يوم الإثنين WOW MONDAY!",
      promoDesc: "خصم 50% على تذكرة دخولية الألعاب كل يوم إثنين طوال اليوم (دخولية الطفل 4 دنانير فقط بدلاً من 8 دنانير).",
      promoCta: "تحدث معنا عبر الواتساب 💬",
      aboutBadge: "نمو صحي ومرح بلا حدود",
      aboutTitlePart1: "حيث يلتقي اللعب الحركي بـ",
      aboutTitlePart2: "سحر التطور والنمو",
      aboutDesc: "تم تصميم مركز World of Wonders (WoW) عمان من الألف إلى الياء ليدعم الأمان التام والنظافة الفائقة واللعب الحركي الصحي. من مناطق الألعاب اللينة التفاعلية إلى النادي الرياضي المجهز للأطفال، نشجع أطفالنا على بناء الثقة بالنفس والتمتع بأوقات لا تُنسى.",
      aboutPoints: [
        "منطقة ألعاب لينة (Soft Play) آمنة متعددة المستويات",
        "منطقة مغامرات خارجية مغلقة بالكامل وآمنة",
        "نادي واو الرياضي (جمباز وتدريب ملاكمة)",
        "صالات انتظار مريحة للأهالي وقائمة طعام فاخرة"
      ],
      aboutCtaExplore: "استكشف مناطق الألعاب",
      aboutCtaAsk: "استفسر عبر الواتساب",
      offerTitle: "ماذا نقدم لكم؟",
      offerSub: "جميع مرافقنا مصممة بعناية لتوفر الأمان التام والمرح اللانهائي",
      offerCards: [
        {
          title: "الألعاب اللينة والترامبولين",
          desc: "حواجز ملونة، زحاليق عملاقة، برك طابات ضخمة، ومنطقة ترامبولين آمنة تماماً للأطفال تفجر طاقتهم بمرح.",
        },
        {
          title: "حصص نادي واو الرياضي",
          desc: "حصص جمباز، ملاكمة، وألعاب قوى مصممة لتطوير المهارات الحركية، المرونة، والثقة بالنفس بإشراف مدربين مختصين.",
        },
        {
          title: "كافيه الأهالي الفاخر",
          desc: "موقع ممتاز يتيح رؤية واضحة لأطفالكم أثناء اللعب، قهوة مختصة، حلويات ووجبات خفيفة مع إنترنت سريع ومجاني.",
        }
      ],
      offerCta: "معرفة المزيد",
      instaBadge: "منشورات إنستغرام",
      instaTitle: "تابع تفاصيل المرح معنا على إنستغرام",
      instaHandle: "@worldofwonders_jo",
      instaCta: "استفسر عبر الواتساب",
      instaWaText: "مرحباً وورلد أوف وندرز عمان! شاهدت منشورات الإنستغرام على موقعكم وأود الاستفسار أكثر.",
    },
    // Activities Page
    activities: {
      badge: "حيث يحدث السحر وتُصنع الذكريات",
      titlePart1: "استكشف مناطق",
      titlePart2: "العجائب والمرح",
      desc: "كل ركن في مركز World of Wonders مصمم بعناية ليشجع اللعب الحركي والآمن والتطور الصحي. اضغط على أي منطقة للاستفسار عن أسعار التذاكر أو تفاصيل اشتراك الكابتن عبر الواتساب!",
      bestFor: "مناسب للأعمار",
      safetyPriority: "أولويتنا هي الأمان",
      cta: "استفسر عبر الواتساب 💬",
      galleryTitle: "معرض الصور",
      gallerySub: "ضحكات، مغامرات، وذكريات سعيدة تم التقاطها في WoW عمان",
      galleryCta: "تواصل واتساب",
      galleryWaText: "مرحباً وورلد أوف وندرز عمان! شاهدت معرض الصور على موقعكم وأود معرفة المزيد عن ألعابكم.",
      zones: [
        {
          title: "منطقة الألعاب اللينة والترامبولين",
          desc: "منطقة ألعاب لينة (Soft Play) سحرية متعددة المستويات مصممة لإلهام الإبداع واللعب الجماعي والتفاعل الاجتماعي. تحتوي على زحاليق سريعة ومتاهات وحواجز تحدي وبرك طابات ملونة عملاقة. كما توجد منطقة ترامبولين بجودة وأمان فائق تتيح للأطفال القفز وتفريغ طاقاتهم بمتعة وأمان.",
          age: "2 - 12 سنة",
          safety: "تبطين إسفنجي سميك، شبكات حماية متينة، مواد لينة وخاصة، مع وجود مراقبات مؤهلات طوال الوقت.",
          waText: "مرحباً وورلد أوف وندرز عمان! أريد الاستفسار عن تذاكر دخول الألعاب اليومية الفردية أو بطاقات الزيارات المتعددة لمنطقة الألعاب اللينة."
        },
        {
          title: "حصص نادي واو الرياضي (WOW Gym Fit)",
          desc: "عقل سليم في جسم سليم! يتميز نادينا الرياضي بحصص ملاكمة مخصصة للأطفال، جمباز للصغار، وتدريب حركي لتجاوز العقبات. صممت هذه الحصص على أيدي خبراء لزيادة مرونة الطفل، وقوته الجسدية، والتوافق البصري العضلي، وبناء ثقته بنفسه بتوجيه وإشراف كابتن متمرس ولطيف.",
          age: "4 - 14 سنة",
          safety: "أرضيات رياضية مانعة للانزلاق، معدات رياضية آمنة مخصصة للأطفال، ومدربين رياضيين محترفين.",
          waText: "مرحباً وورلد أوف وندرز عمان! أود الاستفسار عن المواعيد والأسعار والاشتراك الشهري لحصص الجمباز والملاكمة للأطفال."
        },
        {
          title: "منطقة المغامرات الخارجية (Outdoor Zone)",
          desc: "استمتع بأجواء عمان الخلابة في منطقتنا الخارجية المفتوحة والآمنة! تحتوي على جدران تسلق مخصصة للأطفال، قلاع خشبية، زحاليق ملتوية، وألعاب تفاعلية تجعل طفلك يقضي وقتاً رائعاً في الهواء الطلق وتحت أشعة الشمس الصحية.",
          age: "3 - 12 سنة",
          safety: "ساحة مغلقة ومسورة بالكامل، أرضيات عشبية لامتصاص الصدمات، هياكل لعب معالجة ومحمية من الأشعة فوق البنفسجية.",
          waText: "مرحباً وورلد أوف وندرز عمان! أود الاستفسار عن شروط وأوقات عمل الساحة الخارجية أو تنظيم رحلات جماعية للعب الخارجي."
        }
      ]
    },
    // Cafe Page
    cafe: {
      badge: "مصمم خصيصاً لراحة الأهالي",
      titlePart1: "استرخ واستمتع بوقتك في",
      titlePart2: "كافيه الأهالي الفاخر",
      desc: "نحن نعلم أن الأهالي بحاجة لمساحة خاصة للاسترخاء أيضاً! تتميز صالة الأهالي لدينا بالمساحة الواسعة والتكييف الممتاز، وتقدم قهوة مختصة فاخرة، وجبات خفيفة لذيذة، إنترنت عالي السرعة، ومقاعد مريحة للغاية—كل هذا مع زاوية رؤية مباشرة وواضحة تتيح لك مراقبة طفلك وهو يلعب بكل أمان.",
      points: [
        "رؤية مباشرة وواضحة للأطفال",
        "أجواء هادئة ومريحة للغاية",
        "إنترنت لاسلكي سريع ومجاني",
        "وجبات خفيفة صحية ومناسبة للأطفال"
      ],
      cta: "استفسر عبر الواتساب 💬",
      menuTitle: "قائمة طعام كافيه واو",
      menuSub: "تُحضر يومياً طازجة وبأجود المكونات المحلية والعالمية",
      note: "ملاحظة: تتوفر تفاصيل مسببات الحساسية لجميع الأطباق عند الطلب. نطبق معايير نظافة فائقة في إعداد الأطعمة والمشروبات. يرجى العلم أنه يمنع إدخال المأكولات أو المشروبات الخارجية لمركز الألعاب.",
      waText: "مرحباً وورلد أوف وندرز عمان! لدي استفسار بخصوص قائمة طعام كافيه الأهالي أو سياسة إدخال الأطعمة.",
      categories: [
        {
          name: "القهوة الطازجة والساخنة",
          items: [
            { name: "إسبريسو (سنجل / دبل)", price: "2.0 / 2.5 د.أ" },
            { name: "كافيه لاتيه / كابتشينو", price: "3.5 د.أ" },
            { name: "سبانش لاتيه (ساخن / بارد)", price: "4.0 د.أ" },
            { name: "كاراميل ماكياتو", price: "4.2 د.أ" },
            { name: "أمريكانو / قهوة تركية", price: "3.0 د.أ" }
          ]
        },
        {
          name: "المشروبات الباردة والسموذي",
          items: [
            { name: "سموذي التوت المشكل (Berry Blast)", price: "4.5 د.أ" },
            { name: "كولر المانجو والباشن فروت", price: "4.5 د.أ" },
            { name: "إسبريسو كاراميل فرابيه بارد", price: "4.8 د.أ" },
            { name: "ليمونادة طازجة بالنعناع منعشة", price: "3.5 د.أ" }
          ]
        },
        {
          name: "السندويشات والوجبات الخفيفة",
          items: [
            { name: "بانيني التركي المدخن والجبنة الذائبة", price: "4.8 د.أ" },
            { name: "توست الأجبان الأربعة المقرمش", price: "4.2 د.أ" },
            { name: "راب الحلوم الطازج بالنعناع وزيت الزيتون", price: "3.8 د.أ" },
            { name: "سلطة الفواكه الطازجة بالعسل الطبيعي", price: "3.0 د.أ" }
          ]
        },
        {
          name: "الحلويات والمخبوزات",
          items: [
            { name: "كيكة الشوكولاتة الداكنة الدافئة الفاخرة", price: "4.5 د.أ" },
            { name: "تشيز كيك نيويورك الكلاسيكية اللذيذة", price: "4.5 د.أ" },
            { name: "كرواسون طازج ومقرمش (جبنة / زعتر)", price: "2.8 د.أ" },
            { name: "كوكيز كلاسيكية مخبوزة بالمنزل (قطع شوكولاتة)", price: "2.0 د.أ" }
          ]
        }
      ]
    },
    // Parties Page
    parties: {
      badge: "حفلات أعياد ميلاد لا تُنسى",
      titlePart1: "استكشف باقات وأسعار",
      titlePart2: "حفلات أعياد الميلاد",
      desc: "قارن بين باقات أعياد الميلاد المجهزة مسبقاً أو استخدم الحاسبة التفاعلية بالأسفل لتقدير التكاليف وحجز موعدك فوراً معنا عبر الواتساب.",
      mostPopular: "الأكثر طلباً ورواجاً ✨",
      featuresTitle: "الميزات المضمنة في الباقة:",
      selectedBuilder: "تم اختيار الباقة في الحاسبة بالأسفل ✓",
      configureCta: "اختر هذه الباقة",
      calcTitle: "1. صمّم وحسِب تكلفة حفلتك بنفسك",
      calcSub: "اختر الباقة والإضافات لتقدير التكلفة الإجمالية، ثم استعلم عن المواعيد المتاحة عبر الواتساب",
      lblBasePkg: "الباقة الأساسية المختارة:",
      lblKids: "عدد الأطفال المتوقع:",
      lblAddons: "إضافات سحرية للحفلة (اختياري):",
      lblSummary: "ملخص الحساب والتقدير",
      lblSelPkg: "الباقة المختارة:",
      lblBasePrice: "سعر الباقة الأساسي:",
      lblExtraAddons: "إجمالي إضافات الحفلة:",
      lblEstTotal: "المبلغ الإجمالي التقديري:",
      calcCta: "أرسل الاستفسار والتفاصيل لواتساب 💬",
      calcNote: "لا يلزم الدفع الإلكتروني أو بطاقة الائتمان هنا. عند الضغط على الزر أعلاه، سيتم إنشاء رسالة ملخصة باختياراتك وإرسالها لموظفي WoW عمان لمتابعة التفاصيل معك.",
      gradBadge: "رحلات المدارس والحضانات الجماعية",
      gradTitle: "حفلات تخرج مميزة لطلابكم الصغار",
      gradDesc: "احتفلوا بخريجيكم الصغار! يوفر مركز World of Wonders عمان استضافة شاملة ومتكاملة لحفلات تخرج أطفال الحضانات والروضة. استمتعوا بحجز المركز صباحاً بالكامل بشكل خاص، مسارح تفاعلية، أجهزة صوت متطورة، شهادات مخصصة للأطفال، وجبات لذيذة وتنسيق كامل للفعاليات.",
      gradCta: "استفسر واحجز عبر الواتساب 💬",
      waGradText: "مرحباً وورلد أوف وندرز عمان! أود الاستفسار بخصوص تنظيم حفل تخرج لطلاب مدرسة أو حضانة بالمركز.",
      packages: [
        {
          id: "basic",
          name: "باقة واو الأساسية (Basic WoW)",
          price: "150 JD",
          capacity: "تتسع لغاية 15 طفلاً",
          features: [
            "حجز قاعة أعياد الميلاد الخاصة لمدة ساعتين",
            "منظم ومضيف خاص للحفلة والمسابقات",
            "بطاقات دعوة رقمية مخصصة للحفلة",
            "دخول كامل لمنطقة اللعب اللينة والساحة الخارجية",
            "نظام صوت متطور وموسيقى احتفالية مبهجة",
            "مياه وعصير طبيعي مخصص لكل طفل ضيف"
          ]
        },
        {
          id: "standard",
          name: "باقة السحر القياسية (Standard Magic)",
          price: "240 JD",
          capacity: "تتسع لغاية 20 طفلاً",
          features: [
            "حجز قاعة أعياد الميلاد الخاصة لمدة ساعتين ونصف",
            "مضيف ومنظم ألعاب ومسابقات تفاعلية للأطفال",
            "بطاقات دعوة رقمية بثيم الحفلة المفضل",
            "دخول كامل لجميع مناطق اللعب (شاملاً النادي الرياضي)",
            "زينة وديكورات متميزة لقاعة الحفلة بثيم واو للأطفال",
            "جلسة رسم على الوجوه للأطفال (لمدة ساعة كاملة)",
            "وجبات طعام للأطفال (بيتزا أو قطع دجاج مقرمشة)",
            "هدية خاصة ومفاجأة سارة للطفل صاحب عيد الميلاد"
          ]
        },
        {
          id: "premium",
          name: "باقة العجائب الفاخرة (Premium Wonder)",
          price: "380 JD",
          capacity: "تتسع لغاية 25 طفلاً",
          features: [
            "حجز خاص وحصري لكامل صالة المناسبات الفاخرة لمدة 3 ساعات",
            "فريق كامل من المضيفين المحترفين والمنشطين المرحين للأطفال",
            "عرض شخصية كرتونية محبوبة ومهرج تفاعلي (ساعة كاملة)",
            "دخول كامل وبلا حدود لجميع مناطق الألعاب الداخلية والخارجية والجمباز",
            "ديكورات وتزيين فاخر ومخصص بالكامل بثيم الحفل المطلوب",
            "رسم على الوجوه وتشكيل البالونات الملونة لجميع الضيوف",
            "وجبات أطفال فاخرة مع كب كيك مخصص بثيم الحفلة",
            "حقائب هدايا (Goodie Bags) فاخرة من WoW لجميع الأطفال",
            "لعبة بينياتا (Piñata) مليئة بالحلوى والمفاجآت وتكسيرها بحماس"
          ]
        }
      ],
      addons: [
        { id: "mascot", name: "حضور شخصية كرتونية محبوبة (30 دقيقة)", price: 40 },
        { id: "facepaint", name: "جلسة رسم على الوجوه إضافية", price: 25 },
        { id: "balloons", name: "قوس بالونات فاخر وديكور مدخل القاعة", price: 60 },
        { id: "goodiebags", name: "حقيبة هدايا (Goodie Bag) إضافية (لكل طفل)", price: 5 },
        { id: "meal", name: "وجبة طفل إضافية (بيتزا/نوجتس + مشروب)", price: 6 },
        { id: "pinata", name: "بينياتا مخصصة مليئة بالحلوى", price: 35 }
      ]
    },
    // Subscriptions (Pricing) Page
    pricingPage: {
      badge: "دخولية الألعاب والاشتراكات الرياضية",
      titlePart1: "اشتراكات وكرت زيارات",
      titlePart2: "مركز World of Wonders",
      desc: "موقع وورلد أوف وندرز عمان هو موقع عرض فقط للأسعار والاشتراكات. بالأسفل تجدون أسعار دخولية ألعاب الأطفال، كرت الزيارات المتعددة المخفض، واشتراكات النادي الرياضي الشهري. اضغط على أي كارت للتواصل فوراً والاشتراك عبر الواتساب!",
      section1: "1. تذاكر دخولية الألعاب الفردية",
      section2: "2. كرت الزيارات المتعددة المخفض والشارك",
      section3: "3. اشتراكات النادي الرياضي وحصص الكابتن",
      popular: "العرض الأقوى والأوفر ✨",
      siblingBonus: "متاح للمشاركة بين الأخوة والأصدقاء بالكامل!",
      validity: "صلاحية كرت اللعب",
      months: "أشهر",
      save: "توفير بقيمة",
      classes: "حصة رياضية",
      perMonth: "شهرياً",
      inquireCta: "اشترك لطفلك عبر الواتساب 💬",
      buyCta: "شراء كرت الزيارات عبر الواتساب 💬",
      ticketCta: "تواصل واتساب للاستفسار 💬",
      gripSockNote: "ملاحظة هامة: يجب على الأطفال ارتداء جوارب اللعب المانعة للانزلاق (Grip Socks) لسلامتهم داخل مناطق الألعاب. يمكنكم إحضار جواربكم الخاصة أو شراؤها من مكتب استقبال واو بقيمة 1.5 دينار فقط.",
      tickets: [
        {
          title: "تذكرة الدخول القياسية",
          price: "8 JD",
          sub: "للطفل الواحد",
          desc: "لعب حر وغير محدود بالوقت طوال اليوم في الأيام العادية. الأهالي المرافقون للأطفال يدخلون مجاناً بالكامل (بحد أقصى شخصين بالغين لكل طفل/مجموعة).",
          features: ["وقت لعب غير محدود طوال اليوم", "دخول مناطق الألعاب اللينة والترامبولين", "دخول الساحة الخارجية الآمنة", "الأهالي المرافقون مجاناً بالكامل"],
          waText: "مرحباً وورلد أوف وندرز عمان! أود الاستفسار بخصوص شراء تذكرة دخول يومية فردية بقيمة 8 دنانير لطفلي."
        },
        {
          title: "تذكرة الإثنين المخفضة WOW Monday",
          price: "4 JD",
          sub: "كل يوم إثنين",
          desc: "استمتع بخصم ثابت وقيمته 50% على تذكرة دخولية ألعاب الأطفال كل يوم إثنين طوال اليوم. لا يتطلب حجز مسبق، فقط شرفونا ليلعبوا ويفرحوا!",
          features: ["خصم 50% كامل ومباشر", "وقت لعب غير محدود بالوقت", "شامل جميع مناطق اللعب الآمنة", "كل يوم إثنين طوال اليوم"],
          waText: "مرحباً وورلد أوف وندرز عمان! نخطط لزيارتكم يوم الإثنين القادم للاستفادة من خصم الـ 50% والدخول بـ 4 دنانير."
        }
      ],
      passes: [
        {
          title: "كرت العجائب (5 زيارات)",
          price: "30 JD",
          original: "40 JD",
          savings: "10 JD (وفر 25%)",
          valid: "صلاحية 6 أشهر كاملة",
          desc: "كرت لعب مدفوع مسبقاً يحتوي على 5 زيارات لعب غير محدودة الوقت. ممتاز للأخوة والأصدقاء ولتوفير المصاريف بخصم رائع.",
          features: ["5 دخوليات لعب غير محدودة الوقت", "قابل للمشاركة بالكامل بين الإخوة والأصدقاء", "صالح لمدة 6 أشهر كاملة من تاريخ الشراء", "تجنب طابور الانتظار عند الاستقبال الدائم"],
          waText: "مرحباً وورلد أوف وندرز عمان! أود شراء كرت العجائب المخفض لـ 5 زيارات بقيمة 30 دينار."
        },
        {
          title: "كرت العجائب الذهبي (10 زيارات)",
          price: "50 JD",
          original: "80 JD",
          savings: "30 JD (وفر 37%)",
          valid: "صلاحية سنة كاملة (12 شهر)",
          desc: "كرت الزيارات الأكثر طلباً وتوفيراً على الإطلاق! صالح لمدة عام كامل وقابل للمشاركة. يوفر لك 30 دينار كاملة على دخولية الألعاب!",
          features: ["10 دخوليات لعب غير محدودة الوقت", "قابل للمشاركة بالكامل بين الإخوة والأصدقاء", "صالح لمدة 12 شهراً كاملاً من تاريخ الشراء", "تجنب طوابير الانتظار عند الاستقبال الدائم", "بالون واو المميز مجاناً مع أول زيارة بالكرت"],
          waText: "مرحباً وورلد أوف وندرز عمان! أود شراء كرت العجائب الذهبي الأوفر لـ 10 زيارات بقيمة 50 دينار."
        }
      ],
      gym: [
        {
          title: "الاشتراك الرياضي البرونزي",
          price: "45 JD",
          sub: "8 حصص شهرياً",
          desc: "حصص تدريب وتطوير لمهارات الجمباز والبوكسينج للأطفال مرتين أسبوعياً. تركز على التوافق الحركي والمرونة وبناء الجسم الصحي.",
          features: ["8 حصص تدريبية تفاعلية شهرياً", "حصتان أسبوعياً بإشراف كباتن مؤهلين", "إمكانية اختيار حصص الجمباز أو الملاكمة للأطفال", "تطوير المرونة والقوة العضلية للأطفال", "مناسب للأعمار من 4 إلى 14 سنة"],
          waText: "مرحباً وورلد أوف وندرز عمان! أود تسجيل طفلي في الاشتراك الرياضي البرونزي (8 حصص شهرياً) بقيمة 45 دينار."
        },
        {
          title: "الاشتراك الرياضي الذهبي الفاخر",
          price: "60 JD",
          sub: "12 حصة شهرياً",
          desc: "برنامج تدريب مكثف وتطوير متكامل لمهارات ألعاب القوى والجمباز والملاكمة 3 مرات أسبوعياً لبناء لياقة بدنية وثقة حديدية.",
          features: ["12 حصة تدريبية تفاعلية نشطة شهرياً", "3 حصص أسبوعياً بإشراف كباتن محترفين", "إمكانية دمج حصص الملاكمة والجمباز والفتنس", "توجيه ومتابعة وتطوير مخصص لكل طفل صغيراً وكبيراً", "شهادة تقدم وتخرج من الكابتن بنهاية الاشتراك الرياضي"],
          waText: "مرحباً وورلد أوف وندرز عمان! أود تسجيل طفلي في الاشتراك الرياضي الذهبي المكثف (12 حصة شهرياً) بقيمة 60 دينار."
        }
      ]
    },
    // Visit Page
    visit: {
      badge: "كل ما تود معرفته للتخطيط لزيارتك",
      titlePart1: "خطط لزيارتك لمركز",
      titlePart2: "وورلد أوف وندرز",
      desc: "تجدون هنا أوقات عمل المركز، أسعار الدخول، إجراءات السلامة المتبعة، والخريطة. خلدا، عمان مستعدة لاستقبال عائلتكم بأجمل ترحيب!",
      hoursTitle: "أوقات وساعات العمل واللعب",
      quickContact: "معلومات الاتصال السريع",
      email: "worldofwonders.jo@gmail.com",
      phone: "+962 7 9191 1362 (واتساب مباشرة 💬)",
      address: "عمان، خلدا، بالقرب من دوار خلدا",
      mapTitle: "موقع WoW عمان، خلدا",
      mapCta: "افتح الموقع في خرائط جوجل \u2192",
      safetyBadge: "أعلى معايير الرعاية والاهتمام",
      safetyTitle: "السلامة والأمان والتعقيم الفائق",
      safetySub: "نوفر لأطفالكم بيئة لعب معقمة للغاية وخالية من أي مخاطر ومحمية بالكامل",
      faqTitle: "الأسئلة الشائعة والمكررة للأهالي",
      faqSub: "إجابات واضحة على أهم الاستفسارات والأسئلة الشائعة حول مركز وورلد أوف وندرز",
      waText: "مرحباً وورلد أوف وندرز عمان! لدي استفسار بخصوص زيارة مركزكم اليوم.",
      hours: [
        { day: "من الأحد إلى الأربعاء", time: "10:00 صباحاً - 10:00 مساءً" },
        { day: "يومي الخميس والجمعة", time: "10:00 صباحاً - 11:00 مساءً" },
        { day: "يوم السبت", time: "10:00 صباحاً - 10:00 مساءً" },
        { day: "إثنين واو المخفض (خصم 50%)", time: "10:00 صباحاً - 10:00 مساءً" }
      ],
      safety: [
        {
          title: "تعقيم شامل ومستمر مرتين يومياً",
          desc: "يتم غسيل وتعقيم جميع هياكل اللعب والزحاليق وبرك الطابات يومياً مرتين بمحاليل تطهير عضوية وآمنة تماماً للأطفال والرضع."
        },
        {
          title: "ارتداء جوارب اللعب المانعة للانزلاق",
          desc: "شرط إلزامي لجميع الأطفال داخل مناطق الألعاب لضمان عدم انزلاقهم أثناء الركض والقفز. متوفرة بالاستقبال بقيمة 1.5 دينار."
        },
        {
          title: "إسعافات أولية وإنعاش قلبي رئوي للطفل",
          desc: "جميع مضيفاتنا ومشرفات الألعاب بالمركز حاصلات على تدريب مكثف معتمد في الاستجابة للإسعافات الأولية للأطفال والإنعاش الرئوي."
        }
      ],
      faqs: [
        {
          q: "ما هي أسعار تذاكر دخول الألعاب اليومية؟",
          a: "تذكرة الدخول العادية لمركز الألعاب هي 8 دنانير أردنية لكل طفل للعب حر وغير محدود بالوقت طوال اليوم! الأهالي المرافقون يدخلون مجاناً بالكامل (بحد أقصى شخصين بالغين لكل طفل/مجموعة). أما في يوم الإثنين (WOW Monday)، فالتذكرة بنصف السعر (4 دنانير فقط لكل طفل)!"
        },
        {
          q: "هل توجد قيود على أعمار الأطفال المسموح بدخولهم؟",
          a: "نعم، مركز وورلد أوف وندرز مصمم لمتعة وأمان الأطفال من عمر سنة وحتى 12 سنة. لدينا منطقة ألعاب لينة (Soft Zone) مبطنة بالكامل ومخصصة للأطفال الصغار تحت 3 سنوات للحفاظ عليهم، ومتاهات وهياكل لعب متطورة ونادي رياضي للأطفال الأكبر سناً."
        },
        {
          q: "هل الحجز المسبق مطلوب للزيارات اليومية العادية؟",
          a: "بالنسبة للعب اليومي المعتاد، لا يتطلب حجز مسبق على الإطلاق؛ يمكنكم الحضور مباشرة وشراء التذاكر من مكتب الاستقبال. أما بالنسبة لحفلات أعياد الميلاد، حفلات تخرج المدارس، أو الرحلات الجماعية والجروبات، فيجب التنسيق والحجز قبل 5 أيام على الأقل عبر الواتساب."
        },
        {
          q: "ما هي معايير النظافة والتعقيم المتبعة بالمركز؟",
          a: "النظافة والتعقيم هي على رأس أولوياتنا الدائمة. نقوم بتعقيم شامل للمركز ومرافق الألعاب مرتين يومياً. يلتزم الأطفال والمشرفون بارتداء جوارب ألعاب مانعة للانزلاق (Grip Socks) طوال وقت تواجدهم على السجاد الإسفنجي، وهي متوفرة بالاستقبال بـ 1.5 دينار."
        },
        {
          q: "هل يُسمح بإدخال الأطعمة والمشروبات الخارجية للمركز؟",
          a: "للحفاظ على أعلى درجات النظافة وسلامة الأغذية للأطفال، وحماية الأطفال الذين يعانون من حساسية شديدة لبعض الأطعمة، يمنع منعاً باتاً إدخال المأكولات والمشروبات الخارجية. يوفر كافيه الأهالي الفاخر لدينا قائمة طعام غنية بالمشروبات الساخنة والباردة والوجبات الصحية للأطفال."
        }
      ]
    },
    // Contact Page
    contact: {
      badge: "بوابة الاتصال والتواصل المباشر",
      titlePart1: "تواصل معنا بشكل",
      titlePart2: "فوري ولحظي",
      desc: "موقع World of Wonders عمان هو موقع عرض وتصفح فقط. لجميع الحجوزات والاستفسارات والاشتراكات في النادي الرياضي، يمكنكم التواصل مع موظفينا مباشرة عبر الواتساب باختيار موضوع الاستفسار بالأسفل للتحدث معنا فوراً!",
      lblTitle: "اختر موضوع استفسارك للتحدث عبر الواتساب",
      lblPhoneTitle: "اتصل بنا هاتفياً",
      lblPhoneDesc: "يسعد مكتب الاستقبال لدينا بالإجابة على مكالماتكم العاجلة.",
      lblEmailTitle: "راسلنا بالبريد الإلكتروني",
      lblEmailDesc: "أرسل لنا بريداً إلكترونياً لعقود الرحلات المدرسية أو الاقتراحات.",
      lblVisitTitle: "تفضل بزيارة موقعنا",
      lblVisitDesc: "عمان، خلدا، بالقرب من دوار خلدا ومجمع تجاري.",
      options: [
        {
          title: "الاستفسارات والأسئلة العامة",
          desc: "هل لديك سؤال سريع بخصوص أسعار الدخولية، ساعات العمل، أو سياسات الجوارب والأهالي؟",
          btnText: "تحدث معنا عبر الواتساب 💬",
          waText: "مرحباً وورلد أوف وندرز عمان! لدي استفسار عام بخصوص شروط الدخولية وتذاكر الألعاب اليومية للطفل."
        },
        {
          title: "حجوزات أعياد الميلاد والتخرج",
          desc: "هل تخطط لحفلة عيد ميلاد طفلك أو حفل تخرج مدرسي؟ استعلم عن المواعيد الشاغرة والأسعار بالتفصيل.",
          btnText: "احجز ونسق الحفلة عبر الواتساب 🎉",
          waText: "مرحباً وورلد أوف وندرز عمان! أود الاستفسار وحجز قاعة أعياد الميلاد/التخرج ومعرفة المواعيد المتاحة."
        },
        {
          title: "اشتراكات النادي الرياضي (الكابتن)",
          desc: "هل تود تسجيل طفلك في حصص الجمباز، الملاكمة، أو تدريبات اللياقة البدنية والسرعة الشهرية؟",
          btnText: "اشترك الآن لطفلك عبر الواتساب 🏋️",
          waText: "مرحباً وورلد أوف وندرز عمان! أود الاستفسار والاشتراك لطفلي في حصص الجمباز/الملاكمة الشهرية ومعرفة مواعيد الكابتن."
        },
        {
          title: "رحلات المدارس والحضانات",
          desc: "هل تود تنظيم رحلة مدرسية صباحية ممتعة ومخفضة أو حفل تخرج متكامل لحضانتك أو روضتك بالمركز؟",
          btnText: "نظم رحلتك المدرسية عبر الواتساب 🏫",
          waText: "مرحباً وورلد أوف وندرز عمان! أنا منسق مدرسة/حضانة وأود تنظيم رحلة جماعية صباحية أو حفل تخرج لطلابنا بالمركز."
        }
      ]
    }
  }
};
