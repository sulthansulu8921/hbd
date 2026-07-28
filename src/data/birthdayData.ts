export interface DailyMessage {
  day: number;
  title: string;
  subtitle: string;
  dateStr: string; // e.g., 'July 28, 2026'
  unlockDate: string; // 'YYYY-MM-DD'
  message: string;
  tip: string;
  tag: string;
}

export interface FriendshipTrait {
  id: string;
  title: string;
  icon: string;
  description: string;
  color: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export interface StickyNote {
  id: string;
  sender: string;
  text: string;
  color: string; // Tailwind bg color class
  rotation: string; // CSS rotation value
}

export interface MemoryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  imageUrl: string;
}

// 15 Days Countdown Messages (Day 14 down to Day 1, plus Birthday)
// Current reference date: July 28, 2026 -> Day 14
// Birthday: August 11, 2026 -> Birthday
export const DAILY_MESSAGES: DailyMessage[] = [
  {
    day: 14,
    title: "14 Days Left - The Countdown Begins Today",
    subtitle: "Celebrating your boundless energy and positivity.",
    dateStr: "July 28, 2026",
    unlockDate: "2026-07-28",
    message:
      "The countdown officially begins today, July 28th! Exactly 14 days left until your birthday. You have this incredible knack for brightening up any space you walk into. Your enthusiasm and genuine warmth make life so much more fun for everyone around you. Keep shining bright today!",
    tip: "Tip for today: Take 5 minutes to pause and listen to a song you love.",
    tag: "Energy",
  },
  {
    day: 13,
    title: "13 Days Left - A Safe Harbor",
    subtitle: "For the friend who always listens.",
    dateStr: "July 29, 2026",
    unlockDate: "2026-07-29",
    message:
      "Having a friend like you means never having to handle tough times alone. Thank you for always listening without judgment and offering your grounded, honest advice. You truly are a sister to me.",
    tip: "Don't forget to hydrate and take deep breaths!",
    tag: "Loyalty",
  },
  {
    day: 12,
    title: "12 Days Left - Laughing Till It Hurts",
    subtitle: "Celebrating your sense of humor.",
    dateStr: "July 30, 2026",
    unlockDate: "2026-07-30",
    message:
      "Some of my absolute favorite memories are the times we couldn't stop laughing over the sillies things. Your humor is infectious, and life is never dull when you are around. Never lose that joyful spirit!",
    tip: "Send a funny meme to someone who needs a laugh today.",
    tag: "Laughter",
  },
  {
    day: 11,
    title: "11 Days Left - Quiet Strength",
    subtitle: "Admiring how resilient you are.",
    dateStr: "July 31, 2026",
    unlockDate: "2026-07-31",
    message:
      "I constantly admire how gracefully you handle life's challenges. You possess a quiet inner strength and wisdom that inspires everyone around you. Be proud of how far you've come!",
    tip: "Reflect on one obstacle you conquered this past year.",
    tag: "Strength",
  },
  {
    day: 10,
    title: "10 Days Left - Single Digits Tomorrow!",
    subtitle: "Double digits end today.",
    dateStr: "August 1, 2026",
    unlockDate: "2026-08-01",
    message:
      "We are 10 days away from August 11! Today is a great reminder to celebrate the person you're becoming. You work hard, care deeply, and bring out the best in people. Have a wonderful start to August!",
    tip: "Write down 3 things you're grateful for today.",
    tag: "Growth",
  },
  {
    day: 9,
    title: "9 Days Left - Pursuing Your Dreams",
    subtitle: "Here's to your ambition and vision.",
    dateStr: "August 2, 2026",
    unlockDate: "2026-08-02",
    message:
      "Your dedication to your goals is so inspiring. You dream big and put in the real work to make things happen. Never doubt your potential—you are capable of achieving everything you set your mind to.",
    tip: "Do one small action today that brings you closer to a goal.",
    tag: "Ambition",
  },
  {
    day: 8,
    title: "8 Days Left - The Gift of Kindness",
    subtitle: "A heart of gold.",
    dateStr: "August 3, 2026",
    unlockDate: "2026-08-03",
    message:
      "Your empathy and kindness are rare gifts. The thoughtful little things you do never go unnoticed. Thank you for showing up with genuine care for the people in your life.",
    tip: "Do a small act of kindness for yourself today.",
    tag: "Kindness",
  },
  {
    day: 7,
    title: "7 Days Left - One Week Away!",
    subtitle: "The final countdown week begins.",
    dateStr: "August 4, 2026",
    unlockDate: "2026-08-04",
    message:
      "Exactly one week until your big day! Time flies when we're counting down to celebrating someone as amazing as you. Get ready for a week filled with appreciation!",
    tip: "Plan a small treat for yourself this coming weekend.",
    tag: "Excitement",
  },
  {
    day: 6,
    title: "6 Days Left - Unfiltered Authenticity",
    subtitle: "Always true to who you are.",
    dateStr: "August 5, 2026",
    unlockDate: "2026-08-05",
    message:
      "One of the things I respect most about you is how authentic you are. You stay true to your values, speak your mind gently, and never feel the need to pretend. That honesty is gold.",
    tip: "Wear your favorite outfit today just because!",
    tag: "Authenticity",
  },
  {
    day: 5,
    title: "5 Days Left - Life of the Party",
    subtitle: "Bringing joy everywhere.",
    dateStr: "August 6, 2026",
    unlockDate: "2026-08-06",
    message:
      "Only 5 days left! Whether it's a spontaneous trip, a coffee run, or just chatting for hours, every interaction with you leaves people feeling happier. Thank you for being such a bright spot in my life.",
    tip: "Take a photo of something pretty today.",
    tag: "Joy",
  },
  {
    day: 4,
    title: "4 Days Left - Wisdom & Advice",
    subtitle: "The perspective you bring.",
    dateStr: "August 7, 2026",
    unlockDate: "2026-08-07",
    message:
      "You have a natural ability to give the exact right perspective when things get confusing. Your clarity and common sense have helped me so many times. I'm incredibly lucky to call you my best friend.",
    tip: "Give yourself grace today—you're doing great.",
    tag: "Wisdom",
  },
  {
    day: 3,
    title: "3 Days Left - Almost There!",
    subtitle: "The anticipation builds.",
    dateStr: "August 8, 2026",
    unlockDate: "2026-08-08",
    message:
      "3 days to go! The excitement is real. I hope you're feeling loved and looking forward to all the good things coming your way in this new chapter.",
    tip: "Get a good night's rest tonight!",
    tag: "Countdown",
  },
  {
    day: 2,
    title: "2 Days Left - A Sisterly Bond",
    subtitle: "More than just a friend—my favorite person.",
    dateStr: "August 9, 2026",
    unlockDate: "2026-08-09",
    message:
      "They say family isn't always defined by blood, but by who stays by your side through thick and thin. You are truly family to me—a sister I get to choose. Thank you for being my constant.",
    tip: "Spend a few minutes relaxing with your favorite tea or drink.",
    tag: "Family",
  },
  {
    day: 1,
    title: "1 Day Left - Tomorrow is the Day!",
    subtitle: "Birthday Eve excitement!",
    dateStr: "August 10, 2026",
    unlockDate: "2026-08-10",
    message:
      "It's Birthday Eve! Tomorrow we celebrate YOU! Get ready for balloons, music, memories, and celebration. Sleep well tonight, because tomorrow is all about your happiness!",
    tip: "Charge your devices and get ready to celebrate tomorrow!",
    tag: "BirthdayEve",
  },
  {
    day: 0,
    title: "🎉 HAPPY BIRTHDAY! 🎉",
    subtitle: "Today is all about celebrating YOU!",
    dateStr: "August 11, 2026",
    unlockDate: "2026-08-11",
    message:
      "HAPPY BIRTHDAY TO MY FAVORITE PERSON AND SISTER! Today marks another beautiful trip around the sun. May this new year bring you limitless happiness, robust health, breakthroughs in your career, and all the peace your heart deserves. Thank you for existing and making the world better simply by being in it!",
    tip: "Make a big birthday wish before blowing out your candles!",
    tag: "Celebration",
  },
];

