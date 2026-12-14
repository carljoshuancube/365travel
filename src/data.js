export const DESTINATIONS = ['Victoria Falls', 'Harare', 'Hwange National Park', 'Mana Pools', 'Nyanga', 'Matobo Hills'];

// destination in the booking bar -> city pill in the stays section
export const DEST_TO_CITY = {
  'Victoria Falls': 'Victoria Falls',
  Harare: 'Harare',
  'Hwange National Park': 'Hwange',
  'Mana Pools': 'All',
  Nyanga: 'Nyanga',
  'Matobo Hills': 'Bulawayo',
};


export const AIRLINES = [
  { name: 'Air Zimbabwe', img: 'al-airzim.png' },
  { name: 'Emirates', img: 'al-emirates.png' },
  { name: 'Qatar Airways', img: 'al-qatar.png' },
  { name: 'Ethiopian Airlines', img: 'al-ethiopian.png' },
  { name: 'South African Airways', img: 'al-saa.png' },
  { name: 'Kenya Airways', img: 'al-kenya.png' },
  { name: 'RwandAir', img: 'al-rwandair.png' },
  { name: 'Fastjet', img: 'al-fastjet.png' },
  { name: 'Singapore Airlines', img: 'al-singapore.png' },
  { name: 'Qantas', img: 'al-qantas.png' },
  { name: 'JetBlue', img: 'al-jetblue.png' },
];

export const EAT = [
  { id: 'sadza', tag: 'Dinner', title: 'Sadza & Braai Table', place: 'Harare', blurb: 'Maize sadza, nyama on the coals, muriwo and rich gravy, shared from the middle of the table.', img: 'eat.jpg', pos: '12% 50%' },
  { id: 'kapenta', tag: 'Lakeside', title: 'Kapenta & Bream Grill', place: 'Lake Kariba', blurb: 'Sun-dried kapenta, charcoal-grilled bream and plantain, eaten with the lake at your feet.', img: 'eat.jpg', pos: '88% 50%' },
  { id: 'sundowner', tag: 'Cruise', title: 'Zambezi Sundowner Cruise', place: 'Victoria Falls', blurb: 'Two hours on the upper Zambezi with gin, canapés and a hippo or two on the bank.', img: 'kariba.jpg', pos: '50% 70%' },
  { id: 'boma', tag: 'Live music', title: 'Boma Drum Nights', place: 'Victoria Falls', blurb: 'Game meats, marimba and drumming under open sky, with dancing that pulls everyone in.', img: 'concert.jpg', pos: '50% 60%' },
];

export const PLACES = [
  { id: 'vf', name: 'Victoria Falls', region: 'Matabeleland North', blurb: 'Mosi-oa-Tunga, 108 m tall and 1.7 km wide. Bungee off the bridge or fly over the spray.', price: 95, img: 'vicfalls.jpg', pos: '55% 50%' },
  { id: 'hw', name: 'Hwange Safari', region: 'Matabeleland North', blurb: "Zimbabwe's largest park, with huge elephant herds and lion prides around the waterholes.", price: 240, img: 'hwange.jpg', pos: '40% 50%' },
  { id: 'kb', name: 'Lake Kariba', region: 'Mashonaland West', blurb: 'One of the largest man-made lakes on earth. Houseboats, tigerfish and sunsets on the water.', price: 130, img: 'kariba.jpg', pos: '12% 10%' },
  { id: 'gz', name: 'Great Zimbabwe Ruins', region: 'Masvingo', blurb: 'UNESCO-listed stone city from the 11th century, with a Great Enclosure wall up to 11 m high.', price: 75, scene: 'ruins' },
  { id: 'eh', name: 'Eastern Highlands', region: 'Manicaland', blurb: 'Mist-covered peaks around Nyanga and Chimanimani, plus Mutarazi Falls at 762 m.', price: 85, scene: 'highlands' },
  { id: 'mp', name: 'Mana Pools', region: 'Mashonaland West', blurb: 'A UNESCO floodplain where you can walk among elephants, buffalo and wild dogs.', price: 390, img: 'mana.jpg', pos: '55% 50%' },
];

export const ACTIVITIES = ['Bridge bungee, 111 m', 'Helicopter over the Falls', 'Canoe the Zambezi', 'Walking safari', 'Gorge swing', 'Tigerfish at Kariba', 'Granite hiking, Matobo'];

export const AMENITY = {
  wifi: 'Wi-Fi',
  pool: 'Pool',
  safari: 'Safari drives',
  spa: 'Spa',
  dining: 'Restaurant',
  bar: 'Bar & lounge',
  ac: 'Air conditioning',
};

