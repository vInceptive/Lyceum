/* Daidokoro 台所 — seed data.
   Recipes are drafted home versions written for this app; edit them in the app.
   Units: g, ml, or ea (each). Stores: nijiya, costco, lazy, dock. */

window.DAI_STORES = {
  nijiya: { name: 'Nijiya', ja: 'ニジヤ', note: 'Japanese staples — as needed' },
  costco: { name: 'Costco', ja: 'コストコ', note: 'Bulk veg, dairy, snacks — about every two weeks' },
  lazy:   { name: 'Lazy Acres', ja: '近所', note: 'Fresh meat & produce — walkable, as needed' },
  dock:   { name: 'Tuna Harbor Dockside Market', ja: '魚市場', note: 'Local catch — Saturdays 8 am–2 pm' }
};

/* keeps = days it stays good after buying (fresh) or after opening for long-keeping staples.
   pack = how it's sold: size in the item's unit, plus a label. fallback = store to use when the usual one isn't due. */
window.DAI_INGREDIENTS = {
  rice:        { name: 'Short-grain rice', ja: '米', unit: 'g', store: 'nijiya', pack: { size: 2268, label: '5 lb bag' }, keeps: 180, cat: 'Staples' },
  dashi:       { name: 'Dashi (from packs)', ja: 'だし', unit: 'ml', store: 'nijiya', pack: { size: 12000, label: 'bag of 30 dashi packs (400 ml each)' }, keeps: 180, cat: 'Staples', alt: { unit: 'pack', per: 400 } },
  soy:         { name: 'Soy sauce', ja: '醤油', unit: 'ml', store: 'nijiya', pack: { size: 1000, label: '1 L bottle' }, keeps: 365, cat: 'Seasonings' },
  mirin:       { name: 'Mirin', ja: 'みりん', unit: 'ml', store: 'nijiya', pack: { size: 500, label: '500 ml bottle' }, keeps: 365, cat: 'Seasonings' },
  sake:        { name: 'Cooking sake', ja: '料理酒', unit: 'ml', store: 'nijiya', pack: { size: 900, label: '900 ml bottle' }, keeps: 365, cat: 'Seasonings' },
  vinegar:     { name: 'Rice vinegar', ja: '米酢', unit: 'ml', store: 'nijiya', pack: { size: 500, label: '500 ml bottle' }, keeps: 365, cat: 'Seasonings' },
  sugar:       { name: 'Sugar', ja: '砂糖', unit: 'g', store: 'nijiya', pack: { size: 1000, label: '1 kg bag' }, keeps: 730, cat: 'Seasonings' },
  salt:        { name: 'Salt', ja: '塩', unit: 'g', store: 'nijiya', pack: { size: 500, label: '500 g bag' }, keeps: 1000, cat: 'Seasonings' },
  miso:        { name: 'Miso', ja: '味噌', unit: 'g', store: 'nijiya', pack: { size: 750, label: '750 g tub' }, keeps: 180, cat: 'Seasonings' },
  sesame:      { name: 'White sesame seeds', ja: '白ごま', unit: 'g', store: 'nijiya', pack: { size: 100, label: '100 g bag' }, keeps: 120, cat: 'Seasonings' },
  kombu:       { name: 'Kombu', ja: '昆布', unit: 'g', store: 'nijiya', pack: { size: 50, label: '50 g pack' }, keeps: 365, cat: 'Staples' },
  katsuobushi: { name: 'Katsuobushi (bonito flakes)', ja: 'かつお節', unit: 'g', store: 'nijiya', pack: { size: 20, label: '8 small packs' }, keeps: 180, cat: 'Staples' },
  wakame:      { name: 'Dried wakame', ja: '乾燥わかめ', unit: 'g', store: 'nijiya', pack: { size: 50, label: '50 g bag' }, keeps: 365, cat: 'Staples' },
  nori:        { name: 'Nori', ja: '海苔', unit: 'ea', store: 'nijiya', pack: { size: 10, label: '10 sheets' }, keeps: 180, cat: 'Staples' },
  soba:        { name: 'Dried soba', ja: 'そば', unit: 'g', store: 'nijiya', pack: { size: 300, label: '3 bundles' }, keeps: 365, cat: 'Staples' },
  curry:       { name: 'Curry roux blocks', ja: 'カレールー', unit: 'g', store: 'nijiya', pack: { size: 230, label: '1 box (2 trays)' }, keeps: 365, cat: 'Staples' },
  wasabi:      { name: 'Wasabi (tube)', ja: 'わさび', unit: 'g', store: 'nijiya', pack: { size: 43, label: '1 tube' }, keeps: 90, cat: 'Seasonings' },
  benishoga:   { name: 'Red pickled ginger', ja: '紅しょうが', unit: 'g', store: 'nijiya', pack: { size: 100, label: '100 g pack' }, keeps: 90, cat: 'Seasonings' },
  chili:       { name: 'Dried red chili', ja: '鷹の爪', unit: 'ea', store: 'nijiya', pack: { size: 20, label: 'small bag' }, keeps: 365, cat: 'Seasonings' },
  oil:         { name: 'Neutral oil', ja: 'サラダ油', unit: 'ml', store: 'costco', fallback: 'nijiya', pack: { size: 1000, label: '1 L bottle' }, keeps: 365, cat: 'Seasonings' },
  tofu:        { name: 'Tofu (soft)', ja: '豆腐', unit: 'ea', store: 'nijiya', pack: { size: 1, label: '1 block' }, keeps: 7, cat: 'Fridge' },
  aburaage:    { name: 'Fried tofu sheets', ja: '油揚げ', unit: 'ea', store: 'nijiya', pack: { size: 3, label: 'pack of 3' }, keeps: 7, cat: 'Fridge' },
  enoki:       { name: 'Enoki mushrooms', ja: 'えのき', unit: 'g', store: 'nijiya', pack: { size: 200, label: '200 g pack' }, keeps: 6, cat: 'Produce' },
  napa:        { name: 'Napa cabbage', ja: '白菜', unit: 'g', store: 'nijiya', pack: { size: 1500, label: '1 head' }, keeps: 14, cat: 'Produce' },
  daikon:      { name: 'Daikon', ja: '大根', unit: 'g', store: 'nijiya', pack: { size: 1000, label: '1 radish' }, keeps: 14, cat: 'Produce' },
  eggs:        { name: 'Eggs', ja: '卵', unit: 'ea', store: 'costco', fallback: 'lazy', pack: { size: 24, label: '2 dozen' }, keeps: 28, cat: 'Fridge' },
  butter:      { name: 'Butter', ja: 'バター', unit: 'g', store: 'costco', fallback: 'lazy', pack: { size: 454, label: '1 lb (4 sticks)' }, keeps: 60, cat: 'Fridge' },
  onion:       { name: 'Onions', ja: '玉ねぎ', unit: 'ea', store: 'costco', fallback: 'lazy', pack: { size: 15, label: '10 lb bag' }, keeps: 30, cat: 'Produce' },
  carrot:      { name: 'Carrots', ja: 'にんじん', unit: 'ea', store: 'costco', fallback: 'lazy', pack: { size: 10, label: '2 lb bag' }, keeps: 21, cat: 'Produce' },
  potato:      { name: 'Potatoes', ja: 'じゃがいも', unit: 'ea', store: 'costco', fallback: 'lazy', pack: { size: 10, label: '5 lb bag' }, keeps: 30, cat: 'Produce' },
  cucumber:    { name: 'Mini cucumbers', ja: 'きゅうり', unit: 'ea', store: 'costco', fallback: 'lazy', pack: { size: 14, label: '3 lb bag' }, keeps: 10, cat: 'Produce' },
  scallion:    { name: 'Green onions', ja: 'ねぎ', unit: 'ea', store: 'lazy', pack: { size: 6, label: '1 bunch (≈6 stalks)' }, keeps: 7, cat: 'Produce' },
  spinach:     { name: 'Spinach', ja: 'ほうれん草', unit: 'g', store: 'lazy', pack: { size: 300, label: '1 bunch' }, keeps: 4, cat: 'Produce' },
  ginger:      { name: 'Fresh ginger', ja: '生姜', unit: 'g', store: 'lazy', pack: { size: 100, label: '1 knob' }, keeps: 21, cat: 'Produce' },
  chicken:     { name: 'Chicken thighs (boneless)', ja: '鶏もも肉', unit: 'g', store: 'lazy', pack: { size: 500, label: '≈1 lb pack' }, keeps: 2, cat: 'Meat & fish' },
  beef:        { name: 'Thin-sliced beef', ja: '牛薄切り肉', unit: 'g', store: 'nijiya', pack: { size: 450, label: '1 lb pack' }, keeps: 2, cat: 'Meat & fish' },
  fishraw:     { name: 'Sashimi-grade fish', ja: '刺身用の魚', unit: 'g', store: 'dock', fallback: 'nijiya', pack: { size: 50, label: 'by weight' }, keeps: 1, cat: 'Meat & fish' },
  fishfillet:  { name: 'Fish fillets for grilling', ja: '魚の切り身', unit: 'g', store: 'dock', fallback: 'lazy', pack: { size: 50, label: 'by weight' }, keeps: 1, cat: 'Meat & fish' }
};

