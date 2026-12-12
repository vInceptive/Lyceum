/* Sanpo 散歩 — seed walks around San Diego, starting from Hillcrest.
   Pins are approximate: drag any marker on the map to correct it. */

window.SANPO_TYPES = {
  start:   { label: 'Start',        color: '#2b2f33' },
  library: { label: 'Library',      color: '#2f5f8a' },
  park:    { label: 'Park',         color: '#4f7a3a' },
  cafe:    { label: 'Café',         color: '#9a5a2e' },
  view:    { label: 'View / photo', color: '#b4432b' },
  hotel:   { label: 'Overnight',    color: '#6a4c93' },
  transit: { label: 'Transit',      color: '#5b6670' }
};

window.SANPO_PLACES = [
  { id: 'hillcrest', name: 'Hillcrest sign', type: 'start', lat: 32.7484, lng: -117.1610, note: 'University Ave at Fifth. Every walk starts here.' },

  { id: 'knox', name: 'Mission Hills–Hillcrest Library (Knox)', type: 'library', lat: 32.7493, lng: -117.1666, note: 'Bright neighborhood branch on Washington St. Big windows, quiet tables.' },
  { id: 'central', name: 'San Diego Central Library', type: 'library', lat: 32.7085, lng: -117.1534, note: 'The domed library in East Village. The upper floors have reading rooms with long views over downtown.' },
  { id: 'nplib', name: 'North Park Library', type: 'library', lat: 32.7488, lng: -117.1307, note: 'Branch library a block off University Ave.' },
  { id: 'plib', name: 'Point Loma / Hervey Library', type: 'library', lat: 32.7470, lng: -117.2400, note: 'Quiet branch between Liberty Station and Ocean Beach.' },
  { id: 'corlib', name: 'Coronado Public Library', type: 'library', lat: 32.6926, lng: -117.1772, note: 'Historic reading room on Orange Ave, a short walk from the ferry.' },
  { id: 'athenaeum', name: 'Athenaeum Music & Arts Library', type: 'library', lat: 32.8475, lng: -117.2735, note: 'A small membership library in La Jolla with a reading room open to the public.' },
  { id: 'geisel', name: 'Geisel Library (UC San Diego)', type: 'view', lat: 32.8811, lng: -117.2375, note: 'The brutalist landmark. Photograph it from below at golden hour.' },

  { id: 'firstave', name: 'First Avenue Bridge', type: 'view', lat: 32.7440, lng: -117.1638, note: 'Steel arch over Maple Canyon.' },
  { id: 'spruce', name: 'Spruce Street Suspension Bridge', type: 'view', lat: 32.7393, lng: -117.1694, note: 'A swaying footbridge over the canyon, built in 1912.' },
  { id: 'quince', name: 'Quince Street Bridge', type: 'view', lat: 32.7397, lng: -117.1617, note: 'Wooden trestle footbridge hidden among eucalyptus.' },
  { id: 'maple', name: 'Maple Canyon', type: 'park', lat: 32.7352, lng: -117.1680, note: 'A green dirt path through the middle of Bankers Hill.' },
  { id: 'marston', name: 'Marston House lawn', type: 'park', lat: 32.7397, lng: -117.1556, note: 'Arts and Crafts mansion with gardens at the northwest corner of Balboa Park. Good bench for reading.' },
  { id: 'cabrillo', name: 'Cabrillo Bridge', type: 'view', lat: 32.7316, lng: -117.1535, note: 'The postcard approach to Balboa Park over the freeway canyon.' },
  { id: 'alcazar', name: 'Alcazar Garden', type: 'park', lat: 32.7315, lng: -117.1517, note: 'Tiled fountains and clipped hedges. Shade and quiet early in the day.' },
  { id: 'botanical', name: 'Botanical Building & Lily Pond', type: 'view', lat: 32.7323, lng: -117.1490, note: 'The lath building reflected in the pond.' },
  { id: 'jfg', name: 'Japanese Friendship Garden', type: 'park', lat: 32.7303, lng: -117.1488, note: 'Paid entry. Koi, a waterfall and benches above the canyon.' },
  { id: 'florida', name: 'Florida Canyon', type: 'park', lat: 32.7380, lng: -117.1430, note: 'Native-plant canyon trails on the east side of the park.' },
  { id: 'trolleybarn', name: 'Trolley Barn Park', type: 'park', lat: 32.7633, lng: -117.1452, note: 'Small, shady park in University Heights.' },
  { id: 'presidio', name: 'Presidio Park & Serra Museum', type: 'park', lat: 32.7586, lng: -117.1948, note: 'Hillside park on the site of the 1769 presidio. Views over Mission Valley.' },
  { id: 'oldtown', name: 'Old Town State Historic Park', type: 'park', lat: 32.7547, lng: -117.1972, note: 'Adobe buildings and plazas. Go early, before the crowds.' },
  { id: 'amici', name: 'Amici Park', type: 'park', lat: 32.7225, lng: -117.1669, note: 'Little Italy’s pocket park. Saturday farmers market nearby.' },
  { id: 'waterfront', name: 'Waterfront Park', type: 'park', lat: 32.7215, lng: -117.1730, note: 'Lawns and fountains in front of the County building, facing the bay.' },
  { id: 'liberty', name: 'Liberty Station', type: 'park', lat: 32.7388, lng: -117.2135, note: 'The old Naval Training Center, now parks, galleries and a market hall.' },
  { id: 'obpier', name: 'Ocean Beach Pier', type: 'view', lat: 32.7497, lng: -117.2552, note: 'Long concrete pier. Surfers below, sunset at the end.' },
  { id: 'sunsetcliffs', name: 'Sunset Cliffs Natural Park', type: 'view', lat: 32.7180, lng: -117.2540, note: 'Sandstone cliffs and arches. Stay back from the edge.' },
  { id: 'cove', name: 'La Jolla Cove', type: 'view', lat: 32.8505, lng: -117.2720, note: 'Sea lions, tide pools, and the coast path toward the Shores.' },
  { id: 'torrey', name: 'Torrey Pines State Natural Reserve', type: 'park', lat: 32.9221, lng: -117.2549, note: 'Rare pines on sandstone bluffs. Guy Fleming Trail is short and beautiful.' },

  { id: 'betterbuzz', name: 'Better Buzz Coffee (Hillcrest)', type: 'cafe', lat: 32.7486, lng: -117.1570, note: 'Three floors in a historic building. Find a corner upstairs.' },
  { id: 'mostra', name: 'Mostra Coffee (Hillcrest)', type: 'cafe', lat: 32.7488, lng: -117.1505, note: 'On Normal Street, with room to sit and work.' },
  { id: 'communal', name: 'Communal Coffee (North Park)', type: 'cafe', lat: 32.7486, lng: -117.1420, note: 'Big, bright room on University Ave.' },
  { id: 'holsem', name: 'Holsem Coffee (North Park)', type: 'cafe', lat: 32.7486, lng: -117.1310, note: 'University Ave. Outlets and a working crowd.' },
  { id: 'calabria', name: 'Caffe Calabria (North Park)', type: 'cafe', lat: 32.7505, lng: -117.1300, note: 'A North Park roaster on 30th Street.' },
  { id: 'ctc', name: 'Coffee & Tea Collective', type: 'cafe', lat: 32.7550, lng: -117.1310, note: 'Pour-over tasting bar on El Cajon Blvd, open since 2010.' },
  { id: 'birdrock', name: 'Bird Rock Coffee (Little Italy)', type: 'cafe', lat: 32.7238, lng: -117.1688, note: 'On India Street.' },
  { id: 'lofty', name: 'Lofty Coffee (Little Italy)', type: 'cafe', lat: 32.7234, lng: -117.1700, note: 'Cappuccino and pastry before the bay.' },

  { id: 'ferry', name: 'Broadway Pier → Coronado Ferry', type: 'transit', lat: 32.7158, lng: -117.1745, note: 'Ferry across the bay to Coronado.' },
  { id: 'ferrylanding', name: 'Coronado Ferry Landing', type: 'transit', lat: 32.6994, lng: -117.1711, note: 'Walk Orange Ave from here.' },
  { id: 'oldtownstn', name: 'Old Town Transit Center', type: 'transit', lat: 32.7553, lng: -117.1995, note: 'Trolley north to UC San Diego, or back toward downtown.' },
  { id: 'ucsdstn', name: 'UC San Diego trolley station', type: 'transit', lat: 32.8792, lng: -117.2353, note: 'Blue Line stop on campus. Walk from here.' },

  { id: 'hdel', name: 'Hotel del Coronado', type: 'hotel', lat: 32.6807, lng: -117.1786, note: 'The 1888 Victorian landmark on the beach.' },
  { id: 'glorietta', name: 'Glorietta Bay Inn', type: 'hotel', lat: 32.6815, lng: -117.1752, note: 'Smaller and quieter, in the old Spreckels mansion across from the Del.' },
  { id: 'cosmo', name: 'Cosmopolitan Hotel', type: 'hotel', lat: 32.7543, lng: -117.1974, note: 'Restored 1870s hotel inside Old Town.' },
  { id: 'innsc', name: 'Inn at Sunset Cliffs', type: 'hotel', lat: 32.7330, lng: -117.2550, note: 'Right on the cliffs in Ocean Beach. Wake to the surf.' },
  { id: 'lavalencia', name: 'La Valencia Hotel', type: 'hotel', lat: 32.8481, lng: -117.2733, note: 'The pink 1926 hotel above La Jolla Cove.' },
  { id: 'lodgetp', name: 'The Lodge at Torrey Pines', type: 'hotel', lat: 32.9038, lng: -117.2446, note: 'Craftsman lodge on the golf course, near the reserve.' }
];

