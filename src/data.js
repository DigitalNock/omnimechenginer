/* All words, links, clients, reviews and pictures are in this file.
   Save it while npm run dev is running and the page updates by itself. */
export const img = name => `home-media/${name}`

export const company = {
  name: 'Omni Mech Engineers',
  logo: 'home-media/logo.png',
  email: 'omnimecheng@gmail.com',
  phones: ['7411119007', '9945004365'],
  whatsapp: '917411119007',
  // TODO: put the full street address here, and make mapQuery match it
  address: ['Omni Mech Engineers', 'Bengaluru, Karnataka, India'],
  mapQuery: 'Omni Mech Engineers, Bengaluru, Karnataka',
}

/* Every product: [name, page]. The page content is in products.js */
export const ranges = [
  { title: 'Industrial racks', items: [
    ['Heavy duty pallet rack', 'heavy-duty-pallet-rack.html'],
    ['Heavy duty panel rack', 'heavy-duty-panel-rack.html'],
    ['Medium duty panel rack', 'medium-duty-panel-rack.html'],
    ['Slotted angle rack', 'slotted-angle-rack.html'],
    ['Lockers', 'lockers.html'],
    ['FIFO rack', 'fifo-rack.html'],
    ['Pigeon hole rack', 'pegion-rack.html'],
    ['HD mezzanine rack', 'hd-mezzanine.html'],
    ['Spool racks', 'Spool-Racks.html'],
  ] },
  { title: 'School furniture', items: [
    ['Classroom desk', 'classroom-desk.html'], ['Institutional desk', 'institutional-desk.html'], ['Teacher table', 'teacher-table.html'], ['Bunker bed', 'bunker-bed.html'], ['Books cabinet', 'books-cabinet.html'],
    ['Library rack', 'library-rack.html'], ['Writing board', 'writing-board.html'], ['Writing pad chairs', 'writing-pad-chairs.html'], ['School locker', 'school-locker.html'],
  ] },
  { title: 'Supermarket racks', items: [['Commercial racks', 'commercial-racks.html'], ['Fancy racks', 'fancy-racks.html']] },
  { title: 'Trolleys', items: [['Platform trolley', 'platform-trolley.html'], ['Gauge trolley', 'gauge-trolley.html']] },
  { title: 'Work stations', items: [['Linear work station', 'linear-work-station.html'], ['Pedestal', 'pedestal.html']] },
  { title: 'Fabrication', items: [['Laser cutting', 'laser-cutting.html'], ['Metal fabrication', 'metal-fabrication.html']] },
]

/* Header menu, in this order. The Products menu is placed after About us. */
export const menu = [
  ['Home', '/'],
  ['About us', '/about-us.html'],
  ['Products', null],
  ['Gallery', '/gallery.html'],
  ['Clients', '/clients.html'],
  ['Careers', '/careers.html'],
  ['Contact us', '/contact-us.html'],
]

/* Careers page. Example: { title: 'Welder', text: 'Two years of experience with steel frames.' } */
export const openings = []

/* Who the products are for (About us and Clients pages) */
export const industries = [
  { name: 'Warehouses and logistics', text: 'Pallet racks, mezzanines and trolleys', to: 'heavy-duty-pallet-rack' },
  { name: 'Factories and machine shops', text: 'Panel racks, FIFO racks and gauge trolleys', to: 'fifo-rack' },
  { name: 'Schools and colleges', text: 'Desks, library racks and writing boards', to: 'classroom-desk' },
  { name: 'Shops and supermarkets', text: 'Commercial and fancy display racks', to: 'commercial-racks' },
  { name: 'Offices', text: 'Work stations, pedestals and lockers', to: 'linear-work-station' },
  { name: 'Hostels', text: 'Bunker beds, lockers and cabinets', to: 'bunker-bed' },
]

