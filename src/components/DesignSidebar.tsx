import React from 'react';
import { AspectRatio, FlyerData, FontPairing, ThemePreset } from '../types';
import { FONT_PAIRINGS, THEME_CONFIGS } from '../data';
import { Palette, Type, LayoutGrid, Sparkles, RefreshCw } from 'lucide-react';

interface DesignSidebarProps {
  data: FlyerData;
  onChange: (updated: Partial<FlyerData>) => void;
}

export const DesignSidebar: React.FC<DesignSidebarProps> = ({ data, onChange }) => {
  const presets: ThemePreset[] = [
    'cyberpunk',
    'minimal-sunset',
    'bauhaus',
    'corporate-blue',
    'botanical',
    'halftone-wave',
    'neon-glass',
    'monochrome-editorial'
  ];

  const aspectRatios: { id: AspectRatio; name: string; icon: string }[] = [
    { id: '1:1', name: 'Square (1:1)', icon: '📱' },
    { id: '4:5', name: 'Portrait (4:5)', icon: '📸' },
    { id: '9:16', name: 'Story/Reel (9:16)', icon: '⚡' },
    { id: '16:9', name: 'Banner (16:9)', icon: '🖥️' }
  ];

  const fontKeys: FontPairing[] = ['modern-sans', 'editorial-serif', 'tech-mono', 'grotesk-bold'];

  const resetColors = () => {
    onChange({
      customBgColor: undefined,
      customTextColor: undefined,
      customAccentColor: undefined
    });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Theme Presets */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Palette className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Artwork & Visual Mood</span>
          </h3>
          { (data.customBgColor || data.customTextColor || data.customAccentColor) && (
            <button
              onClick={resetColors}
              className="text-[10px] text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer transition-colors"
              title="Reset color overrides"
            >
              <RefreshCw className="w-3 h-3" /> Reset Colors
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {presets.map((pKey) => {
            const t = THEME_CONFIGS[pKey];
            const isSelected = data.themePreset === pKey;
            return (
              <div
                key={pKey}
                onClick={() => onChange({ themePreset: pKey })}
                className={`p-3 rounded-xl cursor-pointer transition-all border flex flex-col justify-between h-24 relative overflow-hidden group ${
                  isSelected
                    ? 'bg-slate-800 border-cyan-400 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-400'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                {/* Visual preview dot */}
                <div className="flex items-center justify-between z-10">
                  <span className="font-bold text-xs text-white leading-tight">{t.name}</span>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />}
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug z-10">
                  {t.description}
                </p>
                {/* Subtle background glow */}
                <div className={`absolute -bottom-6 -right-6 w-16 h-16 rounded-full opacity-30 blur-xl ${
                  pKey === 'cyberpunk' ? 'bg-fuchsia-500' :
                  pKey === 'minimal-sunset' ? 'bg-orange-500' :
                  pKey === 'bauhaus' ? 'bg-yellow-500' :
                  pKey === 'botanical' ? 'bg-emerald-600' :
                  pKey === 'halftone-wave' ? 'bg-purple-500' : 'bg-blue-500'
                }`} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Aspect Ratio Selector */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <LayoutGrid className="w-3.5 h-3.5 text-fuchsia-400" />
          <span>Canvas Aspect Ratio</span>
        </h3>

        <div className="grid grid-cols-2 gap-3">
          {aspectRatios.map((r) => {
            const isSelected = data.aspectRatio === r.id;
            return (
              <div
                key={r.id}
                onClick={() => onChange({ aspectRatio: r.id })}
                className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center gap-3 ${
                  isSelected
                    ? 'bg-indigo-950/60 border-indigo-400 text-white shadow-md'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <span className="text-xl">{r.icon}</span>
                <div>
                  <div className="font-bold text-xs">{r.name}</div>
                  <div className="text-[10px] text-slate-400">
                    {r.id === '1:1' ? 'IG / LinkedIn' : r.id === '4:5' ? 'IG Feed' : r.id === '9:16' ? 'TikTok / Story' : 'Banner'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Typography / Font Pairings */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Type className="w-3.5 h-3.5 text-emerald-400" />
          <span>Typography Suite</span>
        </h3>

        <div className="space-y-2.5">
          {fontKeys.map((fKey) => {
            const f = FONT_PAIRINGS[fKey];
            const isSelected = data.fontPairing === fKey;
            return (
              <div
                key={fKey}
                onClick={() => onChange({ fontPairing: fKey })}
                className={`p-3.5 rounded-xl cursor-pointer transition-all border flex items-center justify-between ${
                  isSelected
                    ? 'bg-slate-800 border-emerald-400 shadow-md text-white'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className={`text-sm ${f.titleClass.includes('mono') ? 'font-mono font-bold' : f.titleClass.includes('serif') ? 'font-serif font-bold' : 'font-sans font-bold'}`}>
                    {f.name}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {fKey === 'modern-sans' ? 'Clean geometric sans headlines' :
                     fKey === 'editorial-serif' ? 'High-end magazine aesthetic' :
                     fKey === 'tech-mono' ? 'Code & tech developer look' : 'Stark bold display impact'}
                  </div>
                </div>
                <span className="text-xs font-mono opacity-40">Aa</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Color Overrides */}
      <div className="space-y-4 pt-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Local Procedural Color Tuning</span>
        </h3>

        <div className="grid grid-cols-3 gap-3 bg-slate-900/40 p-4 rounded-2xl border border-slate-800">
          <div className="space-y-1.5 text-center">
            <label className="text-[11px] font-medium text-slate-300 block truncate">Canvas Bg</label>
            <div className="relative inline-block w-8 h-8 rounded-full overflow-hidden border border-slate-600 cursor-pointer shadow-sm">
              <input
                type="color"
                value={data.customBgColor || '#0f172a'}
                onChange={(e) => onChange({ customBgColor: e.target.value })}
                className="absolute -inset-2 w-12 h-12 cursor-pointer border-0"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-center">
            <label className="text-[11px] font-medium text-slate-300 block truncate">Text Color</label>
            <div className="relative inline-block w-8 h-8 rounded-full overflow-hidden border border-slate-600 cursor-pointer shadow-sm">
              <input
                type="color"
                value={data.customTextColor || '#ffffff'}
                onChange={(e) => onChange({ customTextColor: e.target.value })}
                className="absolute -inset-2 w-12 h-12 cursor-pointer border-0"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-center">
            <label className="text-[11px] font-medium text-slate-300 block truncate">CTA Accent</label>
            <div className="relative inline-block w-8 h-8 rounded-full overflow-hidden border border-slate-600 cursor-pointer shadow-sm">
              <input
                type="color"
                value={data.customAccentColor || '#06b6d4'}
                onChange={(e) => onChange({ customAccentColor: e.target.value })}
                className="absolute -inset-2 w-12 h-12 cursor-pointer border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
