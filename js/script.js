/* Arhan Traveller & Taxi — Swift Dzire, Innova Crysta, Force Urbania & 25-Seater Traveller in Raipur
 * Page logic: data lists (edit them to add or remove items), state and button actions.
 * The page markup is in index.html inside <script type="text/html" id="page-template">.
 */

/* ===== SITE SETTINGS — edit these ===== */
var SITE = {
  whatsapp: "917804966009",   // WhatsApp number with country code, digits only
  phone: "+91 78049 66009",
  tel: "tel:+917804966009",
  email: "arhaantravelers@gmail.com",
  address: "SLT Water Front, Shop No. 10, Jivan Vihar Colony, Raipur – 492001, Chhattisgarh",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=SLT+Water+Front+Jivan+Vihar+Colony+Raipur+492001"
};

/* ===== DATA & LOGIC ===== */
var FLEET = [
  {
    id: 'dzire',
    tag: 'AC Sedan',
    name: 'Swift Dzire',
    short: 'Swift Dzire (4 seats)',
    desc: 'Smooth, fuel-efficient AC sedan with dual airbags, ABS and comfortable rear seating — ideal for airport transfers, city rides & small family trips.',
    overview: 'A fuel-efficient, easy-to-maneuver AC sedan built for smooth city commutes, quick airport runs and comfortable short-to-medium highway trips for up to 4 travellers.',
    img: 'img/arh_f1.jpg',
    seats: '4',
    seatingDetail: '4 passengers + driver (front bucket + cushioned rear bench)',
    ac: 'Full AC cabin',
    acDetail: 'Fast-cooling front & rear cabin AC with blower control',
    safety: 'Dual airbags, ABS with EBD & GPS',
    safetyDetail: 'Dual front airbags, ABS with EBD, rear parking sensors & live GPS tracking',
    ideal: 'Couples, business travel, airport runs & small families',
    luggage: '380L boot (2–3 bags)',
    cabin: 'Quiet cabin, smooth suspension & generous rear legroom',
    features: 'Music system, USB charging, bottle holders & chilled AC',
    notes: ['Experienced local & highway chauffeur included', 'Sanitised cabin inspected before every pickup', 'Best value choice for 1–4 travellers'],
    min: 1,
    max: 4,
    specs: ['4 seats', 'Full AC', 'Dual airbags & ABS']
  },
  {
    id: 'crysta',
    tag: 'Premium MPV',
    name: 'Innova Crysta',
    short: 'Innova Crysta (7 seats)',
    desc: 'Spacious 7-seater luxury MPV featuring plush seating, dual-zone AC with rear vents and rock-solid highway stability for family & corporate tours.',
    overview: 'India’s trusted long-distance highway MPV offering whisper-quiet cruising, plush captain/bench seating, strong AC cooling across all three rows and rock-solid stability on ghats and highways.',
    img: 'img/arh_f2.jpg',
    seats: '7',
    seatingDetail: '6–7 passengers + driver (plush captain / 3-row seating)',
    ac: 'Dual-zone AC (rear vents)',
    acDetail: 'Dual-zone automatic climate control with dedicated 2nd & 3rd row roof vents',
    safety: 'Airbags, ABS, stability control & hill assist',
    safetyDetail: 'Multiple airbags, ABS with EBD, Vehicle Stability Control (VSC) & Hill-Start Assist',
    ideal: 'Family outstation tours, corporate executives & VIP transfers',
    luggage: 'Large rear boot (4–5 bags)',
    cabin: 'Premium upholstery, centre armrests & long-tour ride comfort',
    features: 'Touchscreen audio, USB/12V charging, reading lamps & cup holders',
    notes: ['Ideal for multi-day family & executive highway tours', 'Strong suspension suited for hill & rural roads', 'Ample luggage room when travelling with 4–6 people'],
    min: 4,
    max: 7,
    specs: ['7 seats', 'Dual-zone AC', 'ABS & stability control']
  },
  {
    id: 'urbania',
    tag: 'Executive Van',
    name: 'Force Urbania',
    short: 'Force Urbania (17 seats)',
    desc: 'Next-generation monocoque 17-seater van with panoramic windows, individual overhead AC vents, USB ports and quiet car-like ride comfort.',
    overview: 'A modern monocoque passenger van engineered for car-like ride smoothness, ultra-low cabin noise, wide panoramic windows and comfortable walk-through aisle space for medium groups.',
    img: 'img/arh_f3.jpg',
    seats: '17',
    seatingDetail: '17 reclining pushback seats + driver (wide 2×1 centre aisle)',
    ac: 'Individual roof AC vents',
    acDetail: 'Dual-compressor cooling with individual overhead AC louvers per seat',
    safety: 'Dual airbags, 4-wheel disc brakes & ESP',
    safetyDetail: 'Dual airbags, all-wheel disc brakes, ESP, rollover protection & reverse camera',
    ideal: 'Corporate teams, family tours, pilgrimages & group outings',
    luggage: 'Dedicated rear luggage bay',
    cabin: 'Car-like monocoque suspension, tinted wide windows & tall headroom',
    features: 'Individual USB ports at every seat, reading lights, music & PA mic',
    notes: ['Noticeably smoother and quieter than older vans', 'Great visibility through large sealed panoramic glass', 'Ideal for corporate offsites, pilgrimages & family groups'],
    min: 8,
    max: 17,
    specs: ['17 seats', 'Individual AC vents', 'Disc brakes & ESP']
  },
  {
    id: 'urbania_dlx',
    tag: 'VIP Luxury',
    name: 'Force Urbania Deluxe',
    short: 'Force Urbania Deluxe (13 seats)',
    desc: 'Custom VIP 13-seater lounge with plush Maharaja leather recliner seats, warm ambient LED lighting, personal AC vents and generous legroom.',
    overview: 'A custom-crafted VIP lounge on wheels featuring oversized Maharaja leatherette recliners, warm ambient LED ceiling lights, privacy curtains and extra legroom for luxury group travel.',
    img: 'img/arh_f4.jpg',
    seats: '13',
    seatingDetail: '13 luxury Maharaja recliner seats (extra-wide legroom layout)',
    ac: 'High-capacity AC + personal vents',
    acDetail: 'High-capacity roof climate control with personal adjustable AC vents at each seat',
    safety: 'Dual airbags, 4-wheel disc brakes, ESP & 3-point belts',
    safetyDetail: 'Dual airbags, 4-wheel disc brakes, ESP, 3-point seatbelts & speed governor',
    ideal: 'Weddings, VIP guests, luxury tours & executive groups',
    luggage: 'Spacious rear luggage compartment',
    cabin: 'Quilted leather Maharaja seats, wooden-finish aisle & warm ambient lighting',
    features: 'Personal USB chargers, pleated curtains, smart LED TV/audio & reading lamps',
    notes: ['Top choice for wedding VIPs, NRIs & corporate leadership', 'Extra seat pitch lets passengers stretch out on long trips', 'Spotless luxury cabin prepared ahead of every booking'],
    min: 6,
    max: 13,
    specs: ['13 seats', 'Luxury AC cabin', 'ESP & 3-point belts']
  },
  {
    id: 'tt25',
    tag: 'Group Coach',
    name: '25-Seater Tempo Traveller',
    short: '25-Seater Traveller',
    desc: 'Spacious high-roof 25-seater group coach with reclining pushback seats, heavy-duty roof AC, music system and large rear + roof luggage space.',
    overview: 'A dependable, high-roof 25-seater group coach built so big families, wedding parties, offices and student groups can all travel together in one vehicle with huge luggage capacity.',
    img: 'img/arh_f5.jpg',
    seats: '25',
    seatingDetail: '25 pushback seats + driver/helper (2×2 comfortable coach layout)',
    ac: 'Heavy-duty roof AC',
    acDetail: 'Heavy-duty roof-mounted AC unit engineered for 25-passenger tropical cooling',
    safety: 'ABS brakes, reinforced body, first-aid & fire kit',
    safetyDetail: 'ABS braking, reinforced high-tensile body, first-aid box, fire extinguisher & GPS',
    ideal: 'Big family weddings, office/college trips & group tours',
    luggage: 'Rear bay + roof carrier',
    cabin: 'Tall standing-height aisle, reclining pushback seats & privacy curtains',
    features: 'Music system with mic, charging points, wide entry step & full roof carrier',
    notes: ['Keeps 18–25 travellers together in one budget-friendly coach', 'Dedicated rear storage plus heavy-duty roof luggage rack', 'Ideal for baraat, multi-day pilgrimages & group excursions'],
    min: 14,
    max: 25,
    specs: ['25 seats', 'Heavy-duty AC', 'ABS & safety kit']
  }
];
var TRIPS = [{ id: 'oneway', label: 'One way' }, { id: 'round', label: 'Round trip' }, { id: 'local', label: 'Local' }, { id: 'airport', label: 'Airport' }];
var AMEN = [
  { title: 'Pushback seats', sub: 'Relaxed & comfortable', icon: 'M7 3v10a4 4 0 0 0 4 4h6M7 13h8l3 8M5 21h6' },
  { title: 'AC & climate control', sub: 'A cool, pleasant journey', icon: 'M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9M9 3l3 3 3-3M9 21l3-3 3 3' },
  { title: 'Music system', sub: 'On-road entertainment', icon: 'M9 18V5l12-2v13M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' },
  { title: 'Charging points', sub: 'Stay powered throughout', icon: 'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4' },
  { title: 'Spacious luggage area', sub: 'Room for group bags', icon: 'M6 7h12v13H6zM9 7V4h6v3M6 12h12' },
  { title: 'Clean & sanitised', sub: 'Hygienic, well-kept vehicles', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4' }
];
var SERVICES = [
  {
    id: 'family',
    title: 'Family Trips',
    sub: 'Travel together, create memories.',
    detail: 'Comfortable, spacious rides for family vacations, weekend getaways and pilgrimage journeys from Raipur with flexible stops and experienced highway drivers.',
    points: ['Doorstep pickup & drop anywhere in Raipur', 'Pushback seats, full AC & spacious luggage room', 'Flexible sightseeing & meal stops along the route'],
    options: ['Weekend Getaway', 'Multi-Day Family Tour', 'Pilgrimage Trip'],
    defaultVeh: 'crysta',
    trip: 'round',
    icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8'
  },
  {
    id: 'corporate',
    title: 'Corporate Travel',
    sub: 'Reliable transport for teams & events.',
    detail: 'Punctual, well-presented vehicles for office commutes, client visits, factory tours, offsites and executive airport transfers.',
    points: ['On-time pickups with courteous, experienced chauffeurs', 'Clean, quiet cabins with charging points & AC', 'Clear quotes for single-day or multi-day trips'],
    options: ['Team Offsite / Event', 'Executive Transfer', 'Multi-Day Business Trip'],
    defaultVeh: 'urbania',
    trip: 'round',
    icon: 'M4 21V3h10v18M14 9h6v12M8 7h2M8 11h2M8 15h2M17 13h.01M17 17h.01M2 21h20'
  },
  {
    id: 'wedding',
    title: 'Wedding Transport',
    sub: 'Comfortable group travel for your big day.',
    detail: 'Smooth guest logistics for baraat, sangeet, reception and family arrivals — from VIP sedans & MPVs to 13–25 seater group coaches.',
    points: ['Coordinated multi-vehicle fleet for wedding guests', 'Station, airport & hotel shuttle runs on schedule', 'Luxury Force Urbania Deluxe & Innova Crysta for VIPs'],
    options: ['Guest Shuttle Fleet', 'VIP Family & Bridal Car', 'Full Wedding Package'],
    defaultVeh: 'urbania_dlx',
    trip: 'round',
    icon: 'M4 15a5 5 0 1 0 10 0a5 5 0 1 0-10 0M10 15a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 5l1.5-2h3L15 5l-3 3z'
  },
  {
    id: 'outstation',
    title: 'Outstation Tours',
    sub: 'Explore nearby & farther destinations.',
    detail: 'Explore Chhattisgarh and neighbouring states — Jagdalpur, Mainpat, Amarkantak, Maihar, Pachmarhi, Nagpur and beyond with custom itineraries.',
    points: ['Experienced highway & hill-route drivers', 'Transparent per-km or package pricing shared upfront', 'Custom multi-city routes & halts planned around you'],
    options: ['Round-Trip Tour', 'One-Way Drop', 'Multi-City Circuit'],
    defaultVeh: 'urbania',
    trip: 'round',
    icon: 'M3 20h18L14 8l-3 5-2-3zM14 8l2-4 2 4'
  },
  {
    id: 'airport',
    title: 'Airport Transfers',
    sub: 'Pickup & drop at Swami Vivekananda Airport.',
    detail: 'Hassle-free pickup and drop at Swami Vivekananda Airport (Raipur) for solo flyers, families and large corporate or wedding groups.',
    points: ['Flight-timed pickups with buffer for luggage & delays', 'Ample boot & cabin space for group suitcases', 'Quick WhatsApp confirmation with driver details'],
    options: ['Airport Pickup', 'Airport Drop', 'Pickup + Return'],
    defaultVeh: 'dzire',
    trip: 'airport',
    icon: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2 3.4 7.5 9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3z'
  },
  {
    id: 'local',
    title: 'Local City Rides',
    sub: 'Full-day or half-day use within Raipur.',
    detail: 'Convenient half-day, full-day or point-to-point vehicle hire within Raipur for shopping, family functions, hospital visits or city meetings.',
    points: ['Flexible 4-hr, 8-hr or full-day city packages', 'Multiple city stops with driver waiting at every venue', 'Available from 4-seat Swift Dzire up to 25-seat Traveller'],
    options: ['Half-Day (4 Hrs / 40 Km)', 'Full-Day (8 Hrs / 80 Km)', 'Extended (12 Hrs / 120 Km)'],
    defaultVeh: 'dzire',
    trip: 'local',
    icon: 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'
  }
];
var WHY = [
  { title: 'Safe & reliable', sub: 'Well-maintained vehicles and experienced drivers for every trip.', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4' },
  { title: 'Perfect for groups', sub: 'From a 4-seat Swift Dzire and 7-seat Innova Crysta to Force Urbania and a 25-seat Traveller.', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8' },
  { title: 'Local & outstation', sub: 'City rides, airport runs and multi-day tours across the region.', icon: 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { title: 'Best value', sub: 'Transparent pricing shared upfront on WhatsApp before you book.', icon: 'M6 3h12M6 8h12M6 13l8.5 8M6 13h3a5 5 0 0 0 0-10' },
  { title: 'Quick response', sub: 'Send your trip details and get a quote back fast.', icon: 'M13 2 3 14h9l-1 8 10-12h-9z' },
  { title: 'Customised plans', sub: 'Routes, stops and timings planned around your group.', icon: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15' }
];
var STEPS = [
  { n: '01', title: 'Share your trip', sub: 'Fill the quick quote form or call us with your route, date and group size.', icon: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4' },
  { n: '02', title: 'Get your quote', sub: 'We reply on WhatsApp with the right vehicle and a clear price.', icon: 'M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9z' },
  { n: '03', title: 'Ride & relax', sub: 'Your vehicle arrives at your pickup point. Sit back and enjoy the journey.', icon: 'M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 17V6h11v11M14 10h4l3 3v4h-2M9 17h6' }
];
var CHECKLIST = ['Pickup & drop location', 'Travel date (and return date)', 'Number of travellers', 'Stops you want on the way', 'Approximate luggage'];
var ROUTES = [
  {
    id: 'jagdalpur',
    to: 'Jagdalpur (Chitrakote)',
    kind: 'Nature & Waterfalls',
    dist: '~295 km · 6 hrs',
    img: 'img/arh_r6.jpg',
    overview: 'A scenic southern highway drive through the Keshkal Ghats into Bastar’s lush heartland, famous for India’s widest horseshoe waterfall at Chitrakote.',
    distance: '~295 km (via NH-30 & Keshkal Ghat)',
    duration: '~6 – 6.5 hrs one way',
    idealStay: '2 – 3 Days family / group trip',
    bestTime: 'Jul – Feb (peak waterfall & pleasant winter)',
    places: ['Chitrakote Waterfall', 'Keshkal Ghats', 'Danteshwari Temple', 'Kanger Valley', 'Bastariya Crafts'],
    defaultTrip: 'round',
    defaultVeh: 'urbania'
  },
  {
    id: 'tirathgarh',
    to: 'Tirathgarh Waterfall',
    kind: 'Rainforest & Caves',
    dist: '~335 km · 7 hrs',
    img: 'img/arh_r2.jpg',
    overview: 'Journey deep into Kanger Valley National Park where multi-tiered white cascades tumble down mossy stepped rocks surrounded by dense Bastar forest.',
    distance: '~335 km (via Jagdalpur & Kanger Valley)',
    duration: '~7 hrs one way',
    idealStay: '2 – 3 Days nature & photography tour',
    bestTime: 'Aug – Feb (lush monsoon & cool mist)',
    places: ['Tirathgarh Falls', 'Kotumsar Caves', 'Kailash Caves', 'Kanger Dhara', 'Chitrakote combo'],
    defaultTrip: 'round',
    defaultVeh: 'crysta'
  },
  {
    id: 'maihar',
    to: 'Maihar',
    kind: 'Pilgrimage Tour',
    dist: '~445 km · 8.5 hrs',
    img: 'img/arh_r3.jpg',
    overview: 'Popular family & group pilgrimage route from Raipur to the sacred hilltop Maa Sharda Devi Mandir overlooking Trikuta Hills in Madhya Pradesh.',
    distance: '~445 km (via Bilaspur – Shahdol / Katni)',
    duration: '~8.5 – 9 hrs one way',
    idealStay: '2 – 3 Days comfortable darshan trip',
    bestTime: 'Year-round (special Navratri rush)',
    places: ['Maa Sharda Devi Mandir', 'Trikuta Hill Ropeway', 'Alha-Udal Akhara', 'Gola Math', 'Bada Akhara'],
    defaultTrip: 'round',
    defaultVeh: 'urbania'
  },
  {
    id: 'amarkantak',
    to: 'Amarkantak',
    kind: 'Spiritual & Hills',
    dist: '~230 km · 5 hrs',
    img: 'img/arh_r4.jpg',
    overview: 'Peaceful hill-forest drive to the sacred origin of the Narmada River in the Maikal ranges — ideal for weekend family retreats and temple tours.',
    distance: '~230 km (via Bilaspur – Pendra Road)',
    duration: '~5 – 5.5 hrs one way',
    idealStay: '1 – 2 Days weekend tour',
    bestTime: 'Jul – Mar (cool forest breeze)',
    places: ['Narmada Udgam Temple', 'Kapildhara Waterfall', 'Dudhdhara Falls', 'Sonmuda Viewpoint', 'Mai Ki Bagiya'],
    defaultTrip: 'round',
    defaultVeh: 'crysta'
  },
  {
    id: 'pachmarhi',
    to: 'Pachmarhi',
    kind: 'Hill Station',
    dist: '~460 km · 9 hrs',
    img: 'img/arh_r5.jpg',
    overview: 'Madhya Pradesh’s beloved Satpura hill station featuring sandstone cliffs, misty forest valleys, hidden waterfalls and panoramic sunset viewpoints.',
    distance: '~460 km (via Rajnandgaon – Chhindwara)',
    duration: '~9 hrs one way',
    idealStay: '3 – 4 Days hill vacation',
    bestTime: 'Oct – Jun (pleasant hill climate)',
    places: ['Dhoopgarh Sunset Point', 'Bee Falls', 'Jata Shankar Caves', 'Pandav Caves', 'Handi Khoh'],
    defaultTrip: 'round',
    defaultVeh: 'urbania_dlx'
  },
  {
    id: 'nagpur',
    to: 'Nagpur',
    kind: 'Highway & Airport',
    dist: '~285 km · 5 hrs',
    img: 'img/arh_r1.jpg',
    overview: 'Fast, smooth NH-53 four-lane highway run connecting Raipur to Nagpur for business travel, family visits, medical trips, shopping & airport connections.',
    distance: '~285 km (via NH-53 Durg – Bhandara)',
    duration: '~4.5 – 5 hrs one way',
    idealStay: 'Same-day return or One-way drop',
    bestTime: 'Year-round express highway',
    places: ['Deekshabhoomi Stupa', 'Futala Lake', 'Zero Mile & Sitabuldi', 'Nagpur Airport / Station', 'Koradi Temple'],
    defaultTrip: 'oneway',
    defaultVeh: 'dzire'
  }
];
var FAQS = [
  { q: 'How do I get a price for my trip?', a: 'Fill in the quick quote form above and tap “Get Quote on WhatsApp” — your trip details reach us in one message and we reply with a price. You can also call +91 78049 66009.' },
  { q: 'Which vehicle should I book for my group?', a: 'Up to 4 people: Swift Dzire. 5–7: Toyota Innova Crysta. 8–13: Force Urbania Deluxe (luxury recliner cabin). 14–17: Force Urbania. 18–25: 25-Seater Tempo Traveller. For 26+ travellers we combine vehicles — just tell us the headcount.' },
  { q: 'Do you do multi-day outstation and pilgrimage tours?', a: 'Yes — popular trips include Jagdalpur, Amarkantak, Maihar and Pachmarhi. Share your dates and stops and we will plan the route.' },
  { q: 'Can I book a vehicle for airport pickup or drop?', a: 'Yes. Choose “Airport” in the quote form, add your flight date and the number of travellers, and we will confirm the vehicle and price.' },
  { q: 'Do you provide vehicles for weddings and corporate events?', a: 'Yes. We arrange Swift Dzire, Innova Crysta, Force Urbania, Force Urbania Deluxe and 25-Seater Tempo Travellers for guests, teams and events. Tell us the dates, headcount and pickup points.' }
];

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { menu: false, quoteOpen: false, svcId: null, svcOpt: '', svcVeh: '', vehId: null, vehTrip: 'round', routeId: null, routeTrip: 'round', routeVeh: 'crysta', trip: 'oneway', from: 'Raipur', to: '', date: '', ret: '', pax: 12, vehicle: null, faq: 0 };
    this._onKey = (e) => {
      if (e.key === 'Escape') {
        if (this.state.routeId) this.setState({ routeId: null });
        else if (this.state.vehId) this.setState({ vehId: null });
        else if (this.state.svcId) this.setState({ svcId: null });
        else if (this.state.quoteOpen) this.setState({ quoteOpen: false });
      }
    };
  }
  componentDidMount() {
    window.addEventListener('keydown', this._onKey);
  }
  componentDidUpdate(prevProps, prevState) {
    var wasOpen = !!(prevState.quoteOpen || prevState.svcId || prevState.vehId || prevState.routeId);
    var isOpen = !!(this.state.quoteOpen || this.state.svcId || this.state.vehId || this.state.routeId);
    if (wasOpen !== isOpen) {
      document.body.classList.toggle('modal-open', isOpen);
    }
    if (!prevState.quoteOpen && this.state.quoteOpen) {
      setTimeout(() => {
        var modal = document.querySelector('.qmodal-card:not(.smodal-card):not(.vmodal-card):not(.rmodal-card)');
        if (!modal) return;
        var target = Array.from(modal.querySelectorAll('input[type="text"], input[type="date"]')).find((el) => !el.value) || modal.querySelector('.qmodal-close');
        if (target) target.focus();
        else modal.focus();
      }, 10);
    } else if (!prevState.svcId && this.state.svcId) {
      setTimeout(() => {
        var modal = document.querySelector('.smodal-card');
        if (!modal) return;
        var closeBtn = modal.querySelector('.qmodal-close');
        if (closeBtn) closeBtn.focus();
        else modal.focus();
      }, 10);
    } else if (!prevState.vehId && this.state.vehId) {
      setTimeout(() => {
        var modal = document.querySelector('.vmodal-card');
        if (!modal) return;
        var closeBtn = modal.querySelector('.qmodal-close');
        if (closeBtn) closeBtn.focus();
        else modal.focus();
      }, 10);
    } else if (!prevState.routeId && this.state.routeId) {
      setTimeout(() => {
        var modal = document.querySelector('.rmodal-card');
        if (!modal) return;
        var closeBtn = modal.querySelector('.qmodal-close');
        if (closeBtn) closeBtn.focus();
        else modal.focus();
      }, 10);
    } else if (wasOpen && !isOpen && this._lastTrigger && typeof this._lastTrigger.focus === 'function') {
      this._lastTrigger.focus();
      this._lastTrigger = null;
    }
  }
  componentWillUnmount() {
    window.removeEventListener('keydown', this._onKey);
    document.body.classList.remove('modal-open');
  }
  openModal(e, extra) {
    if (e && e.preventDefault) e.preventDefault();
    this._lastTrigger = document.activeElement;
    this.setState((st) => {
      var patch = typeof extra === 'function' ? extra(st) : extra;
      return Object.assign({ menu: false, svcId: null, vehId: null, routeId: null, quoteOpen: true }, patch || {});
    });
  }
  closeModal(e) {
    if (e && e.preventDefault) e.preventDefault();
    this.setState({ quoteOpen: false });
  }
  openServiceModal(e, sv) {
    if (e && e.preventDefault) e.preventDefault();
    this._lastTrigger = document.activeElement;
    this.setState({ menu: false, quoteOpen: false, vehId: null, routeId: null, svcId: sv.id, svcOpt: sv.options[0], svcVeh: sv.defaultVeh });
  }
  closeServiceModal(e) {
    if (e && e.preventDefault) e.preventDefault();
    this.setState({ svcId: null });
  }
  openVehicleModal(e, v) {
    if (e && e.preventDefault) e.preventDefault();
    this._lastTrigger = document.activeElement;
    this.setState((st) => {
      var pax = st.pax;
      if (pax < v.min || pax > v.max) pax = Math.min(Math.max(pax, v.min), v.max);
      return { menu: false, quoteOpen: false, svcId: null, routeId: null, vehId: v.id, vehTrip: st.trip, vehicle: v.id, pax: pax };
    });
  }
  closeVehicleModal(e) {
    if (e && e.preventDefault) e.preventDefault();
    this.setState({ vehId: null });
  }
  openRouteModal(e, r) {
    if (e && e.preventDefault) e.preventDefault();
    this._lastTrigger = document.activeElement;
    this.setState({ menu: false, quoteOpen: false, svcId: null, vehId: null, routeId: r.id, routeTrip: r.defaultTrip || 'round', routeVeh: r.defaultVeh || 'crysta' });
  }
  closeRouteModal(e) {
    if (e && e.preventDefault) e.preventDefault();
    this.setState({ routeId: null });
  }
  wa(text) {
    var n = String(this.props.whatsapp ?? '917804966009').replace(/[^0-9]/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
  }
  recommend(p) {
    if (p <= 4) return 'dzire';
    if (p <= 7) return 'crysta';
    if (p <= 13) return 'urbania_dlx';
    if (p <= 17) return 'urbania';
    if (p <= 25) return 'tt25';
    return 'multi';
  }
  renderVals() {
    var s = this.state;
    var rec = this.recommend(s.pax);
    var vid = s.vehicle || rec;
    var vObj = FLEET.find((v) => v.id === vid);
    var vName = vObj ? vObj.name : 'Multiple vehicles (group of ' + s.pax + ')';
    var trip = TRIPS.find((t) => t.id === s.trip);
    var fmt = (d) => d ? new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
    var missing = [];
    if (!s.from.trim()) missing.push('pickup');
    if (!s.to.trim()) missing.push(s.trip === 'local' ? 'area / plan' : 'destination');
    if (!s.date) missing.push('date');
    var ready = missing.length === 0;
    var hint = ready ? 'All set — ' + vName + ' for ' + s.pax + ' traveller' + (s.pax > 1 ? 's' : '') + '. Tap to get your quote.' : 'Add your ' + missing.join(', ') + ' for an exact quote.';
    if (rec === 'multi' && !s.vehicle) hint = 'Group of ' + s.pax + ' — we will suggest a combination of vehicles.';
    var lines = ['Hi Arhan Traveller & Taxi! Please share a quote:', '• Trip: ' + trip.label, '• From: ' + (s.from || '-'), '• To: ' + (s.to || '-'), '• Date: ' + (fmt(s.date) || 'Flexible')];
    if (s.trip === 'round') lines.push('• Return: ' + (fmt(s.ret) || 'Flexible'));
    lines.push('• Travellers: ' + s.pax, '• Vehicle: ' + vName);
    var pickV = (id) => (e) => this.openModal(e, (st) => { var v = FLEET.find((x) => x.id === id); var pax = st.pax; if (v && (pax < v.min || pax > v.max)) pax = Math.min(Math.max(pax, v.min), v.max); return { vehicle: id, pax: pax }; });
    var setPax = (p) => this.setState({ pax: Math.max(1, Math.min(40, p)), vehicle: null });
    var toLabels = { oneway: ['Destination', 'Where to?'], round: ['Destination', 'Where to?'], local: ['Plan / area', 'e.g. full-day city use'], airport: ['Drop / pickup', 'Swami Vivekananda Airport'] };
    return {
      menuOpen: s.menu,
      quoteOpen: s.quoteOpen,
      openQuote: (e) => this.openModal(e),
      closeQuote: (e) => this.closeModal(e),
      closeQuoteBackdrop: (e) => { if (e && e.target === e.currentTarget) this.closeModal(e); },
      toggleMenu: () => this.setState({ menu: !s.menu }),
      closeMenu: () => this.setState({ menu: false }),
      tripTypes: TRIPS.map((t) => ({ ...t, on: s.trip === t.id, cls: s.trip === t.id ? 'on' : '', pick: () => this.setState({ trip: t.id }) })),
      isRound: s.trip === 'round',
      toLabel: toLabels[s.trip][0], toPlaceholder: toLabels[s.trip][1],
      from: s.from, to: s.to, date: s.date, ret: s.ret, pax: s.pax,
      paxWord: s.pax === 1 ? 'person' : 'people',
      setFrom: (e) => this.setState({ from: e.target.value }),
      setTo: (e) => this.setState({ to: e.target.value }),
      setDate: (e) => this.setState({ date: e.target.value }),
      setRet: (e) => this.setState({ ret: e.target.value }),
      swap: () => this.setState({ from: s.to, to: s.from }),
      inc: () => setPax(s.pax + 1),
      dec: () => setPax(s.pax - 1),
      setPaxRange: (e) => setPax(parseInt(e.target.value, 10) || 1),
      vehicleId: vObj ? vid : 'multi',
      vehicleOptions: FLEET.map((v) => ({ id: v.id, short: v.short + (v.id === rec ? ' ★' : '') })).concat([{ id: 'multi', short: 'Multiple vehicles (26+)' }]),
      setVehicle: (e) => this.setState({ vehicle: e.target.value === 'multi' ? null : e.target.value, pax: e.target.value === 'multi' ? Math.max(s.pax, 26) : s.pax }),
      hint: hint,
      hintIcon: ready ? 'M5 12l5 5L20 7' : 'M12 8v5M12 16h.01',
      hintCls: ready ? 'ok' : 'warn',
      waQuote: this.wa(lines.join('\n')),
      waGeneral: this.wa('Hi Arhan Traveller & Taxi! I would like a travel quote.'),
      fleet: FLEET.map((v) => {
        var chosen = vid === v.id;
        return {
          ...v,
          best: v.id === rec,
          cls: chosen ? 'on' : '',
          btnCls: chosen ? 'btn-or' : '',
          btnText: chosen ? 'Selected · View Details' : 'Select & View Details',
          pick: pickV(v.id),
          open: (e) => this.openVehicleModal(e, v),
          onKey: (e) => { if (e.key === 'Enter' || e.key === ' ') this.openVehicleModal(e, v); }
        };
      }),
      vehicleOpen: !!s.vehId,
      closeVehicle: (e) => this.closeVehicleModal(e),
      closeVehicleBackdrop: (e) => { if (e && e.target === e.currentTarget) this.closeVehicleModal(e); },
      activeVeh: (function () {
        var v = FLEET.find((x) => x.id === s.vehId);
        if (!v) return null;
        var tripObj = TRIPS.find((t) => t.id === s.vehTrip) || TRIPS[1];
        var msg = [
          'Hi Arhan Traveller & Taxi! I would like to book / get a quote for *' + v.name + '*:',
          '• Seats: ' + v.seats + ' passengers',
          '• Trip type: ' + tripObj.label,
          '• Travellers: ' + s.pax
        ].join('\n');
        return {
          ...v,
          isBest: v.id === rec,
          trips: TRIPS.map((t) => ({
            id: t.id,
            label: t.label,
            on: tripObj.id === t.id,
            cls: tripObj.id === t.id ? 'on' : '',
            pick: () => this.setState({ vehTrip: t.id })
          })),
          wa: this.wa(msg),
          toQuote: (e) => this.openModal(e, { vehicle: v.id, trip: tripObj.id })
        };
      }).call(this),
      amenities: AMEN,
      why: WHY, steps: STEPS, checklist: CHECKLIST,
      phone: this.props.phone, tel: this.props.tel, email: this.props.email, address: this.props.address, mapUrl: this.props.mapUrl,
      tripLabel: trip.label, readyCls: ready ? 'ready' : '',
      show: (function () { var v = vObj || FLEET[FLEET.length - 1]; return { ...v, isBest: v.id === rec, isMulti: !vObj, wa: 'x' }; })(),
      showWa: this.wa('Hi Arhan Traveller & Taxi! I would like a quote for the ' + (vObj ? vObj.name : 'group of ' + s.pax) + '.'),
      tabs: FLEET.map((v) => ({ id: v.id, short: v.short, seats: v.seats, img: v.img, cls: (vObj && vObj.id === v.id) ? 'on' : '', best: v.id === rec, pick: pickV(v.id) })),
      services: SERVICES.map((sv) => ({
        ...sv,
        wa: this.wa('Hi Arhan Traveller & Taxi! I would like to know about ' + sv.title + '.'),
        open: (e) => this.openServiceModal(e, sv)
      })),
      serviceOpen: !!s.svcId,
      closeService: (e) => this.closeServiceModal(e),
      closeServiceBackdrop: (e) => { if (e && e.target === e.currentTarget) this.closeServiceModal(e); },
      activeSvc: (function () {
        var sv = SERVICES.find((x) => x.id === s.svcId);
        if (!sv) return null;
        var selVeh = FLEET.find((v) => v.id === s.svcVeh);
        var vehLabel = selVeh ? selVeh.name + ' (' + selVeh.seats + ' seats)' : 'Suggest best vehicle';
        var optLabel = s.svcOpt || sv.options[0];
        var msg = [
          'Hi Arhan Traveller & Taxi! I would like a quote for *' + sv.title + '*:',
          '• Option: ' + optLabel,
          '• Vehicle: ' + vehLabel
        ].join('\n');
        var vehChoices = FLEET.map((v) => ({
          id: v.id,
          label: v.name,
          seats: v.seats + ' seats',
          on: s.svcVeh === v.id,
          cls: s.svcVeh === v.id ? 'on' : '',
          pick: () => this.setState({ svcVeh: v.id })
        })).concat([{
          id: 'suggest',
          label: 'Suggest best',
          seats: 'Not sure yet',
          on: s.svcVeh === 'suggest',
          cls: s.svcVeh === 'suggest' ? 'on' : '',
          pick: () => this.setState({ svcVeh: 'suggest' })
        }]);
        return {
          title: sv.title,
          sub: sv.sub,
          detail: sv.detail,
          icon: sv.icon,
          points: sv.points,
          options: sv.options.map((o) => ({
            label: o,
            on: optLabel === o,
            cls: optLabel === o ? 'on' : '',
            pick: () => this.setState({ svcOpt: o })
          })),
          vehicles: vehChoices,
          wa: this.wa(msg),
          toQuote: (e) => {
            var v = FLEET.find((x) => x.id === s.svcVeh);
            var patch = { trip: sv.trip || 'round', to: sv.id === 'airport' ? 'Swami Vivekananda Airport' : s.to };
            if (v) {
              patch.vehicle = v.id;
              if (s.pax < v.min || s.pax > v.max) patch.pax = Math.min(Math.max(s.pax, v.min), v.max);
            }
            this.openModal(e, patch);
          }
        };
      }).call(this),
      routes: ROUTES.map((r) => ({
        ...r,
        pick: (e) => this.openRouteModal(e, r)
      })),
      routeOpen: !!s.routeId,
      closeRoute: (e) => this.closeRouteModal(e),
      closeRouteBackdrop: (e) => { if (e && e.target === e.currentTarget) this.closeRouteModal(e); },
      activeRoute: (function () {
        var r = ROUTES.find((x) => x.id === s.routeId);
        if (!r) return null;
        var tripOpts = [{ id: 'round', label: 'Round Trip' }, { id: 'oneway', label: 'One Way Drop' }];
        var selTrip = tripOpts.find((t) => t.id === s.routeTrip) || tripOpts[0];
        var selVeh = FLEET.find((v) => v.id === s.routeVeh) || FLEET[1];
        var msg = [
          'Hi Arhan Traveller & Taxi! Please share a quote for *Raipur ⇄ ' + r.to + '*:',
          '• Trip type: ' + selTrip.label,
          '• Preferred vehicle: ' + selVeh.name + ' (' + selVeh.seats + ' seats)'
        ].join('\n');
        return {
          ...r,
          trips: tripOpts.map((t) => ({
            ...t,
            on: selTrip.id === t.id,
            cls: selTrip.id === t.id ? 'on' : '',
            pick: () => this.setState({ routeTrip: t.id })
          })),
          vehicles: FLEET.map((v) => ({
            id: v.id,
            label: v.name,
            seats: v.seats + ' seats',
            on: selVeh.id === v.id,
            cls: selVeh.id === v.id ? 'on' : '',
            pick: () => this.setState({ routeVeh: v.id })
          })),
          wa: this.wa(msg),
          toQuote: (e) => {
            var patch = { from: s.from || 'Raipur', to: r.to, trip: selTrip.id, vehicle: selVeh.id };
            if (s.pax < selVeh.min || s.pax > selVeh.max) patch.pax = Math.min(Math.max(s.pax, selVeh.min), selVeh.max);
            this.openModal(e, patch);
          }
        };
      }).call(this),
      faqs: FAQS.map((f, i) => ({ ...f, open: s.faq === i, cls: s.faq === i ? 'on' : '', toggle: () => this.setState({ faq: s.faq === i ? -1 : i }) }))
    };
  }
}

/* ===== START THE PAGE ===== */
DC.mount(Component, SITE);
