/* Arhan Traveller & Taxi — Tempo Traveller, Urbania & Taxi Service in Raipur
 * Page logic: data lists (edit them to add or remove items), state and button actions.
 * The page markup is in index.html inside <script type="text/html" id="page-template">.
 */

/* ===== SITE SETTINGS — edit these ===== */
var SITE = {
  whatsapp: "917804966009",   // WhatsApp number with country code, digits only
};

/* ===== DATA & LOGIC ===== */
var FLEET = [
  { id: 'car', name: 'Car & Taxi Service', short: 'Car / Taxi (up to 4)', desc: 'For local, airport & outstation travel', img: 'img/arh_f4.webp', min: 1, max: 4, specs: ['Up to 4 seats', 'AC', 'Airport runs'] },
  { id: 'tt17', name: 'Tempo Traveller (12–17 Seater)', short: 'Tempo Traveller 12–17', desc: 'Ideal for family trips & group travel', img: 'img/arh_f1.webp', min: 5, max: 17, specs: ['12–17 seats', 'AC', 'Pushback seats'] },
  { id: 'urb', name: 'Force Urbania (17 Seater)', short: 'Force Urbania 17', desc: 'Premium, spacious & smooth travel', img: 'img/arh_f3.webp', min: 8, max: 17, specs: ['17 seats', 'Premium cabin', 'Extra legroom'] },
  { id: 'tt26', name: 'Tempo Traveller (20–26 Seater)', short: 'Tempo Traveller 20–26', desc: 'Spacious & comfortable for bigger groups', img: 'img/arh_f2.webp', min: 18, max: 26, specs: ['20–26 seats', 'AC', 'Big luggage space'] }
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
  { title: 'Family Trips', sub: 'Travel together, create memories.', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8' },
  { title: 'Corporate Travel', sub: 'Reliable transport for teams & events.', icon: 'M4 21V3h10v18M14 9h6v12M8 7h2M8 11h2M8 15h2M17 13h.01M17 17h.01M2 21h20' },
  { title: 'Wedding Transport', sub: 'Comfortable group travel for your big day.', icon: 'M4 15a5 5 0 1 0 10 0a5 5 0 1 0-10 0M10 15a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 5l1.5-2h3L15 5l-3 3z' },
  { title: 'Outstation Tours', sub: 'Explore nearby & farther destinations.', icon: 'M3 20h18L14 8l-3 5-2-3zM14 8l2-4 2 4' }
];
var ROUTES = [
  { to: 'Jagdalpur (Chitrakote)', img: 'img/arh_r1.webp' },
  { to: 'Tirathgarh Waterfall', img: 'img/arh_r2.webp' },
  { to: 'Maihar', img: 'img/arh_r3.webp' },
  { to: 'Amarkantak', img: 'img/arh_r4.webp' },
  { to: 'Pachmarhi', img: 'img/arh_r5.webp' },
  { to: 'Nagpur', img: 'img/arh_r6.webp' }
];
var FAQS = [
  { q: 'How do I get a price for my trip?', a: 'Fill in the quick quote form above and tap “Get Quote on WhatsApp” — your trip details reach us in one message and we reply with a price. You can also call +91 78049 66009.' },
  { q: 'Which vehicle should I book for my group?', a: 'Up to 4 people: car. 5–17: Tempo Traveller 12–17 or the premium Force Urbania. 18–26: Tempo Traveller 20–26. For larger groups we combine vehicles — just tell us the headcount.' },
  { q: 'Do you do multi-day outstation and pilgrimage tours?', a: 'Yes — popular trips include Jagdalpur, Amarkantak, Maihar and Pachmarhi. Share your dates and stops and we will plan the route.' }
];

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { menu: false, trip: 'oneway', from: 'Raipur', to: '', date: '', ret: '', pax: 12, vehicle: null, faq: 0 };
  }
  wa(text) {
    var n = String(this.props.whatsapp ?? '917804966009').replace(/[^0-9]/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
  }
  recommend(p) {
    if (p <= 4) return 'car';
    if (p <= 17) return 'tt17';
    if (p <= 26) return 'tt26';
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
    var pickV = (id) => () => this.setState((st) => { var v = FLEET.find((x) => x.id === id); var pax = st.pax; if (v && (pax < v.min || pax > v.max)) pax = Math.min(Math.max(pax, v.min), v.max); return { vehicle: id, pax: pax }; });
    var setPax = (p) => this.setState({ pax: Math.max(1, Math.min(40, p)), vehicle: null });
    var toLabels = { oneway: ['Destination', 'Where to?'], round: ['Destination', 'Where to?'], local: ['Plan / area', 'e.g. full-day city use'], airport: ['Drop / pickup', 'Swami Vivekananda Airport'] };
    return {
      menuOpen: s.menu,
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
      vehicleOptions: FLEET.map((v) => ({ id: v.id, short: v.short + (v.id === rec ? ' ★' : '') })).concat([{ id: 'multi', short: 'Multiple vehicles (27+)' }]),
      setVehicle: (e) => this.setState({ vehicle: e.target.value === 'multi' ? null : e.target.value, pax: e.target.value === 'multi' ? Math.max(s.pax, 27) : s.pax }),
      hint: hint,
      hintIcon: ready ? 'M5 12l5 5L20 7' : 'M12 8v5M12 16h.01',
      hintBg: ready ? '#1F9D55' : '#E3242B',
      waQuote: this.wa(lines.join('\n')),
      waGeneral: this.wa('Hi Arhan Traveller & Taxi! I would like a travel quote.'),
      fleet: FLEET.map((v) => {
        var chosen = vid === v.id;
        return { ...v, best: v.id === rec, cls: chosen ? 'on' : '', btnCls: chosen ? 'btn-or' : '', btnText: chosen ? 'Selected — continue to quote' : 'Select this vehicle', pick: pickV(v.id) };
      }),
      amenities: AMEN,
      services: SERVICES.map((sv) => ({ ...sv, wa: this.wa('Hi Arhan Traveller & Taxi! I would like to know about ' + sv.title + '.') })),
      routes: ROUTES.map((r) => ({ ...r, pick: () => this.setState({ to: r.to, from: s.from || 'Raipur', trip: s.trip === 'local' || s.trip === 'airport' ? 'round' : s.trip }) })),
      faqs: FAQS.map((f, i) => ({ ...f, open: s.faq === i, cls: s.faq === i ? 'on' : '', toggle: () => this.setState({ faq: s.faq === i ? -1 : i }) }))
    };
  }
}

/* ===== START THE PAGE ===== */
DC.mount(Component, SITE);
