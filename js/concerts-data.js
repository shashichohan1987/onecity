// Shared data for the Concerts booking flow (concerts.html, concert-detail.html,
// concert-guest-details.html, concert-payment.html, concert-confirmation.html).
// Kept in one file so every page stays in sync.
//
// Venue photos are reused from the Sports flow's stadium/arena photography
// (assets/img/sport-*.jpg) where the venue doubles as a concert venue, with
// category imagery used as a stand-in elsewhere — see js/sports-data.js for credits.
(function (global) {
  var GENRES = [
    { key: 'pop', label: 'Pop' },
    { key: 'rock', label: 'Rock & Indie' },
    { key: 'hip-hop', label: 'Hip-Hop & R&B' },
    { key: 'electronic', label: 'Electronic & Dance' },
    { key: 'classical-crossover', label: 'Classical Crossover' }
  ];

  var FEATURES = [
    { key: 'selling-fast', label: 'Selling Fast' },
    { key: 'vip', label: 'VIP Packages Available' },
    { key: 'all-ages', label: 'All Ages' },
    { key: 'standing', label: 'Standing Floor' },
    { key: 'seated', label: 'Fully Seated' }
  ];

  var RATINGS = [4.5, 4, 3.5];

  var CONCERTS = [
    {
      slug: 'nova-sterling-horizon-tour',
      name: 'Nova Sterling',
      eventName: 'Nova Sterling: Horizon World Tour',
      genre: 'pop', badge: 'Selling Fast',
      img: 'assets/img/sport-o2-arena.jpg', credit: 'Heuschrecke / CC BY-SA 3.0',
      rating: 4.8, reviews: 3120, price: 65,
      features: ['selling-fast', 'vip'],
      venue: 'The O2 Arena', venueAddress: 'The O2 Arena, Peninsula Square, London, SE10 0DX',
      date: '2027-05-14', time: '20:00', doorsOpen: '18:30', timeNotFinal: false,
      supportAct: 'With special guest Rilla Quinn',
      ageRestriction: 'Under 14s must be accompanied by an adult',
      desc: 'Nova Sterling brings her chart-topping Horizon World Tour to The O2, a full arena production of her biggest pop hits.',
      longDesc2: 'Expect a two-hour set spanning four studio albums, a full live band, and a stage production built around the O2’s in-the-round bowl — one of the hottest arena tickets of the year.',
      highlights: ['Full band and dancer production across a 360° stage', 'Support set from Rilla Quinn', 'Merchandise stands open from doors', 'Easy access via North Greenwich Underground, steps from the arena'],
      included: ['Entry ticket for the selected section', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the arena', 'Food and drink inside the arena', 'Official tour merchandise'],
      additionalInfo: 'Doors open 90 minutes before the main set — arrive early for the support act and the best spot on the floor.',
      eventRestrictions: ['Bag policy: bags larger than A4 are not permitted inside the arena', 'Re-entry is not permitted once you have left the venue'],
      ticketCategories: [
        { key: 'upper', label: 'Seated Upper Tier', subLabel: 'Reserved Seating', price: 55, together: 6, available: 240, color: 'var(--teal)' },
        { key: 'floor', label: 'Standing Floor', subLabel: 'General Admission (Standing / Non-Reserved)', price: 65, together: 6, available: 300, color: 'var(--blue)' },
        { key: 'vip', label: 'VIP Package', subLabel: 'Premium Seating + Meet & Greet', price: 285, together: 2, available: 16, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'midnight-engines-ally-pally',
      name: 'The Midnight Engines',
      eventName: 'The Midnight Engines: Analogue Heart Tour',
      genre: 'rock', badge: 'On Sale Now',
      img: 'assets/img/sport-alexandra-palace.jpg', credit: 'Robert-brook / CC0',
      rating: 4.7, reviews: 1480, price: 48,
      features: ['standing', 'all-ages'],
      venue: 'Alexandra Palace', venueAddress: 'Alexandra Palace, Alexandra Palace Way, London, N22 7AY',
      date: '2027-03-06', time: '19:30', doorsOpen: '18:30', timeNotFinal: false,
      supportAct: 'With support from The Paper Wires',
      ageRestriction: 'All ages, under 16s accompanied by an adult',
      desc: 'Indie-rock favourites The Midnight Engines return to London for a guitar-driven night in Alexandra Palace’s grand Victorian hall.',
      longDesc2: 'Touring their fourth album, the band pair soaring choruses with the Palace’s cavernous sound and panoramic terrace views of the city skyline before doors.',
      highlights: ['Full-capacity standing floor beneath the Palace’s original roof trusses', 'Support set from The Paper Wires', 'Panoramic London views from the Palace terrace before doors', 'Short walk from Alexandra Palace station'],
      included: ['Entry ticket for the selected section', 'Access to bars and food stalls'],
      notIncluded: ['Travel to the venue', 'Food and drink inside the venue', 'Tour merchandise'],
      additionalInfo: 'The standing floor fills from the front — arrive at doors if you want to be close to the stage.',
      eventRestrictions: ['General Admission / Standing — no reserved seating on the floor', 'Entry is standing only unless a seated balcony ticket is purchased'],
      ticketCategories: [
        { key: 'floor', label: 'Standing Floor', subLabel: 'General Admission (Standing / Non-Reserved)', price: 48, together: 6, available: 420, color: 'var(--teal)' },
        { key: 'balcony', label: 'Seated Balcony', subLabel: 'Reserved Seating', price: 58, together: 4, available: 90, color: 'var(--blue)' }
      ]
    },
    {
      slug: 'jaylen-rush-wembley-arena',
      name: 'Jaylen Rush',
      eventName: 'Jaylen Rush: Afterglow Live',
      genre: 'hip-hop', badge: 'Just Announced',
      img: 'assets/img/discover-artlovers.jpg',
      rating: 4.6, reviews: 980, price: 58,
      features: ['vip', 'selling-fast'],
      venue: 'Wembley Arena', venueAddress: 'OVO Arena Wembley, Arena Square, Engineers Way, Wembley, HA9 0AA',
      date: '2027-06-19', time: '20:00', doorsOpen: '19:00', timeNotFinal: true,
      supportAct: 'With special guest DJ Marsh Lane',
      ageRestriction: 'Recommended 16+ due to explicit content',
      desc: 'Jaylen Rush brings the Afterglow Live show to Wembley Arena, blending chart R&B with a live horn section and full stage production.',
      longDesc2: 'Expect a tight, high-energy set pulling from three platinum-certified releases, with a live band reworking of key tracks for the arena stage.',
      highlights: ['Live horn section reworking of the studio catalogue', 'Opening set from DJ Marsh Lane', 'Giant screens and pyrotechnics throughout the set', 'Minutes from Wembley Park Underground station'],
      included: ['Entry ticket for the selected section', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the arena', 'Food and drink inside the arena', 'Official tour merchandise'],
      additionalInfo: 'Start time is provisional and may shift slightly depending on the support set — doors open a full hour ahead of the advertised start.',
      eventRestrictions: ['Recommended 16+ — under 16s must be accompanied by an adult', 'Professional cameras and recording equipment are not permitted'],
      ticketCategories: [
        { key: 'upper', label: 'Seated Upper Tier', subLabel: 'Reserved Seating', price: 48, together: 6, available: 260, color: 'var(--teal)' },
        { key: 'lower', label: 'Seated Lower Tier', subLabel: 'Reserved Seating', price: 58, together: 4, available: 140, color: 'var(--blue)' },
        { key: 'vip', label: 'VIP Package', subLabel: 'Premium Seating + Early Entry', price: 220, together: 2, available: 12, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'electric-horizon-festival',
      name: 'Electric Horizon Festival',
      eventName: 'Electric Horizon Festival: London Day',
      genre: 'electronic', badge: 'Weekend Pass',
      img: 'assets/img/sport-excel-london.jpg', credit: 'Liline (Flickr) / CC BY 2.0',
      rating: 4.5, reviews: 1660, price: 72,
      features: ['standing', 'vip'],
      venue: 'ExCeL London', venueAddress: 'ExCeL London, One Western Gateway, Royal Victoria Dock, London, E16 1XL',
      date: '2027-08-08', time: '14:00', doorsOpen: '13:00', timeNotFinal: false,
      supportAct: 'Four stages, over 20 DJs and live acts',
      ageRestriction: '18+ event, valid photo ID required',
      desc: 'A full day of electronic and dance music across four indoor stages at ExCeL’s purpose-built Docklands halls.',
      longDesc2: 'From deep house warm-up sets to a headline-topping main stage close, Electric Horizon fills ExCeL’s cavernous halls with rig-mounted lighting, pyrotechnics and a line-up that runs from early afternoon into the early hours.',
      highlights: ['Four stages running simultaneously across the full day', 'Headline set plus over 20 supporting DJs and live acts', 'Dedicated chill-out zone and food court between sets', 'Step-free access throughout the venue'],
      included: ['Day ticket for the selected section', 'Access to the food court and chill-out zone'],
      notIncluded: ['Travel to the venue', 'Food and drink inside the venue', 'Cloakroom'],
      additionalInfo: 'This is an 18+ event — valid photo ID is required for entry and may be checked again inside the venue.',
      eventRestrictions: ['18+ event — valid photo ID required for entry', 'General Admission / Standing — no reserved seating, entry is general/standing only'],
      ticketCategories: [
        { key: 'ga', label: 'General Admission', subLabel: 'General Admission (Standing / Non-Reserved)', price: 72, together: 6, available: 1200, color: 'var(--teal)' },
        { key: 'vip', label: 'VIP Terrace', subLabel: 'Elevated Viewing + Fast-Track Entry', price: 145, together: 4, available: 90, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'candlelight-symphony-royal-albert-hall',
      name: 'Candlelight Symphony',
      eventName: 'Candlelight Symphony: Scores Reimagined',
      genre: 'classical-crossover', badge: 'Intimate Setting',
      img: 'assets/img/cat-arts-culture.jpg',
      rating: 4.9, reviews: 540, price: 42,
      features: ['seated', 'all-ages'],
      venue: 'Royal Albert Hall', venueAddress: 'Royal Albert Hall, Kensington Gore, London, SW7 2AP',
      date: '2027-02-11', time: '19:30', doorsOpen: '18:45', timeNotFinal: false,
      supportAct: 'Performed by a 40-piece string and brass ensemble',
      ageRestriction: 'All ages',
      desc: 'A full orchestral reimagining of iconic film and video game scores, performed beneath the Royal Albert Hall’s famous dome.',
      longDesc2: 'A 40-piece ensemble performs fan-favourite scores in full, paired with synchronised lighting that washes the hall’s tiered boxes in colour through each movement.',
      highlights: ['Full 40-piece string and brass ensemble', 'Synchronised lighting design through every movement', 'Programme includes a post-concert Q&A with the conductor', 'Step-free access to the Stalls and Grand Tier'],
      included: ['Seated ticket for the selected section', 'Printed programme notes'],
      notIncluded: ['Travel to the hall', 'Food and drink inside the hall', 'Post-concert reception'],
      additionalInfo: 'Latecomers are seated at a suitable pause in the programme to avoid disturbing other guests.',
      eventRestrictions: ['Fully seated event — no standing areas available', 'Recording and photography are not permitted during the performance'],
      ticketCategories: [
        { key: 'gallery', label: 'Gallery', subLabel: 'Reserved Seating', price: 28, together: 6, available: 180, color: 'var(--teal)' },
        { key: 'stalls', label: 'Stalls', subLabel: 'Reserved Seating', price: 42, together: 4, available: 120, color: 'var(--blue)' },
        { key: 'grand-tier', label: 'Grand Tier Box', subLabel: 'Reserved Seating, Premium View', price: 85, together: 4, available: 24, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'harlow-vale-brixton-academy',
      name: 'Harlow Vale',
      eventName: 'Harlow Vale: Low Light Tour',
      genre: 'rock', badge: 'Rising Talent',
      img: 'assets/img/guide-evening.jpg',
      rating: 4.4, reviews: 320, price: 26,
      features: ['standing', 'all-ages'],
      venue: 'O2 Academy Brixton', venueAddress: 'O2 Academy Brixton, 211 Stockwell Road, London, SW9 9SL',
      date: '2027-04-09', time: '19:00', doorsOpen: '18:00', timeNotFinal: false,
      supportAct: 'With support from Night Signals',
      ageRestriction: 'All ages',
      desc: 'Rising alt-rock act Harlow Vale play a sold-out-pace show at the legendary Brixton Academy on their debut headline tour.',
      longDesc2: 'Fresh off a run of festival slots, the four-piece bring their atmospheric, guitar-led debut album to one of London’s most storied music rooms.',
      highlights: ['Legendary sloped standing floor at Brixton Academy', 'Support set from Night Signals', 'Merchandise and vinyl stand open from doors', 'Minutes from Brixton Underground and rail station'],
      included: ['Entry ticket for the selected section', 'Access to bars'],
      notIncluded: ['Travel to the venue', 'Food and drink inside the venue', 'Tour merchandise'],
      additionalInfo: 'This is a standing-only show on the main floor — a limited number of seated balcony tickets are available for those who prefer a seat.',
      eventRestrictions: ['General Admission / Standing on the main floor — no reserved seating', 'Re-entry is not permitted once you have left the venue'],
      ticketCategories: [
        { key: 'floor', label: 'Standing Floor', subLabel: 'General Admission (Standing / Non-Reserved)', price: 26, together: 6, available: 350, color: 'var(--teal)' },
        { key: 'balcony', label: 'Seated Balcony', subLabel: 'Reserved Seating', price: 34, together: 4, available: 60, color: 'var(--blue)' }
      ]
    },
    {
      slug: 'soleil-harper-eventim-apollo',
      name: 'Soleil Harper',
      eventName: 'Soleil Harper: Acoustic Sessions',
      genre: 'pop', badge: 'Intimate Setting',
      img: 'assets/img/book-shows.png',
      rating: 4.8, reviews: 760, price: 38,
      features: ['seated', 'vip'],
      venue: 'Eventim Apollo', venueAddress: 'Eventim Apollo, Queen Caroline Street, Hammersmith, London, W6 9QH',
      date: '2027-03-27', time: '19:30', doorsOpen: '18:30', timeNotFinal: false,
      supportAct: 'A stripped-back acoustic set, no support act',
      ageRestriction: 'All ages',
      desc: 'Pop songwriter Soleil Harper strips her catalogue back to piano and strings for an intimate seated evening at the Eventim Apollo.',
      longDesc2: 'A one-off acoustic staging of her biggest singles alongside new material, performed with a small string section in the Apollo’s art deco auditorium.',
      highlights: ['Stripped-back piano and strings arrangements of her biggest singles', 'Art deco auditorium with excellent sightlines from every seat', 'Optional VIP package includes a pre-show acoustic warm-up', 'Minutes from Hammersmith Underground station'],
      included: ['Seated ticket for the selected section', 'Printed set list'],
      notIncluded: ['Travel to the venue', 'Food and drink inside the venue', 'Meet & greet (unless VIP package selected)'],
      additionalInfo: 'This is a fully seated, acoustic performance — latecomers are seated at a suitable pause between songs.',
      eventRestrictions: ['Fully seated event — no standing areas available', 'Recording and flash photography are not permitted during the performance'],
      ticketCategories: [
        { key: 'circle', label: 'Circle', subLabel: 'Reserved Seating', price: 38, together: 4, available: 220, color: 'var(--teal)' },
        { key: 'stalls', label: 'Stalls', subLabel: 'Reserved Seating', price: 48, together: 4, available: 160, color: 'var(--blue)' },
        { key: 'vip', label: 'VIP Package', subLabel: 'Premium Seating + Pre-Show Warm-Up', price: 135, together: 2, available: 20, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'kofi-anan-groove-collective',
      name: 'Kofi Anan & The Groove Collective',
      eventName: 'Kofi Anan & The Groove Collective: Live & Direct',
      genre: 'hip-hop', badge: 'Local Favourite',
      img: 'assets/img/sport-copper-box-arena.jpg', credit: 'Paul Gillett / CC BY-SA 2.0',
      rating: 4.6, reviews: 410, price: 30,
      features: ['standing', 'all-ages'],
      venue: 'Copper Box Arena', venueAddress: 'Copper Box Arena, Queen Elizabeth Olympic Park, London, E20 2ST',
      date: '2027-05-01', time: '19:00', doorsOpen: '18:00', timeNotFinal: false,
      supportAct: 'With a live nine-piece soul and funk band',
      ageRestriction: 'All ages',
      desc: 'Soul and hip-hop crossover act Kofi Anan & The Groove Collective play a full live-band set in the intimate Copper Box Arena.',
      longDesc2: 'Built for the 2012 Olympics and now a regular live-music stop, the Copper Box’s compact bowl keeps every seat close to a nine-piece band blending hip-hop, soul and funk.',
      highlights: ['Nine-piece live band blending hip-hop, soul and funk', 'Compact 7,500-seat arena with no bad views', 'Family ticket bundles available on arrival', 'Steps from Stratford station and Westfield'],
      included: ['Entry ticket for the selected section', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the arena', 'Food and drink inside the arena', 'Tour merchandise'],
      additionalInfo: 'Doors and the box office open one hour before the show; arrive early for the best choice of general admission standing.',
      eventRestrictions: ['General Admission / Standing — no reserved seating, entry is general/standing only', 'Professional cameras and recording equipment are not permitted'],
      ticketCategories: [
        { key: 'ga', label: 'General Admission', subLabel: 'General Admission (Standing / Non-Reserved)', price: 30, together: 6, available: 420, color: 'var(--teal)' },
        { key: 'seated', label: 'Premium Seated', subLabel: 'Reserved Seating', price: 45, together: 4, available: 80, color: 'var(--blue)' },
        { key: 'vip', label: 'VIP Table', subLabel: 'Table Service + Premium View', price: 160, together: 6, available: 8, color: 'var(--navy)' }
      ]
    }
  ];

  var TICKET_TYPES = [
    { key: 'adult', label: 'Adults', ageLabel: 'Age 16+', rate: 1 },
    { key: 'child', label: 'Children', ageLabel: 'Age 5-15', rate: 0.5 },
    { key: 'concession', label: 'Concessions', ageLabel: 'Student / Senior', rate: 0.85 }
  ];

  function ticketPricing(basePrice) {
    var prices = {};
    TICKET_TYPES.forEach(function (t) {
      prices[t.key] = basePrice ? Math.round(basePrice * t.rate) : 0;
    });
    return prices;
  }

  global.CONCERTS_DATA = {
    items: CONCERTS,
    genres: GENRES,
    features: FEATURES,
    ratings: RATINGS,
    ticketTypes: TICKET_TYPES,
    ticketPricing: ticketPricing
  };
})(window);
