// Comedic satire data for PERFECT MOM™

export const BREAKFAST_OPTIONS = [
  {
    id: 'sugar',
    kind: 'sugar',
    name: 'Frosted Dino-Blaster Sugar Crunch™',
    desc: 'Neon marshmallows shaped like velociraptors. Kids inhale it in 12 seconds flat.',
    momPoints: -55,
    sugar: +62,
    sanity: +10,
    feedSpeed: 1.5,
    tags: [
      { text: '⚡ Fast Eat', cls: 'tag-good' },
      { text: '-55 Mom Pts', cls: 'tag-bad' },
      { text: '+62% Sugar!!', cls: 'tag-wild' },
    ],
    narrator: 'UH-OH! Processed sugar cereal?! Minus 55 Mom Points! Brace yourself for wall-bouncing.',
    ledgerLabel: 'Fed neon Dino-Blaster Sugar Crunch™',
  },
  {
    id: 'chia',
    kind: 'chia',
    name: 'Sprouted Chia, Flax & Kale Sludge',
    desc: 'Hand-soaked overnight in moonlight. Looks like wet cement; tastes like smugness.',
    momPoints: +65,
    sugar: -5,
    sanity: -12,
    feedSpeed: 0.72,
    tags: [
      { text: '+65 Mom Pts', cls: 'tag-good' },
      { text: '🧘 Calm Kids', cls: 'tag-good' },
      { text: '🐢 Picky Drama', cls: 'tag-warn' },
    ],
    narrator: 'PLUS 65 MOM POINTS! Gwyneth Paltrow just shed a single organic tear of pride.',
    ledgerLabel: 'Artisanal Sprouted Chia & Kale Bowl',
  },
  {
    id: 'toast',
    kind: 'toast',
    name: 'Beige Toast (Crusts Removed)',
    desc: 'The diplomatic peace treaty of motherhood. Must be cut into EXACT triangles.',
    momPoints: +10,
    sugar: +22,
    sanity: +2,
    feedSpeed: 1.05,
    tags: [
      { text: '+10 Mom Pts', cls: 'tag-good' },
      { text: 'Mild Sugar', cls: 'tag-warn' },
      { text: '🔺 Crust Risk', cls: 'tag-warn' },
    ],
    narrator: 'Refined white carbs? Only +10 Mom Points. Hope your triangle geometry is spotless.',
    ledgerLabel: 'Diplomatic Crustless Beige Toast',
  },
];

export const MILK_OPTIONS = [
  {
    id: 'oat',
    emoji: '🌾',
    name: 'Barista Oat',
    sub: '+20 Pts',
    momPoints: +20,
    sugar: +4,
    sanity: 0,
    narrator: 'Barista Oat Milk! +20 Mom Points for virtuous dairy avoidance.',
    ledgerLabel: 'Poured artisanal Barista Oat Milk',
  },
  {
    id: 'whole',
    emoji: '🥛',
    name: 'Whole Milk',
    sub: '+5 Pts',
    momPoints: +5,
    sugar: +8,
    sanity: +4,
    narrator: 'Classic cow milk. Solid, unpretentious, slightly judged by Brenda.',
    ledgerLabel: 'Classic full-fat milk pour',
  },
  {
    id: 'chocolate',
    emoji: '🍫',
    name: 'Choccy Milk',
    sub: '-25 Pts / Wild!',
    momPoints: -25,
    sugar: +25,
    sanity: +8,
    narrator: 'CHOCOLATE MILK AT 7:45 AM?! Minus 25 Mom Points! You live dangerously.',
    ledgerLabel: 'Authorized 7:45 AM Chocolate Milk',
  },
];

export const KITCHEN_CRAVINGS = [
  { id: 'spoon', emoji: '🥣', label: 'Feed Bite!', kidLine: 'AEROPLANE IT!' },
  { id: 'milk', emoji: '🥛', label: 'Pour Milk!', kidLine: 'MORE MILK!' },
  { id: 'crust', emoji: '✂️', label: 'Cut Crusts!', kidLine: 'NO CRUSTS!!' },
  { id: 'tablet', emoji: '📵', label: 'Hide iPad!', kidLine: 'WANT BLUEY!' },
];

