export interface SiteSettings {
  telegramChannelUrl: string;
  telegramContactUrl: string;
  telegramContactHandle: string;
  siteTitle: string;
  siteSubtitle: string;
  siteDescription: string;
  customQrCodeUrl?: string;
  statHappyCustomers?: string;
  statSupportTime?: string;
  statGuarantee?: string;
  statPlatforms?: string;
  contactEmail?: string;
  contactHours?: string;
}

export type ProofCategory = 'conqueror' | 'payment' | 'feedback';

export interface ProofItem {
  id: string;
  src?: string;
  title: string;
  category: ProofCategory;
  tag: string;
  date?: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  telegramChannelUrl: 'https://t.me/+eKoi0SkI3PQzNTA1',
  telegramContactUrl: 'https://t.me/GAMESHACKTAMIL',
  telegramContactHandle: '@GAMESHACKTAMIL',
  siteTitle: 'GAMESHACK TAMIL',
  siteSubtitle: 'PREMIUM • TRUSTED • VERIFIED',
  siteDescription: "Tamil Nadu's premier elite gaming hub. Gain access to 100% verified Conqueror rank boosting, safe anti-ban tools, instant Telegram support, and seamless Android & iOS support.",
  customQrCodeUrl: '',
  statHappyCustomers: '10000',
  statSupportTime: '24/7',
  statGuarantee: '100',
  statPlatforms: 'Android & iOS',
  contactEmail: 'support@gameshacktamil.com',
  contactHours: '24/7 Live Support',
};

export const DEFAULT_PROOFS: ProofItem[] = [
  { id: '1', title: 'Conqueror Tier Proof #1', category: 'conqueror', tag: 'S27 Conqueror' },
  { id: '2', title: 'Conqueror Tier Proof #2', category: 'conqueror', tag: 'Ace Dominator Badge' },
  { id: '3', title: 'Conqueror Tier Proof #3', category: 'conqueror', tag: 'Conqueror Frame' },
  { id: '4', title: 'Payment Proof #1', category: 'payment', tag: 'Verified Payment' },
  { id: '5', title: 'Payment Proof #2', category: 'payment', tag: 'GPay Success' },
  { id: '6', title: 'Customer Feedback #1', category: 'feedback', tag: '5 Star Review' },
];

const SETTINGS_KEY = 'gameshack_site_settings_v2';
const LOGO_KEY = 'gameshack_custom_main_logo_v1';
const PROOFS_KEY = 'gameshack_all_proofs_v5';
const ADMIN_AUTH_KEY = 'gameshack_admin_authenticated_v2';

export function getSiteSettings(): SiteSettings {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    if (saved) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error('Failed to load site settings:', e);
  }
  return DEFAULT_SETTINGS;
}

export function saveSiteSettings(settings: Partial<SiteSettings>): SiteSettings {
  const current = getSiteSettings();
  const updated = { ...current, ...settings };
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('gameshack_settings_updated'));
  } catch (e) {
    console.error('Failed to save site settings:', e);
  }
  return updated;
}

export function getMainLogo(): string | null {
  try {
    return localStorage.getItem(LOGO_KEY);
  } catch (e) {
    console.error(e);
    return null;
  }
}

export function saveMainLogo(dataUrl: string | null): void {
  try {
    if (dataUrl) {
      localStorage.setItem(LOGO_KEY, dataUrl);
    } else {
      localStorage.removeItem(LOGO_KEY);
    }
    window.dispatchEvent(new Event('gameshack_logo_updated'));
  } catch (e) {
    console.error(e);
  }
}

export function getProofs(): ProofItem[] {
  try {
    const saved = localStorage.getItem(PROOFS_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load proofs:', e);
  }
  return DEFAULT_PROOFS;
}

export function saveProofs(proofs: ProofItem[]): void {
  try {
    localStorage.setItem(PROOFS_KEY, JSON.stringify(proofs));
    window.dispatchEvent(new Event('gameshack_proofs_updated'));
  } catch (e) {
    console.error('Failed to save proofs:', e);
  }
}

export function isAdminAuthenticated(): boolean {
  try {
    return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true' || localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(status: boolean): void {
  try {
    if (status) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      localStorage.setItem(ADMIN_AUTH_KEY, 'true');
    } else {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
      localStorage.removeItem(ADMIN_AUTH_KEY);
    }
    window.dispatchEvent(new Event('gameshack_auth_updated'));
  } catch (e) {
    console.error(e);
  }
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}
