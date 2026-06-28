import { FlyerData, PresetTemplate, ThemePreset } from './types';

export const THEME_CONFIGS: Record<ThemePreset, {
  name: string;
  description: string;
  bgClass: string;
  cardClass: string;
  textClass: string;
  accentClass: string;
  badgeClass: string;
  borderClass: string;
  patternType: 'grid' | 'sunset' | 'bauhaus' | 'botanical' | 'waves' | 'glass' | 'cybermsh' | 'mono';
}> = {
  cyberpunk: {
    name: 'Cyberpunk Neon',
    description: 'Vibrant neon pinks, cyan grids, and deep dark tech vibes.',
    bgClass: 'bg-slate-950 text-white',
    cardClass: 'bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)]',
    textClass: 'text-white',
    accentClass: 'bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-pink-500 text-slate-950 font-bold',
    badgeClass: 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40',
    borderClass: 'border-cyan-500/30',
    patternType: 'grid'
  },
  'minimal-sunset': {
    name: 'Minimal Sunset',
    description: 'Warm glowing amber and coral gradients with clean whitespace.',
    bgClass: 'bg-gradient-to-br from-amber-50 via-orange-50 to-rose-100 text-slate-900',
    cardClass: 'bg-white/70 backdrop-blur-xl border border-white/60 shadow-xl shadow-orange-500/5',
    textClass: 'text-slate-900',
    accentClass: 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/20',
    badgeClass: 'bg-orange-100 text-orange-800 border border-orange-200',
    borderClass: 'border-orange-200/60',
    patternType: 'sunset'
  },
  bauhaus: {
    name: 'Bauhaus Modern',
    description: 'Bold primary yellow, red, and blue geometric blocks.',
    bgClass: 'bg-[#F4F4F0] text-[#1A1A1A]',
    cardClass: 'bg-white border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A]',
    textClass: 'text-[#1A1A1A]',
    accentClass: 'bg-[#E63946] text-white font-bold border-2 border-[#1A1A1A] hover:bg-[#D62839]',
    badgeClass: 'bg-[#FFB703] text-[#1A1A1A] font-bold border border-[#1A1A1A]',
    borderClass: 'border-[#1A1A1A]',
    patternType: 'bauhaus'
  },
  'corporate-blue': {
    name: 'Tech Summit Blue',
    description: 'Crisp indigo and sapphire tones for summits & keynotes.',
    bgClass: 'bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white',
    cardClass: 'bg-indigo-900/30 backdrop-blur-md border border-indigo-500/30 shadow-2xl',
    textClass: 'text-white',
    accentClass: 'bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/30',
    badgeClass: 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40',
    borderClass: 'border-indigo-500/30',
    patternType: 'cybermsh'
  },
  botanical: {
    name: 'Organic Sage',
    description: 'Earthy emerald, sage green, and soft cream aesthetics.',
    bgClass: 'bg-[#ECF1ED] text-[#2C3D32]',
    cardClass: 'bg-[#FAFCFA] border border-[#CAD8CE] shadow-lg shadow-[#2C3D32]/5',
    textClass: 'text-[#2C3D32]',
    accentClass: 'bg-[#3A5343] hover:bg-[#2C3D32] text-white',
    badgeClass: 'bg-[#DDE7DF] text-[#3A5343] border border-[#CAD8CE]',
    borderClass: 'border-[#CAD8CE]',
    patternType: 'botanical'
  },
  'halftone-wave': {
    name: 'Retrowave Violet',
    description: 'Dynamic purple waves, synth music energy, and retro dots.',
    bgClass: 'bg-[#120824] text-white',
    cardClass: 'bg-[#1E0F38]/80 backdrop-blur-md border border-purple-500/30 shadow-2xl shadow-purple-900/40',
    textClass: 'text-white',
    accentClass: 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30',
    badgeClass: 'bg-purple-500/20 text-purple-200 border border-purple-500/40',
    borderClass: 'border-purple-500/30',
    patternType: 'waves'
  },
  'neon-glass': {
    name: 'Frosted Emerald',
    description: 'Sleek dark glassmorphism with glowing lime green highlights.',
    bgClass: 'bg-zinc-950 text-white',
    cardClass: 'bg-zinc-900/60 backdrop-blur-2xl border border-emerald-500/30 shadow-[0_8px_32px_rgba(16,185,129,0.1)]',
    textClass: 'text-zinc-100',
    accentClass: 'bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-bold shadow-lg shadow-emerald-400/20',
    badgeClass: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30',
    borderClass: 'border-emerald-500/30',
    patternType: 'glass'
  },
  'monochrome-editorial': {
    name: 'Monochrome Luxe',
    description: 'High-fashion black & white editorial with stark contrast.',
    bgClass: 'bg-black text-white',
    cardClass: 'bg-zinc-900 border border-zinc-800 shadow-2xl',
    textClass: 'text-white',
    accentClass: 'bg-white hover:bg-zinc-200 text-black font-semibold',
    badgeClass: 'bg-zinc-800 text-zinc-300 border border-zinc-700',
    borderClass: 'border-zinc-800',
    patternType: 'mono'
  }
};