/* Section 1: the scroll story. `at` is where in the scroll each step starts (0 to 1). */
export const heroSteps = [
  { at: 0, name: 'Coil', title: 'From raw steel to a rack that holds.', text: 'Omni Mech Engineers makes storage racks, trolleys and institutional furniture in Bengaluru. Scroll to build one.' },
  { at: 0.135, name: 'Cut', title: 'Slots are cut first.', text: 'Evenly spaced slots run the full length of the strip. They decide where every level can sit.' },
  { at: 0.295, name: 'Fold', title: 'Flat steel gets its strength.', text: 'The strip is folded into an upright, the part that carries the load down to the floor.' },
  { at: 0.43, name: 'Stand', title: 'Four uprights, bolted down.', text: 'Uprights are braced in pairs and fixed to the floor through base plates.' },
  { at: 0.595, name: 'Lock', title: 'Beams lock into the slots.', text: 'Each beam hooks in and drops down. To change the shelf height, move the beam to another slot.' },
  { at: 0.72, name: 'Coat', title: 'Colour goes on.', text: 'A painted finish protects the steel and makes beams and uprights easy to tell apart on a busy floor.' },
  { at: 0.8, name: 'Load', title: 'Pallets go in.', text: 'The rack does what it was made for.' },
  { at: 0.905, name: 'Repeat', title: 'Then we build the rest of the aisle.', text: '' },
]

/* Section 2 */
export const about = {
  title: 'Welcome to Omni Mech Engineers',
  image: 'home-media/about.jpg',
  imageAlt: 'Warehouse aisle lined with blue and red pallet racks',
  paragraphs: [
    'We are a leading manufacturer and supplier of warehousing solutions: storage racks, pallet racks and long span racks, along with the racks, cabinets, trolleys and pallets that keep a machine shop moving.',
    'Our storage racks are in wide demand in commercial spaces for their width and their quality. They are made in various sizes.',
  ],
  points: [
    ['Made by skilled people', 'Every product is made by highly skilled professionals.'],
    ['Certified inputs', 'Materials come from trusted vendors and follow industry norms.'],
    ['Checked before it leaves', 'Our experts check the quality before anything is supplied.'],
  ],
}

/* Section 3: level 1 is the ground floor of the tower. `model` picks the 3D model, so leave it as it is */
export const products = [
  { name: 'Heavy duty pallet rack', model: 'palletRack', href: 'heavy-duty-pallet-rack.html', text: 'For full pallets, stacked high and reached by forklift. Beams move up or down when your load changes.' },
  { name: 'Heavy duty panel rack', model: 'heavyPanel', href: 'heavy-duty-panel-rack.html', text: 'Solid steel shelves on strong beams, for heavy goods that are loaded by hand.' },
  { name: 'Medium duty panel rack', model: 'mediumPanel', href: 'medium-duty-panel-rack.html', text: 'Lighter panels and more levels, for cartons, spares and stores rooms.' },
  { name: 'Slotted angle rack', model: 'slottedAngle', href: 'slotted-angle-rack.html', text: 'Bolted angle posts with holes all the way up. Simple to put together, simple to change.' },
  { name: 'Lockers', model: 'lockers', href: 'lockers.html', text: 'Ventilated steel doors that keep staff belongings and tools safe and separate.' },
  { name: 'FIFO rack', model: 'fifo', href: 'fifo-rack.html', text: 'Bins go in at the back and roll to the front, so the oldest stock is always picked first.' },
  { name: 'Pigeon hole rack', model: 'pigeon', href: 'pegion-rack.html', text: 'One small bay for each item. Good for rolls, parcels, files and parts that get mixed up.' },
  { name: 'HD mezzanine rack', model: 'mezzanine', href: 'hd-mezzanine.html', text: 'A second floor built on steel columns. Store on top, keep working underneath.' },
  { name: 'Spool racks', model: 'spool', href: 'Spool-Racks.html', text: 'Reels sit on rods and turn freely, so wire and cable can be drawn straight off the rack.' },
]

