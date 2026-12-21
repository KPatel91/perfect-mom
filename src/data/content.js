// Comedic satire data for PERFECT MOM™ (v2: Spatial Triage + Spoiler-Free Social Choices)

export const HOUSE_BREAKFAST_CHOICES = [
  {
    id: 'chia',
    emoji: '🌿',
    name: 'Sprouted Chia & Kale',
    timeSec: 5.2,
    eatCoaxNeeded: true, // Kids protest at table — requires an extra coax visit!
    momPoints: +70,
    sugar: -5,
    sanity: -8,
    sub: '5.2s cook + picky drama • +70 Pts',
    narrator: 'PLUS 70 MOM POINTS! Gwyneth is weeping—now go coax Leo into actually swallowing it.',
    ledgerLabel: 'Hand-cooked Sprouted Chia & Kale',
  },
  {
    id: 'toast',
    emoji: '🍞',
    name: 'Diagonal Crustless Toast',
    timeSec: 3.1,
    eatCoaxNeeded: false,
    momPoints: +15,
    sugar: +22,
    sanity: 0,
    sub: '3.1s cook • Safe middle ground',
    narrator: 'Beige diagonal triangles. Mild carbs, mild bounce, zero meltdown. (+15 Mom Pts)',
    ledgerLabel: 'Precision-cut Diagonal Beige Toast',
  },
  {
    id: 'sugar',
    emoji: '🦖',
    name: 'Dino-Blaster Sugar Crunch',
    timeSec: 0.9,
    eatCoaxNeeded: false,
    momPoints: -55,
    sugar: +65,
    sanity: +8,
    sub: '0.9s INSTANT! • -55 Pts • FERAL KIDS',
    narrator: 'NEON SUGAR CEREAL?! Minus 55 Mom Points! Huge time saver… brace for feral chaos!!',
    ledgerLabel: 'Poured neon Dino-Blaster Sugar Crunch™',
  },
];

export const HOUSE_LUNCH_CHOICES = [
  {
    id: 'bento',
    emoji: '🍱',
    name: 'Pinterest Rainbow Bento',
    timeSec: 5.0,
    momPoints: +60,
    sanity: -6,
    sub: '5.0s careful slicing • +60 Pts',
    narrator: 'Cucumber stars & organic hummus! +60 Mom Pts—now carry it to the Hallway bags!',
    ledgerLabel: 'Crafted Pinterest Rainbow Bento Box',
  },
  {
    id: 'cheese',
    emoji: '🧀',
    name: 'Loose Cheese String + Crackers',
    timeSec: 0.9,
    momPoints: -30,
    sanity: +6,
    sub: '0.9s INSTANT! • -30 Pts • Fast!',
    narrator: 'A loose cheese string & 4 crackers?! Minus 30 Mom Pts—but look at all that saved time!',
    ledgerLabel: 'Tossed loose cheese string & crackers in bag',
  },
];

export const TOBY_INTERRUPTIONS = [
  {
    line: '“Babe, where are my blue socks?”',
    helpRes: '“TOP DRAWER, LEFT!” Domestic omniscience: +20 Mom Pts, -8 Sanity.',
    ignoreRes: 'You muted Toby from across the house. +8 Sanity, -10 Mom Pts.',
  },
  {
    line: '“Wait—is today PE day or Forest School?”',
    helpRes: 'You recited the school calendar from memory. +20 Mom Pts, -8 Sanity.',
    ignoreRes: 'Strategic selective hearing deployed. +8 Sanity, -10 Mom Pts.',
  },
  {
    line: '“Have you seen my keys? I checked nowhere.”',
    helpRes: '“IN YOUR COAT POCKET.” +20 Mom Pts, -8 Sanity.',
    ignoreRes: 'Let Toby solve his own mystery! +8 Sanity, -10 Mom Pts.',
  },
];

// Spoiler-free School Gate encounters (NO stat hints on buttons!)
// Encounters with `when(state)` get prioritized when they match what you ACTUALLY did inside the house!

