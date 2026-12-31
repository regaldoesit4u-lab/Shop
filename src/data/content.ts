export type Lang = 'en' | 'ne';

export const IMAGES = {
  heroSculpture: '/src/assets/images/hero_fruit_sculpture_1798614107295.jpg',
  freshFruits: '/src/assets/images/cat_fresh_fruits_1798614107197.jpg',
  dryFruits: '/src/assets/images/cat_dry_fruits_1798614106534.jpg',
  freshJuices: '/src/assets/images/cat_fresh_juices_1798614107185.jpg',
  fruitBasket: '/src/assets/images/fruit_basket_feature_1798614108374.jpg',
  shopInterior: '/assets/aistudio/fgfgedge_fb584157.jpeg',
  shopOwnerPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.02_PMf_d3665448.jpeg',
  shopSugarcaneJuice: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.01_PM_695d990a.jpeg',
  shopFreshDisplay: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.03_PMewew_7dacaab4.jpeg',
  shopCounterWide: '/assets/aistudio/dsdsd_806c4eb8.jpeg',
  shopGrapesCounter: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.02_PM22_7b217422.jpeg',
  shopBeverageWall: '/assets/aistudio/sss_da75f2b2.jpeg',
} as const;

export const CONTACT = {
  primaryWhatsApp: '9779803834725',
  whatsAppNumbers: ['9803834725', '9803834726'],
  phones: ['9803834725', '9860356767', '9768999537'],
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Nagarjun%2C+Thapa+Chowk%2C+Kathmandu%2C+Bagmati+Province%2C+Nepal',
} as const;

export const WA_MESSAGES = {
  freshFruits:
    'Hello Purnata Fruits Shop! I would like to know about your available fresh fruits.',
  dryFruits:
    'Hello! I am interested in your dry fruit collection. Could you please share the available options?',
  juices:
    'Hello! I would like to know about your available juices.',
  baskets:
    'Hello! I am interested in ordering a fruit basket. Could you please share the details?',
  general:
    'Hello Purnata Fruits Shop! I would like to know more about your products and services.',
} as const;

