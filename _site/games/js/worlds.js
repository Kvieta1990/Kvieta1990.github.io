/* The six worlds. Each one is a land outside and a maze inside, described as data:
   land.js and maze.js read the current world, W, and build whatever it says.

   Every land is an oval about 670 by 600 metres with the cave door at (0, 0), looking towards +z.
   fall: x of the waterfall    lakes: x, z, half width, half depth    rivers: the first one starts at the waterfall
   bridges: [river, z, half length]    places: named spots; mark is the landmark that stands there (landmarks.js) */
const WORLD_BASE = {
  fog: .0019, stars: 0, aurora: 0, deep: 0, sea: 0, amp: 7.5, hilly: 1, rim: 'peaks', wood: 0, dens: 1, grass: 1, blooms: 1,
  water: ['.12,.46,.44', '.012,.13,.22'], sky: null, islands: [], hills: [], lava: [], names: {}, words: [], birds: 1, far: 'pine', music: { base: 196, day: [0, 2, 4, 7, 9] },
  air: { n: 160, spread: [16, 4, 16], vel: [.25, 0, .1], size: .05, color: '#fff2c4', alpha: .5, day: 1 }, flies: '#ffe27a',
  ring: { cols: ['#54705e', '#8f8aa6', '#f4f5ff'], h: [120, 360], at: [40, 110, 165, 235] }
};
const WORLDS = {
  valley: {
    n: 'The Hidden Valley', land: 'the valley', Land: 'The valley', cave: 'The Warm Maze', my: 'My valley', woods: 'The pine woods', lake: 'Still Lake', fallN: 'the waterfall',
    say: 'Green meadows, tall pines and still water, over halls of warm stone.',
    pal: { gA: [116, 158, 74], gB: [172, 190, 92], gC: [206, 196, 112], gF: [102, 130, 70], dA: [178, 142, 104], dB: [206, 174, 132], shore: [214, 194, 150], wet: [120, 128, 104], bank: [150, 142, 126], rA: [158, 140, 142], rB: [214, 196, 182], rC: [112, 98, 104], moss: [118, 132, 84], top: [243, 244, 252], sn: [44, 64] },
    fall: 62,
    lakes: [[42, 112, 36, 27], [-165, 330, 54, 40], [178, 402, 34, 27]],
    rivers: [[[62, 11], [60.5, 22], [54, 35], [50.5, 50], [55, 64], [53, 78], [48, 92]], [[38, 134], [28, 165], [10, 198], [-6, 236], [-48, 282], [-120, 318]], [[70, 126], [108, 168], [138, 232], [160, 305], [174, 380]]],
    bridges: [[0, 50, 6], [1, 214, 7], [2, 205, 7.5]], dock: [5.6, 112],
    places: [
      { n: 'Cave door', x: 0, z: 6, r: 16, go: 0 }, { n: 'Waterfall', x: 59, z: 12, r: 20, to: [55, 11.2], say: 'Clean water' }, { n: 'Still Lake', x: 42, z: 112, r: 46, to: [6.4, 112], say: 'Fish, reeds and clay' },
      { n: 'Orchard', x: 84, z: 64, r: 22, to: [80, 66], say: 'Apples and honey' }, { n: 'Wheat field', x: -28, z: 52, r: 17, to: [-26, 52], say: 'Wheat and herbs' }, { n: 'Lookout', x: -56, z: 150, r: 20, say: 'All of the near valley at once' },
      { n: 'Old Watchtower', x: -205, z: 190, r: 22, mark: 'tower', say: 'A tower with a stair to the top' }, { n: 'Standing Stones', x: 84, z: 246, r: 24, mark: 'stones', say: 'Nobody remembers who set them here' }, { n: 'Broken Abbey', x: 212, z: 256, r: 26, mark: 'ruin', say: 'Columns, ivy and quiet' },
      { n: 'Grandmother Tree', x: -20, z: 392, r: 26, mark: 'greattree', say: 'The oldest tree in the valley' }, { n: 'Mirror Lake', x: -165, z: 330, r: 62, to: [-104, 350], say: 'A bigger, quieter lake' }, { n: 'Heron Pond', x: 178, z: 402, r: 42, to: [138, 408], say: 'Reeds and good fishing' },
      { n: 'Shepherds\' Camp', x: 60, z: 492, r: 24, mark: 'camp', say: 'Tents on a hill to the far south' }, { n: 'High Pasture', x: -206, z: 446, r: 30, say: 'A wide green hilltop, good for building' }, { n: 'Meadow', x: 12, z: 58, r: 34, go: 0 }
    ],
    hills: [[-56, 150, 30, 16], [-206, 446, 62, 24], [60, 500, 56, 12]],
    paths: [[[0, 1], [1, 10], [5, 22], [8, 36], [11, 50], [12, 66], [7, 84], [2, 100], [6, 112]], [[5, 22], [18, 26], [34, 24], [46, 17], [54.6, 11.4]], [[11, 49], [26, 50], [40, 49], [46, 50], [55, 50], [66, 53], [78, 60], [84, 66]], [[12, 66], [-6, 84], [-26, 104], [-38, 124], [-48, 140], [-56, 150]], [[8, 36], [-10, 42], [-24, 50]],
      [[2, 100], [-12, 128], [-18, 160], [-16, 192], [-14, 212], [-6, 214], [2, 214], [16, 216], [40, 232], [70, 244]], [[-16, 192], [-60, 206], [-120, 204], [-170, 196], [-194, 190]], [[40, 232], [34, 280], [12, 330], [-14, 366], [-20, 380]], [[84, 66], [112, 104], [140, 150], [158, 196], [186, 236], [204, 250]], [[158, 196], [138, 204], [127, 205], [112, 208], [98, 232]], [[204, 250], [232, 310], [226, 370], [208, 430], [150, 468], [84, 484], [60, 490]], [[-20, 380], [-60, 396], [-104, 384], [-140, 400], [-180, 430], [-200, 442]], [[-20, 392], [6, 430], [36, 466], [56, 486]]],
    orchard: ['apple', 75, 71], groves: { cherry: [[4, 92], [10, 130], [26, 141], [60, 142], [80, 122], [82, 104], [66, 84], [16, 88], [-110, 372], [-120, 290], [-214, 300], [140, 380], [216, 392], [196, 436]] },
    trees: ['pine', 'oak', 'birch', 'cherry', 'apple'], mix: (k, d, s) => d > 262 || s > .55 ? 'pine' : k > .16 ? 'birch' : k > -.2 ? 'oak' : 'pine',
    beasts: [['deer', 'deer', 10], ['rabbit', 'rabbit', 14], ['sheep', 'sheep', 8]],
    inn: { amb: [1, 1, 1] }
  },

  frost: {
    n: 'Frostpine Reach', land: 'the snowfield', Land: 'The snowfield', cave: 'The Blue Halls', my: 'My snowfield', woods: 'The snowy pines', lake: 'Little Mere', fallN: 'the icefall',
    say: 'Deep snow, steaming pools and northern lights, over halls of blue ice.',
    pal: { gA: [214, 226, 240], gB: [236, 243, 250], gC: [226, 234, 246], gF: [188, 206, 226], dA: [176, 176, 188], dB: [206, 206, 216], shore: [198, 214, 230], wet: [120, 148, 170], bank: [178, 192, 208], rA: [130, 142, 166], rB: [186, 200, 222], rC: [92, 104, 130], moss: [214, 226, 240], top: [246, 250, 255], sn: [26, 44] },
    deep: 5, fog: .0024, aurora: 1, amp: 9, grass: .16, blooms: .12, wood: .06, water: ['.20,.50,.62', '.02,.14,.28'], sky: { z: '#5f8fc4', h: '#dfe9f5', s: '#fff1e2', g: '#a9bbd6', a: .5 },
    ring: { cols: ['#9db4cf', '#b9c8de', '#f6f9ff'], h: [130, 380], at: [10, 60, 70, 130] }, music: { base: 220, day: [0, 2, 3, 7, 9] }, flies: '#a8e6ff',
    air: { n: 900, spread: [22, 9, 22], vel: [.5, -1.5, .25], size: .055, color: '#ffffff', alpha: .85 },
    fall: -60,
    lakes: [[-72, 112, 30, 24], [-6, 312, 72, 48], [156, 204, 15, 12], [180, 222, 11, 10]],
    rivers: [[[-60, 11], [-58, 24], [-62, 40], [-67, 58], [-64, 76], [-68, 94]], [[-68, 132], [-62, 168], [-46, 214], [-30, 270]]],
    bridges: [[0, 52, 6], [1, 190, 7]], dock: [-99, 112],
    places: [
      { n: 'Cave door', x: 0, z: 6, r: 16, go: 0 }, { n: 'Icefall', x: -60, z: 12, r: 20, to: [-53, 11.4], say: 'Cold, clean water' }, { n: 'Little Mere', x: -72, z: 112, r: 40, to: [-38, 112], say: 'Fish, reeds and clay' },
      { n: 'Winter Orchard', x: 74, z: 62, r: 22, to: [70, 64], say: 'Winter apples and honey' }, { n: 'Rye field', x: 26, z: 54, r: 17, say: 'Rye and herbs in the snow' }, { n: 'Lantern Camp', x: 104, z: 136, r: 22, mark: 'camp', say: 'Warm tents and hanging lights' },
      { n: 'Steaming Pools', x: 166, z: 212, r: 34, to: [142, 216], say: 'Hot water in the snow' }, { n: 'Ice Spires', x: -188, z: 206, r: 28, mark: 'spires', say: 'Tall crystals that hum in the wind' }, { n: 'Frozen Mere', x: -6, z: 312, r: 80, to: [-6, 258], say: 'The great cold lake' },
      { n: 'Snow Huts', x: -190, z: 372, r: 28, mark: 'igloos', say: 'Round houses, all empty, all yours' }, { n: 'Elder Pine', x: 92, z: 424, r: 26, mark: 'greattree', say: 'A tree as tall as a hill' }, { n: 'Beacon Tower', x: -76, z: 484, r: 22, mark: 'tower', say: 'A tower with a stair to the top' }, { n: 'Aurora Hill', x: 208, z: 342, r: 26, say: 'The best seat for the northern lights' }, { n: 'Snow meadow', x: 6, z: 76, r: 36, go: 0 }
    ],
    hills: [[208, 342, 56, 26], [-76, 484, 44, 10], [-120, 250, 60, 10]],
    paths: [[[0, 1], [0, 12], [-2, 30], [0, 52], [2, 76], [-6, 100], [-24, 112], [-38, 112]], [[0, 12], [-20, 18], [-40, 16], [-53, 11.4]], [[-2, 30], [12, 42], [26, 54], [48, 60], [70, 64]], [[70, 64], [88, 96], [104, 130]], [[104, 136], [122, 172], [138, 204], [142, 216], [168, 262], [196, 312], [206, 336]], [[-6, 100], [-14, 150], [-30, 186], [-44, 190], [-56, 190], [-72, 194], [-120, 206], [-172, 206]], [[-30, 186], [-14, 226], [-6, 256]], [[-172, 206], [-204, 262], [-206, 320], [-192, 360]], [[-190, 372], [-160, 424], [-116, 466], [-84, 482]], [[-76, 484], [-20, 470], [36, 440], [82, 426]], [[206, 336], [176, 384], [128, 416], [102, 424]]],
    orchard: ['apple', 65, 69], groves: {},
    trees: ['snowpine', 'spruce', 'frostbirch', 'apple'], mix: (k, d, s) => s > .55 ? 'snowpine' : k > .22 ? 'frostbirch' : k > -.12 ? 'snowpine' : 'spruce', tint: { apple: ['#8fb39a', '#f2f8ff'] },
    names: { apple: 'Winter apples', berry: 'Snowberries', wheat: 'Rye', mushroom: 'Frost mushrooms' }, words: [['the pine woods', 'the snowy pines'], ['Meadow', 'Winter'], ['meadow', 'winter wood'], ['Still Lake', 'Little Mere']],
    beasts: [['deer', 'reindeer', 11, ['#a5968c', '#f6f3ee', '#5d4d46']], ['rabbit', 'snow hare', 16, ['#f4f7fb', '#ffffff']], ['sheep', 'woolly sheep', 8, ['#fbfcff', '#5b5560']]],
    inn: {
      stone: { base: [186, 212, 242], mortar: [112, 146, 186], moss: [232, 242, 252] }, bright: 1.15, arch: ['#cfe4f8', '#a9c8e6'], beam: ['#7f6f78', '#6d5f6a'], lamp: '#ffd6a8', glass: [2.3, 1.75, 1.05], fog: '#33506e', hemi: ['#dcecff', '#5f7796', .42], amb: [.82, 1.05, 1.42], caps: [['#6fc8ff', '#e4f7ff', '#3f8fd0'], ['#c9b8ff', '#f3ecff', '#8a78d8']], vine: ['#cfe6f7', '#eef8ff'], extra: 'ice',
      rooms: { home: ['Hearth Hall', '#ffeedd'], garden: ['Snowdrop Court', '#e6f3f4'], spring: ['Steam Bath', '#cfeaf2'], crystal: ['Ice Grotto', '#c4dcff'], glow: ['Bluecap Hollow', '#c2dcf4'], star: ['Aurora Room', '#9fb6e4'], library: ['Winter Library', '#f2dcd0'], doors: ['Hall of Doors', '#dcd8f4'], cavern: ['The Frozen Deep', '#bcd6f4'], hall: ['The Long Ice Hall', '#d4e4f6'], quarry: ['Slate Quarry', '#c6cede'], farm: ['Lamplit Cellar', '#e8dcd0'] }
    }
  },

  dunes: {
    n: 'The Amber Dunes', land: 'the dunes', Land: 'The dunes', cave: 'The Sunken Palace', my: 'My oasis', woods: 'The dry woods', lake: 'Palm Oasis', fallN: 'the spring',
    say: 'Golden sand, palm shade and pyramids, over the halls of a buried palace.',
    pal: { gA: [222, 184, 118], gB: [240, 208, 146], gC: [232, 194, 124], gF: [150, 158, 84], dA: [206, 160, 100], dB: [228, 188, 130], shore: [150, 160, 92], wet: [122, 122, 84], bank: [160, 150, 92], rA: [188, 116, 78], rB: [232, 170, 116], rC: [150, 84, 62], moss: [206, 160, 104], top: [240, 206, 150], sn: [400, 430] },
    fog: .0016, amp: 5, hilly: .55, rim: 'mesa', dens: .34, wood: -.12, grass: .9, blooms: .25, dry: 1, water: ['.10,.55,.50', '.01,.22,.27'], sky: { z: '#3f8fd0', h: '#f7dcae', s: '#ffe6b8', g: '#c79a62', a: .45 }, far: null,
    ring: { cols: ['#d89a68', '#c98058', '#e8b888'], h: [60, 130], at: [40, 70, 80, 120], flat: 1 }, music: { base: 185, day: [0, 1, 4, 5, 7] }, flies: '#ffd98a',
    air: { n: 260, spread: [20, 5, 20], vel: [1.8, 0, .5], size: .035, color: '#ffe0a4', alpha: .5 },
    fall: 50,
    lakes: [[30, 122, 36, 25], [-156, 362, 40, 31], [212, 292, 24, 20]],
    rivers: [[[50, 11], [48.6, 24], [44, 40], [40, 56], [43, 74], [36, 100]]],
    bridges: [[0, 48, 6]], dock: [-7, 122],
    places: [
      { n: 'Cave door', x: 0, z: 6, r: 16, go: 0 }, { n: 'The Spring', x: 49, z: 12, r: 18, to: [43, 11.4], say: 'Clean water out of the rock' }, { n: 'Palm Oasis', x: 30, z: 122, r: 46, to: [-10, 122], say: 'Fish, reeds and clay' },
      { n: 'Date Grove', x: 88, z: 70, r: 22, to: [80, 70], say: 'Dates and honey' }, { n: 'Barley patch', x: -30, z: 50, r: 17, say: 'Barley and herbs' }, { n: 'Caravan Camp', x: -84, z: 118, r: 24, mark: 'camp', say: 'Bright tents and soft carpets' },
      { n: 'The Great Pyramid', x: -186, z: 214, r: 44, mark: 'pyramid', to: [-150, 190], say: 'You can climb it, step by step' }, { n: 'Stone Arch', x: 128, z: 206, r: 24, mark: 'bigarch', say: 'The wind made this' }, { n: 'Far Oasis', x: -156, z: 362, r: 50, to: [-110, 366], say: 'Another ring of palms' },
      { n: 'Sunken Columns', x: 52, z: 356, r: 28, mark: 'ruin', say: 'An old palace, half under the sand' }, { n: 'Red Mesa', x: 176, z: 440, r: 34, say: 'Flat as a table, with a long ramp up' }, { n: 'Obelisks', x: -44, z: 488, r: 24, mark: 'obelisks', say: 'Four needles of pink stone' }, { n: 'Blue Pool', x: 212, z: 292, r: 32, to: [184, 296], say: 'A small, very blue pool' }, { n: 'Sand garden', x: 4, z: 62, r: 34, go: 0 }
    ],
    hills: [[176, 440, 62, 30, .55, -2.761], [-60, 300, 50, 12], [90, 290, 46, 10]],
    paths: [[[0, 1], [0, 12], [2, 30], [0, 50], [-2, 74], [-6, 98], [-10, 122]], [[0, 12], [18, 20], [32, 16], [43, 11.4]], [[0, 48], [20, 48], [34, 48], [42, 48], [56, 54], [80, 70]], [[2, 30], [-14, 42], [-30, 50]], [[-2, 74], [-34, 98], [-70, 116]], [[-84, 118], [-116, 150], [-146, 186]], [[80, 70], [106, 120], [122, 170], [128, 200]], [[128, 206], [160, 250], [184, 288]], [[128, 206], [96, 270], [66, 330], [54, 348]], [[-150, 190], [-130, 250], [-112, 310], [-108, 360]], [[-108, 360], [-86, 420], [-54, 472]], [[52, 356], [80, 398], [100, 410], [136, 424], [156, 432]], [[52, 356], [20, 420], [-30, 474]]],
    orchard: ['apple', 80, 77], groves: { palm: 'lakes' },
    trees: ['palm', 'acacia', 'cactus', 'apple'], mix: (k, d, s) => k > .12 ? 'acacia' : 'cactus', as: { apple: 'datepalm' },
    names: { apple: 'Dates', berry: 'Prickly pears', wheat: 'Barley', mushroom: 'Desert truffles', potato: 'Sweet potatoes' }, words: [['Honey-baked apples', 'Honey-baked dates'], ['Mushroom', 'Truffle'], ['meadow', 'oasis'], ['Meadow', 'Oasis'], ['Still Lake', 'Palm Oasis'], ['valley', 'desert'], ['Valley', 'Desert'], ['Berry', 'Cactus pear']],
    beasts: [['deer', 'gazelle', 10, ['#d9a868', '#fff1d8', '#6b4a36']], ['rabbit', 'sand hare', 12, ['#dcbf92', '#fff6e6']], ['tortoise', 'tortoise', 9, ['#a8874e', '#c9a86a']]],
    inn: {
      stone: { base: [238, 202, 146], mortar: [172, 126, 82], moss: [222, 186, 128] }, bright: 1.05, arch: ['#e9bd7c', '#c98f58'], beam: ['#a86a44', '#8f5638'], lamp: '#ffbe6a', glass: [2.6, 1.55, .5], fog: '#6a4426', hemi: ['#ffe8c4', '#8a5c3c', .38], amb: [1.2, 1.02, .8], caps: [['#ffcf5c', '#fff2c0', '#d89a2c'], ['#ff9f7a', '#ffe0cc', '#d8683f']], vine: ['#8fa24c', '#c2c46a'], extra: 'sand',
      rooms: { home: ['Lantern Hall', '#fff0dc'], garden: ['Palace Garden', '#f4f0d4'], spring: ['The Bath House', '#d0ece4'], crystal: ['Topaz Vault', '#ffe4b0'], glow: ['Honeycap Hollow', '#ffe2b4'], star: ['Hall of Stars', '#a9a4d8'], library: ['Scroll Room', '#ffe0c0'], doors: ['Hall of Doors', '#ecd8e8'], cavern: ['The Buried Lake', '#f4d8a8'], hall: ['The Throne Hall', '#ffe6bc'], quarry: ['Sandstone Quarry', '#f4c890'], farm: ['Cool Cellar', '#e8dcb8'] }
    }
  },

  isles: {
    n: 'The Lantern Isles', land: 'the islands', Land: 'The islands', cave: 'The Tide Caves', my: 'My island', woods: 'The palm woods', lake: 'the sea', fallN: 'the waterfall',
    say: 'Warm sea, white beaches and a lighthouse, over caves of coral and shell.',
    pal: { gA: [92, 168, 88], gB: [142, 200, 96], gC: [186, 208, 108], gF: [70, 136, 80], dA: [214, 188, 142], dB: [238, 218, 176], shore: [246, 230, 190], wet: [196, 190, 150], bank: [206, 190, 150], rA: [128, 122, 128], rB: [186, 176, 168], rC: [88, 86, 98], moss: [104, 150, 80], top: [206, 214, 190], sn: [400, 430] },
    fog: .0014, sea: 1, amp: 6, hilly: .5, rim: 'sea', wood: .02, dens: .8, water: ['.10,.62,.60', '.005,.20,.34'], sky: { z: '#2f86d6', h: '#cdeef2', s: '#fff3d6', g: '#8fb0a0', a: .45 }, far: null,
    ring: { cols: ['#5fa088', '#7fa6ae', '#cfe0e0'], h: [-150, 300], at: [60, 120, 160, 220] }, music: { base: 208, day: [0, 2, 4, 7, 11] }, flies: '#ffd27a',
    air: { n: 90, spread: [18, 5, 18], vel: [.5, 0, .2], size: .05, color: '#ffffff', alpha: .35, day: 1 },
    fall: 62,
    islands: [[0, 40, 128, 100], [-176, 186, 66, 58], [158, 190, 74, 62], [14, 268, 50, 42], [-134, 372, 82, 62], [176, 392, 70, 58], [22, 478, 74, 52], [96, 300, 20, 18], [-60, 214, 22, 18], [-46, 330, 18, 16], [94, 420, 20, 18], [-240, 290, 26, 26], [250, 296, 24, 26]],
    lakes: [], rivers: [[[62, 11], [60, 24], [54, 40], [52, 56], [58, 76], [66, 96], [76, 122], [84, 146]]],
    bridges: [[0, 48, 6]], dock: [4, 141, 'z'],
    places: [
      { n: 'Cave door', x: 0, z: 6, r: 16, go: 0 }, { n: 'Waterfall', x: 59, z: 12, r: 20, to: [55, 11.2], say: 'The only fresh water on the island' }, { n: 'South Beach', x: 4, z: 132, r: 24, to: [4, 132], say: 'White sand, shells and good fishing' },
      { n: 'Mango Grove', x: 92, z: 62, r: 22, to: [84, 64], say: 'Mangoes and honey' }, { n: 'Grain terrace', x: -30, z: 50, r: 17, say: 'Rice and herbs' }, { n: 'Lighthouse Island', x: 158, z: 190, r: 62, mark: 'tower', say: 'Climb the light, see every island' },
      { n: 'Wreck Island', x: -176, z: 186, r: 56, mark: 'wreck', say: 'A ship that came to stay' }, { n: 'Coral Arch', x: 14, z: 268, r: 42, mark: 'bigarch', say: 'A door made by the sea' }, { n: 'Hut Island', x: -134, z: 372, r: 68, mark: 'huts', say: 'Houses on stilts, all empty' },
      { n: 'Lookout Island', x: 176, z: 392, r: 56, say: 'The highest green hill in the sea' }, { n: 'Turtle Island', x: 22, z: 478, r: 60, mark: 'stones', say: 'Old stones and slow tortoises' }, { n: 'Palm meadow', x: 6, z: 70, r: 34, go: 0 }
    ],
    hills: [[176, 396, 48, 24]],
    paths: [[[0, 1], [0, 12], [3, 30], [6, 50], [6, 72], [2, 100], [4, 130]], [[0, 12], [18, 20], [36, 20], [54.6, 11.4]], [[6, 48], [28, 48], [44, 48], [52, 48], [66, 54], [84, 64]], [[3, 30], [-14, 42], [-30, 50], [-60, 64], [-84, 86]], [[116, 176], [140, 184], [156, 190]], [[-140, 178], [-170, 186]], [[-100, 346], [-130, 370], [-160, 392]], [[140, 372], [162, 384], [174, 392]], [[0, 446], [20, 474]]],
    orchard: ['apple', 84, 72], groves: { palm: 'shore' },
    trees: ['palm', 'jungle', 'flame', 'apple'], mix: (k, d, s) => k > .2 ? 'flame' : k > -.24 ? 'jungle' : 'palm', tint: { apple: ['#4f9a4a', '#a8d868'] }, fruit: ['#f2a03c', '#f0c04a'],
    names: { apple: 'Mangoes', potato: 'Taro', wheat: 'Rice', berry: 'Sea grapes', wood: 'Wood' }, words: [['Honey-baked apples', 'Honey-baked mangoes'], ['Still Lake', 'the sea'], ['Lake chowder', 'Sea chowder'], ['Valley', 'Island'], ['valley', 'island'], ['Fire-baked potatoes', 'Fire-baked taro'], ['Hearth bread', 'Rice cakes'], ['the river', 'the river']],
    beasts: [['deer', 'island deer', 8, ['#c98a52', '#fff0d8', '#6a4a38'], 'land'], ['rabbit', 'rabbit', 10, ['#b89a80', '#fff6ea'], 'land'], ['tortoise', 'sea tortoise', 12, ['#5f8f6a', '#9fbf8a']]],
    inn: {
      stone: { base: [204, 222, 208], mortar: [132, 160, 152], moss: [104, 178, 154] }, bright: 1.05, arch: ['#f4e2cc', '#e4b8a4'], beam: ['#a98a6c', '#8f745c'], lamp: '#ffd08a', glass: [2.4, 1.6, .7], fog: '#24504e', hemi: ['#e4fff6', '#5c7e78', .42], amb: [.86, 1.2, 1.16], caps: [['#ff9fb8', '#ffe4ec', '#e0688c'], ['#5fe0d4', '#d0fff8', '#2fae9f']], vine: ['#4fa07a', '#8fce96'], extra: 'coral',
      rooms: { home: ['Driftwood Hall', '#fff2e0'], garden: ['Fern Court', '#e4f4da'], spring: ['Tide Pool', '#c6f0ea'], crystal: ['Pearl Grotto', '#f4dcec'], glow: ['Coral Hollow', '#ffd8d8'], star: ['Lantern Fish Room', '#96b4e0'], library: ['Captain\'s Library', '#f4dcc0'], doors: ['Hall of Doors', '#dcdcf4'], cavern: ['The Quiet Sea Cave', '#b4e4e0'], hall: ['The Whale Hall', '#d4eee6'], quarry: ['Shell Quarry', '#f0e0c8'], farm: ['Moss Cellar', '#d8e8c4'] }
    }
  },

  ember: {
    n: 'Ember Highlands', land: 'the highlands', Land: 'The highlands', cave: 'The Kiln Halls', my: 'My highland', woods: 'The red woods', lake: 'Copper Lake', fallN: 'the falls',
    say: 'Red maples, dark rock and a sleepy volcano, over halls that never grow cold.',
    pal: { gA: [176, 126, 62], gB: [214, 162, 78], gC: [222, 186, 96], gF: [148, 82, 50], dA: [110, 88, 82], dB: [142, 114, 100], shore: [128, 112, 108], wet: [84, 80, 82], bank: [112, 102, 100], rA: [84, 76, 84], rB: [128, 114, 116], rC: [54, 48, 58], moss: [130, 92, 58], top: [236, 228, 232], sn: [78, 104] },
    fog: .0021, amp: 9, hilly: 1.25, wood: .04, water: ['.16,.44,.40', '.03,.12,.17'], sky: { z: '#5a78b4', h: '#ffd0a4', s: '#ffd6a2', g: '#9a6a52', a: .5 },
    ring: { cols: ['#6a5650', '#5e5564', '#d8c8cc'], h: [120, 400], at: [40, 110, 230, 330] }, music: { base: 174.6, day: [0, 3, 5, 7, 10] }, flies: '#ffb45c',
    air: { n: 220, spread: [18, 6, 18], vel: [.3, .35, .1], size: .045, color: '#ffb36a', alpha: .75 },
    fall: 62,
    lakes: [[48, 122, 35, 27], [-184, 296, 46, 36], [128, 440, 34, 27]],
    rivers: [[[62, 11], [61, 24], [55, 38], [51, 52], [56, 68], [54, 84], [50, 102]], [[24, 140], [-4, 168], [-44, 200], [-88, 236], [-140, 276]]],
    bridges: [[0, 50, 6]], dock: [11.6, 122],
    lava: [[92, 300, 15], [-52, 312, 8], [-34, 326, 6], [168, 214, 8], [182, 226, 5]],
    places: [
      { n: 'Cave door', x: 0, z: 6, r: 16, go: 0 }, { n: 'Copper Falls', x: 59, z: 12, r: 20, to: [55, 11.2], say: 'Clean water' }, { n: 'Copper Lake', x: 48, z: 122, r: 44, to: [9, 122], say: 'Fish, reeds and clay' },
      { n: 'Cider Orchard', x: 88, z: 62, r: 22, to: [82, 64], say: 'Red apples and honey' }, { n: 'Golden field', x: -28, z: 52, r: 17, say: 'Wheat and herbs' }, { n: 'Great Maple', x: -96, z: 140, r: 26, mark: 'greattree', say: 'It is autumn here all year' },
      { n: 'Ember Pools', x: 174, z: 220, r: 26, to: [152, 214], say: 'Bright, warm and quite safe from here' }, { n: 'The Old Kiln', x: 92, z: 300, r: 76, to: [92, 280], say: 'A sleepy volcano. Walk up to the rim' }, { n: 'Kettle Lake', x: -184, z: 296, r: 54, to: [-134, 306], say: 'A deep, dark lake' },
      { n: 'Fallen Forge', x: -44, z: 420, r: 28, mark: 'ruin', say: 'Where the lamps were made, long ago' }, { n: 'Basalt Steps', x: -206, z: 420, r: 28, mark: 'basalt', say: 'Six-sided stones like stairs' }, { n: 'Signal Tower', x: 206, z: 360, r: 22, mark: 'tower', say: 'A tower with a stair to the top' }, { n: 'Smoky Camp', x: 34, z: 508, r: 22, mark: 'camp', say: 'Someone left the kettle out' }, { n: 'Amber meadow', x: 12, z: 60, r: 34, go: 0 }
    ],
    hills: [[-206, 430, 60, 16], [206, 360, 46, 14], [-60, 80, 40, 6]], cone: [92, 300, 74, 40, 17],
    paths: [[[0, 1], [1, 10], [5, 22], [8, 36], [10, 52], [8, 76], [2, 100], [9, 122]], [[5, 22], [18, 26], [34, 24], [54.6, 11.4]], [[10, 50], [28, 50], [42, 50], [51, 50], [64, 54], [82, 64]], [[8, 36], [-10, 42], [-26, 50]], [[8, 76], [-30, 96], [-66, 122], [-88, 136]], [[82, 64], [112, 110], [138, 164], [150, 206]], [[150, 212], [140, 236], [126, 254], [112, 268], [100, 281]], [[150, 212], [186, 262], [206, 316], [206, 350]], [[-96, 140], [-120, 190], [-128, 236], [-132, 300]], [[-132, 306], [-120, 360], [-80, 402], [-52, 416]], [[-120, 360], [-168, 392], [-198, 412]], [[-44, 420], [-10, 462], [28, 500]], [[206, 360], [190, 410], [150, 480], [90, 508], [44, 508]]],
    orchard: ['apple', 79, 70], groves: {},
    trees: ['darkpine', 'maple', 'goldbirch', 'apple'], mix: (k, d, s) => d > 270 || s > .6 ? 'darkpine' : k > .14 ? 'goldbirch' : k > -.26 ? 'maple' : 'darkpine', tint: { apple: ['#b0672c', '#f0b04c'] },
    names: { apple: 'Red apples', mushroom: 'Chestnut mushrooms', berry: 'Fireberries' }, words: [['Still Lake', 'Copper Lake'], ['meadow', 'hillside'], ['Meadow', 'Hillside'], ['Valley', 'Highland'], ['valley', 'hills']],
    beasts: [['deer', 'red deer', 11, ['#a85a34', '#f4dcc0', '#4a322c']], ['rabbit', 'russet hare', 14, ['#b07850', '#fff0e0']], ['sheep', 'dark sheep', 8, ['#6a5a58', '#3a3034']]],
    inn: {
      stone: { base: [162, 136, 130], mortar: [92, 66, 62], moss: [186, 98, 56] }, bright: 1.42, arch: ['#8f7a78', '#6a585c'], beam: ['#6a4438', '#563830'], lamp: '#ffa25c', glass: [2.8, 1.25, .35], fog: '#43201a', hemi: ['#ffd8bc', '#6a3c34', .36], amb: [1.4, .92, .74], caps: [['#ff8a4c', '#ffd8b0', '#d8542a'], ['#ffc05c', '#fff0c4', '#d88a2c']], vine: ['#b0543a', '#e09a4c'], extra: 'ember',
      rooms: { home: ['Ember Hall', '#ffe6d0'], garden: ['Maple Court', '#ffe6cc'], spring: ['Copper Bath', '#d8e0d4'], crystal: ['Garnet Grotto', '#ffc8cc'], glow: ['Sparkcap Hollow', '#ffd4b4'], star: ['Night Room', '#a49cd0'], library: ['Smith\'s Library', '#f4d0b8'], doors: ['Hall of Doors', '#d8c8dc'], cavern: ['The Glowing Deep', '#d8b0a4'], hall: ['The Great Forge', '#dcc4b8'], quarry: ['Basalt Quarry', '#b0a4ac'], farm: ['Warm Cellar', '#dcccb0'] }
    }
  },

  moon: {
    n: 'Moonpetal Wood', land: 'the wood', Land: 'The wood', cave: 'The Dreaming Roots', my: 'My moonlit wood', woods: 'The mushroom woods', lake: 'Moonwater', fallN: 'the silver fall',
    say: 'Giant mushrooms and glowing flowers in a dusk that never ends, over halls of roots and starlight.',
    pal: { gA: [84, 96, 142], gB: [118, 110, 172], gC: [150, 126, 190], gF: [62, 78, 116], dA: [132, 116, 156], dB: [166, 148, 186], shore: [170, 168, 206], wet: [92, 98, 140], bank: [120, 116, 156], rA: [104, 98, 138], rB: [152, 142, 184], rC: [70, 66, 104], moss: [86, 106, 140], top: [222, 216, 250], sn: [60, 84] },
    fog: .0023, stars: .5, dusk: 1, amp: 8, wood: .08, blooms: 1.3, glowBloom: 1, water: ['.20,.34,.62', '.04,.06,.24'], sky: { z: '#3a3a8c', h: '#d08fc8', s: '#ffc4dc', g: '#6a5a92', a: .62 }, far: 'pine', farTint: '#6a6aa8',
    ring: { cols: ['#4a4a7c', '#6a64a0', '#c8bcf0'], h: [90, 300], at: [40, 110, 170, 240] }, music: { base: 164.8, day: [0, 2, 3, 7, 10] }, flies: '#9affe0',
    air: { n: 340, spread: [20, 5, 20], vel: [.12, .1, .06], size: .07, color: '#c8b0ff', alpha: .8, tw: 1 },
    fall: -58,
    lakes: [[-34, 140, 42, 32], [170, 286, 34, 28], [-190, 372, 38, 30]],
    rivers: [[[-58, 11], [-57, 24], [-52, 40], [-48, 56], [-52, 76], [-46, 106]], [[4, 154], [44, 176], [90, 206], [136, 252]]],
    bridges: [[0, 50, 6]], dock: [-78, 140],
    places: [
      { n: 'Cave door', x: 0, z: 6, r: 16, go: 0 }, { n: 'Silver Fall', x: -58, z: 12, r: 20, to: [-51, 11.4], say: 'Clean water with the moon in it' }, { n: 'Moonwater', x: -34, z: 140, r: 50, to: [12, 134], say: 'Fish, reeds and clay' },
      { n: 'Plum Orchard', x: 82, z: 60, r: 22, to: [76, 62], say: 'Moon plums and honey' }, { n: 'Silver grain', x: 30, z: 54, r: 17, say: 'Silver grain and herbs' }, { n: 'Mushroom Ring', x: 104, z: 132, r: 24, mark: 'ring', say: 'Step inside and make a wish' },
      { n: 'Moon Gate', x: -148, z: 206, r: 24, mark: 'bigarch', say: 'A round door that leads to itself' }, { n: 'Crystal Garden', x: 30, z: 290, r: 28, mark: 'spires', say: 'They grew here all by themselves' }, { n: 'Star Pond', x: 170, z: 286, r: 42, to: [132, 296], say: 'There are always stars in it' },
      { n: 'Dreaming Tree', x: -70, z: 330, r: 28, mark: 'greattree', say: 'The tree that all the roots belong to' }, { n: 'Pixie Houses', x: 196, z: 414, r: 26, mark: 'huts', say: 'The doors are a little small' }, { n: 'Twin Pond', x: -190, z: 372, r: 46, to: [-146, 384], say: 'Quiet water in the west' }, { n: 'Listening Stones', x: -60, z: 484, r: 24, mark: 'stones', say: 'Older than the wood' }, { n: 'Star Terrace', x: 80, z: 470, r: 30, say: 'A high, open hill, good for building' }, { n: 'Glade', x: 8, z: 74, r: 34, go: 0 }
    ],
    hills: [[80, 474, 58, 22], [-148, 206, 44, 8], [-220, 260, 50, 14]],
    paths: [[[0, 1], [0, 12], [4, 30], [8, 50], [10, 80], [14, 108], [12, 134]], [[0, 12], [-20, 20], [-38, 18], [-51, 11.4]], [[4, 30], [18, 42], [30, 54], [52, 60], [76, 62]], [[76, 62], [94, 96], [104, 124]], [[12, 134], [18, 150], [30, 200], [32, 250], [30, 278]], [[4, 50], [-20, 50], [-40, 50], [-49, 50], [-60, 50], [-90, 80], [-110, 130], [-134, 180], [-146, 200]], [[104, 132], [130, 180], [134, 230], [128, 290]], [[30, 290], [-10, 318], [-54, 328]], [[-148, 206], [-140, 260], [-104, 306], [-80, 324]], [[-70, 330], [-110, 366], [-144, 384]], [[-70, 330], [-66, 400], [-60, 470]], [[30, 290], [56, 360], [74, 430], [80, 460]], [[80, 466], [136, 446], [186, 420]], [[132, 296], [150, 350], [184, 400]]],
    orchard: ['apple', 73, 68], groves: {},
    trees: ['bigcap', 'bluepine', 'violet', 'apple'], mix: (k, d, s) => s > .6 ? 'bluepine' : k > .1 ? 'violet' : k > -.16 ? 'bigcap' : 'bluepine', tint: { apple: ['#5a64b0', '#c4a4f0'] }, fruit: ['#b06ae0', '#7ae0e8'],
    names: { apple: 'Moon plums', wheat: 'Silver grain', berry: 'Starberries', mushroom: 'Dream mushrooms' }, words: [['Honey-baked apples', 'Honey-baked plums'], ['Still Lake', 'Moonwater'], ['meadow', 'glade'], ['Meadow', 'Glade'], ['Valley', 'Woodland'], ['valley', 'wood']],
    beasts: [['deer', 'moon deer', 11, ['#a8a4d8', '#f0ecff', '#6a64a4']], ['rabbit', 'dusk hare', 16, ['#b8a8dc', '#f8f2ff']], ['sheep', 'cloud sheep', 8, ['#e8e0ff', '#6a5c94']]],
    inn: {
      stone: { base: [180, 166, 214], mortar: [108, 94, 150], moss: [120, 158, 200] }, bright: 1.15, arch: ['#c4b0dc', '#9a88c0'], beam: ['#6a5478', '#584668'], lamp: '#ffc8e0', glass: [2.3, 1.4, 1.9], fog: '#33285a', hemi: ['#e8dcff', '#54487c', .42], amb: [1.05, .9, 1.42], caps: [['#5fe0ff', '#dcfaff', '#2f98d0'], ['#e08aff', '#fbe0ff', '#a048d0']], vine: ['#6a7cc0', '#a89cf0'], extra: 'root',
      rooms: { home: ['Lullaby Hall', '#ffeadc'], garden: ['Petal Court', '#ece4fa'], spring: ['Moon Bath', '#ccdcfa'], crystal: ['Amethyst Grotto', '#dcc4ff'], glow: ['Pixiecap Hollow', '#d0d0fa'], star: ['Star Room', '#a0a0ec'], library: ['Dream Library', '#f0d4e4'], doors: ['Hall of Doors', '#dcd0fa'], cavern: ['The Starlit Deep', '#c0b8f0'], hall: ['The Root Hall', '#dcd0f0'], quarry: ['Moonstone Quarry', '#ccc8e4'], farm: ['Glimmer Cellar', '#d8d0dc'] }
    }
  }
};
const WORLD_IDS = Object.keys(WORLDS);
for (const id of WORLD_IDS) { WORLDS[id] = { ...WORLD_BASE, ...WORLDS[id], id }; }