export const CARS = [
  { id: 'hatch', img: 'car-hatch.jpg', name: 'City Hatchback', klass: 'Economy', price: 38, seats: '5 seats', bags: '2 bags', gear: 'Manual', fuel: 'Petrol', drive: '2WD', doors: '5 doors', note: 'Light on fuel and easy to park in Harare and Bulawayo.', features: ['Air conditioning', 'Bluetooth', 'USB charging'] },
  { id: 'sedan', img: 'car-sedan.jpg', name: 'Executive Sedan', klass: 'Comfort', price: 62, seats: '5 seats', bags: '3 bags', gear: 'Automatic', fuel: 'Petrol', drive: '2WD', doors: '4 doors', note: 'Quiet, smooth and made for airport transfers and business trips.', features: ['Leather trim', 'Cruise control', 'Air conditioning'] },
  { id: 'suv', img: 'car-suv.jpg', name: 'Family SUV', klass: 'SUV', price: 88, seats: '5 seats', bags: '4 bags', gear: 'Automatic', fuel: 'Petrol', drive: '2WD', doors: '5 doors', note: 'A higher ride for gravel roads between lodges and towns.', features: ['Roof rails', 'Reverse camera', 'Air conditioning'] },
  { id: 'suvprem', img: 'car-suvprem.jpg', name: 'Premium SUV', klass: 'Premium', price: 120, seats: '5 seats', bags: '5 bags', gear: 'Automatic', fuel: 'Petrol', drive: 'AWD', doors: '5 doors', note: 'All-wheel drive and a refined cabin for longer self-drive routes.', features: ['All-wheel drive', 'Climate control', 'Parking sensors'] },
  { id: 'van', img: 'car-van.jpg', name: 'Executive Van', klass: 'Van', price: 135, seats: '8 seats', bags: '6 bags', gear: 'Manual', fuel: 'Diesel', drive: '2WD', doors: '5 doors', note: 'Space for a family or small group, with a sliding side door.', features: ['Tinted windows', 'Sliding door', 'Air conditioning'] },
  { id: 'minibus', img: 'car-minibus.jpg', name: 'Group Minibus', klass: 'Group', price: 170, seats: '14 seats', bags: '10 bags', gear: 'Manual', fuel: 'Diesel', drive: '2WD', doors: '4 doors', note: 'A high-roof minibus for transfers and safari groups. Driver on request.', features: ['High roof', 'Rear luggage bay', 'Air conditioning'] },
  { id: 'coach', img: 'car-coach.jpg', name: 'Luxury Coach', klass: 'Coach', price: 420, seats: '49 seats', bags: 'Under-floor hold', gear: 'Automatic', fuel: 'Diesel', drive: 'Rear-drive', doors: '2 doors', note: 'Full-size touring coach for weddings, conferences and big groups. Driver included.', features: ['Reclining seats', 'Onboard PA', 'Air conditioning'] },
];

export const WORLD = [
  { city: 'Dubai', img: 'dubai.jpg', from: 540, via: 'Emirates, flydubai', big: true },
  { city: 'Paris', img: 'paris.jpg', from: 780, via: 'Air France, Ethiopian' },
  { city: 'Tokyo', img: 'tokyo.jpg', from: 1090, via: 'Emirates, Qatar Airways' },
  { city: 'Rome', img: 'rome.jpg', from: 690, via: 'ITA, Ethiopian' },
  { city: 'Cairo', img: 'cairo.jpg', from: 480, via: 'EgyptAir, Ethiopian' },
  { city: 'Athens', img: 'athens.jpg', from: 640, via: 'Aegean, Ethiopian' },
  { city: 'Seoul', img: 'seoul.jpg', from: 1150, via: 'Qatar Airways, Emirates' },
];

export const TIKS = [
  { id: 't1', title: 'Off the bridge: 111 m over the Zambezi', img: 'vicfalls.jpg', pos: '62% 50%' },
  { id: 't2', title: 'Sundowners on the river', img: 'kariba.jpg', pos: '55% 70%' },
  { id: 't3', title: 'Inside a safari suite', img: 'sleep.jpg', pos: '70% 50%' },
  { id: 't4', title: 'What a proper sadza table looks like', img: 'eat.jpg', pos: '45% 50%' },
  { id: 't5', title: 'Golden hour with giraffes', img: 'mana.jpg', pos: '52% 50%' },
  { id: 't6', title: 'Live music nights', img: 'concert.jpg', pos: '45% 50%' },
];

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'eat', label: 'Eat' },
  { id: 'sleep', label: 'Sleep' },
  { id: 'do', label: 'Do' },
  { id: 'experience', label: 'Experience' },
];