/* role: soup | main | side | pickle | sauce | base
   method (五法): raw, simmered, grilled, steamed, fried, dressed (dressed counts as raw/boiled-and-dressed)
   colors (五色): white, black, red, yellow, green
   uses: other recipes it draws on — { r: id, x: fraction of that recipe's batch per this recipe's base servings }
   batch: true = make once ahead and keep (sauces, pickles); keeps = days it lasts. */
window.DAI_RECIPES = {
  dashi: {
    name: 'Dashi from a pack', ja: 'だし', role: 'base', method: 'simmered', colors: [], serves: 1, yieldNote: '400 ml per pack',
    ing: [], steps: [
      'Bring 400 ml of water per dashi pack to a gentle simmer.',
      'Add the pack and keep it barely bubbling. [4 min]',
      'Lift the pack out and press it lightly against the side of the pot. Don’t squeeze it hard or the dashi turns cloudy and bitter.',
      'Cool and refrigerate. It keeps about 3 days.'
    ], note: 'Every recipe here measures dashi in ml; the market list turns that into packs.'
  },
  rice: {
    name: 'Steamed rice', ja: 'ご飯', role: 'base', method: 'steamed', colors: ['white'], serves: 2,
    ing: [['rice', 150]], steps: [
      'Rinse the rice in a bowl of cold water, swirl, and pour off the cloudy water. Repeat 3–4 times until it runs mostly clear.',
      'Drain, add fresh water (about 200 ml for 150 g, or your cooker’s line), and soak. [30 min]',
      'Cook in the rice cooker, or covered on low heat. [15 min]',
      'Let it rest covered, then fluff from the bottom with a paddle. [10 min]'
    ], note: '150 g raw is one rice-cooker cup — about two bowls.'
  },
  nihaizu: {
    name: 'Two-flavor vinegar', ja: '二杯酢', role: 'sauce', method: 'raw', colors: [], serves: 4, batch: true, keeps: 7,
    ing: [['vinegar', 45], ['soy', 30], ['dashi', 15]], steps: [
      'Stir the rice vinegar, soy sauce and dashi together.',
      'Taste: a sharp, salty balance. Add a pinch of sugar if you like it softer.',
      'Keep in a jar in the fridge.'
    ], note: 'Makes about 90 ml — enough for two rounds of sunomono.'
  },
  goma: {
    name: 'Sesame dressing', ja: 'ごま衣', role: 'sauce', method: 'raw', colors: [], serves: 4, batch: true, keeps: 4,
    ing: [['sesame', 30], ['sugar', 10], ['soy', 15], ['dashi', 15]], steps: [
      'Toast the sesame seeds in a dry pan, shaking constantly, until fragrant and just starting to pop. [2 min]',
      'Grind in a suribachi (or mortar) until most seeds are broken and it smells nutty. Leave some texture.',
      'Grind in the sugar, then stir in the soy sauce and dashi to a thick, spoonable paste.'
    ], note: 'Enough to dress two batches of greens.'
  },
  tosa: {
    name: 'Tosa soy sauce', ja: '土佐醤油', role: 'sauce', method: 'simmered', colors: [], serves: 8, batch: true, keeps: 30,
    ing: [['soy', 120], ['mirin', 15], ['sake', 15], ['katsuobushi', 5], ['kombu', 3]], steps: [
      'Put the soy sauce, mirin, sake and kombu in a small pan and bring just to a simmer.',
      'Turn off the heat, add the bonito flakes, and let it steep as it cools. [10 min]',
      'Strain through a fine sieve or paper towel. Keep in the fridge.'
    ], note: 'A deeper, rounder dipping soy for sashimi.'
  },
  misoshiru: {
    name: 'Miso soup', ja: '味噌汁', role: 'soup', method: 'simmered', colors: ['white', 'green'], serves: 2,
    ing: [['dashi', 360], ['miso', 36], ['tofu', 0.25], ['wakame', 2], ['scallion', 0.5]], steps: [
      'Soak the wakame in water until soft, then drain. [5 min]',
      'Warm the dashi. Add the tofu, cut into small cubes, and heat through.',
      'Turn the heat to low. Dissolve the miso in a ladle of the dashi, then stir it back in.',
      'Add the wakame and heat just until steaming. Don’t boil after the miso goes in.',
      'Serve topped with sliced green onion.'
    ], note: ''
  },
  soba: {
    name: 'Cold soba with dipping sauce', ja: 'ざるそば', role: 'main', method: 'simmered', colors: ['black', 'green'], serves: 2, oneBowl: true,
    ing: [['soba', 200], ['dashi', 300], ['soy', 60], ['mirin', 60], ['katsuobushi', 5], ['scallion', 1], ['nori', 1], ['wasabi', 2]], steps: [
      'Make the dipping sauce: bring the dashi, soy and mirin to a simmer, add the bonito flakes, then strain and chill.',
      'Boil the soba in plenty of water, adding a splash of cold water if it foams up. [5 min]',
      'Drain and rinse under cold running water, rubbing gently to wash off the starch. Drain well.',
      'Serve on a bamboo tray with shredded nori. Add scallion and wasabi to the dipping sauce as you eat.'
    ], note: 'Check your package for cooking time.'
  },
  oyakodon: {
    name: 'Chicken and egg rice bowl', ja: '親子丼', role: 'main', method: 'simmered', colors: ['yellow', 'green', 'white'], serves: 2, oneBowl: true,
    ing: [['chicken', 250], ['onion', 0.5], ['eggs', 4], ['dashi', 160], ['soy', 40], ['mirin', 40], ['sugar', 10], ['scallion', 1]],
    uses: [{ r: 'rice', x: 1.5 }], steps: [
      'Cut the chicken into bite-size pieces and slice the onion thinly.',
      'Simmer the dashi, soy, mirin and sugar in a small pan (or an oyakodon pan, one serving at a time).',
      'Add the onion and chicken and simmer until the chicken is cooked through. [6 min]',
      'Beat the eggs lightly — leave streaks of white. Pour two-thirds in, cover, and cook until barely set.',
      'Pour in the rest of the egg, cook a few seconds more, and slide it over a bowl of hot rice. Scatter scallion.'
    ], note: ''
  },
  gyudon: {
    name: 'Beef rice bowl', ja: '牛丼', role: 'main', method: 'simmered', colors: ['red', 'white'], serves: 2, oneBowl: true,
    ing: [['beef', 250], ['onion', 1], ['dashi', 160], ['soy', 45], ['mirin', 45], ['sake', 30], ['sugar', 15], ['ginger', 10], ['benishoga', 10]],
    uses: [{ r: 'rice', x: 1.5 }], steps: [
      'Slice the onion into thin half-moons and grate or finely slice the ginger.',
      'Bring the dashi, soy, mirin, sake and sugar to a simmer. Add the onion and ginger and cook until soft. [5 min]',
      'Add the beef, separating the slices, and simmer just until cooked. Skim off any scum. [3 min]',
      'Spoon over hot rice with some of the sauce. Top with red pickled ginger.'
    ], note: ''
  },
  shioyaki: {
    name: 'Salt-grilled fish', ja: '塩焼き', role: 'main', method: 'grilled', colors: ['white', 'black'], serves: 2,
    ing: [['fishfillet', 300], ['salt', 4], ['daikon', 100], ['soy', 5]], steps: [
      'Pat the fish dry and salt both sides evenly. Let it sit to draw out moisture. [20 min]',
      'Pat dry again. Grill under a hot broiler, skin side toward the heat first, until the skin blisters and browns. [5 min]',
      'Turn once and finish the other side. [3 min]',
      'Serve with a mound of grated daikon and a drop of soy on the daikon.'
    ], note: 'Works with any firm fish in season — see Shun.'
  },
  sashimi: {
    name: 'Sashimi', ja: '刺身', role: 'main', method: 'raw', colors: ['red', 'white', 'green'], serves: 2,
    ing: [['fishraw', 200], ['daikon', 100], ['wasabi', 3]], uses: [{ r: 'tosa', x: 0.25 }], steps: [
      'Shred the daikon into fine threads and soak in ice water so it crisps. [10 min]',
      'Keep the fish cold. With a long sharp knife, slice against the grain in single pulling strokes, about 1 cm thick.',
      'Arrange on a bed of drained daikon with a dab of wasabi. Serve with tosa soy sauce.'
    ], note: 'Use fish sold for raw eating. Wild fish not sold that way should be frozen first: FDA guidance is −20 °C (−4 °F) for 7 days.'
  },
  curry: {
    name: 'Clean-out-the-fridge curry', ja: 'カレーライス', role: 'main', method: 'simmered', colors: ['yellow', 'red'], serves: 4, oneBowl: true, leftovers: true,
    ing: [['onion', 1], ['carrot', 1], ['potato', 2], ['chicken', 300], ['curry', 115], ['oil', 15]],
    uses: [{ r: 'rice', x: 3 }], steps: [
      'Cut the onion, carrot, potatoes and meat into bite-size pieces. Any leftover meat or vegetables from the week work here.',
      'Brown the meat and onion in oil. [5 min]',
      'Add the carrot, potatoes and about 700 ml water. Simmer, skimming, until the vegetables are tender. [15 min]',
      'Turn off the heat. Break in the curry blocks and stir until melted.',
      'Simmer on low, stirring, until thick and glossy. [5 min]'
    ], note: 'Half a box of roux serves four. Curry tastes better the next day.'
  },
  dashimaki: {
    name: 'Rolled dashi omelette', ja: 'だし巻き卵', role: 'side', method: 'grilled', colors: ['yellow', 'white'], serves: 2,
    ing: [['eggs', 4], ['dashi', 60], ['soy', 5], ['mirin', 10], ['sugar', 5], ['salt', 1], ['oil', 5], ['daikon', 50]], steps: [
      'Beat the eggs gently with the dashi, soy, mirin, sugar and salt. Don’t whip in air.',
      'Heat a rectangular pan on medium and wipe it with an oiled paper towel.',
      'Pour in a thin layer. When it’s just set but still wet on top, roll it toward you.',
      'Push the roll back, oil the pan again, pour in another layer (lift the roll so egg runs under), and roll again. Repeat until the egg is used up.',
      'Shape in a bamboo mat and let it rest. Slice and serve with grated daikon. [5 min]'
    ], note: ''
  },
  gomaae: {
    name: 'Spinach with sesame dressing', ja: 'ほうれん草の胡麻和え', role: 'side', method: 'dressed', colors: ['green'], serves: 2,
    ing: [['spinach', 200], ['salt', 2]], uses: [{ r: 'goma', x: 0.5 }], steps: [
      'Bring a pot of lightly salted water to a boil. Blanch the spinach, stems first, then the leaves. [1 min]',
      'Plunge into cold water, then squeeze out the water firmly.',
      'Cut into 4 cm lengths, squeeze again, and toss with the sesame dressing just before serving.'
    ], note: ''
  },
  ohitashi: {
    name: 'Soused spinach', ja: 'ほうれん草のおひたし', role: 'side', method: 'dressed', colors: ['green'], serves: 2,
    ing: [['spinach', 200], ['dashi', 60], ['soy', 10], ['mirin', 5], ['katsuobushi', 1]], steps: [
      'Mix the dashi, soy and mirin for the soaking liquid.',
      'Blanch the spinach in boiling salted water, then cool in cold water and squeeze dry. [1 min]',
      'Cut into 4 cm lengths and soak in the liquid. [15 min]',
      'Squeeze lightly, stack neatly, pour over a little liquid, and top with bonito flakes.'
    ], note: ''
  },
  sunomono: {
    name: 'Vinegared cucumber', ja: 'きゅうりの酢の物', role: 'side', method: 'raw', colors: ['green', 'black'], serves: 2,
    ing: [['cucumber', 2], ['salt', 2], ['wakame', 2], ['sesame', 2]], uses: [{ r: 'nihaizu', x: 0.5 }], steps: [
      'Soak the wakame until soft, then drain. [5 min]',
      'Slice the cucumbers paper-thin, sprinkle with salt, and let them soften. [10 min]',
      'Squeeze out the liquid firmly.',
      'Toss the cucumber and wakame with the two-flavor vinegar. Top with sesame.'
    ], note: ''
  },
  enokifoil: {
    name: 'Foil-baked enoki', ja: 'えのきのホイル焼き', role: 'side', method: 'steamed', colors: ['white', 'green'], serves: 2,
    ing: [['enoki', 200], ['butter', 10], ['soy', 10], ['sake', 10], ['scallion', 0.5]], steps: [
      'Trim the root end of the enoki and pull into small clusters.',
      'Lay on a sheet of foil, add the butter, soy and sake, and fold the foil into a sealed packet.',
      'Bake at 200 °C (400 °F) or cook in a covered pan until the enoki is tender. [12 min]',
      'Open at the table and scatter sliced green onion.'
    ], note: ''
  },
  hakusaini: {
    name: 'Napa cabbage simmered with fried tofu', ja: '白菜と油揚げの煮浸し', role: 'side', method: 'simmered', colors: ['white', 'yellow', 'green'], serves: 2,
    ing: [['napa', 300], ['aburaage', 1], ['dashi', 300], ['soy', 20], ['mirin', 20], ['sugar', 3]], steps: [
      'Pour boiling water over the fried tofu to rinse off excess oil, then cut into strips.',
      'Cut the napa into 4 cm pieces, stems and leaves separate. Parboil the stems briefly, then the leaves, and drain. [2 min]',
      'Simmer the dashi, soy, mirin and sugar. Add the tofu and napa and simmer gently. [8 min]',
      'Let it cool slightly in the broth so it soaks in flavor. Serve with a little of the broth.'
    ], note: ''
  },
  shiozuke: {
    name: 'Salt-pickled napa cabbage', ja: '白菜の塩漬け', role: 'pickle', method: 'raw', colors: ['white', 'green', 'red'], serves: 8, batch: true, keeps: 7, aheadDays: 1,
    ing: [['napa', 750], ['salt', 22], ['kombu', 3], ['chili', 1]], steps: [
      'Cut the napa into bite-size pieces and weigh it. Use about 3% of that weight in salt.',
      'In a zip bag or pickling container, layer the napa with the salt, a few strips of kombu and the chili, cut in rings.',
      'Press out the air (or weigh it down) and refrigerate overnight. [24 h]',
      'Squeeze lightly before serving. It gets more sour each day.'
    ], note: 'Make it a day before you need it.'
  }
};