export const HALLWAY_GOOD_ITEMS = [
  { id: 'bento', emoji: '🍱', label: 'Bento Box' },
  { id: 'bottle', emoji: '🧴', label: 'Water Bottle' },
  { id: 'book', emoji: '📚', label: 'Reading Book' },
  { id: 'pe', emoji: '👟', label: 'PE Kit' },
  { id: 'slip', emoji: '📝', label: 'Signed Slip' },
  { id: 'shoe', emoji: '🥾', label: 'Left Shoe' },
];

export const HALLWAY_DECOYS = [
  { id: 'banana', emoji: '🍌', label: 'Brown Banana', quip: 'Ew! That banana is from last Tuesday! -20 Mom Pts!' },
  { id: 'ipad', emoji: '📱', label: 'Secret iPad', quip: 'Wait—Leo smuggled the iPad! Screen-time audit! -25 Mom Pts!' },
  { id: 'snail', emoji: '🐌', label: 'Garden Snail', quip: 'You packed a live snail named Gary?! -20 Mom Pts!' },
  { id: 'glitter', emoji: '✨', label: 'Open Glitter', quip: 'OPEN GLITTER IN THE BAG?! That stays in the car forever! -25 Mom Pts!' },
  { id: 'pizza', emoji: '🍕', label: 'Cold Pizza', quip: 'Loose cold pizza in a canvas bag?! Minus 20 Mom Pts!' },
];

export const HYPER_ANTICS = [
  "I'M A ROCKET!! 🚀",
  'TOOK MY SHOE OFF!',
  'FOUND A SHARPIE! 🖍️',
  'LICKED THE DOG!! 🐶',
  'CLIMBING THE SOFA!',
  'PARKOUR!! ⚡',
  'HID MY COAT!!',
  'WHERE IS MY CAPE?!',
];

export const TOBY_QUESTIONS = [
  {
    line: '“Hey babe, have you seen my blue socks? I looked nowhere and couldn’t find them.”',
    ignoreRes: 'You muted Toby mentally. +10 Sanity! He eventually wore odd socks.',
    helpRes: '“TOP DRAWER, LEFT SIDE!” Domestic omniscience: +20 Mom Pts, -8 Sanity.',
  },
  {
    line: '“Quick one — where do we keep the kids’ lunchboxes? Wait, is today Thursday?”',
    ignoreRes: 'Strategic selective hearing deployed. +10 Sanity!',
    helpRes: 'You telepathically located the Tupperware. +20 Mom Pts, -8 Sanity.',
  },
];

export const ROAD_HAZARDS = [
  { emoji: '🚴', name: 'Lycra Peloton', hitQuip: 'Clipped a £9,000 carbon bike! Dirty looks from 6 dads!' },
  { emoji: '🚙', name: 'Diagonal SUV', hitQuip: 'Double-parked white Range Rover! Classic school-run apex predator!' },
  { emoji: '🦆', name: 'Organic Ducks', hitQuip: 'Emergency brake for artisanal free-range ducks!' },
  { emoji: '🕳️', name: 'Mega Pothole', hitQuip: 'BANG! Your lukewarm coffee just baptized the gearstick!' },
];

export const ROAD_GOODIES = [
  { emoji: '☕', name: 'Iced Latte', pts: +15, sanity: +12, quip: 'Drive-thru Iced Oat Latte snagged! Sanity restored!' },
  { emoji: '🟢', name: 'Green Wave', pts: +25, sanity: +4, quip: 'All green lights! Are you literally blessed?! +25 Mom Pts!' },
  { emoji: '🎧', name: 'Kids Audio', pts: +20, sanity: +8, quip: 'Story podcast worked! Backseat silence for 40 seconds!' },
];

