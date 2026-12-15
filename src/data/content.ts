import { IMAGES } from './images';
import type { StockImage } from './images';

/* ---------------- Programmes ---------------- */

export type Programme = {
  id: string;
  name: string;
  tagline: string;
  ageGroups: string;
  schedule: string;
  description: string;
  highlights: string[];
  image: StockImage;
  link: string | null;
  featured: boolean;
};

export const PROGRAMMES: Programme[] = [
  {
    id: 'basketball',
    name: 'Basketball',
    tagline: 'Fast, physical, intelligent play',
    ageGroups: 'Under 10 · Under 13 · Under 16 · Open',
    schedule: 'Mon – Sat · 6:00 AM – 9:00 PM',
    description:
      'A complete basketball pathway from first dribble to competitive match play. Sessions build ball-handling, shooting mechanics, court awareness and game IQ through small-sided games and structured drills.',
    highlights: [
      'Fundamentals to advanced tactical play',
      'Weekly match-situation scrimmages',
      'Strength & conditioning for young athletes',
      'Tournament squad selections each season',
    ],
    image: IMAGES.bbAction,
    link: '/basketball',
    featured: true,
  },
  {
    id: 'skating',
    name: 'Roller Skating',
    tagline: 'Balance, speed and fearless flow',
    ageGroups: 'Under 8 · Under 11 · Under 14 · Open',
    schedule: 'Mon – Sat · 6:00 AM – 9:00 PM',
    description:
      'From a child’s first glide to competitive track racing. Our skating programme develops balance, edge control, speed technique and race craft on a dedicated skating track, with safety-first progression at every level.',
    highlights: [
      'Beginner glide to advanced racing technique',
      'Dedicated skating track and safety gear protocol',
      'Speed, endurance and slalom tracks',
      'District and state level competition prep',
    ],
    image: IMAGES.skTrack,
    link: '/skating',
    featured: true,
  },
  {
    id: 'football',
    name: 'Football',
    tagline: 'Touch, vision and teamwork',
    ageGroups: 'Under 8 · Under 12 · Under 16',
    schedule: 'Mon – Sat · 6:00 AM – 9:00 PM',
    description:
      'Grassroots football built on ball mastery, first-touch control and intelligent movement. Small-group coaching keeps every player involved in every session.',
    highlights: [
      'Ball mastery and first-touch drills',
      'Small-sided match play every week',
      'Positional awareness and game craft',
    ],
    image: IMAGES.coachField,
    link: null,
    featured: false,
  },
  {
    id: 'athletics',
    name: 'Athletics',
    tagline: 'Speed, strength and stamina',
    ageGroups: 'Under 10 · Under 14 · Open',
    schedule: 'Mon – Sat · 6:00 AM – 9:00 PM',
    description:
      'Early-morning track and conditioning sessions covering sprints, middle distance and general athletic development — the engine behind every sport we teach.',
    highlights: [
      'Sprint mechanics and start technique',
      'Endurance building programmes',
      'General strength and mobility',
    ],
    image: IMAGES.highlightCourt,
    link: null,
    featured: false,
  },
  {
    id: 'badminton',
    name: 'Badminton',
    tagline: 'Lightning footwork, sharper reflexes',
    ageGroups: 'Under 9 · Under 13 · Open',
    schedule: 'Mon – Sat · 6:00 AM – 9:00 PM',
    description:
      'Court-craft for the modern game: grip, footwork ladders, shot selection and rally discipline, taught in small batches with individual attention.',
    highlights: [
      'Footwork and court coverage drills',
      'Shot technique and rally tactics',
      'Match play ladders each month',
    ],
    image: IMAGES.highlightWhistle,
    link: null,
    featured: false,
  },
  {
    id: 'yoga',
    name: 'Yoga & Fitness',
    tagline: 'Recovery, flexibility and focus',
    ageGroups: 'All age groups',
    schedule: 'Mon – Sat · 6:00 AM – 9:00 PM',
    description:
      'A weekly session open to all athletes and parents — breath work, mobility and core strength that supports recovery and injury prevention across every sport.',
    highlights: [
      'Flexibility and mobility routines',
      'Breath work and concentration',
      'Injury-prevention conditioning',
    ],
    image: IMAGES.skSunny,
    link: null,
    featured: false,
  },
];