// 20 Original Platonic Friendship Quotes
export const FRIENDSHIP_QUOTES: string[] = [
  "A true friend is a sister chosen by the heart, walking alongside you through every chapter of life.",
  "Friendship isn't about being inseparable; it's about being separated and knowing nothing will change.",
  "In the book of life, best friends are the chapters written in golden ink.",
  "A real friend sees the first tear, catches the second, and stops the third.",
  "The best gift in life is having someone who understands your past, believes in your future, and accepts you just as you are.",
  "Good friends are like stars—you don't always see them, but you know they're always watching out for you.",
  "Side by side or miles apart, real friends are always connected at the heart.",
  "A best friend is someone who makes you laugh a little louder, smile a little brighter, and live a little better.",
  "There is nothing on this earth more prized than true, unwavering friendship.",
  "The most beautiful discovery true friends make is that they can grow separately without growing apart.",
  "A sisterly bond is forged not by blood, but by shared laughter, mutual trust, and endless support.",
  "Life was meant for good friends and great adventures.",
  "In a world of constant change, a loyal friend is a timeless anchor.",
  "Thank you for being the person who knows my flaws yet highlights my strength.",
  "True friendship is when two souls can sit in comfortable silence and know everything is alright.",
  "A good conversation with a great friend is the best therapy in the world.",
  "Distance means so little when a friendship means so much.",
  "You don't need a hundred friends when you have one who stands with you through everything.",
  "Celebrations are sweeter, burdens are lighter, and life is richer because of our friendship.",
  "Here's to a friendship that feels like family, filled with respect, gratitude, and endless smiles.",
];

