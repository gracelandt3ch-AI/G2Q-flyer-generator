import React, { forwardRef } from 'react';
import { AspectRatio, FlyerData } from '../types';
import { FONT_PAIRINGS, THEME_CONFIGS } from '../data';
import { ProceduralArtwork } from './ProceduralArtwork';
import { Calendar, Clock, MapPin, Video, Sparkles, QrCode, ExternalLink, ArrowRight } from 'lucide-react';

interface FlyerCanvasProps {
  data: FlyerData;
  scale?: number;
}

export const FlyerCanvas = forwardRef<HTMLDivElement, FlyerCanvasProps>(({ data, scale = 1 }, ref) => {
  const theme = THEME_CONFIGS[data.themePreset] || THEME_CONFIGS.cyberpunk;
  const fonts = FONT_PAIRINGS[data.fontPairing] || FONT_PAIRINGS['modern-sans'];

  // Aspect ratio dimensions mapping (base width 600px)
  const aspectStyles: Record<AspectRatio, { width: string; minHeight: string; padding: string }> = {
    '1:1': { width: '600px', minHeight: '600px', padding: 'p-10' },
    '4:5': { width: '600px', minHeight: '750px', padding: 'p-12' },
    '9:16': { width: '450px', minHeight: '800px', padding: 'p-10' },
    '16:9': { width: '800px', minHeight: '450px', padding: 'p-10' }
  };

  const currentAspect = aspectStyles[data.aspectRatio] || aspectStyles['1:1'];

  const isVirtual = data.eventType === 'virtual' || data.platform !== 'Physical';
  const isBauhaus = data.themePreset === 'bauhaus';
  const isMinimal = data.themePreset === 'minimal-sunset' || data.themePreset === 'botanical';

  return (
    <div
      ref={ref}
      id="flyer-export-target"
      className={`relative overflow-hidden flex flex-col justify-between shadow-2xl transition-all duration-300 ${theme.bgClass} ${currentAspect.padding}`}
      style={{
        width: currentAspect.width,
        minHeight: currentAspect.minHeight,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        backgroundColor: data.customBgColor || undefined,
        color: data.customTextColor || undefined
      }}
    >
      {/* Background Procedural Generative Art Layer */}
      <ProceduralArtwork preset={data.themePreset} customBg={data.customBgColor} />

      {/* Top Bar: Badge & Event Platform */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        {data.badge && (
          <div className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md transition-all ${theme.badgeClass} ${fonts.badgeClass}`}>
            {data.badge}
          </div>
        )}

        <div className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full ${isBauhaus ? 'bg-[#1A1A1A] text-white' : 'bg-black/20 backdrop-blur-md border border-white/10'}`}>
          {isVirtual ? <Video className="w-3.5 h-3.5 text-cyan-400" /> : <MapPin className="w-3.5 h-3.5 text-orange-400" />}
          <span>{data.platform || (isVirtual ? 'Virtual Stream' : 'In-Person Venue')}</span>
        </div>
      </div>

      {/* Central Content: Title, Subtitle, Speakers */}
      <div className="relative z-10 my-auto py-8 flex flex-col justify-center gap-6">
        <div className="space-y-3">
          <h1 
            className={`text-4xl sm:text-5xl leading-[1.1] font-extrabold uppercase break-words drop-shadow-sm ${fonts.titleClass}`}
            style={{ color: data.customTextColor || undefined }}
          >
            {data.title || 'UNTITLED EVENT'}
          </h1>
          {data.subtitle && (
            <p className={`text-lg sm:text-xl opacity-90 leading-relaxed max-w-[90%] ${fonts.bodyClass}`}>
              {data.subtitle}
            </p>
          )}
        </div>

        {/* Speakers Grid */}
        {data.speakers && data.speakers.length > 0 && (
          <div className="pt-2">
            <div className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2.5">
              Featuring Keynote Speakers
            </div>
            <div className={`grid gap-3 ${data.speakers.length > 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
              {data.speakers.map((spk, i) => (
                <div 
                  key={spk.id || i}
                  className={`p-3 rounded-xl flex items-center gap-3 transition-all ${theme.cardClass}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm uppercase shrink-0 ${isBauhaus ? 'bg-[#1A1A1A] text-white' : 'bg-gradient-to-tr from-cyan-500 to-fuchsia-500 text-white shadow-md'}`}>
                    {spk.name ? spk.name.charAt(0) : '?'}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate leading-tight">{spk.name || 'Speaker Name'}</div>
                    <div className="text-xs opacity-75 truncate leading-snug">{spk.role || 'Guest Expert'}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Info Box: Date, Time, Location & CTA Button */}
      <div className={`relative z-10 p-5 rounded-2xl ${theme.cardClass}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 text-sm min-w-0">
            <div className="flex items-center gap-2.5 font-semibold">
              <Calendar className="w-4 h-4 shrink-0 text-cyan-400" />
              <span className="truncate">{data.date || 'Date TBD'}</span>
            </div>
            <div className="flex items-center gap-2.5 opacity-85">
              <Clock className="w-4 h-4 shrink-0 text-fuchsia-400" />
              <span className="truncate">{data.time || 'Time TBD'}</span>
            </div>
            <div className="flex items-center gap-2.5 opacity-85">
              <MapPin className="w-4 h-4 shrink-0 text-emerald-400" />
              <span className="truncate">{data.location || 'Location Link'}</span>
            </div>
          </div>

          {/* CTA & QR Code */}
          <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
            {data.qrCodeUrl && (
              <div className="p-2 bg-white rounded-xl shadow-md border border-black/5 shrink-0 hidden sm:block" title="Scan to Register">
                <QrCode className="w-10 h-10 text-slate-900" />
              </div>
            )}
            
            {data.cta && (
              <div 
                className={`px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider flex items-center gap-2 transition-transform cursor-pointer shrink-0 ${theme.accentClass}`}
                style={{ backgroundColor: data.customAccentColor || undefined }}
              >
                <span>{data.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

FlyerCanvas.displayName = 'FlyerCanvas';