export const BACKSEAT_CRISES = [
  {
    msg: 'Leo: “MAYA IS LOOKING OUT MY WINDOW!!”',
    optA: { label: '🍘 Toss Rice Cake', pts: +15, sanity: +4, sugar: -6, quip: 'Emergency rice cake neutralized the sibling feud!' },
    optB: { label: '🗣️ Gentle Parenting', pts: +30, sanity: -10, sugar: -2, quip: '“Let’s validate our window boundaries!” +30 Mom Pts, -10 Sanity.' },
  },
  {
    msg: 'Maya: “I FORGOT MY WOODEN RECORDER!!”',
    optA: { label: '😅 Wing It!', pts: -15, sanity: +10, sugar: 0, quip: 'You chose peace over a U-turn. Honest & brave.' },
    optB: { label: '💨 Blame Daddy', pts: +10, sanity: +6, sugar: 0, quip: '“Daddy was supposed to pack it!” Timeless strategy.' },
  },
  {
    msg: 'Both: “WE WANT BABY SHARK ON LOOP!!”',
    optA: { label: '🎵 Play It (Pain)', pts: +25, sanity: -14, sugar: +8, quip: 'Doo doo doo doo… Your soul left your body, but they stopped screaming.' },
    optB: { label: '📻 NPR / Radio 4', pts: +10, sanity: +6, sugar: -8, quip: 'They are baffled into quiet submission by macroeconomic commentary!' },
  },
];

// Rich pool of School Gate & Teacher & WhatsApp satirical encounters
export const PTA_ENCOUNTERS = [
  {
    id: 'bake-sale',
    speaker: 'Brenda',
    role: 'PTA Chair • Wearing £180 Leggings',
    avatar: 'brenda',
    quote:
      '“Oh hi! Love the ‘effortlessly chaotic’ hair bun! Just checking—you ARE bringing 36 nut-free, gluten-free, refined-sugar-free cupcakes for tomorrow’s Bake Sale, right?”',
    choices: [
      {
        text: '“Already hand-milling the organic oat flour, Brenda.”',
        vibe: 'Martyr Mode • High Pts / Low Sanity',
        pts: +55,
        sanity: -22,
        outcome: 'Brenda narrows her designer sunglasses. “Impressive. Make sure they’re rustic.” (+55 Mom Pts, -22 Sanity)',
      },
      {
        text: '“Bringing Whole Foods muffins in my own Tupperware & peeling off the barcode.”',
        vibe: 'Chaotic Genius • Balanced',
        pts: +20,
        sanity: +8,
        flag: 'fakeBaked',
        outcome: 'A sacred maternal tradition! Nobody suspects a thing except Brenda, who smells vanilla extract lies. (+20 Mom Pts, +8 Sanity)',
      },
      {
        text: '“No, Brenda. I’m bringing shop-bought biscuits and protecting my peace.”',
        vibe: 'Boundary Queen • Huge Sanity',
        pts: -30,
        sanity: +28,
        flag: 'stoodUpToBrenda',
        outcome: 'Three other moms behind Brenda quietly applaud like you just ended a dictatorship! (-30 Mom Pts, +28 Sanity)',
      },
    ],
  },
  {
    id: 'screen-time',
    speaker: 'Brenda',
    role: 'PTA Wellness Sub-Committee',
    avatar: 'brenda',
    quote:
      '“We’re completely screen-free this year! Little Sebastian carves his own wooden flutes out of reclaimed driftwood. How many minutes of screen time do yours get?”',
    choices: [
      {
        text: '“Oh, strictly zero! Leo is currently translating Virgil from Latin.”',
        vibe: 'Shameless Bluff • Big Pts',
        pts: +45,
        sanity: -10,
        outcome: 'Leo immediately yells “SKIBIDI TOILET!” right behind you, yet Brenda somehow buys it. (+45 Mom Pts)',
      },
      {
        text: '“Only educational documentaries… mostly about blue animated dogs.”',
        vibe: 'Diplomatic Spin • Balanced',
        pts: +25,
        sanity: +8,
        outcome: '“Ah yes, Australian family psychology studies!” Brenda nods thoughtfully. (+25 Mom Pts, +8 Sanity)',
      },
      {
        text: '“Enough to let me drink one hot coffee in silence, Brenda.”',
        vibe: 'Radical Honesty • Sanity Boost',
        pts: -20,
        sanity: +25,
        flag: 'stoodUpToBrenda',
        outcome: 'Brenda clutches her iced matcha in shock. Two nearby dads whisper “legend.” (-20 Mom Pts, +25 Sanity)',
      },
    ],
  },
  {
    id: 'goodie-bags',
    speaker: 'Brenda',
    role: 'Birthday Party Arms-Race Leader',
    avatar: 'brenda',
    quote:
      '“For Maya’s birthday party, we’re doing artisanal bamboo toothbrushes and wildflower seed bombs in the party bags, right? No plastic tat?”',
    choices: [
      {
        text: '“Obviously! Plus miniature hand-woven Macramé keyrings.”',
        vibe: 'Overachiever • High Pts / Low Sanity',
        pts: +55,
        sanity: -20,
        outcome: 'You have just signed yourself up for 4 hours of midnight Etsy panic. (+55 Mom Pts, -20 Sanity)',
      },
      {
        text: '“A slice of cake wrapped in a napkin, like the 1990s.”',
        vibe: 'Retro Hero • Sanity Boost',
        pts: -15,
        sanity: +24,
        flag: 'stoodUpToBrenda',
        outcome: 'Brenda gasps audibly, while every other parent silently nominates you for Prime Minister. (-15 Mom Pts, +24 Sanity)',
      },
      {
        text: '“Wait—let’s co-host and YOU handle the party bags!”',
        vibe: '4D Chess • Bold',
        pts: +35,
        sanity: +12,
        outcome: 'GENIUS! Brenda’s eyes light up with micromanagement joy. You are free! (+35 Mom Pts, +12 Sanity)',
      },
    ],
  },
];