// Friendship Traits ("Things That Make You Amazing")
export const FRIENDSHIP_TRAITS: FriendshipTrait[] = [
  {
    id: "smile",
    title: "Your Smile",
    icon: "FaRegSmileWink",
    description: "Your genuine smile lights up any room instantly and makes everyone feel at ease.",
    color: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30",
  },
  {
    id: "kindness",
    title: "Your Kindness",
    icon: "FaHeart",
    description: "You treat people with gentle respect and thoughtful empathy every single day.",
    color: "from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30",
  },
  {
    id: "positivity",
    title: "Your Positivity",
    icon: "FaSun",
    description: "Even on cloudy days, your optimistic outlook finds the silver lining in every situation.",
    color: "from-amber-500/20 to-yellow-500/20 text-amber-400 border-amber-500/30",
  },
  {
    id: "strength",
    title: "Your Strength",
    icon: "FaShieldAlt",
    description: "You overcome challenges with incredible resilience, dignity, and calm determination.",
    color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
  },
  {
    id: "determination",
    title: "Your Determination",
    icon: "FaRocket",
    description: "When you set your mind to something, your focus and work ethic inspire everyone around you.",
    color: "from-indigo-500/20 to-violet-500/20 text-indigo-400 border-indigo-500/30",
  },
  {
    id: "support",
    title: "Your Support",
    icon: "FaHandHoldingHeart",
    description: "You stand by your friends unconditionally, celebrating their wins and lifting them up.",
    color: "from-rose-500/20 to-red-500/20 text-rose-400 border-rose-500/30",
  },
  {
    id: "humour",
    title: "Your Humour",
    icon: "FaLaughBeam",
    description: "Your quick wit and contagious laughter turn ordinary moments into unforgettable memories.",
    color: "from-orange-500/20 to-amber-500/20 text-orange-400 border-orange-500/30",
  },
  {
    id: "dreams",
    title: "Your Dreams",
    icon: "FaStar",
    description: "You inspire those around you by chasing big dreams and living life with clear purpose.",
    color: "from-cyan-500/20 to-emerald-500/20 text-cyan-300 border-cyan-400/30",
  },
];

