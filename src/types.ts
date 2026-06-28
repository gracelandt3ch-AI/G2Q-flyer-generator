export type EventType = 'virtual' | 'physical' | 'hybrid';

export type AspectRatio = '1:1' | '9:16' | '16:9' | '4:5';

export type ThemePreset = 
  | 'cyberpunk'
  | 'minimal-sunset'
  | 'bauhaus'
  | 'corporate-blue'
  | 'botanical'
  | 'halftone-wave'
  | 'neon-glass'
  | 'monochrome-editorial';

export type FontPairing = 'modern-sans' | 'editorial-serif' | 'tech-mono' | 'grotesk-bold';

export interface Speaker {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface FlyerData {
  title: string;
  subtitle: string;
  badge: string;
  eventType: EventType;
  date: string;
  time: string;
  location: string;
  platform: string;
  cta: string;
  speakers: Speaker[];
  themePreset: ThemePreset;
  fontPairing: FontPairing;
  aspectRatio: AspectRatio;
  qrCodeUrl?: string;
  socialCaption: string;
  hashtags: string[];
  customBgColor?: string;
  customTextColor?: string;
  customAccentColor?: string;
}

export interface PresetTemplate {
  id: string;
  name: string;
  category: 'Virtual Event' | 'Conference' | 'Workshop' | 'Community Meetup' | 'Music / Party';
  description: string;
  data: Partial<FlyerData>;
}
