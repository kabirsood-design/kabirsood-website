/* ============================================================
   AshKicker — Static Data
   Achievements, health milestones, levels, goal presets,
   Nandu dialogues
   ============================================================ */

const ACHIEVEMENTS = [
  // Time-based
  { id: 'first_20min',  name: 'First 20 Minutes', desc: "Your heart rate is already improving. That's science!", icon: '⏰', xp: 25,  category: 'time' },
  { id: 'first_hour',   name: 'Hour Hero',         desc: 'Survived the first hour. Nandu is watching. Proudly.', icon: '🕐', xp: 50,  category: 'time' },
  { id: 'first_8hr',   name: 'Eight Hour Fighter', desc: 'Carbon monoxide clearing out. Your blood is grateful.', icon: '🌙', xp: 75,  category: 'time' },
  { id: 'first_day',   name: 'Day One Warrior',    desc: 'A full day. Most people give up in hours. Not you.', icon: '🗡️', xp: 150, category: 'time' },
  { id: 'first_3day',  name: 'Three Day Thunder',  desc: 'Nicotine is officially out of your system. GONE.', icon: '⚡', xp: 250, category: 'time' },
  { id: 'first_week',  name: 'Iron Week',          desc: '7 days. Your lungs are throwing a party right now.', icon: '🛡️', xp: 500, category: 'time' },
  { id: 'first_2week', name: 'Fortnight Fighter',  desc: '2 weeks! Lung capacity up 30%. Feel that breath?', icon: '🌬️', xp: 750, category: 'time' },
  { id: 'first_month', name: 'Month Master',       desc: '30 days smoke-free. This is the stuff of legends.', icon: '👑', xp: 2000, category: 'time' },
  { id: 'first_3month',name: 'Quarterly Legend',   desc: '3 months. You have genuinely changed your life.', icon: '🏆', xp: 5000, category: 'time' },
  { id: 'first_year',  name: 'Year of Years',      desc: 'One full year. Heart disease risk HALVED. Unstoppable.', icon: '🌟', xp: 15000, category: 'time' },

  // Streak-based
  { id: 'streak_3',    name: 'On Fire',            desc: '3-day streak! Nandu is doing bhangra right now.', icon: '🔥', xp: 150, category: 'streak' },
  { id: 'streak_7',    name: 'Week on Fire',       desc: '7-day streak! You absolute machine!', icon: '🔥🔥', xp: 350, category: 'streak' },
  { id: 'streak_14',   name: 'Fortnight Flame',    desc: '14 days straight. The streak is becoming identity.', icon: '🔥🔥🔥', xp: 700, category: 'streak' },
  { id: 'streak_30',   name: 'Eternal Flame',      desc: '30-day streak. Nandu has tears in his eyes. Happy ones.', icon: '♾️', xp: 2000, category: 'streak' },

  // Money-based
  { id: 'money_100',   name: '₹100 Club',          desc: 'First ₹100 saved. That\'s a decent meal, friend.', icon: '💰', xp: 75,  category: 'money' },
  { id: 'money_500',   name: '₹500 Saver',         desc: '₹500! That\'s a nice date night. Or 5 kulfi sticks.', icon: '💵', xp: 200, category: 'money' },
  { id: 'money_1000',  name: 'Thousand Club',      desc: '₹1,000 saved. Your wallet is getting emotional.', icon: '🤑', xp: 400, category: 'money' },
  { id: 'money_5000',  name: 'Five K Gang',        desc: '₹5,000! That\'s a weekend trip right there.', icon: '💎', xp: 1000, category: 'money' },
  { id: 'money_10000', name: 'Ten Thousand Legend',desc: '₹10K saved. Nandu wants to frame this achievement.', icon: '👑', xp: 2500, category: 'money' },

  // Cigarette count
  { id: 'cigs_10',     name: 'First Ten',          desc: '10 cigarettes not smoked. Each one matters.', icon: '🚭', xp: 50,  category: 'cigarettes' },
  { id: 'cigs_50',     name: 'Fifty Fighter',      desc: '50 cigarettes avoided. That\'s 9 hours of your life back.', icon: '💪', xp: 150, category: 'cigarettes' },
  { id: 'cigs_100',    name: 'Centurion',          desc: '100 cigarettes not smoked. Absolute centurion energy.', icon: '💯', xp: 300, category: 'cigarettes' },
  { id: 'cigs_500',    name: 'Half K Club',        desc: '500 cigarettes! That\'s almost 4 full days of life gained.', icon: '🎯', xp: 750, category: 'cigarettes' },
  { id: 'cigs_1000',   name: 'Kilo Club',          desc: '1,000 cigarettes! You\'re literally a different person now.', icon: '🦁', xp: 2000, category: 'cigarettes' },

  // Craving-based
  { id: 'craving_1',   name: 'First Craving Crushed', desc: 'Felt the urge. Fought it. Won. This is how legends are born.', icon: '🥊', xp: 50,  category: 'cravings' },
  { id: 'craving_10',  name: 'Craving Crusher',    desc: 'Resisted 10 cravings. Your willpower is becoming legendary.', icon: '💪', xp: 200, category: 'cravings' },
  { id: 'craving_50',  name: 'Iron Will',          desc: '50 cravings defeated! You are a mental fortress.', icon: '🏰', xp: 500, category: 'cravings' },
  { id: 'craving_100', name: 'Craving Slayer',     desc: '100 cravings resisted. Nandu bows down to you.', icon: '⚔️', xp: 1000, category: 'cravings' },

  // Special / quirky
  { id: 'weekend',     name: 'Weekend Warrior',    desc: 'Survived a full weekend. Parties, chai breaks and all.', icon: '🥳', xp: 200, category: 'special' },
  { id: 'monday',      name: 'Survived Monday',    desc: 'Monday is peak stress. You made it without a cigarette.', icon: '😤', xp: 100, category: 'special' },
  { id: 'nandu_approved', name: 'Nandu Approved',  desc: 'Nandu has personally reviewed your progress. He\'s proud.', icon: '🧔', xp: 100, category: 'special' },
  { id: 'share',       name: 'Inspiration',        desc: 'Shared your achievement. You might have just helped someone.', icon: '📢', xp: 50,  category: 'special' },
  { id: 'night_owl',   name: 'Night Owl',          desc: 'Made it past midnight smoke-free. The hardest hours.', icon: '🦉', xp: 100, category: 'special' },
  { id: 'early_bird',  name: 'Early Bird',         desc: 'Smoke-free from the moment you woke up. Strong start!', icon: '🌅', xp: 75,  category: 'special' },
  { id: 'goal_set',    name: 'Dream Setter',       desc: 'Set your first goal. Dreams with deadlines become plans.', icon: '🎯', xp: 50,  category: 'special' },
  { id: 'goal_reached','name': 'Dream Achieved',   desc: 'You reached your goal!! This is the beginning, not the end.', icon: '🎊', xp: 5000, category: 'special' },

  // Health
  { id: 'health_20min','name': 'Heart Rate Drop',  desc: '20 minutes in, heart rate normalising. Science is real.', icon: '❤️', xp: 50,  category: 'health' },
  { id: 'health_8hr',  name: 'CO Cleanse',         desc: 'Carbon monoxide out. Oxygen in. Your lungs exhale relief.', icon: '😮‍💨', xp: 75,  category: 'health' },
  { id: 'health_48hr', name: 'Taste Awakening',    desc: 'Smell and taste nerves regrowing at 48 hours. Food will be amazing.', icon: '👃', xp: 150, category: 'health' },
  { id: 'health_week', name: 'Lung Expansion',     desc: 'Lung capacity up 30% this week. Breathe it in.', icon: '🫁', xp: 300, category: 'health' },
];