export const TEACHER_ENCOUNTERS = [
  {
    id: 'grape-juice',
    speaker: 'Ms. Clara',
    role: 'Forest-School Class Teacher',
    avatar: 'teacher',
    quote:
      '“Quick word! During Circle Time, Leo proudly told the class that Mommy drinks ‘spicy evening grape juice’ while hiding in the pantry. Everything okay at home?”',
    choices: [
      {
        text: '“Ah! That’s… our fermented French probiotic wellness tonic!”',
        vibe: 'Elite Spin • High Pts',
        pts: +45,
        sanity: +2,
        outcome: 'Ms. Clara writes down “gut-health pioneers” on her clipboard! Flawless recovery! (+45 Mom Pts)',
      },
      {
        text: '“Wait till he tells you about my secret emergency chocolate drawer.”',
        vibe: 'Charming Honesty • Sanity Boost',
        pts: +15,
        sanity: +18,
        outcome: 'Ms. Clara bursts out laughing: “Mine is hidden behind the frozen peas.” Instant ally! (+15 Mom Pts, +18 Sanity)',
      },
      {
        text: '“He must mean his father. I strictly consume lukewarm chamomile.”',
        vibe: 'Throw Toby Under Bus',
        pts: +30,
        sanity: +6,
        outcome: 'Toby will never know why Ms. Clara gives him sympathetic looks at parents’ evening. (+30 Mom Pts)',
      },
    ],
  },
  {
    id: 'lunchbox-audit',
    speaker: 'Ms. Clara',
    role: 'Year 2 Teacher • Lunchbox Monitor',
    avatar: 'teacher',
    quote:
      '“Just a gentle reminder! Yesterday Maya’s bento box contained 4 dry crackers, a loose cheese string, and an Uno Reverse card. We encourage ‘rainbow eating’!”',
    choices: [
      {
        text: '“It was a monochromatic beige sensory exploration, Ms. Clara!”',
        vibe: 'Montessori Jargon • High Pts',
        pts: +50,
        sanity: +5,
        outcome: 'Ms. Clara whispers “Ooh, Montessori minimalism!” and gives you a gold star. (+50 Mom Pts)',
      },
      {
        text: '“Look, she ate a red strawberry on Sunday—does that count toward the rainbow?”',
        vibe: 'Negotiator • Balanced',
        pts: +10,
        sanity: +15,
        outcome: 'Ms. Clara sighs fondly and lets it slide. Peace in our time. (+10 Mom Pts, +15 Sanity)',
      },
      {
        text: '“The Uno Reverse card means YOU have to feed her vegetables today.”',
        vibe: 'Comedic Chaos • High Sanity',
        pts: -15,
        sanity: +24,
        outcome: 'Ms. Clara blinks, then laughs so hard she drops her lanyard. Worth every lost Mom Point! (-15 Mom Pts, +24 Sanity)',
      },
    ],
  },
  {
    id: 'world-book-day',
    speaker: 'Ms. Clara',
    role: 'Head of Creative Stress',
    avatar: 'teacher',
    quote:
      '“Don’t forget tomorrow is Sustainable World Book Day! Children must dress as an obscure Victorian botanist using ONLY recycled toilet rolls and zero glue!”',
    choices: [
      {
        text: '“Say no more! I’ll be awake till 2 AM with cardboard and tears.”',
        vibe: 'Full Sacrifice • Max Pts',
        pts: +55,
        sanity: -22,
        outcome: 'Your living room will look like an Amazon warehouse exploded, but the costume wins 2nd place. (+55 Mom Pts, -22 Sanity)',
      },
      {
        text: '“Leo is going in pyjamas as ‘A Boy Who Loves Bedtime Stories’.”',
        vibe: 'Loophole Genius • Balanced',
        pts: +25,
        sanity: +16,
        outcome: 'Technically literary! Unimpeachable! Five parents immediately copy you! (+25 Mom Pts, +16 Sanity)',
      },
      {
        text: '“I’m buying a £12 Spiderman suit and calling it ‘The Very Hungry Arachnid’.”',
        vibe: 'Chaos Pragmatist',
        pts: -20,
        sanity: +22,
        outcome: 'Leo is ecstatic; Brenda is furious; your evening is completely free! (-20 Mom Pts, +22 Sanity)',
      },
    ],
  },
];