export const PTA_ENCOUNTERS = [
  {
    id: 'ipad-call-out',
    when: (s) => s.usedIpadPacifier,
    speaker: 'Brenda',
    role: 'PTA Wellness Sub-Committee',
    avatar: 'brenda',
    quote:
      '“Oh hi! Maya just loudly told everyone she watched Bluey on the iPad while you ran around screaming about shoes! We’re strictly screen-free—little Sebastian carves wooden flutes from driftwood. How are YOU managing?”',
    choices: [
      {
        text: '“Oh, that was an Australian developmental psychology documentary, Brenda.”',
        pts: +45,
        sanity: -8,
        outcome: 'Brenda blinks behind her £300 sunglasses, completely outmaneuvered by your confidence. (+45 Mom Pts)',
      },
      {
        text: '“That iPad saved four lives and a pair of shoelaces this morning. Zero regrets.”',
        pts: -20,
        sanity: +26,
        flag: 'stoodUpToBrenda',
        outcome: 'Three exhausted moms behind Brenda break into quiet applause like you just ended a tyranny! (-20 Mom Pts, +26 Sanity)',
      },
      {
        text: '“She’s hallucinating! We don’t even own Wi-Fi! Look, a squirrel!”',
        pts: +20,
        sanity: +4,
        outcome: 'Brenda actually turns around to look for the squirrel. You slip cleanly past the gate. (+20 Mom Pts)',
      },
    ],
  },
  {
    id: 'missing-shoe-call-out',
    when: (s) => !s.shoesDone,
    speaker: 'Brenda',
    role: 'PTA Chair • Wearing £180 Leggings',
    avatar: 'brenda',
    quote:
      '“Good morning! Oh… how brave! Is Maya wearing one trainer and one fluffy slipper as a Montessori ‘grounding’ statement? Wait—and is Leo’s coat on backwards?”',
    choices: [
      {
        text: '“Yes! It’s a Scandinavian child-led dressing philosophy. You wouldn’t know it.”',
        pts: +50,
        sanity: +4,
        outcome: 'Brenda immediately scribbles “Scandinavian slipper grounding” in her Notes app! Masterclass! (+50 Mom Pts)',
      },
      {
        text: '“Look, both children are clothed and breathing before 8:35. I’m taking the win.”',
        pts: -15,
        sanity: +25,
        flag: 'stoodUpToBrenda',
        outcome: 'A dad holding two mismatched wellies gives you a solemn salute of brotherhood. (-15 Mom Pts, +25 Sanity)',
      },
      {
        text: '“I’ll bring 40 hand-baked organic cupcakes tomorrow if we never mention the slipper.”',
        pts: +35,
        sanity: -22,
        outcome: 'Brenda smirks and accepts the hush-money cupcakes. Your evening just vanished. (+35 Mom Pts, -22 Sanity)',
      },
    ],
  },
  {
    id: 'bake-sale',
    speaker: 'Brenda',
    role: 'PTA Chair • Holding £7 Iced Matcha',
    avatar: 'brenda',
    quote:
      '“Love the ‘effortlessly chaotic’ hair bun today! Just checking—you ARE bringing 36 nut-free, gluten-free, refined-sugar-free cupcakes for tomorrow’s Bake Sale, right?”',
    choices: [
      {
        text: '“Already hand-milling the organic oat flour at home, Brenda.”',
        pts: +55,
        sanity: -22,
        outcome: 'Brenda narrows her eyes: “Impressive. Make sure they’re rustic.” You just lost tonight’s sleep. (+55 Mom Pts, -22 Sanity)',
      },
      {
        text: '“Wait till you taste my ‘homemade’ Whole Foods muffins transferred to a dusty Tupperware.”',
        pts: +20,
        sanity: +10,
        flag: 'fakeBaked',
        outcome: 'A sacred maternal tradition! Just remember to peel the barcode off the bottom. (+20 Mom Pts, +10 Sanity)',
      },
      {
        text: '“No, Brenda. I’m bringing shop-bought biscuits and protecting my nervous system.”',
        pts: -25,
        sanity: +28,
        flag: 'stoodUpToBrenda',
        outcome: 'Brenda clutches her iced matcha in shock while four nearby parents quietly nominate you for sainthood. (-25 Mom Pts, +28 Sanity)',
      },
    ],
  },
  {
    id: 'goodie-bags',
    speaker: 'Brenda',
    role: 'Birthday Party Arms-Race Leader',
    avatar: 'brenda',
    quote:
      '“For Maya’s birthday party, we’re doing artisanal bamboo toothbrushes and wildflower seed bombs in the party bags, right? Absolutely no plastic tat?”',
    choices: [
      {
        text: '“Obviously! Plus hand-woven macramé keyrings I’m staying up till 3 AM to knot.”',
        pts: +55,
        sanity: -20,
        outcome: 'You have just signed yourself up for midnight Etsy panic, but Brenda looks rattled. (+55 Mom Pts, -20 Sanity)',
      },
      {
        text: '“Wait—let’s co-host and YOU run the party-bag committee!”',
        pts: +40,
        sanity: +12,
        outcome: '4D CHESS!! Brenda’s eyes light up with micromanagement joy. You are completely free! (+40 Mom Pts, +12 Sanity)',
      },
      {
        text: '“A slice of cake wrapped in a napkin, like the 1990s.”',
        pts: -15,
        sanity: +24,
        flag: 'stoodUpToBrenda',
        outcome: 'Brenda gasps audibly while every other parent silently whispers “legend.” (-15 Mom Pts, +24 Sanity)',
      },
    ],
  },
];