const HEALTH_MILESTONES = [
  { id: 'h20m',  minutes: 20,         title: 'Heart Rate Drops',       desc: 'Your heart rate and blood pressure begin to normalise',     icon: '❤️',   color: '#FF6B6B' },
  { id: 'h8h',   minutes: 480,        title: 'Carbon Monoxide Out',    desc: 'CO levels in blood drop to normal; oxygen levels rise',     icon: '😮‍💨', color: '#00F5A0' },
  { id: 'h24h',  minutes: 1440,       title: 'Heart Attack Risk ↓',    desc: 'Risk of heart attack begins to decrease significantly',     icon: '🫀',   color: '#FF6B6B' },
  { id: 'h48h',  minutes: 2880,       title: 'Taste & Smell Back',     desc: 'Nerve endings regrow — food will taste incredible again',   icon: '👃',   color: '#9B59B6' },
  { id: 'h72h',  minutes: 4320,       title: 'Breathing Easier',       desc: 'Bronchial tubes relax; breathing noticeably easier',        icon: '🌬️',  color: '#00F5A0' },
  { id: 'h2w',   minutes: 20160,      title: 'Circulation Improved',   desc: 'Circulation improves; lung function increases by up to 30%',icon: '🫁',   color: '#3498DB' },
  { id: 'h1m',   minutes: 43200,      title: 'Cilia Regrowing',        desc: 'Tiny lung hairs regrow, reducing mucus and infection risk', icon: '🌱',   color: '#00F5A0' },
  { id: 'h3m',   minutes: 129600,     title: 'Lung Power ↑',          desc: 'Lung capacity significantly improved, less coughing',       icon: '💪',   color: '#3498DB' },
  { id: 'h1y',   minutes: 525600,     title: 'Heart Disease Risk ½',   desc: 'Heart disease risk halved compared to a smoker',            icon: '❤️‍🔥', color: '#FF6B6B' },
  { id: 'h5y',   minutes: 2628000,    title: 'Stroke Risk = Normal',   desc: 'Stroke risk now same as a non-smoker',                      icon: '🧠',   color: '#9B59B6' },
  { id: 'h10y',  minutes: 5256000,    title: 'Lung Cancer Risk ½',     desc: 'Lung cancer risk halved compared to a smoker',              icon: '🛡️',  color: '#FFD700' },
  { id: 'h15y',  minutes: 7884000,    title: 'Heart Disease = Normal', desc: 'Heart disease risk same as someone who never smoked',       icon: '🏆',   color: '#FFD700' },
];