export const WHATSAPP_STORMS = [
  {
    groupName: 'Year 2 Mums ✨💛 (47 unread)',
    messages: [
      { sender: 'Chloe (Barnaby’s Mom)', text: 'Quick check!! Has anyone seen Barnaby’s monogrammed cashmere cardigan? It was £85 xx' },
      { sender: 'Tamsin (Arabella’s Mom)', text: 'Just wondering if anyone else’s 4-year-old is already reading chapter books in Mandarin? Totally no pressure just curious!! 🥰' },
      { sender: 'Brenda (PTA Chair)', text: '@everyone REMINDER: Sign up for the 6:30 AM compost rota by 8:35 AM or we assume you hate the planet 🌍✨' },
    ],
    choices: [
      {
        text: 'Send “❤️❤️❤️ You’re all amazing!! Signed up!” (Internal screaming)',
        vibe: 'Group Chat Diplomat • +40 Pts / -15 Sanity',
        pts: +40,
        sanity: -15,
        outcome: '14 heart reactions instantly! You now own a Saturday compost shift. (+40 Mom Pts, -15 Sanity)',
      },
      {
        text: 'Drop a single passive-aggressive “👍” and close the app',
        vibe: 'Minimalist Legend • Balanced',
        pts: +15,
        sanity: +14,
        outcome: 'Zero commitments made. Maximum plausible deniability. Masterclass. (+15 Mom Pts, +14 Sanity)',
      },
      {
        text: 'Tap “MUTE FOR 8 HOURS” and breathe deeply',
        vibe: 'Self-Preservation • +24 Sanity',
        pts: -15,
        sanity: +24,
        outcome: 'Sweet, sacred digital silence washes over your soul. (-15 Mom Pts, +24 Sanity)',
      },
    ],
  },
  {
    groupName: 'St. Barnaby’s Parents 🌿📚 (82 unread)',
    messages: [
      { sender: 'Pippa (Rory’s Mom)', text: 'Does anyone know what time school starts today?? Asking from the car park in slippers 😅' },
      { sender: 'Brenda (PTA Chair)', text: 'Friendly reminder: School starts at 8:30 every day since 1994, Pippa. Also please bring 3 organic lemons by noon for Potion Club 🍋' },
      { sender: 'Gemma (Twins’ Mom)', text: 'Wait is today Crazy Hair Day or Non-Uniform Day?! PLEASE HELP' },
    ],
    choices: [
      {
        text: 'Answer Gemma calmly with the exact calendar PDF you somehow saved',
        vibe: 'WhatsApp Saint • +50 Pts',
        pts: +50,
        sanity: -8,
        outcome: 'You are crowned Patron Saint of the Group Chat! Gemma offers to buy you wine! (+50 Mom Pts, -8 Sanity)',
      },
      {
        text: 'Reply “Wait… POTION CLUB?!” and watch the chat erupt into chaos',
        vibe: 'Agent of Chaos • Fun & Honest',
        pts: +10,
        sanity: +15,
        outcome: '38 confused parents pile in. Brenda loses control of the thread. Glorious! (+10 Mom Pts, +15 Sanity)',
      },
      {
        text: 'Archive chat. Pretend your phone fell into a pond.',
        vibe: 'Ghost Mode • +22 Sanity',
        pts: -10,
        sanity: +22,
        outcome: 'What you don’t read can’t make you bake lemons at noon. (-10 Mom Pts, +22 Sanity)',
      },
    ],
  },
];