window.SANPO_ROUTES = [
  { id: 'bridges', name: 'The Canyon Bridges', kind: 'Half day', blurb: 'Three old bridges over the canyons of Bankers Hill, all within a mile of home. The best first walk: short, quiet, and full of light through eucalyptus.',
    stops: ['hillcrest', 'firstave', 'spruce', 'maple', 'quince', 'marston', 'betterbuzz'],
    quests: ['Make one photograph on each bridge with no people in it.', 'Stand in the middle of the Spruce Street bridge until it stops swaying.', 'Read one chapter on the Marston House lawn.', 'Finish with three written lines at Better Buzz, upstairs.'] },
  { id: 'prado', name: 'Prado to the Dome', kind: 'Day', blurb: 'Through the heart of Balboa Park and down Park Boulevard to the Central Library. End the walk reading high above downtown. Take the bus back up, or walk.',
    stops: ['hillcrest', 'marston', 'cabrillo', 'alcazar', 'botanical', 'jfg', 'central'],
    quests: ['Photograph the Botanical Building in the pond without its reflection broken.', 'Sit ten minutes in the Japanese Friendship Garden without taking a picture.', 'Read fifty pages in the Central Library reading room.', 'Find one tile in the Alcazar Garden you would put on a book cover.'] },
  { id: 'presidio', name: 'Mission Hills to Old Town', kind: 'Half day', blurb: 'West along Washington Street, a stop at the neighborhood library, then down through Presidio Park to the oldest part of the city.',
    stops: ['hillcrest', 'knox', 'presidio', 'oldtown', 'oldtownstn'],
    quests: ['Photograph ten front doors in Mission Hills. Pick the best one.', 'Read on the grass below the Serra Museum.', 'Find the oldest-looking tree in Presidio Park.', 'Stay over at the Cosmopolitan and walk Old Town again at dawn.'],
    hotels: ['cosmo'] },
  { id: 'kissa', name: 'The North Park Kissa Crawl', kind: 'Day', blurb: 'A loop through University Heights and North Park, café to café in the spirit of Kissa by Kissa: walk, sit, read, write a line, walk on.',
    stops: ['hillcrest', 'trolleybarn', 'ctc', 'calabria', 'nplib', 'holsem', 'communal', 'florida', 'hillcrest'],
    quests: ['At every café, order the simplest thing on the menu and write one line about it.', 'Photograph a neon sign in daylight.', 'Read one short story at the North Park Library.', 'Walk Florida Canyon back without headphones.'] },
  { id: 'bay', name: 'Down to the Bay and Across', kind: 'Weekend', blurb: 'Down through Bankers Hill and Little Italy to the water, across the bay by ferry, and a night in Coronado. Walk the beach at sunrise, ferry home after breakfast.',
    stops: ['hillcrest', 'spruce', 'birdrock', 'amici', 'waterfront', 'ferry', 'ferrylanding', 'corlib', 'glorietta'],
    quests: ['Photograph the skyline from the ferry’s stern.', 'Read in the Coronado library’s historic reading room.', 'Walk the beach past the Del at sunrise, camera only.', 'Write a postcard to grandma and mail it from Coronado.'],
    hotels: ['glorietta', 'hdel'] },
  { id: 'loma', name: 'Point Loma and the Cliffs', kind: 'Weekend', blurb: 'The long one: through Old Town, across to the old Naval Training Center, out to Ocean Beach, and a night on the cliffs. Day two is a sunrise walk along Sunset Cliffs.',
    stops: ['hillcrest', 'presidio', 'oldtown', 'liberty', 'plib', 'obpier', 'innsc', 'sunsetcliffs'],
    quests: ['Walk the length of Liberty Station and photograph one building that was there when it was still Navy.', 'Read at the Point Loma library before the last stretch.', 'Photograph the sunset from the end of the OB Pier.', 'Day two: walk the cliffs at sunrise, phone off.'],
    hotels: ['innsc'] },
  { id: 'lajolla', name: 'La Jolla by the Sea', kind: 'Weekend', blurb: 'Take the Blue Line trolley from Old Town to UC San Diego, then walk down to the sea. Read at the Athenaeum, sleep above the cove, and walk Torrey Pines in the morning.',
    stops: ['oldtownstn', 'ucsdstn', 'geisel', 'cove', 'athenaeum', 'lavalencia', 'torrey'],
    quests: ['Photograph Geisel Library from directly underneath.', 'Read for an hour in the Athenaeum reading room.', 'Count the sea lions at the cove (roughly).', 'Walk the Guy Fleming Trail at Torrey Pines before 9 a.m.'],
    hotels: ['lavalencia', 'lodgetp'] }
];

window.SANPO_WAY = [
  ['Leave the phone in airplane mode.', 'Print the walk card the night before. Paper doesn’t buzz.'],
  ['One camera, one lens, one look.', 'Pick a single film simulation for the whole walk and don’t change it. The constraint makes the set hang together.'],
  ['No headphones.', 'The city is the soundtrack. You notice twice as much.'],
  ['Walk first, then sit.', 'Stop only at the places on the card. Read for as long as you like when you get there.'],
  ['Say yes to one detour.', 'A sidequest is a promise to be curious, not a checklist to finish.'],
  ['Three lines at the end.', 'At the last café, write what you saw, what you read, and what you’ll remember.']
];

window.SANPO_KIT = ['Camera, charged, with a spare battery', 'One book', 'Notebook and pen', 'Water', 'The printed walk card', 'Transit card for the ride back', 'Sunscreen and a light layer for the coast'];