/* ---------------- Coaches ---------------- */

export type CoachOverview = {
  fieldOfCoaching: string;
  specialization: string;
  modeOfWork: string;
  position: string;
  experience: string;
  highlight: string;
};

export type Coach = {
  slug: string;
  name: string;
  role: string;
  sport: string;
  primarySport: string;
  location: string;
  gender: string;
  age?: string;
  experience: string;
  qualifications: string[];
  overview: CoachOverview;
  about: string[];
  image: StockImage;
};

export const COACHES: Coach[] = [
  {
    slug: 's-prasanth',
    name: 'S. Prasanth',
    role: 'Head Coach',
    sport: 'Roller Skating · Basketball · Athletics · Roller Basketball',
    primarySport: 'Roller Skating · Basketball',
    location: 'Chennai, TN',
    gender: 'Male',
    experience: '6+ Years of Coaching Experience',
    qualifications: [
      'RSFI-recognised coaching',
      'Expertise in Roller Skating, Basketball, Athletics and Roller Basketball',
      'Guided athletes to achieve 350+ medals and titles',
    ],
    overview: {
      fieldOfCoaching: 'Roller Skating & Multi-Sport',
      specialization: 'Speed Skating, Basketball & Athletics',
      modeOfWork: 'Full-time',
      position: 'Head Coach',
      experience: '6+ Years',
      highlight: '350+ Medals & Titles Guided',
    },
    about: [
      'Coach S. Prasanth is a dedicated multi-sport coach with a strong passion for developing young athletes and building champions. As the Head Coach of St Joseph Sports Academy, he has dedicated his coaching journey to nurturing students from their very first steps on wheels and on the court to competitive-level performance.',
      'His RSFI-recognised coaching approach combines technical roller skating, speed development, basketball fundamentals, athletics conditioning, discipline, balance, coordination, and match-ready training. Through structured and progressive coaching, he has guided academy athletes to achieve 350+ medals and titles and compete confidently at District, State and National levels.',
      'His vision is simple: to create the right environment for every athlete to learn, grow, compete and achieve their full potential — both in sport and in character.',
    ],
    image: IMAGES.coachTeamTalk,
  },
  {
    slug: 'p-sabari',
    name: 'P. Sabari',
    role: 'Assistant Head Coach',
    sport: 'Roller Skating · Fitness',
    primarySport: 'Roller Skating',
    location: 'Chennai, TN',
    gender: 'Male',
    experience: '6+ Years of Coaching Experience',
    qualifications: [
      'RSFI-recognised coaching',
      'Specialisation in Roller Skating and Fitness Training',
      'Contributed to athletes’ achievements of 350+ medals and titles',
    ],
    overview: {
      fieldOfCoaching: 'Roller Skating & Fitness',
      specialization: 'RSFI Skating & Athlete Conditioning',
      modeOfWork: 'Full-time',
      position: 'Assistant Head Coach',
      experience: '6+ Years',
      highlight: '350+ Medals & Titles Contributed',
    },
    about: [
      'Coach P. Sabari is a committed roller skating and fitness specialist focused on building strong athletic foundations for young learners. As the Assistant Head Coach of St Joseph Sports Academy, he works closely with skaters across beginner and competitive batches to sharpen technique and physical readiness.',
      'Combining RSFI-recognised skating instruction with targeted fitness, agility, stamina, and core conditioning, he helps athletes progress safely from foundational balance to confident track speed. His coaching has contributed directly to the academy’s 350+ medals and titles across District, State and National levels.',
      'His focus is on steady, safety-first progression — ensuring every child builds confidence, discipline, and joy in every training session.',
    ],
    image: IMAGES.coachFocus,
  },
  {
    slug: 's-karthikeyan',
    name: 'S. Karthikeyan',
    role: 'Basketball Coach',
    sport: 'Basketball · Athletics',
    primarySport: 'Basketball',
    location: 'Chennai, TN',
    gender: 'Male',
    experience: '6+ Years of Coaching Experience',
    qualifications: [
      'Specialised in Basketball Coaching and Athlete Development',
      'Expertise in Kids’ Training and Fitness',
      'Led the academy’s teams as runners-up in 2 State-Level Tournaments',
    ],
    overview: {
      fieldOfCoaching: 'Basketball & Athletics',
      specialization: 'Kids’ Training & Athlete Development',
      modeOfWork: 'Full-time',
      position: 'Basketball Coach',
      experience: '6+ Years',
      highlight: '2x State-Level Runners-Up Coach',
    },
    about: [
      'Coach S. Karthikeyan brings energy, structure, and tactical clarity to the court as a Basketball Coach at St Joseph Sports Academy. With over 6 years of coaching experience, he specialises in guiding young athletes through basketball fundamentals and overall athletic development.',
      'His sessions blend ball-handling, shooting mechanics, court awareness, speed, and kids’ fitness training in an encouraging group setting. Under his leadership, academy teams have competed strongly at higher levels, finishing as runners-up in 2 State-Level Tournaments.',
      'He believes in teaching teamwork, resilience, and smart decision-making so every young player grows into a confident and disciplined athlete.',
    ],
    image: IMAGES.coachDuo,
  },
  {
    slug: 'k-ajay-antony',
    name: 'K. Ajay Antony',
    role: 'Basketball Coach',
    sport: 'Basketball',
    primarySport: 'Basketball',
    location: 'Chennai, TN',
    gender: 'Male',
    experience: '6+ Years of Coaching Experience',
    qualifications: [
      'Specialised in Basketball Coaching and Player Development',
      'Expertise in Kids’ Training and Skill Development',
      'Led the academy’s teams as runners-up in 2 State-Level Tournaments',
    ],
    overview: {
      fieldOfCoaching: 'Basketball',
      specialization: 'Kids’ Training & Skill Development',
      modeOfWork: 'Full-time',
      position: 'Basketball Coach',
      experience: '6+ Years',
      highlight: '2x State-Level Runners-Up Coach',
    },
    about: [
      'Coach K. Ajay Antony is a dedicated Basketball Coach at St Joseph Sports Academy with over 6 years of experience developing young players on the court. He focuses on building solid fundamentals and match confidence from an athlete’s very first dribble.',
      'His coaching methodology emphasises footwork, passing accuracy, defensive discipline, and age-appropriate skill progression tailored for kids and youth batches. Alongside the coaching staff, he has helped lead academy teams to runners-up finishes in 2 State-Level Tournaments.',
      'His goal is to help every young athlete enjoy the game while developing sharp fundamentals, sportsmanship, and competitive composure.',
    ],
    image: IMAGES.coachOutdoor,
  },
];

