/* ------------------------------------------------------------------
   Content of the product pages. One block for each product.
   The key is the page name:  'lockers'  ->  lockers.html
   Pictures: public/home-media/products/<page name>-1.jpg to -4.jpg
             (-1 is the main picture). Replace them with real photos, same names.
   ------------------------------------------------------------------ */
export const productInfo = {
  /* Industrial racks */
  'heavy-duty-pallet-rack': {
    intro: 'Heavy duty pallet racks store full pallets one above the other, so you use the height of the building and not only the floor. Every pallet stays within direct reach of a forklift.',
    points: ['Beams hook into slotted uprights and can be moved to a new height', 'Braced frames fixed to the floor through base plates', 'Bays can be added in a row as your stock grows', 'Uprights and beams in different colours, easy to see on a busy floor'],
    uses: ['Warehouses', 'Distribution centres', 'Factories', 'Cold storage'],
  },
  'heavy-duty-panel-rack': {
    intro: 'A heavy duty panel rack has solid steel shelves resting on strong beams. It suits heavy goods that are placed and picked by hand instead of on pallets.',
    points: ['Flat steel panels carry goods of any shape or size', 'Beams at the front and back support every shelf', 'Shelf levels can be set to suit the height of your goods', 'Braced side frames keep the rack steady when it is full'],
    uses: ['Machine shops', 'Spare parts stores', 'Tool rooms', 'Godowns'],
  },
  'medium-duty-panel-rack': {
    intro: 'A medium duty panel rack gives you more levels for lighter goods. It is a neat everyday rack for cartons, spares and stationery in a stores room.',
    points: ['Several levels in one bay, with little wasted space', 'Smooth steel panels that are easy to wipe clean', 'Back and side panels can stop small items falling out', 'Easy to reach from the front without equipment'],
    uses: ['Stores rooms', 'Offices', 'Workshops', 'Retail back rooms'],
  },
  'slotted-angle-rack': {
    intro: 'Slotted angle racks are bolted together from steel angles with holes along their full length. They are simple to put up, simple to change and simple to move.',
    points: ['Shelves can be fixed at almost any height', 'Corner plates and bolts hold the frame square', 'Can be taken apart and put up again in a new place', 'A practical choice for general storage'],
    uses: ['Shops', 'Record rooms', 'Small warehouses', 'Workshops'],
  },
  'lockers': {
    intro: 'Steel lockers give each person a safe place of their own. They keep bags, uniforms, tools and personal items off the work floor.',
    points: ['Separate doors, so each user has a private space', 'Louvres in the door let air through', 'Handles made to take a lock', 'Units stand side by side to fill a wall'],
    uses: ['Factories', 'Offices', 'Hospitals', 'Gyms'],
  },
  'fifo-rack': {
    intro: 'FIFO means first in, first out. Bins are loaded at the back and roll forward on sloping rollers, so the oldest stock is always the next to be picked.',
    points: ['Sloping roller lanes move bins forward by gravity', 'Loading and picking happen on opposite sides', 'Each lane can hold a different part', 'Shows at a glance which part is running low'],
    uses: ['Assembly lines', 'Automobile parts', 'Food and pharma stores', 'Order picking'],
  },
  'pegion-rack': {
    intro: 'A pigeon hole rack is divided into many small bays, one for each item. Nothing gets mixed up, and anyone can find what they need quickly.',
    points: ['A separate bay for every item, size or order', 'Suits rolls, files, parcels and small parts', 'Front strip on each row for labels', 'Closed back keeps items in place'],
    uses: ['Textile and garment units', 'Courier and mail rooms', 'Record rooms', 'Spare parts counters'],
  },
  'hd-mezzanine': {
    intro: 'A mezzanine adds a second floor inside your building. Goods are stored on top while the space underneath stays free for work, packing or more racks.',
    points: ['Steel columns and beams carry the upper floor', 'Staircase and safety railing for people working above', 'Uses height that is standing empty', 'Avoids the cost and time of moving to a bigger building'],
    uses: ['Warehouses', 'Factories', 'E-commerce stores', 'Showrooms'],
  },
  'Spool-Racks': {
    intro: 'Spool racks hold reels of wire, cable or rope on rods. The reels turn freely, so the length you need can be drawn straight off the rack.',
    points: ['Reels turn on rods without being lifted down', 'Different reel sizes can share one rack', 'Wide, stable A-shaped side frames', 'Keeps cable clean and free of tangles'],
    uses: ['Electrical shops', 'Cable makers', 'Panel builders', 'Maintenance stores'],
  },
  /* School furniture */
  'classroom-desk': {
    intro: 'A classroom desk with the seat and writing top joined in one steel frame. It stays in line, stands up to daily use and is easy to clean around.',
    points: ['Desk and bench in one strong frame', 'Gently sloping top for reading and writing', 'Shelf under the top for books and bags', 'Smooth edges for safe daily use'],
    uses: ['Schools', 'Tuition centres', 'Training rooms'],
  },
  'institutional-desk': {
    intro: 'A long desk and bench for colleges and institutions, where several students sit together. The steel frame supports it at both ends and in the middle.',
    points: ['Seats several students in one row', 'Middle support keeps the top and bench firm', 'Front panel and book shelf along the full length', 'Back rest for long lectures'],
    uses: ['Colleges', 'Lecture halls', 'Coaching institutes'],
  },
  'teacher-table': {
    intro: 'A steady table for the front of the classroom, with drawers for registers, books and stationery.',
    points: ['Wide top with space for books and a laptop', 'Drawers on one side to keep things in order', 'Front panel for privacy', 'Steel legs that stay firm on the floor'],
    uses: ['Classrooms', 'Staff rooms', 'School offices'],
  },
  'bunker-bed': {
    intro: 'A two-level steel bed that sleeps two people in the floor space of one. It is made for hostels and staff rooms, where beds are used every day.',
    points: ['Two beds in the space of one', 'Ladder fixed to the frame', 'Safety rail on the upper bed', 'Strong steel frame that is easy to maintain'],
    uses: ['Hostels', 'Staff quarters', 'Dormitories'],
  },
  'books-cabinet': {
    intro: 'A steel cabinet that keeps books and records behind doors, clean and in order.',
    points: ['Doors keep out dust', 'Several shelves for books and files of different heights', 'Handles made to take a lock', 'Raised base protects books when the floor is washed'],
    uses: ['Libraries', 'Staff rooms', 'Offices'],
  },
  'library-rack': {
    intro: 'A double-sided library rack that readers can use from both aisles. It holds more books in the same floor space.',
    points: ['Shelves on both sides', 'Closed end panels with a holder for the subject name', 'Centre panel stops books being pushed through', 'Racks stand in rows to form reading aisles'],
    uses: ['School libraries', 'Colleges', 'Public libraries'],
  },
  'writing-board': {
    intro: 'A large writing board in a strong frame, with a tray for markers and duster. The stand has wheels, so one board can serve more than one room.',
    points: ['Wide, smooth writing surface', 'Tray for markers and duster', 'Steel stand with wheels', 'Clear to see from the back of the class'],
    uses: ['Classrooms', 'Training halls', 'Meeting rooms'],
  },
  'writing-pad-chairs': {
    intro: 'A chair with its own writing pad. It takes much less space than a desk, so more people can be seated in the same room.',
    points: ['Writing pad fixed to the chair frame', 'Shelf under the seat for bags and books', 'Light enough to move and rearrange', 'Steel frame made for daily use'],
    uses: ['Training centres', 'Seminar halls', 'Exam halls'],
  },
  'school-locker': {
    intro: 'Small lockers for students, stacked in rows. Each student gets a place for books and sports kit, and school bags become lighter.',
    points: ['Many small lockers in one unit', 'Louvres in every door for air', 'Name or number holder on each door', 'Units join together along a corridor'],
    uses: ['Schools', 'Colleges', 'Sports rooms'],
  },
  /* Supermarket racks */
  'commercial-racks': {
    intro: 'Display racks for shops and supermarkets. They hold a lot of stock and keep every product facing the customer.',
    points: ['Shelves can be moved to fit tall or short products', 'Front strip on each shelf for price labels', 'Wide bottom shelf for heavy or bulk items', 'Header panel at the top for the section name'],
    uses: ['Supermarkets', 'Kirana and grocery stores', 'Medical shops', 'Departmental stores'],
  },
  'fancy-racks': {
    intro: 'Fancy racks are made to show products off. Stepped shelves, warm panels and header boards help gifts, cosmetics and new arrivals stand out.',
    points: ['Stepped shelves let customers see every row', 'Header board for a brand or offer', 'Small rail keeps items from sliding off', 'Units of different heights make an attractive display'],
    uses: ['Gift shops', 'Cosmetic stores', 'Showrooms', 'Boutiques'],
  },
  /* Trolleys */
  'platform-trolley': {
    intro: 'A flat, low trolley for moving cartons and heavy goods across the floor, with less lifting and fewer trips.',
    points: ['Flat steel platform for boxes and odd shapes', 'Low height, so loads are easy to place', 'Four wheels for smooth movement', 'Strong push handle at one end'],
    uses: ['Warehouses', 'Factories', 'Shops', 'Hotels and hospitals'],
  },
  'gauge-trolley': {
    intro: 'A trolley with trays for gauges and measuring tools. The inspector can take everything to the machine and keep it safe between checks.',
    points: ['Several trays to keep gauges apart', 'Raised edges stop tools from rolling off', 'Wheels for easy movement between machines', 'Space below for boxes and records'],
    uses: ['Machine shops', 'Quality departments', 'Tool rooms'],
  },
  /* Work stations */
  'linear-work-station': {
    intro: 'Work stations joined in a straight line. Each person has a clear place to work, and the room stays tidy.',
    points: ['Seats a team in one neat row', 'Low screens for privacy without closing off the room', 'Drawers beside each seat', 'More seats can be added to the line'],
    uses: ['Offices', 'Call centres', 'Computer labs'],
  },
  'pedestal': {
    intro: 'A drawer unit on wheels that slides under a desk. Papers, stationery and personal things stay close and out of sight.',
    points: ['Two small drawers and one deep drawer for files', 'Wheels, so it moves with the user', 'Lock at the top', 'Fits under most work tables'],
    uses: ['Offices', 'Work stations', 'Home offices'],
  },
  /* Fabrication */
  'laser-cutting': {
    intro: 'We cut sheet metal by laser. The beam follows the drawing closely and leaves clean edges, even on small holes and curved shapes.',
    points: ['Clean edges that need little finishing', 'Holes, slots and curves cut in one setting', 'Every piece matches the last one', 'Suits single samples and repeat orders'],
    uses: ['Machine parts', 'Panels and enclosures', 'Brackets', 'Sign and display parts'],
  },
  'metal-fabrication': {
    intro: 'We cut, bend and weld steel into finished frames, stands and parts. Share a drawing or a sample, and tell us where it will be used.',
    points: ['Cutting, bending, welding and finishing', 'Frames, stands, brackets and tables', 'Work done from your drawing or sample', 'Checked before it is supplied'],
    uses: ['Machine frames', 'Factory equipment', 'Storage accessories', 'Structural parts'],
  },
}