let W = WORLDS.valley;
const innOf = () => W.inn;
/* names of things change a little from world to world; the originals are kept so worlds can be swapped */
const nameBook = { res: {}, meals: {}, say: {}, verb: {}, rooms: {} };
function setWorld(id) {
  W = WORLDS[id] || WORLDS.valley;
  const sw = s => W.words.reduce((t, [a, b]) => t.replaceAll(a, b), s);
  for (const k in RES) { nameBook.res[k] ??= RES[k].n; RES[k].n = W.names[k] || nameBook.res[k]; }
  for (const k in PICK_VERB) { nameBook.verb[k] ??= PICK_VERB[k]; PICK_VERB[k] = W.names[k] && k !== 'wood' ? nameBook.verb[k].split(' ')[0] + ' ' + W.names[k].toLowerCase() : nameBook.verb[k]; }
  for (const k in MEALS) { nameBook.meals[k] ??= MEALS[k].n; nameBook.say[k] ??= MEALS[k].say; MEALS[k].n = sw(nameBook.meals[k]); MEALS[k].say = sw(nameBook.say[k]); }
  for (const k in ROOMS) { nameBook.rooms[k] ??= [ROOMS[k].n, ROOMS[k].tint]; const o = (W.inn.rooms || {})[k] || nameBook.rooms[k]; ROOMS[k].n = o[0]; ROOMS[k].tint = o[1]; }
  Object.assign(Snd, { base: W.music.base, day: W.music.day });
  return W;
}