/* ---------------- Google Reviews ---------------- */

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  image: StockImage;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Prashanth is Very professional and kind person, his curative coaching skills to my son is top notch. Highly recommend to anyone',
    name: 'Yogeshwaran S',
    detail: 'Google Review',
    image: IMAGES.faceCoachKid,
  },
  {
    quote: 'Good coach and guides the kids properly',
    name: 'Keerthi Kumar',
    detail: 'Google Review',
    image: IMAGES.facePlayer,
  },
  {
    quote:
      'Very professional coaching and guidance offered by Prasanth sir and he is personally observing and approaching each children accordingly to perform. Highly recommend to others.',
    name: 'Deepika Nagarajan',
    detail: 'Google Review',
    image: IMAGES.faceSmile,
  },
];
/* ---------------- Achievements ---------------- */

export type Achievement = {
  title: string;
  detail: string;
  year: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'SSFI National — Roller Skating',
    detail: 'Our academy athletes participated in the national-level skating competition, gaining valuable competitive experience and representing their training and dedication on a bigger platform.',
    year: '2025',
  },
  {
    title: 'SSFI National — Roller Skating',
    detail: 'A proud milestone for our academy as our skaters took part in the national competition, demonstrating discipline, determination and commitment to the sport.',
    year: '2024',
  },
  {
    title: 'SSFI State — Roller Skating',
    detail: 'Our athletes showcased their skating skills at the state-level competition, continuing their journey of growth and competitive excellence.',
    year: '2026',
  },
  {
    title: 'SSFI State — Roller Skating',
    detail: 'Academy skaters represented their training at the state championship, putting their speed, technique and preparation to the test.',
    year: '2025',
  },
  {
    title: 'SSFI State — Roller Skating',
    detail: 'Another important milestone in our competitive journey, with our athletes participating in the state-level skating championship.',
    year: '2024',
  },
  {
    title: 'SSFI District — Roller Skating',
    detail: 'Our skaters continued to build their competitive experience through district-level participation, developing confidence and sporting discipline.',
    year: '2026',
  },
  {
    title: 'SSFI District — Roller Skating',
    detail: 'A year of competitive development as our academy athletes participated in district-level skating events.',
    year: '2025',
  },
  {
    title: 'SSFI District — Roller Skating',
    detail: 'Our athletes took part in district-level competitions, marking another step forward in their skating journey.',
    year: '2024',
  },
];

