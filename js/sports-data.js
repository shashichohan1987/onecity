// Shared data for the Sports booking flow (sports.html, sport-detail.html,
// sport-booking.html, sport-guest-details.html, sport-payment.html,
// sport-confirmation.html). Kept in one file so every page stays in sync.
//
// Venue photo credits (Wikimedia Commons, freely licensed):
//   sport-emirates-stadium.jpg       "London Emirates Stadium arsenal.jpg" by Arne Müseler, CC BY-SA 3.0 DE
//   sport-tottenham-stadium.jpg      "London Tottenham Hotspur Stadium.jpg" by Arne Müseler, CC BY-SA 3.0 DE
//   sport-london-stadium.jpg         "Olympics Stadium London, May 2013" by M. King, CC BY 2.0
//   sport-twickenham-stadium.jpg     "Twickenham Stadium 04.jpg" by Christophe95, CC BY-SA 4.0
//   sport-lords-cricket-ground.jpg   "Lord's Cricket Ground, London" by Ank Kumar, CC BY-SA 4.0
//   sport-the-oval.jpg               "A view into the Kia Oval" by Bill Boaden, CC BY-SA 2.0
//   sport-wimbledon-centre-court.jpg "Wimbledon Centre Court (May 15, 2019)" by GATORFAN2525, CC BY-SA 4.0
//   sport-ascot-racecourse.jpg       "Ascot Racecourse 2014 looking along stands" by Orderinchaos, CC BY-SA 4.0
//   sport-o2-arena.jpg               "O2 Arena.jpg" by Heuschrecke, CC BY-SA 3.0
//   sport-copper-box-arena.jpg       "Copper Box Arena (geograph 3642114)" by Paul Gillett, CC BY-SA 2.0
//   sport-alexandra-palace.jpg       "Alexandra Palace (2025).jpg" by Robert-brook, CC0
//   sport-excel-london.jpg           "ExCeL London and London Docklands.jpg" by Liline (Flickr), CC BY 2.0
(function (global) {
  var SPORT_TYPES = [
    { key: 'football', label: 'Football' },
    { key: 'rugby', label: 'Rugby' },
    { key: 'cricket', label: 'Cricket' },
    { key: 'tennis', label: 'Tennis' },
    { key: 'horse-racing', label: 'Horse Racing' },
    { key: 'boxing', label: 'Boxing' },
    { key: 'basketball', label: 'Basketball' },
    { key: 'darts', label: 'Darts' },
    { key: 'motorsport', label: 'Motorsport' },
    { key: 'athletics', label: 'Athletics' }
  ];

  var FEATURES = [
    { key: 'popular', label: 'Popular' },
    { key: 'hospitality', label: 'Hospitality Available' },
    { key: 'family', label: 'Family Friendly' },
    { key: 'accessible', label: 'Access for Disabled' },
    { key: 'evening', label: 'Evening Fixture' },
    { key: 'protection', label: 'Ticket Protection Available' }
  ];

  var COMPETITIONS = [
    { key: 'premier-league', label: 'Premier League' },
    { key: 'six-nations', label: 'Six Nations Championship' },
    { key: 'the-ashes', label: 'The Ashes' },
    { key: 'county-championship', label: 'County Championship' },
    { key: 'wimbledon', label: 'Wimbledon Championships' },
    { key: 'royal-ascot', label: 'Royal Ascot' },
    { key: 'world-title-boxing', label: 'World Title Boxing' },
    { key: 'bbl', label: 'British Basketball League' },
    { key: 'pdc-matchplay', label: 'PDC World Matchplay' },
    { key: 'formula-e', label: 'ABB FIA Formula E World Championship' },
    { key: 'london-marathon', label: 'TCS London Marathon' }
  ];

  var RATINGS = [4.5, 4, 3.5];

  var FIXTURES = [
    {
      slug: 'arsenal-vs-chelsea',
      name: 'Arsenal vs Chelsea',
      sport: 'football', competition: 'premier-league', competitionLabel: 'Premier League',
      badge: 'Derby Day', img: 'assets/img/sport-emirates-stadium.jpg', credit: 'Arne Müseler / CC BY-SA 3.0 DE',
      rating: 4.8, reviews: 2456, price: 65,
      features: ['popular', 'hospitality', 'family'],
      venue: 'Emirates Stadium', venueAddress: 'Emirates Stadium, 75 Drayton Park, London, N5 1BU', lat: 51.5549, lng: -0.1084,
      date: '2027-02-14', time: '16:30', gatesOpen: '14:45',
      desc: 'North London’s biggest rivalry returns as Arsenal host Chelsea in a Premier League fixture that never disappoints.',
      longDesc2: 'The Emirates has hosted this fixture since 2006, and it rarely fails to deliver — expect a sold-out 60,000-seat bowl, a wall of noise from kick-off, and two squads with plenty on the line.',
      highlights: ['Category A seats directly behind the goal in the Clock End', 'Pre-match pyro and build-up from the North Bank', 'Full-strength Premier League line-ups', 'Stadium tour add-on available at the ticket desk'],
      included: ['Match ticket for the selected category', 'Digital matchday programme', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the stadium', 'Food and drink inside the ground', 'Replica shirts and merchandise'],
      additionalInfo: 'Away fans are seated in a segregated block and should enter via the dedicated away turnstiles sign-posted from Drayton Park station.',
      ticketCategories: [
        { key: 'catb', label: 'Category B · Upper Tier', price: 48, together: 4, available: 86, color: 'var(--teal)' },
        { key: 'cata', label: 'Category A · Lower Tier', price: 65, together: 4, available: 42, color: 'var(--blue)' },
        { key: 'hospitality', label: 'Hospitality · Diamond Club', price: 320, together: 2, available: 10, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'tottenham-vs-manchester-united',
      name: 'Tottenham Hotspur vs Manchester United',
      sport: 'football', competition: 'premier-league', competitionLabel: 'Premier League',
      badge: 'Rivalry Match', img: 'assets/img/sport-tottenham-stadium.jpg', credit: 'Arne Müseler / CC BY-SA 3.0 DE',
      rating: 4.7, reviews: 1893, price: 58,
      features: ['popular', 'hospitality'],
      venue: 'Tottenham Hotspur Stadium', venueAddress: 'Tottenham Hotspur Stadium, 782 High Road, London, N17 0BX', lat: 51.6043, lng: -0.0664,
      date: '2027-03-07', time: '15:00', gatesOpen: '13:15',
      desc: 'Two of English football’s best-supported clubs meet under the arch of Spurs’ state-of-the-art stadium.',
      longDesc2: 'Opened in 2019, the stadium holds over 62,000 fans and is home to Europe’s longest single-tier stand, famous for generating one of the loudest atmospheres in the Premier League.',
      highlights: ['Views across the South Stand, Europe’s largest single-tier stand', 'Giant match-day screens and in-bowl entertainment', 'On-site microbrewery visible from selected concourses', 'Dedicated family zone in the South Stand'],
      included: ['Match ticket for the selected category', 'Digital matchday programme', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the stadium', 'Food and drink inside the ground', 'Replica shirts and merchandise'],
      additionalInfo: 'Bag restrictions apply — bags larger than A4 size are not permitted inside the stadium.',
      ticketCategories: [
        { key: 'catb', label: 'Category B · Upper Tier', price: 42, together: 4, available: 94, color: 'var(--teal)' },
        { key: 'cata', label: 'Category A · Lower Tier', price: 58, together: 4, available: 51, color: 'var(--blue)' },
        { key: 'hospitality', label: 'Hospitality · Tunnel Club', price: 295, together: 2, available: 8, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'west-ham-vs-fulham',
      name: 'West Ham United vs Fulham',
      sport: 'football', competition: 'premier-league', competitionLabel: 'Premier League',
      badge: 'Family Favourite', img: 'assets/img/sport-london-stadium.jpg', credit: 'M. King / CC BY 2.0',
      rating: 4.4, reviews: 764, price: 38,
      features: ['family', 'accessible', 'protection'],
      venue: 'London Stadium', venueAddress: 'London Stadium, Queen Elizabeth Olympic Park, London, E20 2ST', lat: 51.5386, lng: -0.0165,
      date: '2027-01-31', time: '15:00', gatesOpen: '13:30',
      desc: 'A relaxed Saturday afternoon of Premier League football in the Olympic Stadium at Queen Elizabeth Olympic Park.',
      longDesc2: 'Converted from the 2012 Olympic Stadium, London Stadium seats over 62,000 and sits within easy reach of Westfield Stratford City for pre-match food and shopping.',
      highlights: ['Wide, low-rake bowl with clear sightlines from every tier', 'Family stand with reduced-price children’s tickets', 'Step-free access throughout the stadium', 'Short walk from Stratford station and Westfield'],
      included: ['Match ticket for the selected category', 'Digital matchday programme', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the stadium', 'Food and drink inside the ground', 'Replica shirts and merchandise'],
      additionalInfo: 'A free ticket exchange and protection scheme is included — tickets can be resold through the official exchange if you can no longer attend.',
      ticketCategories: [
        { key: 'catb', label: 'Category B · Upper Tier', price: 28, together: 4, available: 210, color: 'var(--teal)' },
        { key: 'cata', label: 'Category A · Lower Tier', price: 38, together: 4, available: 120, color: 'var(--blue)' },
        { key: 'hospitality', label: 'Hospitality · Boleyn Suite', price: 210, together: 2, available: 14, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'england-vs-france-six-nations',
      name: 'England vs France',
      sport: 'rugby', competition: 'six-nations', competitionLabel: 'Six Nations Championship',
      badge: 'Iconic Fixture', img: 'assets/img/sport-twickenham-stadium.jpg', credit: 'Christophe95 / CC BY-SA 4.0',
      rating: 4.9, reviews: 1342, price: 95,
      features: ['popular', 'hospitality', 'family'],
      venue: 'Twickenham Stadium', venueAddress: 'Twickenham Stadium, Whitton Road, Twickenham, TW2 7BA', lat: 51.4558, lng: -0.3418,
      date: '2027-02-21', time: '16:45', gatesOpen: '14:30',
      desc: 'The Home of England Rugby hosts a Six Nations showdown against France, with “Swing Low” ringing round all 82,000 seats.',
      longDesc2: 'Twickenham is the world’s largest dedicated rugby union stadium, and a Six Nations weekend sees the whole town turn out for pre-match brass bands, pop-up bars and a carnival atmosphere.',
      highlights: ['World Rugby Museum entry included with East Stand tickets', 'Pre-match brass band on the West Car Park', 'Full Six Nations matchday ceremony and anthems', 'Excellent transport links via Twickenham station'],
      included: ['Match ticket for the selected category', 'Official matchday programme', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the stadium', 'Food and drink inside the ground', 'Replica shirts and merchandise'],
      additionalInfo: 'Smart-casual dress is traditional but not required. The West Car Park picnic tradition starts around 3 hours before kick-off.',
      ticketCategories: [
        { key: 'catc', label: 'Category C · North Stand', price: 75, together: 4, available: 60, color: 'var(--teal)' },
        { key: 'catb', label: 'Category B · East/West Stand', price: 95, together: 4, available: 38, color: 'var(--blue)' },
        { key: 'hospitality', label: 'Hospitality · Rose Suite', price: 420, together: 2, available: 6, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'ashes-test-lords',
      name: 'England vs Australia — The Ashes, Day 3',
      sport: 'cricket', competition: 'the-ashes', competitionLabel: 'The Ashes',
      badge: 'Test Match', img: 'assets/img/sport-lords-cricket-ground.jpg', credit: 'Ank Kumar / CC BY-SA 4.0',
      rating: 4.9, reviews: 987, price: 75,
      features: ['popular', 'hospitality'],
      venue: 'Lord’s Cricket Ground', venueAddress: 'Lord’s Cricket Ground, St John’s Wood Road, London, NW8 8QN', lat: 51.5299, lng: -0.1733,
      date: '2027-07-24', time: '11:00', gatesOpen: '09:30',
      desc: 'A full day of Ashes Test cricket at the Home of Cricket, with the famous Lord’s slope and the Long Room in full view.',
      longDesc2: 'Lord’s has hosted the MCC since 1814, and an Ashes Test remains the hottest ticket in English cricket — expect a packed Grand Stand and a day that can turn on a single session.',
      highlights: ['Views of the famous Lord’s slope from the Grand Stand', 'MCC Museum open to ticket holders between innings', 'Full day of Test cricket, roughly 90 overs weather permitting', 'Strawberries, Pimm’s and classic pavilion-end food stalls'],
      included: ['Day ticket for the selected category', 'Entry to the MCC Museum', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the ground', 'Food and drink inside the ground', 'Overnight accommodation'],
      additionalInfo: 'Play is subject to weather and bad light. Tickets remain valid for the full scheduled hours of play even if delayed.',
      ticketCategories: [
        { key: 'grandstand', label: 'Grandstand', price: 75, together: 4, available: 70, color: 'var(--teal)' },
        { key: 'lowertier', label: 'Lower Tier, Compton Stand', price: 95, together: 4, available: 44, color: 'var(--blue)' },
        { key: 'hospitality', label: 'Hospitality · Harris Garden', price: 450, together: 2, available: 8, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'surrey-vs-middlesex',
      name: 'Surrey vs Middlesex',
      sport: 'cricket', competition: 'county-championship', competitionLabel: 'County Championship',
      badge: 'Local Derby', img: 'assets/img/sport-the-oval.jpg', credit: 'Bill Boaden / CC BY-SA 2.0',
      rating: 4.5, reviews: 312, price: 28,
      features: ['family', 'accessible'],
      venue: 'The Kia Oval', venueAddress: 'The Kia Oval, Kennington, London, SE11 5SS', lat: 51.4837, lng: -0.1166,
      date: '2027-05-18', time: '11:00', gatesOpen: '10:00',
      desc: 'A relaxed day of County Championship cricket at The Oval, beneath the famous gasholder skyline.',
      longDesc2: 'South London’s home of cricket since 1845, The Oval hosted the very first Test match in England and remains one of the best-value days out in the capital.',
      highlights: ['Views of the iconic OCS Stand and the gasholder skyline', 'Family-friendly pricing and picnic areas on the outfield boundary', 'Close to Vauxhall and Oval Underground stations', 'Relaxed, low-key atmosphere ideal for a first visit'],
      included: ['Day ticket for the selected category', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the ground', 'Food and drink inside the ground'],
      additionalInfo: 'Children under 16 go free when accompanied by a paying adult on County Championship match days.',
      ticketCategories: [
        { key: 'general', label: 'General Admission', price: 28, together: 6, available: 180, color: 'var(--teal)' },
        { key: 'members', label: 'Members’ Stand View', price: 42, together: 4, available: 60, color: 'var(--blue)' }
      ]
    },
    {
      slug: 'wimbledon-centre-court-session',
      name: 'Wimbledon — Centre Court, Afternoon Session',
      sport: 'tennis', competition: 'wimbledon', competitionLabel: 'Wimbledon Championships',
      badge: 'Centre Court', img: 'assets/img/sport-wimbledon-centre-court.jpg', credit: 'GATORFAN2525 / CC BY-SA 4.0',
      rating: 4.9, reviews: 2210, price: 140,
      features: ['popular', 'hospitality'],
      venue: 'All England Lawn Tennis Club', venueAddress: 'All England Lawn Tennis Club, Church Road, Wimbledon, London, SW19 5AE', lat: 51.4344, lng: -0.2149,
      date: '2027-07-01', time: '13:30', gatesOpen: '10:30',
      desc: 'An afternoon session on Centre Court at the All England Club, with a full order of play under the retractable roof.',
      longDesc2: 'The oldest tennis tournament in the world, Wimbledon pairs grass-court tradition — strawberries and cream, all-white dress codes, Henman Hill — with Centre Court’s state-of-the-art retractable roof.',
      highlights: ['Guaranteed seat for the day’s full Centre Court order of play', 'Strawberries and cream served on the Centre Court concourse', 'Access to Henman Hill big screen between matches', 'Retractable roof means play continues through rain'],
      included: ['Seated ticket for the selected court', 'Order of play programme', 'Access to grounds and food courts'],
      notIncluded: ['Travel to the grounds', 'Food and drink inside the grounds', 'Debenture hospitality packages'],
      additionalInfo: 'An all-white dress code applies to competitors only, but smart-casual attire is customary for spectators.',
      ticketCategories: [
        { key: 'groundpass', label: 'Grounds Pass (No. 1 Court access)', price: 95, together: 4, available: 120, color: 'var(--teal)' },
        { key: 'centre', label: 'Centre Court Seat', price: 140, together: 2, available: 36, color: 'var(--blue)' },
        { key: 'debenture', label: 'Debenture Seat, Centre Court', price: 480, together: 2, available: 6, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'royal-ascot-ladies-day',
      name: 'Royal Ascot — Ladies Day',
      sport: 'horse-racing', competition: 'royal-ascot', competitionLabel: 'Royal Ascot',
      badge: 'Ladies Day', img: 'assets/img/sport-ascot-racecourse.jpg', credit: 'Orderinchaos / CC BY-SA 4.0',
      rating: 4.7, reviews: 845, price: 65,
      features: ['popular', 'hospitality', 'family'],
      venue: 'Ascot Racecourse', venueAddress: 'Ascot Racecourse, High Street, Ascot, SL5 7JX', lat: 51.4097, lng: -0.6716,
      date: '2027-06-17', time: '13:30', gatesOpen: '10:30',
      desc: 'Royal Ascot’s famous Ladies Day, six races of top-class flat racing and the best hats in British sport.',
      longDesc2: 'Royal Ascot has run since 1711, and Ladies Day — traditionally the Thursday of the meeting — is best known for the Gold Cup and the parade of elaborate millinery in the Royal Enclosure.',
      highlights: ['Royal Procession up the straight ahead of racing', 'Six races including the Gold Cup', 'Best Dressed Lady and Best Hat competitions', 'Champagne bars and picnic lawns across the enclosures'],
      included: ['Entry badge for the selected enclosure', 'Racecard', 'Access to bars, lawns and big screens'],
      notIncluded: ['Travel to the racecourse', 'Food and drink', 'Royal Enclosure dress-code accessories'],
      additionalInfo: 'The Royal Enclosure has a strict dress code: morning dress for gentlemen and dresses of modest length with hats or fascinators for ladies.',
      ticketCategories: [
        { key: 'silver', label: 'Village Enclosure', price: 45, together: 6, available: 300, color: 'var(--teal)' },
        { key: 'grandstand', label: 'Grandstand Enclosure', price: 65, together: 4, available: 140, color: 'var(--blue)' },
        { key: 'royal', label: 'Royal Enclosure', price: 175, together: 2, available: 20, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'world-heavyweight-title-fight',
      name: 'World Heavyweight Title Fight Night',
      sport: 'boxing', competition: 'world-title-boxing', competitionLabel: 'World Title Boxing',
      badge: 'Fight Night', img: 'assets/img/sport-o2-arena.jpg', credit: 'Heuschrecke / CC BY-SA 3.0',
      rating: 4.8, reviews: 1120, price: 120,
      features: ['popular', 'hospitality', 'evening'],
      venue: 'The O2 Arena', venueAddress: 'The O2 Arena, Peninsula Square, London, SE10 0DX', lat: 51.503, lng: 0.0032,
      date: '2027-04-10', time: '19:00', gatesOpen: '17:00',
      desc: 'A world heavyweight title fight headlines a stacked undercard under the lights at The O2.',
      longDesc2: 'The O2’s 20,000-capacity bowl has hosted some of boxing’s biggest nights, with ring-walk pyrotechnics and a production that rivals any arena in the world.',
      highlights: ['Full undercard from early evening through to the main event', 'Big-screen replays and ring-walk production', 'Ringside tickets include pre-fight hospitality', 'Easy access via North Greenwich Underground, steps from the arena'],
      included: ['Fight-night ticket for the selected category', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the arena', 'Food and drink inside the arena', 'Official fight merchandise'],
      additionalInfo: 'Fight times are provisional and may shift depending on earlier bouts on the card — doors open well ahead of the advertised main event time.',
      ticketCategories: [
        { key: 'upper', label: 'Upper Tier', price: 65, together: 4, available: 220, color: 'var(--teal)' },
        { key: 'lower', label: 'Lower Tier', price: 120, together: 4, available: 90, color: 'var(--blue)' },
        { key: 'ringside', label: 'Ringside Hospitality', price: 650, together: 2, available: 12, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'london-lions-vs-newcastle-eagles',
      name: 'London Lions vs Newcastle Eagles',
      sport: 'basketball', competition: 'bbl', competitionLabel: 'British Basketball League',
      badge: 'Season Fixture', img: 'assets/img/sport-copper-box-arena.jpg', credit: 'Paul Gillett / CC BY-SA 2.0',
      rating: 4.4, reviews: 268, price: 22,
      features: ['family', 'accessible'],
      venue: 'Copper Box Arena', venueAddress: 'Copper Box Arena, Queen Elizabeth Olympic Park, London, E20 2ST', lat: 51.5469, lng: -0.0163,
      date: '2027-02-27', time: '19:30', gatesOpen: '18:30',
      desc: 'Fast-paced British Basketball League action in the intimate, close-to-the-court Copper Box Arena.',
      longDesc2: 'Built for the 2012 Olympics and now London Lions’ home court, the Copper Box seats just over 7,000 — meaning every seat is genuinely close to the action.',
      highlights: ['Courtside atmosphere in a compact 7,500-seat arena', 'In-game entertainment, DJ and dance crews at half-time', 'Family ticket bundles available on arrival', 'Steps from Stratford station and Westfield'],
      included: ['Match ticket for the selected category', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the arena', 'Food and drink inside the arena'],
      additionalInfo: 'Doors and the box office open one hour before tip-off; arrive early for the best choice of general admission seating.',
      ticketCategories: [
        { key: 'general', label: 'General Admission', price: 22, together: 6, available: 260, color: 'var(--teal)' },
        { key: 'courtside', label: 'Courtside Seat', price: 55, together: 2, available: 24, color: 'var(--blue)' }
      ]
    },
    {
      slug: 'pdc-world-matchplay-night',
      name: 'PDC World Matchplay — Quarter-Final Night',
      sport: 'darts', competition: 'pdc-matchplay', competitionLabel: 'PDC World Matchplay',
      badge: 'Sell-Out Risk', img: 'assets/img/sport-alexandra-palace.jpg', credit: 'Robert-brook / CC0',
      rating: 4.7, reviews: 690, price: 55,
      features: ['popular', 'evening', 'hospitality'],
      venue: 'Alexandra Palace', venueAddress: 'Alexandra Palace, Alexandra Palace Way, London, N22 7AY', lat: 51.5944, lng: -0.1211,
      date: '2027-01-22', time: '19:00', gatesOpen: '18:00',
      desc: 'Fancy dress, chanting crowds and quarter-final darts in the Ally Pally’s famous walk-on arena.',
      longDesc2: 'Alexandra Palace’s Victorian exhibition hall transforms every winter into darts’ loudest, most theatrical stage, complete with walk-on music and a crowd that sings along to every entrance.',
      highlights: ['Full quarter-final session, typically four matches', 'Walk-on entrances with music and pyrotechnics', 'Fancy dress actively encouraged in general admission', 'Panoramic London views from the Palace terrace beforehand'],
      included: ['Session ticket for the selected category', 'Access to concourse bars and food stalls'],
      notIncluded: ['Travel to the venue', 'Food and drink inside the venue', 'Fancy dress costume'],
      additionalInfo: 'Standing general admission tables fill up fast — arrive at doors for the best spot near the stage.',
      ticketCategories: [
        { key: 'standing', label: 'Standing, General Admission', price: 55, together: 6, available: 300, color: 'var(--teal)' },
        { key: 'seated', label: 'Seated, Tiered Stand', price: 80, together: 4, available: 110, color: 'var(--blue)' },
        { key: 'vip', label: 'VIP Table', price: 185, together: 4, available: 10, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'formula-e-london-eprix',
      name: 'Formula E — London E-Prix',
      sport: 'motorsport', competition: 'formula-e', competitionLabel: 'ABB FIA Formula E World Championship',
      badge: 'Double Header', img: 'assets/img/sport-excel-london.jpg', credit: 'Liline (Flickr) / CC BY 2.0',
      rating: 4.6, reviews: 410, price: 75,
      features: ['popular', 'family', 'hospitality'],
      venue: 'ExCeL London', venueAddress: 'ExCeL London, One Western Gateway, Royal Victoria Dock, London, E16 1XL', lat: 51.5086, lng: 0.0282,
      date: '2027-07-25', time: '15:00', gatesOpen: '10:00',
      desc: 'Electric single-seaters race indoors and out around the ExCeL’s purpose-built Docklands circuit.',
      longDesc2: 'Formula E’s London E-Prix is unique on the calendar — half the lap runs through an indoor hall inside ExCeL, meaning fans can watch cars pass within touching distance.',
      highlights: ['Indoor hairpin section unique to the Docklands circuit', 'Live music and a fan village running all day', 'Paddock walkabouts included with Trackside Club tickets', 'Trackside screens cover the full lap, including the indoor section'],
      included: ['Day ticket for the selected category', 'Access to the fan village and food stalls'],
      notIncluded: ['Travel to the venue', 'Food and drink inside the venue', 'Paddock Club upgrades'],
      additionalInfo: 'Gates open well ahead of the main race for support races, demo runs and the fan village — arrive early to make the most of the day.',
      ticketCategories: [
        { key: 'grandstand', label: 'General Grandstand', price: 75, together: 4, available: 240, color: 'var(--teal)' },
        { key: 'trackside', label: 'Trackside Club', price: 150, together: 2, available: 40, color: 'var(--blue)' },
        { key: 'paddock', label: 'Paddock Club Hospitality', price: 395, together: 2, available: 8, color: 'var(--navy)' }
      ]
    },
    {
      slug: 'london-marathon-finish-line',
      name: 'TCS London Marathon — Finish Line Grandstand',
      sport: 'athletics', competition: 'london-marathon', competitionLabel: 'TCS London Marathon',
      badge: 'Seasonal', img: 'assets/img/discover-views.jpg',
      rating: 4.8, reviews: 530, price: 35,
      features: ['family', 'accessible', 'popular'],
      venue: 'The Mall', venueAddress: 'The Mall, London, SW1A 1AA', lat: 51.5035, lng: -0.1297,
      date: '2027-04-26', time: '08:30', gatesOpen: '07:30',
      desc: 'A reserved grandstand seat on The Mall to watch the world’s elite — and 50,000 charity runners — cross the finish line.',
      longDesc2: 'The London Marathon finishes in front of Buckingham Palace, and a grandstand seat on The Mall gets you a guaranteed view of the elite men’s and women’s races plus hours of charity runners finishing to huge cheers.',
      highlights: ['Guaranteed seated view of the finish line on The Mall', 'Big screens showing the elite race throughout the morning', 'Close to St James’s Park for a full day out', 'Runners finish from mid-morning through the early afternoon'],
      included: ['Reserved grandstand seat', 'Race-day programme with elite athlete profiles'],
      notIncluded: ['Travel to The Mall', 'Food and drink', 'Official marathon merchandise'],
      additionalInfo: 'Road closures are in place across central London on race day — plan to arrive on foot or by Underground well before the elite race starts.',
      ticketCategories: [
        { key: 'general', label: 'Grandstand Seat', price: 35, together: 6, available: 400, color: 'var(--teal)' },
        { key: 'premium', label: 'Premium Grandstand, Finish Line View', price: 65, together: 4, available: 80, color: 'var(--blue)' }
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

  global.SPORTS_DATA = {
    items: FIXTURES,
    categories: SPORT_TYPES,
    features: FEATURES,
    competitions: COMPETITIONS,
    ratings: RATINGS,
    ticketTypes: TICKET_TYPES,
    ticketPricing: ticketPricing
  };
})(window);
