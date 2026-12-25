// Central image registry.
// Every photo below is a royalty-free stock PLACEHOLDER. When the official
// academy photographs arrive, replace the `base` URL (and `alt`) of each entry
// — the whole site updates from this one file.

export type StockImage = {
  base: string;
  alt: string;
  localPaths?: readonly string[];
};

export function imgSrc(base: string, w: number, h?: number): string {
  if (base.startsWith('/')) {
    return base;
  }
  const params = new URLSearchParams({
    auto: 'compress',
    cs: 'tinysrgb',
    w: String(w),
  });
  if (h) {
    params.set('h', String(h));
    params.set('fit', 'crop');
  }
  return `${base}?${params.toString()}`;
}

export const IMAGES = {
    heroHome: {
    base: 'https://images.pexels.com/photos/41426757/pexels-photo-41426757.png',
    alt: 'Children roller skating outdoors',
  },

  // Homepage slideshow images
  heroSlides: [
    {
      base: 'https://images.pexels.com/photos/41426757/pexels-photo-41426757.png',
      alt: 'Children roller skating outdoors',
    },
    {
      base: 'https://images.pexels.com/photos/41469942/pexels-photo-41469942.jpeg',
      alt: 'Sports training',
    },
    {
      base: 'https://images.pexels.com/photos/41471490/pexels-photo-41471490.png',
      alt: 'Sports activities',
    },
    {
      base: 'https://images.pexels.com/photos/41471487/pexels-photo-41471487.png',
      alt: 'Sports coaching',
    },
  ],
  welcomeMain: {
    base: 'https://images.pexels.com/photos/6767008/pexels-photo-6767008.jpeg',
    alt: 'Team huddling with their coach during training',
  },
  welcomeSecondary: {
    base: 'https://images.pexels.com/photos/41427512/pexels-photo-41427512.jpeg',
    alt: 'Young athletes practising roller skating together',
  },
  highlightTactics: {
    base: 'https://images.pexels.com/photos/32688082/pexels-photo-32688082.jpeg',
    alt: 'Coach planning strategy on a tactics board',
  },
  highlightCourt: {
    base: 'https://images.pexels.com/photos/31124865/pexels-photo-31124865.jpeg',
    alt: 'Athletes running drills on an indoor court',
  },
  highlightSkate: {
    base: 'https://images.pexels.com/photos/41427367/pexels-photo-41427367.jpeg',
    alt: 'Two young inline skaters racing on an outdoor track',
  },
  highlightWhistle: {
    base: 'https://images.pexels.com/photos/2202685/pexels-photo-2202685.jpeg',
    alt: 'Coach in a gym blowing a whistle during a session',
  },
  trophyMain: {
    base: 'https://images.pexels.com/photos/41452158/pexels-photo-41452158.png',
    alt: 'Athletes proudly displaying their medals',
  },
  trophyTable: {
    base: 'https://images.pexels.com/photos/6345328/pexels-photo-6345328.jpeg',
    alt: 'Collection of gold and silver medals with trophies',
  },

  // Basketball
  bbDunk: {
    base: 'https://images.pexels.com/photos/8693810/pexels-photo-8693810.jpeg',
    alt: 'Player hanging on the rim after a dunk',
  },
  bbAction: {
    base: 'https://images.pexels.com/photos/41169626/pexels-photo-41169626.jpeg',
    alt: 'Basketball player reaching for the hoop',
  },
  bbIndoor: {
    base: 'https://images.pexels.com/photos/30986337/pexels-photo-30986337.jpeg',
    alt: 'Indoor basketball game in mid-action',
  },
  bbNight: {
    base: 'https://images.pexels.com/photos/71103/basketball-sports-teams-players-71103.jpeg',
    alt: 'Night basketball game on an outdoor court',
  },
  bbKidsCamp: {
    base: 'https://images.pexels.com/photos/38745643/pexels-photo-38745643.jpeg',
    alt: 'Children at a summer basketball camp',
  },
  bbKidsDrills: {
    base: 'https://images.pexels.com/photos/8336951/pexels-photo-8336951.jpeg',
    alt: 'Kids and teens practising basketball outdoors',
  },
  bbCoachTeam: {
    base: 'https://images.pexels.com/photos/6767014/pexels-photo-6767014.jpeg',
    alt: 'Coach discussing tactics with a team on court',
  },
  bbCoachOutdoor: {
    base: 'https://images.pexels.com/photos/35017739/pexels-photo-35017739.jpeg',
    alt: 'Coach talking his team through a play outdoors',
  },

  // Skating
  skRace: {
    base: 'https://images.pexels.com/photos/40431253/pexels-photo-40431253.jpeg',
    alt: 'Young athletes racing on roller skates',
  },
  skPractice: {
    base: 'https://images.pexels.com/photos/40431257/pexels-photo-40431257.jpeg',
    alt: 'Group of young skaters during practice',
  },
  skTrack: {
    base: 'https://images.pexels.com/photos/41427367/pexels-photo-41427367.jpeg',
    alt: 'Inline skaters competing on a track',
  },
  skSunny: {
    base: 'https://images.pexels.com/photos/3822166/pexels-photo-3822166.jpeg',
    alt: 'Young roller skater in action on a sunny track',
  },
  skUrban: {
    base: 'https://images.pexels.com/photos/36678661/pexels-photo-36678661.jpeg',
    alt: 'Skater cruising through an urban street',
  },
  skGroup: {
    base: 'https://images.pexels.com/photos/36678658/pexels-photo-36678658.jpeg',
    alt: 'Group skating together on a city street',
  },
  skCones: {
    base: 'https://images.pexels.com/photos/36520951/pexels-photo-36520951.jpeg',
    alt: 'Skater weaving through training cones',
  },
  skGear: {
    base: 'https://images.pexels.com/photos/19775607/pexels-photo-19775607.jpeg',
    alt: 'Inline skates and a helmet laid on the grass',
  },
  skAdjust: {
    base: 'https://images.pexels.com/photos/3779669/pexels-photo-3779669.jpeg',
    alt: 'Skater adjusting their skates in a park',
  },

  // Coaches (drop local files in public/coaches/<name>.jpg|jpeg|png|webp to override)
  coachGym: {
    base: 'https://images.pexels.com/photos/7207359/pexels-photo-7207359.jpeg',
    alt: 'Coach with a whistle in a gym',
  },
  coachTeamTalk: {
    base: 'https://images.pexels.com/photos/6767014/pexels-photo-6767014.jpeg',
    alt: 'Coaching a team on an indoor court',
    localPaths: [
      '/coaches/prasanth.jpg',
      '/coaches/prasanth.jpeg',
      '/coaches/prasanth.png',
      '/coaches/prasanth.webp',
      '/coaches/s-prasanth.jpg',
      '/coaches/s-prasanth.jpeg',
      '/coaches/s-prasanth.png',
      '/coaches/s-prasanth.webp',
    ],
  },
  coachDuo: {
    base: 'https://images.pexels.com/photos/32101180/pexels-photo-32101180.jpeg',
    alt: 'Two coaches reviewing a session plan',
    localPaths: [
      '/coaches/karthikeyan.jpg',
      '/coaches/karthikeyan.jpeg',
      '/coaches/karthikeyan.png',
      '/coaches/karthikeyan.webp',
      '/coaches/s-karthikeyan.jpg',
      '/coaches/s-karthikeyan.jpeg',
      '/coaches/s-karthikeyan.png',
      '/coaches/s-karthikeyan.webp',
    ],
  },
  coachField: {
    base: 'https://images.pexels.com/photos/28260829/pexels-photo-28260829.jpeg',
    alt: 'Coach instructing players during a field session',
  },
  coachOutdoor: {
    base: 'https://images.pexels.com/photos/35017739/pexels-photo-35017739.jpeg',
    alt: 'Coaching a team on an outdoor court',
    localPaths: [
      '/coaches/ajay-antony.jpg',
      '/coaches/ajay-antony.jpeg',
      '/coaches/ajay-antony.png',
      '/coaches/ajay-antony.webp',
      '/coaches/ajay.jpg',
      '/coaches/ajay.jpeg',
      '/coaches/ajay.png',
      '/coaches/ajay.webp',
      '/coaches/k-ajay-antony.jpg',
      '/coaches/k-ajay-antony.jpeg',
      '/coaches/k-ajay-antony.png',
      '/coaches/k-ajay-antony.webp',
    ],
  },
  coachFocus: {
    base: 'https://images.pexels.com/photos/31105991/pexels-photo-31105991.jpeg',
    alt: 'Focused coach during a training session',
    localPaths: [
      '/coaches/sabari.jpg',
      '/coaches/sabari.jpeg',
      '/coaches/sabari.png',
      '/coaches/sabari.webp',
      '/coaches/p-sabari.jpg',
      '/coaches/p-sabari.jpeg',
      '/coaches/p-sabari.png',
      '/coaches/p-sabari.webp',
    ],
  },

  // Portraits (testimonials)
  facePlayer: {
    base: 'https://images.pexels.com/photos/39660176/pexels-photo-39660176.jpeg',
    alt: 'Portrait of a young athlete on the field',
  },
  faceJersey: {
    base: 'https://images.pexels.com/photos/17264997/pexels-photo-17264997.jpeg',
    alt: 'Young athlete in a striped jersey giving a thumbs up',
  },
  faceStudio: {
    base: 'https://images.pexels.com/photos/11767210/pexels-photo-11767210.jpeg',
    alt: 'Studio portrait of a young sportsperson',
  },
  faceSmile: {
    base: 'https://images.pexels.com/photos/16120625/pexels-photo-16120625.jpeg',
    alt: 'Smiling young athlete standing outdoors',
  },
  faceCoachKid: {
    base: 'https://images.pexels.com/photos/264337/pexels-photo-264337.jpeg',
    alt: 'Young player receiving guidance from a coach',
  },
  faceDuo: {
    base: 'https://images.pexels.com/photos/40684439/pexels-photo-40684439.jpeg',
    alt: 'Two young players on a sunny field',
  },

  // Achievements
  medalGroup: {
    base: 'https://images.pexels.com/photos/41452158/pexels-photo-41452158.png',
    alt: 'Athletes with their gold, silver and bronze medals',
  },
  trophyGold: {
    base: 'https://images.pexels.com/photos/34412341/pexels-photo-34412341.jpeg',
    alt: 'Golden trophy at an outdoor sports event',
  },
  champions: {
    base: 'https://images.pexels.com/photos/36671555/pexels-photo-36671555.jpeg',
    alt: 'Players celebrating with a championship trophy',
  },

  // Store categories
  storeSkating: {
    base: 'https://images.pexels.com/photos/19775607/pexels-photo-19775607.jpeg',
    alt: 'Skating equipment — inline skates and helmet',
  },
  storeBasketball: {
    base: 'https://images.pexels.com/photos/8693810/pexels-photo-8693810.jpeg',
    alt: 'Basketball equipment in action',
  },
  storeMerch: {
    base: 'https://images.pexels.com/photos/17264997/pexels-photo-17264997.jpeg',
    alt: 'Academy merchandise — team jersey',
  },

  // Page heroes
  heroAbout: {
    base: 'https://images.pexels.com/photos/30585023/pexels-photo-30585023.jpeg',
    alt: 'Coach leading a training session on the field',
  },
  heroBasketball: {
    base: 'https://images.pexels.com/photos/41169626/pexels-photo-41169626.jpeg',
    alt: 'Basketball player in action at the hoop',
  },
  heroSkating: {
    base: 'https://images.pexels.com/photos/40431253/pexels-photo-40431253.jpeg',
    alt: 'Roller skating race in full swing',
  },
  heroProgrammes: {
    base: 'https://images.pexels.com/photos/41427788/pexels-photo-41427788.jpeg',
    alt: 'Athletes training on an indoor court',
  },
  heroCoaches: {
    base: 'https://images.pexels.com/photos/32101180/pexels-photo-32101180.jpeg',
    alt: 'Coaches planning a training session',
  },
  heroGallery: {
    base: 'https://images.pexels.com/photos/31169243/pexels-photo-31169243.jpeg',
    alt: 'High-energy sports action',
  },
  heroContact: {
    base: 'https://images.pexels.com/photos/36305835/pexels-photo-36305835.jpeg',
    alt: 'Coach and team gathered in a gymnasium',
  },
  heroStore: {
    base: 'https://images.pexels.com/photos/3779669/pexels-photo-3779669.jpeg',
    alt: 'Skater preparing equipment before a session',
  },
} as const;