// Timeline Milestones
export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "day-we-met",
    year: "Chapter 1",
    title: "The Day We Met",
    subtitle: "Where it all started",
    description: "An unassuming day that turned out to be the beginning of one of the greatest friendships of my life. Who knew we would become this close!",
    badge: "Beginning",
  },
  {
    id: "funny-moments",
    year: "Chapter 2",
    title: "Endless Funny Moments",
    subtitle: "Inside jokes & uncontainable laughter",
    description: "From hilarious misunderstandings to late-night chats that had us laughing until our stomachs hurt. Those memories are pure gold.",
    badge: "Laughter",
  },
  {
    id: "great-conversations",
    year: "Chapter 3",
    title: "Deep Conversations & Trust",
    subtitle: "Real talk & zero judgment",
    description: "Hours spent discussing life, ambitions, doubts, and dreams. Knowing I can confide in you without hesitation is priceless.",
    badge: "Trust",
  },
  {
    id: "amazing-memories",
    year: "Chapter 4",
    title: "Amazing Shared Adventures",
    subtitle: "Milestones & triumphs",
    description: "Supporting each other through big career moves, personal achievements, and everyday wins. We've built a vault of incredible memories.",
    badge: "Memories",
  },
  {
    id: "todays-celebration",
    year: "Chapter 5",
    title: "Today's Celebration",
    subtitle: "Honoring an extraordinary friend",
    description: "Celebrating you today and looking forward to all the wonderful chapters still waiting to be written. Cheers to you!",
    badge: "Birthday",
  },
];

// Initial Sticky Notes for the Wish Wall
export const INITIAL_STICKY_NOTES: StickyNote[] = [
  {
    id: "note-1",
    sender: "Sulthan (Sulu)",
    text: "Thank you for being my favorite person and always showing up with a warm smile!",
    color: "bg-purple-900/60 border-purple-500/50 text-purple-200",
    rotation: "-rotate-2",
  },
  {
    id: "note-2",
    sender: "Friendship Note",
    text: "May your coming year be full of peace, success, and endless cups of coffee!",
    color: "bg-cyan-900/60 border-cyan-500/50 text-cyan-200",
    rotation: "rotate-3",
  },
  {
    id: "note-3",
    sender: "Appreciation",
    text: "Never change your hilarious jokes and infectious laugh! You're one of a kind.",
    color: "bg-amber-900/60 border-amber-500/50 text-amber-200",
    rotation: "-rotate-1",
  },
  {
    id: "note-4",
    sender: "Sisterly Bond",
    text: "So proud of everything you've accomplished this past year. Big things ahead!",
    color: "bg-emerald-900/60 border-emerald-500/50 text-emerald-200",
    rotation: "rotate-2",
  },
  {
    id: "note-5",
    sender: "Good Vibes",
    text: "Here's to health, happiness, clear skin, and all your big dreams coming true!",
    color: "bg-rose-900/60 border-rose-500/50 text-rose-200",
    rotation: "-rotate-3",
  },
];

// Memory Gallery Items
export const MEMORY_GALLERY_ITEMS: MemoryItem[] = [
  {
    id: "mem-1",
    title: "Sunlit Laughs",
    caption: "That afternoon when we couldn't stop laughing over the simplest things.",
    category: "Joy",
    imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "mem-2",
    title: "Coffee & Deep Talks",
    caption: "Hours went by like minutes when we discussed our grandest life plans.",
    category: "Conversations",
    imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "mem-3",
    title: "Road Trips & Songs",
    caption: "Singing at the top of our lungs with the windows down.",
    category: "Adventures",
    imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "mem-4",
    title: "Celebrating Milestones",
    caption: "Standing proud as you achieved another big goal. Always your biggest cheerleader!",
    category: "Success",
    imageUrl: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "mem-5",
    title: "Cozy Evenings",
    caption: "Good food, great conversations, and unbeatable company.",
    category: "Memories",
    imageUrl: "https://images.unsplash.com/photo-1543807535-eceef0bc6599?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "mem-6",
    title: "Spontaneous Adventures",
    caption: "The random decisions that turned into the best stories.",
    category: "Fun",
    imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
  },
];

// Heartfelt Final Letter
export const FINAL_LETTER_TEXT = {
  greeting: "Dearest Ponnu (Hiba Fathima),",
  p1: "Happy Birthday to my bestie and sister! 🥳❤️ Thank you for being such an amazing friend.",
  p2: "May this new year of your life bring endless happiness, good health, success, and unforgettable memories.",
  p3: "Having you in my life is a true blessing. You are far more than a friend—you are my favorite person and like a sister to me. Thank you for every honest conversation, every laugh, and every moment of support.",
  p4: "Stay blessed, keep smiling, and enjoy every moment of your special day. You deserve all the happiness in the world! 🎉🎁",
  p5: "I am endlessly grateful for our bond, and I look forward to celebrating many more milestones by your side.",
  closing: "Miss you & Love you always,",
  signature: "Sulthan (Sulu)",
};