export function buildWhatsAppUrl(
  message: string,
  number: string = CONTACT.primaryWhatsApp
): string {
  const digits = number.startsWith('977') ? number : `977${number}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export interface CategoryItem {
  num: string;
  key: 'fresh' | 'dry' | 'juices' | 'seasonal' | 'baskets';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  waMessage: string;
}

export interface WhyFeature {
  num: string;
  title: string;
  description: string;
}

export interface CopyBundle {
  nav: {
    home: string;
    collection: string;
    about: string;
    visit: string;
    orderNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    sculptureCaption: string;
    sculptureSub: string;
  };
  collection: {
    kicker: string;
    heading: string;
    subtitle: string;
    askCta: string;
    categories: CategoryItem[];
  };
  basketFeature: {
    kicker: string;
    heading: string;
    body: string;
    cta: string;
  };
  why: {
    kicker: string;
    heading: string;
    features: WhyFeature[];
  };
  about: {
    kicker: string;
    heading: string;
    body: string;
    locationLabel: string;
    locationValue: string;
    hoursLabel: string;
    winterLabel: string;
    winterHours: string;
    summerLabel: string;
    summerHours: string;
    galleryKicker: string;
    galleryHeading: string;
    galleryItems: {
      src: string;
      alt: string;
      caption: string;
      position?: string;
    }[];
  };
  delivery: {
    kicker: string;
    heading: string;
    body: string;
    cta: string;
    note: string;
  };
  contact: {
    kicker: string;
    heading: string;
    businessName: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    whatsAppLabel: string;
    hoursLabel: string;
    winterHours: string;
    summerHours: string;
    whatsAppBtn: string;
    mapTitle: string;
    mapPlaceholderNote: string;
    mapOpenLink: string;
  };
  footer: {
    brand: string;
    tagline: string;
    navTitle: string;
    contactLink: string;
    contactTitle: string;
    locationTitle: string;
    locationValue: string;
    copyright: string;
  };
}

export const CONTENT: Record<Lang, CopyBundle> = {
  en: {
    nav: {
      home: 'Home',
      collection: 'Our Collection',
      about: 'About Us',
      visit: 'Visit Our Shop',
      orderNow: 'ORDER NOW',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      label: 'PURNATA FRUITS SHOP · KATHMANDU, NEPAL',
      titleLine1: "Nature's Finest.",
      titleLine2: 'Freshness in Every Bite.',
      subtitle:
        'Discover the goodness of fresh, handpicked local and imported fruits, carefully selected to bring freshness and flavour to your everyday life.',
      primaryCta: 'EXPLORE OUR COLLECTION',
      secondaryCta: 'ORDER VIA WHATSAPP',
      scrollHint: 'SCROLL TO EXPLORE',
      sculptureCaption: 'CURATED SELECTION',
      sculptureSub: 'Fresh daily fruits, dry fruits & juices',
    },
    collection: {
      kicker: 'OUR COLLECTION',
      heading: 'Freshness Worth Discovering.',
      subtitle:
        "Explore nature's colourful selection, carefully brought together for you.",
      askCta: 'ASK ON WHATSAPP',
      categories: [
        {
          num: '01',
          key: 'fresh',
          title: 'FRESH FRUITS',
          description: 'Local and imported fruits, carefully selected.',
          image: IMAGES.freshFruits,
          imageAlt:
            'Handpicked mangoes, red apples, pomegranate halves, green grapes, oranges, and pears arranged on travertine stone',
          objectPosition: '50% 50%',
          waMessage: WA_MESSAGES.freshFruits,
        },
        {
          num: '02',
          key: 'dry',
          title: 'DRY FRUITS',
          description: 'Walnuts, almonds, cashews and more.',
          image: IMAGES.dryFruits,
          imageAlt:
            'Whole and shelled walnuts (okhar), raw almonds, and creamy cashews (kaju) in stoneware bowls',
          objectPosition: '50% 50%',
          waMessage: WA_MESSAGES.dryFruits,
        },
        {
          num: '03',
          key: 'juices',
          title: 'FRESH JUICES',
          description: 'Refreshing juices made for every occasion.',
          image: IMAGES.freshJuices,
          imageAlt:
            'Three crystal glasses filled with fresh mango, orange, and pomegranate juice beside halved oranges',
          objectPosition: '50% 45%',
          waMessage: WA_MESSAGES.juices,
        },
        {
          num: '04',
          key: 'seasonal',
          title: 'SEASONAL SPECIALS',
          description: 'Discover fruits that make every season special.',
          image: IMAGES.heroSculpture,
          imageAlt:
            'Vibrant seasonal arrangement of golden mangoes, crisp apples, oranges, bananas, grapes, and strawberries',
          objectPosition: '50% 34%',
          waMessage: WA_MESSAGES.freshFruits,
        },
        {
          num: '05',
          key: 'baskets',
          title: 'FRUIT BASKETS',
          description:
            'Beautifully arranged fruit selections for gifting and sharing.',
          image: IMAGES.fruitBasket,
          imageAlt:
            'Hand-woven wicker gift fruit basket filled with apples, mangoes, oranges, grapes, pears, and strawberries',
          objectPosition: '76% 52%',
          waMessage: WA_MESSAGES.baskets,
        },
      ],
    },
    basketFeature: {
      kicker: 'SPECIAL FRUIT BASKETS',
      heading: 'A Beautiful Way to Share Freshness.',
      body: 'From everyday fruit selections to thoughtful fruit baskets, discover something fresh for every occasion.',
      cta: 'ENQUIRE ABOUT FRUIT BASKETS',
    },
    why: {
      kicker: 'WHY PURNATA',
      heading: 'Goodness You Can Trust.',
      features: [
        {
          num: '01',
          title: 'FRESH SELECTION',
          description: 'A wide selection of fresh local and imported fruits.',
        },
        {
          num: '02',
          title: 'QUALITY FIRST',
          description: 'Carefully selected products for our customers.',
        },
        {
          num: '03',
          title: 'FRUIT VARIETY',
          description:
            'From fresh fruits to dry fruits and refreshing juices.',
        },
        {
          num: '04',
          title: 'DELIVERY ACROSS NEPAL',
          description:
            'Bringing fruit goodness closer to customers throughout Nepal.',
        },
      ],
    },
    about: {
      kicker: 'ABOUT US',
      heading: 'Freshness Is Our Everyday Promise.',
      body: 'At Purnata Fruits Shop, we bring together a wonderful selection of fresh local and imported fruits, dry fruits and refreshing juices. Located at Nagarjun, Thapa Chowk, Kathmandu, we welcome customers looking for quality and variety. We also offer delivery across Nepal.',
      locationLabel: 'VISIT US',
      locationValue: 'Nagarjun, Thapa Chowk, Kathmandu, Bagmati Province, Nepal.',
      hoursLabel: 'OPENING HOURS',
      winterLabel: 'Winter',
      winterHours: '7:30 AM – 8:00 PM',
      summerLabel: 'Summer',
      summerHours: '6:30 AM – 9:00 PM',
      galleryKicker: 'INSIDE PURNATA',
      galleryHeading: 'Our Real Shop in Nagarjun.',
      galleryItems: [
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.03_PMewew_7dacaab4.jpeg',
          alt: 'Close-up of fresh papayas, green coconuts, pineapples, watermelons, apples, and citrus at Purnata Fruits Shop',
          caption: 'Daily fresh fruit display',
          position: '50% 55%',
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.01_PM_695d990a.jpeg',
          alt: 'Shopkeeper pressing fresh sugarcane juice at Purnata Fruits Shop',
          caption: 'Fresh sugarcane juice pressed on site',
          position: '50% 25%',
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.02_PMf_d3665448.jpeg',
          alt: 'Smiling shopkeeper behind green and black grapes with walnuts on the shelf at Purnata Fruits Shop',
          caption: 'Warm, welcoming service every day',
          position: '50% 25%',
        },
        {
          src: '/assets/aistudio/dsdsd_806c4eb8.jpeg',
          alt: 'Wide counter view showing green and black grapes, pears, pomegranates, drinks, and walnuts at Purnata Fruits Shop',
          caption: 'Grapes, pears, pomegranates & more',
          position: '50% 45%',
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.02_PM22_7b217422.jpeg',
          alt: 'Inside Purnata Fruits Shop behind abundant piles of fresh green and purple grapes',
          caption: 'Inside our Thapa Chowk counter',
          position: '50% 28%',
        },
        {
          src: '/assets/aistudio/sss_da75f2b2.jpeg',
          alt: 'Stocked shelves of beverages, snacks, and hanging green bananas inside Purnata Fruits Shop',
          caption: 'Juices, drinks & everyday essentials',
          position: '50% 50%',
        },
      ],
    },
    delivery: {
      kicker: 'NATIONWIDE DELIVERY',
      heading: 'Freshness, Wherever You Are.',
      body: "Enjoy Purnata Fruits Shop's selection of fruits and more, with delivery available across Nepal.",
      cta: 'CONTACT US FOR DELIVERY',
      note: 'Order & arrange delivery directly on WhatsApp.',
    },
    contact: {
      kicker: 'CONTACT & LOCATION',
      heading: 'Come Say Hello.',
      businessName: 'Purnata Fruits Shop',
      addressLabel: 'ADDRESS',
      addressValue: 'Nagarjun, Thapa Chowk, Kathmandu, Bagmati Province, Nepal.',
      phoneLabel: 'PHONE',
      whatsAppLabel: 'WHATSAPP',
      hoursLabel: 'OPENING HOURS',
      winterHours: 'Winter: 7:30 AM – 8:00 PM',
      summerHours: 'Summer: 6:30 AM – 9:00 PM',
      whatsAppBtn: 'CHAT ON WHATSAPP',
      mapTitle: 'Nagarjun, Thapa Chowk, Kathmandu',
      mapPlaceholderNote:
        'Google Maps location placeholder — exact shop pin will be added soon.',
      mapOpenLink: 'SEARCH AREA ON GOOGLE MAPS',
    },
    footer: {
      brand: 'PURNATA FRUITS SHOP',
      tagline: "Bringing nature's freshness closer to you.",
      navTitle: 'NAVIGATE',
      contactLink: 'Contact',
      contactTitle: 'CONTACT',
      locationTitle: 'LOCATION',
      locationValue: 'Nagarjun, Thapa Chowk, Kathmandu, Nepal.',
      copyright: '© 2026 Purnata Fruits Shop. All Rights Reserved.',
    },
  },
  ne: {
    nav: {
      home: 'गृहपृष्ठ',
      collection: 'हाम्रो संग्रह',
      about: 'हाम्रो बारेमा',
      visit: 'पसलमा आउनुहोस्',
      orderNow: 'अर्डर गर्नुहोस्',
      openMenu: 'मेनु खोल्नुहोस्',
      closeMenu: 'मेनु बन्द गर्नुहोस्',
    },
    hero: {
      label: 'पूर्णता फ्रुट्स शप · काठमाडौं, नेपाल',
      titleLine1: 'प्रकृतिको सर्वोत्तम उपहार,',
      titleLine2: 'हरेक गाँसमा ताजापन।',
      subtitle:
        'तपाईंको दैनिक जीवनमा ताजापन र मिठास थप्न सावधानीपूर्वक छानिएका स्थानीय तथा आयातित ताजा फलफूलहरूको उत्कृष्ट स्वाद अनुभव गर्नुहोस्।',
      primaryCta: 'हाम्रो संग्रह हेर्नुहोस्',
      secondaryCta: 'ह्वाट्सएपमा अर्डर गर्नुहोस्',
      scrollHint: 'थप हेर्न स्क्रोल गर्नुहोस्',
      sculptureCaption: 'छानिएको संग्रह',
      sculptureSub: 'ताजा फलफूल, ड्राई फ्रुट्स र जुस',
    },
    collection: {
      kicker: 'हाम्रो संग्रह',
      heading: 'खोज्न लायक ताजापन।',
      subtitle:
        'तपाईंको लागि माया र सावधानीपूर्वक संकलन गरिएको प्रकृतिको रंगीन संग्रह।',
      askCta: 'ह्वाट्सएपमा सोध्नुहोस्',
      categories: [
        {
          num: '०१',
          key: 'fresh',
          title: 'ताजा फलफूल',
          description: 'सावधानीपूर्वक छानिएका स्थानीय र आयातित ताजा फलफूल।',
          image: IMAGES.freshFruits,
          imageAlt:
            'ताजा आँप, रातो स्याउ, अनार, हरियो अंगुर, सुन्तला र नाशपातीको कलात्मक संग्रह',
          objectPosition: '50% 50%',
          waMessage: WA_MESSAGES.freshFruits,
        },
        {
          num: '०२',
          key: 'dry',
          title: 'ड्राई फ्रुट्स',
          description: 'ओखर, बदाम, काजु र अन्य उत्कृष्ट ड्राई फ्रुट्स।',
          image: IMAGES.dryFruits,
          imageAlt:
            'ओखर, बदाम र काजुका सजाइएका माटाका कचौराहरू',
          objectPosition: '50% 50%',
          waMessage: WA_MESSAGES.dryFruits,
        },
        {
          num: '०३',
          key: 'juices',
          title: 'ताजा जुस',
          description: 'हरेक अवसरका लागि स्फूर्तिदायी ताजा जुसहरू।',
          image: IMAGES.freshJuices,
          imageAlt:
            'आँप, सुन्तला र अनारको ताजा जुस भरिएका गिलासहरू',
          objectPosition: '50% 45%',
          waMessage: WA_MESSAGES.juices,
        },
        {
          num: '०४',
          key: 'seasonal',
          title: 'मौसमी विशेष',
          description: 'हरेक मौसमलाई विशेष बनाउने मौसमी फलफूलहरू।',
          image: IMAGES.heroSculpture,
          imageAlt:
            'मौसमी आँप, स्याउ, सुन्तला, केरा, अंगुर र स्ट्रबेरीको रंगीन संग्रह',
          objectPosition: '50% 34%',
          waMessage: WA_MESSAGES.freshFruits,
        },
        {
          num: '०५',
          key: 'baskets',
          title: 'फलफूल बास्केट',
          description:
            'उपहार दिन र खुशी बाँड्न सुन्दर ढंगले सजाइएका फलफूल बास्केटहरू।',
          image: IMAGES.fruitBasket,
          imageAlt:
            'उपहारको लागि सजाइएको फलफूलले भरिएको सुन्दर बास्केट',
          objectPosition: '76% 52%',
          waMessage: WA_MESSAGES.baskets,
        },
      ],
    },
    basketFeature: {
      kicker: 'विशेष फलफूल बास्केट',
      heading: 'ताजापन बाँड्ने सुन्दर माध्यम।',
      body: 'दैनिक फलफूलको छनोटदेखि विशेष अवसरका लागि तयार गरिएका आकर्षक फलफूल बास्केटसम्म, हरेक पलका लागि ताजा उपहार।',
      cta: 'फलफूल बास्केटबारे सोध्नुहोस्',
    },
    why: {
      kicker: 'किन पूर्णता',
      heading: 'विश्वास गर्न सकिने गुणस्तर।',
      features: [
        {
          num: '०१',
          title: 'ताजा छनोट',
          description: 'स्थानीय र आयातित ताजा फलफूलको विस्तृत संग्रह।',
        },
        {
          num: '०२',
          title: 'गुणस्तरलाई प्राथमिकता',
          description: 'ग्राहकहरूका लागि सावधानीपूर्वक छानिएका सामग्रीहरू।',
        },
        {
          num: '०३',
          title: 'विविधतामा भरिपूर्ण',
          description: 'ताजा फलफूलदेखि ड्राई फ्रुट्स र स्फूर्तिदायी जुससम्म।',
        },
        {
          num: '०४',
          title: 'नेपालभर डेलिभरी',
          description: 'नेपालभरका ग्राहकहरूसम्म फलफूलको ताजापन पुर्‍याउँदै।',
        },
      ],
    },
    about: {
      kicker: 'हाम्रो बारेमा',
      heading: 'ताजापन नै हाम्रो दैनिक प्रतिबद्धता हो।',
      body: 'पूर्णता फ्रुट्स शपमा हामी स्थानीय तथा आयातित ताजा फलफूल, ड्राई फ्रुट्स र स्फूर्तिदायी जुसको उत्कृष्ट संग्रह लिएर आएका छौं। नागार्जुन, थापा चोक, काठमाडौंमा अवस्थित हाम्रो पसलमा गुणस्तर र विविधता खोज्ने सम्पूर्ण ग्राहकहरूलाई स्वागत छ। हामी नेपालभर डेलिभरी सेवा पनि प्रदान गर्दछौं।',
      locationLabel: 'ठेगाना',
      locationValue: 'नागार्जुन, थापा चोक, काठमाडौं, बागमती प्रदेश, नेपाल।',
      hoursLabel: 'खुल्ने समय',
      winterLabel: 'जाडोयाम',
      winterHours: 'बिहान ७:३० – बेलुका ८:००',
      summerLabel: 'गर्मीयाम',
      summerHours: 'बिहान ६:३० – बेलुका ९:००',
      galleryKicker: 'पूर्णता भित्र',
      galleryHeading: 'नागार्जुनस्थित हाम्रो वास्तविक पसल।',
      galleryItems: [
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.03_PMewew_7dacaab4.jpeg',
          alt: 'पूर्णता फ्रुट्स शपमा सजाइएका ताजा मेवा, नरिवल, भुईंकटहर, तरबुजा, स्याउ र सुन्तलाहरू',
          caption: 'दैनिक ताजा फलफूलको सजावट',
          position: '50% 55%',
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.01_PM_695d990a.jpeg',
          alt: 'पूर्णता फ्रुट्स शपमा ताजा उखुको जुस निकाल्दै',
          caption: 'पसलमै निकालिने ताजा उखुको जुस',
          position: '50% 25%',
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.02_PMf_d3665448.jpeg',
          alt: 'पूर्णता फ्रुट्स शपमा ताजा अंगुर र ओखरको छेउमा मुस्कुराउँदै',
          caption: 'सधैं न्यानो र आत्मीय सेवा',
          position: '50% 25%',
        },
        {
          src: '/assets/aistudio/dsdsd_806c4eb8.jpeg',
          alt: 'हरियो र कालो अंगुर, नाशपाती, अनार र पेय पदार्थहरूसहितको पूर्णता फ्रुट्स शपको काउन्टर',
          caption: 'अंगुर, नाशपाती, अनार र अन्य फलफूल',
          position: '50% 45%',
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.54.02_PM22_7b217422.jpeg',
          alt: 'थापा चोक काउन्टरमा ताजा अंगुरको थुप्रो पछाडि पूर्णता फ्रुट्स शप',
          caption: 'हाम्रो थापा चोक काउन्टर भित्र',
          position: '50% 28%',
        },
        {
          src: '/assets/aistudio/sss_da75f2b2.jpeg',
          alt: 'पूर्णता फ्रुट्स शपभित्र जुस, पेय पदार्थ र केराको घरी',
          caption: 'जुस, पेय पदार्थ र दैनिक आवश्यकता',
          position: '50% 50%',
        },
      ],
    },
    delivery: {
      kicker: 'नेपालभर डेलिभरी',
      heading: 'ताजापन, तपाईं जहाँ भए पनि।',
      body: 'नेपालभर उपलब्ध डेलिभरी सेवासँगै पूर्णता फ्रुट्स शपका ताजा फलफूल र अन्य सामग्रीहरूको आनन्द लिनुहोस्।',
      cta: 'डेलिभरीको लागि सम्पर्क गर्नुहोस्',
      note: 'ह्वाट्सएपमार्फत सिधै अर्डर र डेलिभरीको जानकारी लिनुहोस्।',
    },
    contact: {
      kicker: 'सम्पर्क र ठेगाना',
      heading: 'हामीलाई भेट्न आउनुहोस्।',
      businessName: 'पूर्णता फ्रुट्स शप',
      addressLabel: 'ठेगाना',
      addressValue: 'नागार्जुन, थापा चोक, काठमाडौं, बागमती प्रदेश, नेपाल।',
      phoneLabel: 'फोन नम्बर',
      whatsAppLabel: 'ह्वाट्सएप',
      hoursLabel: 'खुल्ने समय',
      winterHours: 'जाडोयाम: बिहान ७:३० – बेलुका ८:००',
      summerHours: 'गर्मीयाम: बिहान ६:३० – बेलुका ९:००',
      whatsAppBtn: 'ह्वाट्सएपमा कुरा गर्नुहोस्',
      mapTitle: 'नागार्जुन, थापा चोक, काठमाडौं',
      mapPlaceholderNote:
        'गुगल म्याप्स स्थान प्लेसहोल्डर — पसलको सटीक लोकेशन पिन चाँडै थपिनेछ।',
      mapOpenLink: 'गुगल म्याप्समा क्षेत्र खोज्नुहोस्',
    },
    footer: {
      brand: 'पूर्णता फ्रुट्स शप',
      tagline: 'प्रकृतिको ताजापन तपाईंको नजिक ल्याउँदै।',
      navTitle: 'लिंकहरू',
      contactLink: 'सम्पर्क',
      contactTitle: 'सम्पर्क',
      locationTitle: 'ठेगाना',
      locationValue: 'नागार्जुन, थापा चोक, काठमाडौं, नेपाल।',
      copyright: '© २०२६ पूर्णता फ्रुट्स शप। सर्वाधिकार सुरक्षित।',
    },
  },
};
