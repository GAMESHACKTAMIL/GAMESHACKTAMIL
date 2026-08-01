import { StatItem, FeatureItem, ActivityItem, FAQItem } from '../types';

export const TELEGRAM_CHANNEL_URL = 'https://t.me/+eKoi0SkI3PQzNTA1';
export const TELEGRAM_CONTACT_URL = 'https://t.me/GAMESHACKTAMIL';
export const TELEGRAM_CONTACT_HANDLE = '@GAMESHACKTAMIL';

export const STATS_DATA: StatItem[] = [
  {
    id: 'customers',
    value: '10,000+',
    numericTarget: 10000,
    suffix: '+',
    label: 'Happy Customers',
    description: 'Gamers boosted across Tamil Nadu & worldwide with 100% satisfaction',
    iconName: 'users'
  },
  {
    id: 'support',
    value: '24/7',
    numericTarget: 24,
    suffix: '/7',
    label: 'Support Available',
    description: 'Instant response from expert admins round the clock on Telegram',
    iconName: 'headset'
  },
  {
    id: 'security',
    value: '100%',
    numericTarget: 100,
    suffix: '%',
    label: 'Safe & Secure',
    description: 'Anti-ban protection algorithms & zero risk guarantee for all devices',
    iconName: 'shieldCheck'
  },
  {
    id: 'conqueror',
    value: '5,000+',
    numericTarget: 5000,
    suffix: '+',
    label: 'Conqueror Badges',
    description: 'Successfully reached top tier Conqueror rank with full verification',
    iconName: 'trophy'
  }
];

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: 'conqueror-guarantee',
    title: '100% Conqueror Guarantee',
    description: 'Rank up safely to Conqueror frame with battle-tested methods, verified gameplay strategies, and zero ban record.',
    badge: 'TOP RATED',
    iconName: 'crown',
    highlightColor: 'from-amber-400 to-yellow-600'
  },
  {
    id: 'compatibility',
    title: 'Android & iOS Available',
    description: 'Seamless cross-platform support for both Android smartphones and iPhones/iPads without root or jailbreak required.',
    badge: 'UNIVERSAL',
    iconName: 'smartphone',
    highlightColor: 'from-yellow-300 to-amber-500'
  },
  {
    id: 'trusted-service',
    title: 'Trusted Service',
    description: 'Over 10,000+ satisfied Tamil gamers trust our transparent, verified services with hundreds of daily positive proofs.',
    badge: 'VERIFIED',
    iconName: 'star',
    highlightColor: 'from-amber-300 to-yellow-500'
  },
  {
    id: 'fast-support',
    title: 'Fast Support',
    description: 'Get response within 2 minutes on Direct Telegram chat. Dedicated support team fluent in Tamil and English.',
    badge: 'INSTANT 24/7',
    iconName: 'zap',
    highlightColor: 'from-yellow-400 to-amber-600'
  }
];

export const RECENT_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    name: 'Karthik S.',
    location: 'Chennai',
    action: 'Reached Conqueror Tier',
    timeAgo: '2 mins ago',
    avatar: 'K',
    verified: true
  },
  {
    id: 'act-2',
    name: 'Vignesh M.',
    location: 'Madurai',
    action: 'Joined VIP Telegram Channel',
    timeAgo: '4 mins ago',
    avatar: 'V',
    verified: true
  },
  {
    id: 'act-3',
    name: 'Surya Kumar',
    location: 'Coimbatore',
    action: 'Completed iOS Safe Boost',
    timeAgo: '7 mins ago',
    avatar: 'S',
    verified: true
  },
  {
    id: 'act-4',
    name: 'Dhanush R.',
    location: 'Trichy',
    action: 'Direct Telegram Admin Contacted',
    timeAgo: '12 mins ago',
    avatar: 'D',
    verified: true
  },
  {
    id: 'act-5',
    name: 'Anbarasan P.',
    location: 'Salem',
    action: 'Verified Anti-Ban Pack Delivered',
    timeAgo: '15 mins ago',
    avatar: 'A',
    verified: true
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I get started with GAMESHACK TAMIL?',
    answer: 'Simply click the "JOIN TELEGRAM CHANNEL" or "DIRECT TELEGRAM CONTACT" button to message our official admin directly on Telegram. Our team will guide you step-by-step in Tamil or English.',
    category: 'support'
  },
  {
    id: 'faq-2',
    question: 'Is this safe for my main gaming account?',
    answer: 'Yes! We offer a 100% Anti-Ban and Conqueror Guarantee. All methods are fully verified, encrypted, and tested daily across Android and iOS devices to keep your main account completely safe.',
    category: 'safety'
  },
  {
    id: 'faq-3',
    question: 'Does this work on both Android and iOS iPhones?',
    answer: 'Absolutely. Our setup is 100% universal. Works smoothly on all Android versions and iOS devices without requiring root or jailbreak access.',
    category: 'compatibility'
  },
  {
    id: 'faq-4',
    question: 'How fast will my order or inquiry be processed?',
    answer: 'Our Telegram support is online 24/7. When you contact @GAMESHACKTAMIL directly, our team usually responds within 1 to 3 minutes for instant assistance.',
    category: 'support'
  }
];