export const TEACHER_ENCOUNTERS = [
  {
    id: 'cheese-lunch-call-out',
    when: (s) => s.lunchKind === 'cheese' || !s.bagsPacked,
    speaker: 'Ms. Clara',
    role: 'Year 2 Teacher • Lunchbox Monitor',
    avatar: 'teacher',
    quote:
      '“Quick gentle word! I peeked in Leo’s bag—there’s a loose cheese string, four crackers, and… an Uno Reverse card? We do try to encourage ‘rainbow eating’!”',
    choices: [
      {
        text: '“It’s a monochromatic beige sensory exploration, Ms. Clara. Very Montessori!”',
        pts: +50,
        sanity: +6,
        outcome: 'Ms. Clara murmurs “Ooh, beige minimalism!” and ticks a box on her clipboard! (+50 Mom Pts)',
      },
      {
        text: '“The Uno Reverse card legally means YOU have to feed him broccoli today.”',
        pts: -15,
        sanity: +24,
        outcome: 'Ms. Clara blinks, then laughs so hard she drops her lanyard. Worth every lost point! (-15 Mom Pts, +24 Sanity)',
      },
      {
        text: '“Look, he ate a single strawberry on Sunday—does that count toward the rainbow?”',
        pts: +15,
        sanity: +14,
        outcome: 'Ms. Clara sighs fondly and lets it slide. Peace in our time. (+15 Mom Pts, +14 Sanity)',
      },
    ],
  },
  {
    id: 'sugar-orbit-call-out',
    when: (s) => s.breakfastKind === 'sugar' || s.sugar >= 65,
    speaker: 'Ms. Clara',
    role: 'Forest-School Class Teacher',
    avatar: 'teacher',
    quote:
      '“Um, hello! Leo just sprinted four laps around the reading corner shouting ‘DINO POWER’ and tried to climb the bookcase. Did he have… a lively breakfast?”',
    choices: [
      {
        text: '“Oh! Just raw enthusiasm for phonics and a deeply oxygenated morning walk!”',
        pts: +40,
        sanity: -6,
        outcome: 'Leo sprints past with neon marshmallow dust on his chin, yet Ms. Clara politely accepts your spin. (+40 Mom Pts)',
      },
      {
        text: '“He ate neon sugar cereal at 7:46 AM and I am deeply sorry for the next 90 minutes.”',
        pts: +15,
        sanity: +20,
        outcome: 'Ms. Clara laughs: “Honestly, thank you for warning me—I’m putting the paint away now.” (+15 Mom Pts, +20 Sanity)',
      },
      {
        text: '“Daddy was in charge of breakfast! I strictly made organic chia!”',
        pts: +25,
        sanity: +6,
        outcome: 'Toby will never know why Ms. Clara hands him a leaflet on glycemic index next week. (+25 Mom Pts)',
      },
    ],
  },
  {
    id: 'grape-juice',
    speaker: 'Ms. Clara',
    role: 'Forest-School Class Teacher',
    avatar: 'teacher',
    quote:
      '“Quick word! During Circle Time, Leo proudly announced that Mommy drinks ‘spicy evening grape juice’ while hiding in the pantry. Everything okay at home?”',
    choices: [
      {
        text: '“Ah! That’s our fermented French probiotic wellness tonic!”',
        pts: +45,
        sanity: +4,
        outcome: 'Ms. Clara writes down “gut-health pioneers” on her clipboard! Flawless recovery! (+45 Mom Pts)',
      },
      {
        text: '“Wait till he tells you about my secret emergency chocolate drawer.”',
        pts: +15,
        sanity: +20,
        outcome: 'Ms. Clara grins: “Mine is hidden behind the frozen peas.” Instant lifelong ally! (+15 Mom Pts, +20 Sanity)',
      },
      {
        text: '“He must mean his father. I strictly consume lukewarm chamomile.”',
        pts: +30,
        sanity: +6,
        outcome: 'Toby takes a stray bullet from 5 miles away, and your halo gleams. (+30 Mom Pts)',
      },
    ],
  },
  {
    id: 'world-book-day',
    speaker: 'Ms. Clara',
    role: 'Head of Creative Parental Stress',
    avatar: 'teacher',
    quote:
      '“Don’t forget tomorrow is Sustainable World Book Day! Children must dress as an obscure Victorian botanist using ONLY recycled toilet rolls and zero glue!”',
    choices: [
      {
        text: '“Say no more—I’ll stay up till 2 AM with cardboard and tears.”',
        pts: +55,
        sanity: -22,
        outcome: 'Your living room will look like a recycling centre exploded, but the costume wins 2nd place! (+55 Mom Pts, -22 Sanity)',
      },
      {
        text: '“Leo is coming in pyjamas as ‘A Boy Who Loves Bedtime Stories’.”',
        pts: +30,
        sanity: +16,
        outcome: 'Technically literary! Completely unassailable! Five parents immediately copy you! (+30 Mom Pts, +16 Sanity)',
      },
      {
        text: '“I’m buying a £12 Spiderman suit and calling it ‘The Very Hungry Arachnid’.”',
        pts: -15,
        sanity: +22,
        outcome: 'Leo is ecstatic, Brenda is furious, and your evening is completely free! (-15 Mom Pts, +22 Sanity)',
      },
    ],
  },
];

