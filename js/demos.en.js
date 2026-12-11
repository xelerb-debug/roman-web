/* =========================================================
   Sample websites shown inside the phone (English version).
   All businesses are made up. Same fields as js/demos.js.
   ========================================================= */
window.DEMOS = [
  {
    id: 'casa',
    tab: 'Cottage',
    name: 'El Avellano Cottage',
    place: 'Riopar',
    color: '#2f6b4f',
    accent: '#f2c14b',
    icon: 'casa',
    tagline: 'A whole house for 6, with a fireplace and mountain views. A 10-minute drive from the source of the Río Mundo.',
    cta: 'Check dates',
    chips: ['Sleeps 6', '3 bedrooms', 'Fireplace', 'Wi-Fi'],
    sections: [
      { title: 'Prices', rows: [
        ['Night, Sunday to Thursday', '€110'],
        ['Weekend, 2 nights', '€240'],
        ['Full week', '€650']
      ]},
      { title: 'Free dates in January', calendar: {
        offset: 4,            /* 1 January 2027 is a Friday (Monday = 0) */
        days: 31,
        busy: [1, 2, 3, 5, 6, 8, 9, 15, 16, 22, 23, 29, 30]
      }}
    ],
    why: {
      title: 'A website for your holiday cottage',
      items: [
        'Direct bookings, no platform commission',
        'A calendar of free dates that is always up to date',
        'In Spanish and English for visitors from abroad'
      ],
      plan: 'completa'
    }
  },
  {
    id: 'meson',
    tab: 'Restaurant',
    name: 'Mesón La Fragua',
    place: 'Riopar',
    color: '#7a4424',
    accent: '#f2c14b',
    icon: 'meson',
    tagline: 'Mountain cooking: gazpacho manchego, river trout and grilled meat. Set lunch menu Tuesday to Friday.',
    cta: 'Book a table',
    chips: ['Set menu €14', 'Terrace', 'Closed Mondays'],
    sections: [
      { title: 'From the menu', rows: [
        ['Gazpacho manchego (game stew)', '€12'],
        ['Ajo mataero (pork and liver pâté)', '€8'],
        ['River trout', '€13'],
        ['Lamb chops', '€16'],
        ['Atascaburras (cod and potato)', '€9']
      ]},
      { title: 'Opening hours', rows: [
        ['Tuesday to Sunday', '13:00–16:00'],
        ['Dinner Friday and Saturday', '20:30–23:00']
      ]}
    ],
    why: {
      title: 'A website for your bar or restaurant',
      items: [
        'Your menu on the phone, nothing to print',
        'Table bookings by WhatsApp in one tap',
        'You show up when people search “where to eat in Riopar”'
      ],
      plan: 'sencilla'
    }
  },
  {
    id: 'aventura',
    tab: 'Outdoors',
    name: 'Pinar Aventura',
    place: 'Sierra de Alcaraz',
    color: '#0b7d75',
    accent: '#f2c14b',
    icon: 'aventura',
    tagline: 'Guided hikes, canyoning and kayaking for groups and families. We pick you up in Riopar.',
    cta: 'Book an activity',
    chips: ['Ages 8 and up', 'Gear included', 'Groups'],
    sections: [
      { title: 'Activities', rows: [
        ['Guided mountain hike', '€15/person'],
        ['Beginner canyoning', '€40/person'],
        ['Kayaking on the reservoir', '€30/person'],
        ['Climbing for beginners', '€35/person']
      ]},
      { title: 'Season', rows: [
        ['April to October', 'every day'],
        ['November to March', 'by booking']
      ]}
    ],
    why: {
      title: 'A website for outdoor activities',
      items: [
        'Bookings with date and group size',
        'A gallery of your routes, which sells itself',
        'You show up when people search “things to do in Riopar”'
      ],
      plan: 'completa'
    }
  },
  {
    id: 'horno',
    tab: 'Bakery',
    name: 'Horno La Espiga',
    place: 'Elche de la Sierra',
    color: '#9a5a22',
    accent: '#f2c14b',
    icon: 'horno',
    tagline: 'Wood-fired bread, flatbreads and local pastries. We take orders for parties and celebrations.',
    cta: 'Place an order',
    chips: ['Wood-fired bread', 'Orders', 'Open Sundays'],
    sections: [
      { title: 'Fresh today', rows: [
        ['Village loaf', '€1.30'],
        ['Crackling flatbread', '€4.50'],
        ['Anise rings, dozen', '€6'],
        ['Magdalenas, dozen', '€5']
      ]},
      { title: 'Opening hours', rows: [
        ['Monday to Saturday', '8:00–14:00'],
        ['Sunday', '8:30–13:00']
      ]}
    ],
    why: {
      title: 'A website for your shop',
      items: [
        'Orders by WhatsApp, no missed calls',
        'Clear opening hours, holidays included',
        'People from nearby villages find you'
      ],
      plan: 'sencilla'
    }
  }
];