export const FONT_PAIRINGS: Record<string, { name: string; titleClass: string; bodyClass: string; badgeClass: string }> = {
  'modern-sans': {
    name: 'Modern Sans (Inter & Outfit)',
    titleClass: 'font-sans font-black tracking-tight',
    bodyClass: 'font-sans font-normal',
    badgeClass: 'font-sans font-semibold tracking-wider uppercase'
  },
  'editorial-serif': {
    name: 'Editorial Luxe (Serif)',
    titleClass: 'font-serif font-bold tracking-normal italic',
    bodyClass: 'font-sans font-light tracking-wide',
    badgeClass: 'font-sans font-medium tracking-widest uppercase text-[10px]'
  },
  'tech-mono': {
    name: 'Tech Brutalist (Mono)',
    titleClass: 'font-mono font-bold tracking-tighter uppercase',
    bodyClass: 'font-mono text-sm',
    badgeClass: 'font-mono font-bold tracking-widest uppercase'
  },
  'grotesk-bold': {
    name: 'Grotesk Display',
    titleClass: 'font-sans font-extrabold tracking-tight uppercase',
    bodyClass: 'font-sans font-medium',
    badgeClass: 'font-sans font-bold tracking-widest uppercase'
  }
};

export const DEFAULT_FLYER: FlyerData = {
  title: 'AI DESIGN STUDIO LAUNCH',
  subtitle: 'Mastering generative workflows for next-gen creative teams & solopreneurs.',
  badge: 'LIVE VIRTUAL KEYNOTE',
  eventType: 'virtual',
  date: 'Thursday, October 24, 2026',
  time: '10:00 AM PST / 1:00 PM EST',
  location: 'Google Meet Live Stage',
  platform: 'Google Meet',
  cta: 'RSVP Free Spot',
  speakers: [
    { id: '1', name: 'Elena Rostova', role: 'Head of AI Design, Vertex Labs' },
    { id: '2', name: 'Marcus Vance', role: 'Lead Product Designer' }
  ],
  themePreset: 'cyberpunk',
  fontPairing: 'modern-sans',
  aspectRatio: '1:1',
  qrCodeUrl: 'https://ai.studio/build',
  socialCaption: '🚀 Ready to level up your design speed? Join our exclusive virtual keynote diving into local generative models and rapid prototyping! RSVP link in bio.',
  hashtags: ['#AIDesign', '#GoogleAI', '#ProductDesign', '#VirtualEvent', '#Creatives']
};

export const STARTER_PRESETS: PresetTemplate[] = [
  {
    id: 'preset-1',
    name: 'AI Masterclass Keynote',
    category: 'Virtual Event',
    description: 'Sleek neon tech layout optimized for webinars & virtual talks.',
    data: {
      title: 'FUTURE OF UX IN AI ERA',
      subtitle: 'How product designers can leverage agentic workflows & generative prototypes.',
      badge: 'VIRTUAL MASTERCLASS',
      eventType: 'virtual',
      date: 'Wednesday, Nov 12, 2026',
      time: '5:00 PM CET / 11:00 AM EST',
      location: 'Zoom Keynote Stream',
      platform: 'Zoom',
      cta: 'Claim Your Pass',
      themePreset: 'corporate-blue',
      fontPairing: 'modern-sans',
      speakers: [
        { id: 's1', name: 'Sarah Jenkins', role: 'Staff Designer @ Cloud' }
      ]
    }
  },
  {
    id: 'preset-2',
    name: 'Creative Meetup & Coffee',
    category: 'Community Meetup',
    description: 'Warm, welcoming sunset aesthetic for in-person gatherings.',
    data: {
      title: 'DESIGNERS & COFFEE SF',
      subtitle: 'Casual morning networking, portfolio feedback, and espresso tasting.',
      badge: 'IN-PERSON MEETUP',
      eventType: 'physical',
      date: 'Saturday, Sept 18, 2026',
      time: '9:30 AM - 12:00 PM PST',
      location: 'Sightglass Coffee, 7th St SF',
      platform: 'Physical',
      cta: 'Get Directions',
      themePreset: 'minimal-sunset',
      fontPairing: 'editorial-serif',
      speakers: [
        { id: 's2', name: 'Community Host', role: 'SF Design Guild' }
      ]
    }
  },
  {
    id: 'preset-3',
    name: 'Synthwave Album Party',
    category: 'Music / Party',
    description: 'Bold retrowave purple glow for parties and DJ sets.',
    data: {
      title: 'MIDNIGHT FREQUENCIES',
      subtitle: 'Live audio-visual synth immersion with procedural laser projections.',
      badge: 'LIVE CONCERT',
      eventType: 'physical',
      date: 'Friday, Dec 31, 2026',
      time: '10:00 PM TILL LATE',
      location: 'The Echo Lounge, Los Angeles',
      platform: 'Physical',
      cta: 'Buy Tickets ($20)',
      themePreset: 'halftone-wave',
      fontPairing: 'grotesk-bold',
      speakers: [
        { id: 's3', name: 'DJ Kinetix', role: 'Headliner' },
        { id: 's4', name: 'VaporPulse', role: 'Live Visuals' }
      ]
    }
  },
  {
    id: 'preset-4',
    name: 'Sustainable Architecture Talk',
    category: 'Workshop',
    description: 'Clean organic botanical feel with earth tones.',
    data: {
      title: 'ECO DESIGN WORKSHOP',
      subtitle: 'Hands-on exploration of bio-based materials and passive solar design.',
      badge: 'HANDS-ON LAB',
      eventType: 'hybrid',
      date: 'Tuesday, Oct 5, 2026',
      time: '2:00 PM EST',
      location: 'Green Building Hub & YouTube Live',
      platform: 'YouTube',
      cta: 'Join Workshop',
      themePreset: 'botanical',
      fontPairing: 'editorial-serif',
      speakers: [
        { id: 's5', name: 'Dr. Aris Thorne', role: 'EcoArchitects Founder' }
      ]
    }
  }
];