export const WHATSAPP_STORMS = [
  {
    groupName: 'Year 2 Mums ✨💛 (47 unread)',
    messages: [
      { sender: 'Chloe (Barnaby’s Mom)', text: 'Has anyone seen Barnaby’s monogrammed cashmere cardigan? It was £85 xx' },
      { sender: 'Tamsin (Arabella’s Mom)', text: 'Quick poll—is anyone else’s 4-year-old already reading chapter books in Mandarin? No pressure just curious!! 🥰' },
      { sender: 'Brenda (PTA Chair)', text: '@everyone REMINDER: Sign up for the 6:30 AM Saturday compost rota by 8:40 AM or we assume you hate trees 🌍✨' },
    ],
    choices: [
      {
        text: 'Send “❤️❤️❤️ You’re all amazing!! Signed up!” (internal screaming)',
        pts: +40,
        sanity: -18,
        outcome: '14 heart reactions instantly! You now own a 6:30 AM Saturday compost shift. (+40 Mom Pts, -18 Sanity)',
      },
      {
        text: 'Drop one crisp, inscrutable “👍” and lock your phone',
        pts: +20,
        sanity: +12,
        outcome: 'Zero commitments made. Maximum plausible deniability. Masterclass. (+20 Mom Pts, +12 Sanity)',
      },
      {
        text: 'Tap “MUTE FOR 8 HOURS” and stare peacefully into the middle distance',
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
      { sender: 'Brenda (PTA Chair)', text: '8:30 every day since 1994, Pippa. Also please bring 3 organic lemons by noon for Potion Club 🍋' },
      { sender: 'Gemma (Twins’ Mom)', text: 'WAIT is today Crazy Hair Day or Non-Uniform Day?! PLEASE HELP' },
    ],
    choices: [
      {
        text: 'Send Gemma the exact school calendar PDF you somehow saved last September',
        pts: +50,
        sanity: -6,
        outcome: 'You are crowned Patron Saint of the Group Chat! Gemma offers to buy you wine! (+50 Mom Pts, -6 Sanity)',
      },
      {
        text: 'Reply “Wait… POTION CLUB?!” and watch the entire chat erupt into panic',
        pts: +10,
        sanity: +16,
        outcome: '38 confused parents pile in. Brenda loses control of the thread. Pure cinema! (+10 Mom Pts, +16 Sanity)',
      },
      {
        text: 'Archive chat. Pretend your phone fell into a duck pond.',
        pts: -10,
        sanity: +22,
        outcome: 'What you don’t read can’t make you source organic lemons at noon. (-10 Mom Pts, +22 Sanity)',
      },
    ],
  },
];

export const STICKER_DEFS = {
  early_bell: { emoji: '⏰', label: 'Beat the 8:30 Bell!' },
  sugar_goblin: { emoji: '🦖', label: 'Sugar Goblin Enabler' },
  chia_saint: { emoji: '🌿', label: 'Gwyneth-Approved Chef' },
  ipad_diplomat: { emoji: '📱', label: 'Emergency iPad Strategist' },
  cheese_rebel: { emoji: '🧀', label: 'Loose Cheese Rebel' },
  caffeine_queen: { emoji: '⚡', label: 'Caffeinated Speedrunner' },
  crisis_juggler: { emoji: '🔥', label: 'Overcooked Chaos Pro' },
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
    check: (s) => s.momPoints >= 340 && s.sanity >= 52 && s.kidsFed && s.bagsPacked && s.shoesDone,
    blurb:
      'Wait… you ACTUALLY did it?! Fed, shod, packed, beat the bell, AND your pulse is below 120?! Quick—screenshot this before someone finds a mouldy tangerine in the backpack.',
  },
  {
    id: 'gwyneth',
    emoji: '🌿',
    title: 'Gwyneth-Tier Illusionist',
    check: (s) => s.momPoints >= 260 && s.sanity < 52,
    blurb:
      'The school mums think your morning is a linen-scented magazine spread. Nobody needs to know you sprinted between boiling chia and untied shoelaces while quietly dissociating.',
  },
  {
    id: 'ipad_tactician',
    emoji: '📱',
    title: 'Ruthless Triage Strategist',
    check: (s) => s.usedIpadPacifier && s.sanity >= 55,
    blurb:
      'You understood the real secret of modern motherhood: sometimes you hand over the iPad, throw a cheese string in the bag, save your sanity, and get everyone to school smiling.',
  },
  {
    id: 'sugar_wizard',
    emoji: '🌪️',
    title: 'Feral Sugar Enabler',
    check: (s) => s.sugar >= 68,
    blurb:
      'Leo is currently orbiting the climbing frame at Mach 2 and kicked his own shoe off twice before 8:15 AM. Ms. Clara has already opened a draft email. At least breakfast took 0.9 seconds!',
  },
  {
    id: 'chaotic_good',
    emoji: '👑',
    title: 'Chaotic Good Legend',
    check: (s) => s.sanity >= 68,
    blurb:
      'You dropped the impossible Pinterest standards, protected your peace from Brenda, and got two tiny humans out the door alive and giggling. Honestly? The REAL winner.',
  },
  {
    id: 'espresso',
    emoji: '☕',
    title: 'Iced Coffee Survivalist',
    check: (s) => s.sanity < 45,
    blurb:
      'Powered entirely by lukewarm caffeine, dry shampoo, and sheer maternal willpower. You dragged two miniature hurricanes across the finish line.',
  },
  {
    id: 'relatable',
    emoji: '💛',
    title: 'Gloriously Real Mom',
    check: () => true,
    blurb:
      'Not Pinterest-perfect, not total anarchy—just hilarious, scrappy, loving triage. The bell rang, the kids are inside, and you officially earned a hot drink.',
  },
];

export function pickArchetype(s) {
  return ARCHETYPES.find((a) => a.check(s)) || ARCHETYPES[ARCHETYPES.length - 1];
}
