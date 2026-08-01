export interface StatItem {
  id: string;
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
  description: string;
  iconName: 'users' | 'headset' | 'shieldCheck' | 'trophy';
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  iconName: 'shield' | 'smartphone' | 'star' | 'zap' | 'crown' | 'lock';
  highlightColor?: string;
}

export interface ActivityItem {
  id: string;
  name: string;
  location: string;
  action: string;
  timeAgo: string;
  avatar: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'safety' | 'compatibility' | 'pricing' | 'support';
}
