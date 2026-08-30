/**
 * Compact BOFU landing for wacoclimatestorage.com (Brazos Oaks Storage).
 * Climate unit prices from live Storeganise, 2026-08-30. Do not invent prices.
 * Never use Oak Storage phone (254) 300-1778 or booking.oakstorage.com.
 */

export const CLIMATE_HOSTS = ['wacoclimatestorage.com'];

export const CLIMATE_CANONICAL = 'https://wacoclimatestorage.com';

export const BRAND = 'Brazos Oaks Storage';

export const PHONE_DISPLAY = '(254) 744-5127';
export const PHONE_TEL = 'tel:+12547445127';
export const EMAIL = 'info@brazosoaksstorage.com';

export const ADDRESS_LINE = '2932 W Elm Mott Dr';
export const ADDRESS_CITY = 'Waco, TX 76705';
export const ADDRESS_FULL = `${ADDRESS_LINE}, ${ADDRESS_CITY}`;

export const MAPS_URL =
  'https://www.google.com/maps/place/2932+W+Elm+Mott+Dr.,+Waco,+TX,+76705/@31.650092,-97.140687,15z';

export const BOOKING_URL =
  'https://www.brazosoaksstorage.com/sites/brazos-oaks-storage';

export const BOOKING_10X20_URL =
  'https://www.brazosoaksstorage.com/sites/brazos-oaks-storage/10x20ac';

export const MARKETING_SITE_URL = 'https://www.brazosoaksstorage.com';

export const GEO = { latitude: 31.650092, longitude: -97.140687 };

export const CLIMATE_META = {
  title:
    'Climate-Controlled Storage in Waco, TX | Drive-Up from $100/mo | Brazos Oaks',
  description:
    'Climate-controlled storage in Waco starts at $100 a month. Drive-up climate units at 2932 W Elm Mott Dr. Reserve free. 24/7 gate. Call (254) 744-5127.',
  keywords: [
    'climate-controlled storage Waco TX',
    'climate storage Waco',
    'drive-up climate storage Waco',
    'Brazos Oaks Storage',
    'self storage North Waco',
    'storage Elm Mott TX',
  ],
};

export const WAITLIST_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  'Waitlist: 10x10 climate unit at Brazos Oaks'
)}`;

/** Climate sizes from Storeganise 2026-08-30. Do not invent prices or a 5x5. */
export const CLIMATE_SIZES = [
  {
    id: '5x10',
    label: '5×10 climate',
    sqft: 50,
    price: 100,
    fits: 'A closet. Totes, seasonal clothes, a mattress on end.',
    status: 'available',
    href: BOOKING_URL,
  },
  {
    id: '10x10',
    label: '10×10 climate',
    sqft: 100,
    price: 125,
    fits: 'A one-bedroom. Boxes, a mattress, a couch.',
    status: 'waitlist',
    href: WAITLIST_MAILTO,
  },
  {
    id: '10x15',
    label: '10×15 climate',
    sqft: 150,
    price: 160,
    fits: 'Same load, with an aisle so you can get to the back.',
    status: 'available',
    href: BOOKING_URL,
  },
  {
    id: '10x20',
    label: '10×20 climate',
    sqft: 200,
    price: 200,
    fits: 'A house move. Furniture, totes, and room to walk.',
    status: 'available',
    href: BOOKING_10X20_URL,
  },
];

export const CLIMATE_FAQ = [
  {
    question: 'Is there a deposit?',
    answer: 'Reserve free. Pay at move-in.',
  },
  {
    question: 'What are the hours?',
    answer: '24/7 gate. Open anytime, every day.',
  },
  {
    question: 'Do I have to sign a long contract?',
    answer: 'Month-to-month. Written notice 6 days before leaving.',
  },
  {
    question: 'How fast do I get a gate code?',
    answer:
      'Emailed after your reservation is confirmed. Call or text (254) 744-5127 at the gate.',
  },
  {
    question: 'What temperature is climate control?',
    answer: 'About 60–80°.',
  },
];

export const WHAT_YOU_GET = [
  'Your truck at the climate door. No hallway.',
  'A gate code that works 24/7.',
  'Temperature stays about 60–80°.',
  'Cameras, a fence, and lights. Jed lives next door.',
  'Month-to-month. Leave when you’re done.',
  'Reserve free. You pay at move-in.',
  '$1 lock at signup, or bring a discus padlock.',
  'Email or text a lower Waco-area price. They beat it 10%.',
  'A person who knows the units when you call. Not a call center.',
];

export function isClimateHost(hostname) {
  const host = String(hostname || '')
    .replace(/:\d+$/, '')
    .replace(/^www\./i, '')
    .toLowerCase();
  return CLIMATE_HOSTS.includes(host);
}

export function isClimatePath(pathname) {
  const path = String(pathname || '').replace(/\/+$/, '') || '/';
  return path === '/climate';
}

export function shouldHideMarketingChrome(hostname, pathname) {
  if (isClimatePath(pathname)) return true;
  const path = String(pathname || '').replace(/\/+$/, '') || '/';
  return isClimateHost(hostname) && path === '/';
}

export function getClimateJsonLd() {
  const heroImage = `${CLIMATE_CANONICAL}/images/main-facility.png`;
  const droneImage = `${CLIMATE_CANONICAL}/images/drone.png`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SelfStorage',
      name: BRAND,
      url: CLIMATE_CANONICAL,
      image: [heroImage, droneImage],
      description: CLIMATE_META.description,
      telephone: '+12547445127',
      email: EMAIL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: ADDRESS_LINE,
        addressLocality: 'Waco',
        addressRegion: 'TX',
        postalCode: '76705',
        addressCountry: 'US',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: GEO.latitude,
        longitude: GEO.longitude,
      },
      openingHours: 'Mo-Su 00:00-23:59',
      priceRange: '$100+/month',
      sameAs: [MARKETING_SITE_URL],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: `${BRAND} | Climate-Controlled Storage in Waco, TX`,
      url: CLIMATE_CANONICAL,
      description: CLIMATE_META.description,
      publisher: {
        '@type': 'Organization',
        name: BRAND,
        url: CLIMATE_CANONICAL,
        sameAs: [MARKETING_SITE_URL],
      },
      inLanguage: 'en-US',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: CLIMATE_FAQ.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];
}

export const CLIMATE_HOST_SCRIPT = `(function(){try{var h=(location.hostname||'').replace(/:\\d+$/,'').replace(/^www\\./i,'').toLowerCase();if(h==='wacoclimatestorage.com'){document.documentElement.setAttribute('data-climate-host','1');}}catch(e){}})();`;