export const STICKER_DEFS = {
  sugar_goblin: { emoji: '🦖', label: 'Sugar Goblin Enabler' },
  chia_saint: { emoji: '🌿', label: 'Gwyneth-Approved Chef' },
  bag_ninja: { emoji: '🎒', label: 'Backpack Packing Ninja' },
  shoe_whisperer: { emoji: '👟', label: 'Wild Child Wrangler' },
  clean_driver: { emoji: '🚗', label: 'School-Run Drift Queen' },
  coffee_hero: { emoji: '☕', label: 'Caffeinated Survivor' },
  brenda_slayer: { emoji: '👑', label: 'Stood Up To Brenda' },
  fake_baker: { emoji: '🧁', label: 'Tupperware Decoy Pro' },
  insta_gold: { emoji: '📸', label: '#Blessed Gate Photo' },
  toby_muted: { emoji: '🙉', label: 'Ignored Sock Crisis' },
};

export const ARCHETYPES = [
  {
    id: 'mythical',
    emoji: '✨',
    title: 'The Mythical “Perfect Mom”',
    check: (s) => s.momPoints >= 340 && s.sanity >= 55,
    blurb:
      'Wait… did you actually pull it off?! Clean bento boxes, smiling photo, AND your pulse is below 120?! Quick—screenshot this before someone finds a mouldy tangerine in the backpack.',
  },
  {
    id: 'gwyneth',
    emoji: '🌿',
    title: 'Gwyneth-Tier Illusionist',
    check: (s) => s.momPoints >= 270 && s.sanity < 55,
    blurb:
      'The school mums think your life is a linen-scented magazine spread. Nobody needs to know you ate cold toast crusts over the sink and are quietly dissociating in the car.',
  },
  {
    id: 'chaotic_good',
    emoji: '👑',
    title: 'Chaotic Good Legend',
    check: (s) => s.sanity >= 68,
    blurb:
      'Kids wore slightly odd socks, you protected your peace from Brenda, and somehow everyone arrived alive and giggling. Honestly? The REAL winner of Western motherhood.',
  },
  {
    id: 'sugar_wizard',
    emoji: '🌪️',
    title: 'Feral Sugar Enabler',
    check: (s) => s.sugar >= 70,
    blurb:
      'Leo is currently orbiting the playground climbing frame at Mach 2. Ms. Clara has already opened a draft email. At least breakfast took twelve seconds!',
  },
  {
    id: 'espresso',
    emoji: '☕',
    title: 'Iced Coffee Survivalist',
    check: (s) => s.sanity < 45,
    blurb:
      'Powered entirely by lukewarm caffeine, dry shampoo, and pure maternal adrenaline. You dragged two tiny hurricanes across the finish line by sheer willpower.',
  },
  {
    id: 'relatable',
    emoji: '💛',
    title: 'Gloriously Real Mom',
    check: () => true,
    blurb:
      'Not Pinterest-perfect, not total anarchy—just hilarious, scrappy, loving chaos. The kids are at school, the bell rang, and you officially earned a hot drink.',
  },
];

export function pickArchetype(s) {
  return ARCHETYPES.find((a) => a.check(s)) || ARCHETYPES[ARCHETYPES.length - 1];
}