const LEVELS = [
  { level: 1,  name: 'New Quitter',    minXP: 0,     maxXP: 300 },
  { level: 2,  name: 'Determined',     minXP: 300,   maxXP: 700 },
  { level: 3,  name: 'Fighter',        minXP: 700,   maxXP: 1400 },
  { level: 4,  name: 'Warrior',        minXP: 1400,  maxXP: 2500 },
  { level: 5,  name: 'AshKicker',      minXP: 2500,  maxXP: 4500 },
  { level: 6,  name: 'Smoke Slayer',   minXP: 4500,  maxXP: 7500 },
  { level: 7,  name: 'Iron Will',      minXP: 7500,  maxXP: 12000 },
  { level: 8,  name: 'Legend',         minXP: 12000, maxXP: 20000 },
  { level: 9,  name: 'Immortal',       minXP: 20000, maxXP: 35000 },
  { level: 10, name: 'AshKicker Elite',minXP: 35000, maxXP: Infinity },
];

const GOAL_PRESETS = [
  { name: 'iPhone 16 Pro', amount: 134900, emoji: '📱' },
  { name: 'PS5',           amount: 54990,  emoji: '🎮' },
  { name: 'Goa Trip',      amount: 30000,  emoji: '🏖️' },
  { name: 'AirPods Pro',   amount: 24900,  emoji: '🎧' },
  { name: 'New Sneakers',  amount: 8000,   emoji: '👟' },
  { name: 'Dream Watch',   amount: 50000,  emoji: '⌚' },
  { name: 'MacBook Air',   amount: 99990,  emoji: '💻' },
  { name: 'Custom Goal',   amount: 0,      emoji: '🎯' },
];

const NANDU_DIALOGUES = {
  greet_morning: [
    "Good morning, champion! Nandu checked — you didn't smoke last night. PROUD. 💪",
    "Rise and shine, smoke-free superstar! Today's streak: intact. Let's GO!",
    "Aarey yaar, you're still going strong! Nandu is doing a very enthusiastic bhangra right now. 🕺",
    "Morning! Nandu made chai. Oh wait, you can smell it better now. You're welcome. ☕",
  ],
  greet_afternoon: [
    "Afternoon check-in! Still smoke-free? OF COURSE YOU ARE. You're that person now. 😤",
    "Look at you, cruising through the afternoon without a cigarette. THAT'S STYLE. 🕶️",
    "Nandu believes the afternoon is the hardest. And you're conquering it. Silently legendary. 👊",
  ],
  greet_evening: [
    "Evening! You made it through another day. Nandu is literally tearing up (happy tears). 😢",
    "Look how far you've come today. Nandu wants to throw a party. Small one. Just chai and samosas. 🥳",
    "Evening legends check-in: YOU. Still going. Nandu is not surprised. Well, maybe a little. 😌",
  ],
  craving: [
    "Ek cigarette? NAHI YAAR! You've come this far. Don't let a 5-minute craving erase days of work. 🚫",
    "That craving is just 5 minutes. Your goal is forever. Math karo. 🧮",
    "Breathe. In for 4. Hold for 7. Out for 8. Nandu will wait. Take your time. I brought snacks. 🫁",
    "Think about your goal! The money is literally accumulating RIGHT NOW. Don't smoke it away. 💰",
    "Nandu is physically holding your hand through this screen right now. You feel it? That's belief. ✋",
    "This craving WILL pass. They always do. You've beaten every single one so far. What's one more? 💪",
    "Text a friend. Drink water. Do 10 pushups. Eat a mango. Anything but that cigarette, bhai. 🥭",
  ],
  milestone: [
    "AREY WAAH! Nandu is temporarily unable to speak because of how PROUD he is. Take a moment. 🎉",
    "This. Is. MASSIVE. You should genuinely be proud of yourself right now. No, really. STOP and feel it.",
    "Dekha? DEKHA? Nandu believed in you from day one. And look at you proving everyone right. 🎊",
    "The old you would not believe the current you. That is character development of the highest order. ✨",
  ],
  slip_recovery: [
    "Hey. One cigarette doesn't erase everything. You're still here, which means you're still fighting. 💙",
    "Slips happen. The difference between quitters and smokers is what you do NEXT. Come back. 🤝",
    "Nandu never said it would be perfect. He said it would be worth it. Get back up. I'm here. 🫂",
  ],
  random: [
    "Fun fact: You've already made it further than 70% of people who try to quit. FACT. 📊",
    "Every cigarette not smoked = 11 minutes of life GAINED. Nandu did the math. You're winning TIME. ⏳",
    "You know what's trending? YOU. Living smoke-free. Nandu thinks you should post about it. 📱",
    "The body is incredible. Even now, it's healing. Silently. Relentlessly. Like you. 🧬",
  ],
};

// Minutes gained per cigarette not smoked (avg)
const LIFE_MINUTES_PER_CIGARETTE = 11;

// Default currency
const DEFAULT_CURRENCY = '₹';

// Pack details
const CIGARETTES_PER_PACK_DEFAULT = 20;