/* a small painted postcard of each world, for the world picker */
function postcard(id, w = 320, h = 200) {
  const o = WORLDS[id], c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), r = rng(id.length * 91 + 7), n = makeNoise(id.charCodeAt(0) * 7), css = (a, k = 1) => `rgb(${a.map(v => clamp(v * k, 0, 255) | 0).join()})`;
  const sk = { valley: ['#4f9be0', '#d8ecf6'], frost: ['#20407c', '#9fd0ea'], dunes: ['#4f9ad6', '#fbe0b0'], isles: ['#2f8fdc', '#d4f4f4'], ember: ['#4a5a9c', '#ffb47c'], moon: ['#241f5c', '#c882c4'] }[id];
  let q = g.createLinearGradient(0, 0, 0, h * .7); q.addColorStop(0, sk[0]); q.addColorStop(1, sk[1]); g.fillStyle = q; g.fillRect(0, 0, w, h);
  const night = id === 'frost' || id === 'moon'; if (night) { g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { g.globalAlpha = r(); g.fillRect(r() * w, r() * h * .5, 1.6, 1.6); } g.globalAlpha = 1; }
  if (id === 'frost') for (let k = 0; k < 3; k++) { g.beginPath(); for (let x = 0; x <= w; x += 8) { const y = h * (.2 + k * .07) + n(x * .012 + k * 5, k) * 26; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.lineWidth = 15; g.strokeStyle = ['rgba(120,255,200,.28)', 'rgba(110,230,240,.24)', 'rgba(190,150,255,.24)'][k]; g.stroke(); }
  g.fillStyle = night ? '#f4f0ff' : '#fff6da'; g.beginPath(); g.arc(w * (id === 'ember' ? .74 : .8), h * .22, night ? 13 : 16, 0, TAU); g.fill();
  const ridge = (y, a, f, col, z) => { g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 4) { let v = id === 'dunes' && z < 2 ? Math.max(0, Math.round(n(x * f, z * 9) * 2.4)) / 2 : Math.abs(n(x * f, z * 9)); g.lineTo(x, y - v * a); } g.lineTo(w, h); g.fillStyle = col; g.fill(); };
  if (o.sea) { g.fillStyle = '#2aa3b4'; g.fillRect(0, h * .56, w, h); g.fillStyle = '#5fc8c4'; g.fillRect(0, h * .72, w, h); for (const [x, s] of [[.16, 1], [.62, 1.5], [.92, .8]]) { g.fillStyle = css(o.pal.gF); g.beginPath(); g.ellipse(x * w, h * .57, 34 * s, 17 * s, 0, Math.PI, 0); g.fill(); g.fillStyle = css(o.pal.shore); g.fillRect(x * w - 36 * s, h * .565, 72 * s, 3); } }
  else { ridge(h * .6, 105, .013, css(o.pal.rB, .92), 1); ridge(h * .64, 58, .02, css(o.pal.rA, .92), 2); }
  if (id === 'ember') { g.fillStyle = css(o.pal.rC); g.beginPath(); g.moveTo(w * .1, h * .68); g.lineTo(w * .25, h * .34); g.lineTo(w * .33, h * .34); g.lineTo(w * .5, h * .68); g.fill(); g.fillStyle = '#ff8a3c'; g.fillRect(w * .25, h * .335, w * .08, 4); }
  if (id === 'dunes') { g.fillStyle = '#e8b878'; g.beginPath(); g.moveTo(w * .12, h * .68); g.lineTo(w * .3, h * .36); g.lineTo(w * .48, h * .68); g.fill(); g.fillStyle = 'rgba(120,60,30,.25)'; g.beginPath(); g.moveTo(w * .3, h * .36); g.lineTo(w * .48, h * .68); g.lineTo(w * .34, h * .68); g.fill(); }
  ridge(h * .74, 16, .012, css(o.pal.gF), 3); ridge(h * .84, 18, .01, css(o.pal.gA), 4); ridge(h * .95, 14, .014, css(o.pal.gB), 5);
  for (let i = 0; i < 26; i++) { const t = i / 26, x = r() * w, y = h * lerp(.72, 1, t), s = lerp(11, 40, t * t + .1) * r.range(.8, 1.2); if (id === 'dunes' && i % 3 || o.sea && y < h * .8) continue;
    if (id === 'valley' || id === 'frost' || id === 'ember' && i % 2) { g.fillStyle = id === 'frost' ? ['#dfeaf6', '#7fa3bc'][i % 2] : id === 'ember' ? '#4a4238' : ['#3f7a55', '#5a944e'][i % 2]; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x, y - s * (1.25 - k * .1) + k * s * .16); g.lineTo(x + s * (.2 + k * .09), y - s * .62 + k * s * .24); g.lineTo(x - s * (.2 + k * .09), y - s * .62 + k * s * .24); g.fill(); } }
    else if (id === 'ember') { g.fillStyle = '#5a4038'; g.fillRect(x - 1.5, y - s * .5, 3, s * .5); g.fillStyle = ['#d8542c', '#f0902c', '#e8b03c'][i % 3]; g.beginPath(); g.arc(x, y - s * .72, s * .36, 0, TAU); g.fill(); }
    else if (id === 'moon') { g.fillStyle = '#d8ccf0'; g.fillRect(x - s * .05, y - s * .7, s * .1, s * .7); g.fillStyle = ['#7a5ad8', '#4fb8d8', '#d070c8'][i % 3]; g.beginPath(); g.ellipse(x, y - s * .66, s * .36, s * .32, 0, Math.PI, 0); g.fill(); }
    else { g.strokeStyle = '#8a6442'; g.lineWidth = Math.max(1.5, s * .07); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s * .05, y - s * .5, x + s * .16, y - s); g.stroke(); g.strokeStyle = '#4f9048'; g.lineWidth = Math.max(1.5, s * .08); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; g.beginPath(); g.moveTo(x + s * .16, y - s); g.quadraticCurveTo(x + s * .16 + Math.cos(a) * s * .3, y - s * 1.16, x + s * .16 + Math.cos(a) * s * .44, y - s * .86 + Math.sin(a) * s * .06); g.stroke(); } } }
  return c;
}