/* San Diego seasonal catch. Months 1–12. Sources noted in the app. */
window.DAI_FISH = [
  { name: 'Yellowtail', ja: 'ぶり / はまち', months: [1,2,3,4,5,6,7,8,9,10,11,12], how: ['sashimi', 'shioyaki'], note: 'Caught year-round off San Diego.' },
  { name: 'Bluefin tuna', ja: '本まぐろ', months: [3,4,5,6,7,8,9,10], how: ['sashimi'], note: 'The prize of the local season.' },
  { name: 'Yellowfin tuna', ja: 'きはだまぐろ', months: [7,8,9,10], how: ['sashimi'], note: 'Freshest locally in August and September.' },
  { name: 'Albacore', ja: 'びんなが', months: [4,5,6,7,8,9,10,11], how: ['sashimi'], note: 'Mild and pale; lovely lightly seared.' },
  { name: 'White seabass', ja: 'シログチの仲間', months: [6,7,8,9,10,11,12,1,2,3], how: ['shioyaki', 'sashimi'], note: 'Commercial season runs June through March.' },
  { name: 'California halibut', ja: 'ヒラメの仲間', months: [1,2,3,4,5,6,7,8,9,10,11,12], how: ['sashimi', 'shioyaki'], note: 'Available fresh year-round. Slice sashimi thin.' },
  { name: 'Rockfish', ja: 'かさご / めばる', months: [1,2,3,4,5,6,7,8,9,10,11,12], how: ['shioyaki'], note: 'Year-round, though recreational groundfish rules close some winter months.' },
  { name: 'Sablefish (black cod)', ja: '銀だら', months: [1,2,3,4,5,6,7,8,9,10,11,12], how: ['shioyaki'], note: 'Rich and buttery; superb salt-grilled.' },
  { name: 'Pacific sardine', ja: 'いわし', months: [1,2,3,4,5,6,7,8,9,10,11,12], how: ['shioyaki'], note: 'Open year-round; landings come and go with the ocean.' },
  { name: 'Pacific bonito', ja: 'かつおの仲間', months: [5,6,7,8,9,10], how: ['sashimi'], note: 'Cousin of katsuo; good seared as tataki.' },
  { name: 'Red sea urchin', ja: 'うに', months: [1,2,3,4,5,6,7,8,9,10,11,12], how: ['raw'], note: 'Year-round, with lighter harvests April–October.' },
  { name: 'Spot prawn', ja: 'ぼたんえびの仲間', months: [2,3,4,5,6,7,8,9,10], how: ['sashimi'], note: 'Season runs February through October. Eat raw, fry the heads.' },
  { name: 'Spiny lobster', ja: '伊勢えびの仲間', months: [10,11,12,1,2,3], how: ['sashimi', 'misoshiru'], note: 'Season opens in early October and closes in mid-March. The shells make a rich miso soup.' },
  { name: 'Rock crab', ja: 'かに', months: [1,2,3,4,5,6,7,8,9,10,11,12], how: ['simmered'], note: 'Trapped year-round.' }
];

window.DAI_FISH_SOURCES = [
  ['San Diego Tourism Authority — Fishing seasons in San Diego', 'https://www.sandiego.org/article/fishing-seasons-in-san-diego'],
  ['California Sea Grant — San Diego seafood fact sheets', 'https://caseagrant.ucsd.edu/sites/default/files/Talley-fact-sheet%20booklet.pdf'],
  ['King’s Seafood — Spot prawn season', 'https://www.kingsseafood.com/post/spotprawns'],
  ['Seaport Village — Tuna Harbor Dockside Market', 'https://seaportvillage.com/tuna-harbor-dockside-market']
];
