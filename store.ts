export type TopicType = 'Car Accessories' | 'Engine Build' | 'Home Build' | 'Auto Parts Build';
export type PlatformType = 'YouTube' | 'Instagram' | 'Facebook';

export interface GeneratedContent {
  id: string;
  title: string;
  topic: TopicType;
  script: string;
  caption: string;
  hashtags: string[];
  thumbnailUrl: string;
  thumbnailOverlay?: string;
  humanizeScore: number;
  status: 'Scheduled' | 'Published' | 'Draft';
  platforms: PlatformType[];
  scheduledTime: string;
  createdAt: string;
  aiPowered?: boolean;
  publishLogs?: string[];
}

export interface ApiKeysConfig {
  geminiApiKey: string;
  videoEngineKey: string;
  youtubeChannelToken: string;
  instagramBusinessId: string;
  facebookPageId: string;
  instagramGraphToken: string;
  humanizeFilter: boolean;
  metadataScrub: boolean;
}

export const INITIAL_CONTENT: GeneratedContent[] = [
  {
    id: 'vid-101',
    title: '2JZ Twin Turbo Forged Piston Assembly Timelapse',
    topic: 'Engine Build',
    script: 'Starting with a bare block, we torque down the forged pistons to spec before mating the billet crankshaft...',
    caption: 'Raw mechanical precision! Watch this forged 2JZ bottom end come together bolt by bolt. Which turbo setup should we run next?',
    hashtags: ['#EngineBuild', '#2JZ', '#TurboBuild', '#CarMechanics', '#AutoParts'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=640&q=75',
    thumbnailOverlay: 'FORGED 2JZ BUILD',
    humanizeScore: 98,
    status: 'Published',
    platforms: ['YouTube', 'Instagram', 'Facebook'],
    scheduledTime: '2026-12-03 10:00 AM',
    createdAt: '2026-12-03'
  },
  {
    id: 'vid-102',
    title: 'Top 5 Must-Have Smart Car Accessories Under ₹2,000',
    topic: 'Car Accessories',
    script: 'Upgrade your daily drive without breaking the bank. First up is a magnetic wireless dash mount with active cooling...',
    caption: '5 budget car upgrades that instantly make your cabin feel like a luxury sedan. Link in bio for all gear!',
    hashtags: ['#CarAccessories', '#CarGadgets', '#CarMods', '#AutoTech', '#CarLovers'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=640&q=75',
    thumbnailOverlay: 'TOP 5 CAR MODS',
    humanizeScore: 96,
    status: 'Scheduled',
    platforms: ['YouTube', 'Instagram'],
    scheduledTime: '2026-12-03 06:30 PM',
    createdAt: '2026-12-03'
  },
  {
    id: 'vid-103',
    title: 'Modern A-Frame Cabin Foundation & Timber Framing Build',
    topic: 'Home Build',
    script: 'Day 12 on the off-grid build site. Today we hoist the main ridge beam into place using a custom pulley rig...',
    caption: 'From raw concrete footings to soaring timber beams. Would you live in this off-grid A-frame cabin?',
    hashtags: ['#HomeBuild', '#Construction', '#DIYHome', '#CabinBuild', '#Architecture'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=640&q=75',
    thumbnailOverlay: 'OFF-GRID CABIN',
    humanizeScore: 99,
    status: 'Published',
    platforms: ['YouTube', 'Facebook'],
    scheduledTime: '2026-12-02 04:00 PM',
    createdAt: '2026-12-02'
  }
];