export const STATS = [
  { value: '6+', label: 'Years of coaching' },
  { value: '500+', label: 'Athletes trained' },
  { value: '350+', label: 'Medals & titles' },
  { value: '6+', label: 'Sports programmes' },
];

/* ---------------- Gallery ---------------- */

export type GalleryItem = {
  image: StockImage;
  category: 'Basketball' | 'Skating' | 'Training' | 'Competitions' | 'Achievements';
};

export const GALLERY: GalleryItem[] = [
  { image: IMAGES.bbDunk, category: 'Basketball' },
  { image: IMAGES.skRace, category: 'Skating' },
  { image: IMAGES.bbKidsCamp, category: 'Training' },
  { image: IMAGES.medalGroup, category: 'Achievements' },
  { image: IMAGES.bbIndoor, category: 'Basketball' },
  { image: IMAGES.skPractice, category: 'Skating' },
  { image: IMAGES.highlightCourt, category: 'Training' },
  { image: IMAGES.champions, category: 'Competitions' },
  { image: IMAGES.skTrack, category: 'Skating' },
  { image: IMAGES.bbCoachTeam, category: 'Training' },
  { image: IMAGES.trophyTable, category: 'Achievements' },
  { image: IMAGES.bbNight, category: 'Competitions' },
  { image: IMAGES.skSunny, category: 'Skating' },
  { image: IMAGES.bbAction, category: 'Basketball' },
  { image: IMAGES.skCones, category: 'Training' },
  { image: IMAGES.trophyGold, category: 'Achievements' },
];

/* ---------------- Store ---------------- */

export type StoreCategory = {
  name: string;
  description: string;
  items: string[];
  image: StockImage;
};

export const STORE_CATEGORIES: StoreCategory[] = [
  {
    name: 'Skating Equipment',
    description: 'Everything a young skater needs, fitted and safety-checked by our coaches.',
    items: ['Inline & quad skates', 'Helmets & protective gear', 'Skate maintenance kits'],
    image: IMAGES.storeSkating,
  },
  {
    name: 'Basketball Equipment',
    description: 'Training-grade balls and accessories matched to your child’s age group.',
    items: ['Match & training balls', 'Training cones & ladders', 'Bags & water bottles'],
    image: IMAGES.storeBasketball,
  },
  {
    name: 'Academy Merchandise',
    description: 'Wear the badge with pride — official SJSA training and match apparel.',
    items: ['Training jerseys', 'Academy tracksuits', 'Caps & accessories'],
    image: IMAGES.storeMerch,
  },
];