/* Section 4: put real photos in public/home-media with the same file names to replace these */
export const gallery = [
  { src: 'home-media/palletRack.jpg', name: 'Heavy duty pallet rack', size: 'wide' },
  { src: 'home-media/spool.jpg', name: 'Spool rack', size: 'tall' },
  { src: 'home-media/slottedAngle.jpg', name: 'Slotted angle rack' },
  { src: 'home-media/desk.jpg', name: 'Classroom desk' },
  { src: 'home-media/trolley.jpg', name: 'Platform trolley' },
  { src: 'home-media/bunkBed.jpg', name: 'Bunker bed' },
  { src: 'home-media/heavyPanel.jpg', name: 'Heavy duty panel rack', size: 'tall' },
  { src: 'home-media/mezzanine.jpg', name: 'HD mezzanine rack', size: 'wide' },
  { src: 'home-media/pigeon.jpg', name: 'Pigeon hole rack' },
  { src: 'home-media/supermarket.jpg', name: 'Supermarket rack', size: 'wide' },
  { src: 'home-media/mediumPanel.jpg', name: 'Medium duty panel rack' },
  { src: 'home-media/workstation.jpg', name: 'Linear work station', size: 'wide' },
  { src: 'home-media/fifo.jpg', name: 'FIFO rack', size: 'wide' },
]

/* Section 5: PLACEHOLDER clients.
   1. Copy the logo file into  public/home-media/clients
   2. Write its name below, for example
      { name: 'ABC Industries', logo: 'home-media/clients/abc.png' },   */
export const clients = [
  { name: 'Client 1', logo: '' },
  { name: 'Client 2', logo: '' },
  { name: 'Client 3', logo: '' },
  { name: 'Client 4', logo: '' },
  { name: 'Client 5', logo: '' },
  { name: 'Client 6', logo: '' },
  { name: 'Client 7', logo: '' },
  { name: 'Client 8', logo: '' },
  { name: 'Client 9', logo: '' },
  { name: 'Client 10', logo: '' },
  { name: 'Client 11', logo: '' },
  { name: 'Client 12', logo: '' },
]

/* Section 6: Google style reviews.
   Fill in rating and count from the Google Business Profile, for example rating: 4.8, count: 32.
   While rating is null the overall score is hidden. */
export const google = {
  rating: null,
  count: null,
  link: 'https://www.google.com/search?q=Omni+Mech+Engineers+Bengaluru+reviews',
}

/* SAMPLE reviews. Copy the real ones from Google (score can be 1 to 5, `when` is for example
   '2 months ago'), then set sample: false. */
export const reviews = [
  { person: 'Customer name', role: 'Warehouse manager', score: 5, when: 'Date', text: 'Paste a Google review about your pallet racks here. Two or three sentences fit well on this card.', product: 'Heavy duty pallet rack', sample: true },
  { person: 'Customer name', role: 'School principal', score: 5, when: 'Date', text: 'Paste a review from a school or college here, about how the desks hold up in daily use.', product: 'Classroom desks', sample: true },
  { person: 'Customer name', role: 'Plant head', score: 5, when: 'Date', text: 'Paste a review about a mezzanine here: the space gained, and how the installation went on site.', product: 'HD mezzanine rack', sample: true },
  { person: 'Customer name', role: 'Store owner', score: 5, when: 'Date', text: 'Paste a review from a shop here, about how the racks look and how easy they are to refill.', product: 'Supermarket racks', sample: true },
  { person: 'Customer name', role: 'Stores in-charge', score: 5, when: 'Date', text: 'Paste a review about slotted angle or panel racks here, such as delivery time and finish.', product: 'Slotted angle rack', sample: true },
  { person: 'Customer name', role: 'HR manager', score: 5, when: 'Date', text: 'Paste a review about staff lockers here, such as build quality and service after delivery.', product: 'Lockers', sample: true },
]

export const footerText = 'One stop solutions for storage racks and institutional furniture. We make pallet racks, panel racks, lockers, trolleys and school furniture, and check each one before it is supplied.'
