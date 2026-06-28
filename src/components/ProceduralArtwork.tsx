import React from 'react';
import { ThemePreset } from '../types';

interface ProceduralArtworkProps {
  preset: ThemePreset;
  customBg?: string;
}

export const ProceduralArtwork: React.FC<ProceduralArtworkProps> = ({ preset, customBg }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" style={{ backgroundColor: customBg }}>
      {/* SVG Noise Filter shared across all themes */}
      <svg className="hidden">
        <filter id="procedural-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.04 0" />
        </filter>
      </svg>

      {/* Cyberpunk Neon Theme */}
      {preset === 'cyberpunk' && (
        <div className="absolute inset-0 bg-slate-950">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-fuchsia-600/30 blur-[100px] animate-pulse" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-cyan-500/30 blur-[100px]" />
          
          {/* Cyan Perspective Grid */}
          <div 
            className="absolute inset-0 opacity-20" 
            style={{
              backgroundImage: `linear-gradient(to right, rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,182,212,0.3) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />
          {/* Tech Accent Rings */}
          <svg className="absolute right-0 top-1/4 w-72 h-72 text-cyan-500/20 stroke-current fill-none animate-[spin_60s_linear_infinite]" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" strokeWidth="0.5" strokeDasharray="4 2" />
            <circle cx="50" cy="50" r="30" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="20" strokeWidth="0.3" strokeDasharray="2 6" />
          </svg>
        </div>
      )}

      {/* Minimal Sunset Theme */}
      {preset === 'minimal-sunset' && (
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-100/60 to-rose-200/80">
          <div className="absolute top-1/4 right-10 w-72 h-72 rounded-full bg-gradient-to-tr from-amber-400 to-rose-400 opacity-40 blur-[60px]" />
          <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-orange-300 opacity-30 blur-[80px]" />
          {/* Subtle noise overlay */}
          <div className="absolute inset-0 opacity-40" style={{ filter: 'url(#procedural-noise)' }} />
          {/* Elegant Sun Orb */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border border-orange-300/60 bg-gradient-to-b from-amber-200/40 to-transparent" />
        </div>
      )}

      {/* Bauhaus Modern Theme */}
      {preset === 'bauhaus' && (
        <div className="absolute inset-0 bg-[#F4F4F0]">
          {/* Bold Geometric Shapes */}
          <div className="absolute -top-12 right-8 w-48 h-48 rounded-full bg-[#FFB703] opacity-90 border-2 border-[#1A1A1A]" />
          <div className="absolute bottom-16 -left-10 w-44 h-64 bg-[#E63946] transform rotate-12 opacity-90 border-2 border-[#1A1A1A]" />
          <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-[#219EBC] opacity-80 rounded-br-full border-2 border-[#1A1A1A]" />
          {/* Stark Diagonal Lines */}
          <svg className="absolute inset-0 w-full h-full text-[#1A1A1A]/15 stroke-current" strokeWidth="1.5">
            <line x1="0" y1="100%" x2="100%" y2="0" />
            <line x1="20%" y1="100%" x2="100%" y2="20%" />
            <line x1="0" y1="80%" x2="80%" y2="0" />
          </svg>
        </div>
      )}

      {/* Corporate / Tech Summit Blue Theme */}
      {preset === 'corporate-blue' && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-indigo-600/20 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/15 blur-[90px]" />
          {/* Hexagonal Mesh Vector */}
          <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hex-pattern" width="40" height="69.282" patternUnits="userSpaceOnUse" patternTransform="scale(1)">
                <path d="M 40 0 L 20 11.547 L 0 0 L 0 23.094 L 20 34.641 L 40 23.094 Z M 0 34.641 L 20 46.188 L 0 57.735 L 0 80.829 L 20 92.376 L 40 80.829 L 40 57.735 L 20 46.188 Z" fill="none" stroke="#818cf8" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-pattern)" />
          </svg>
        </div>
      )}

      {/* Botanical Organic Sage Theme */}
      {preset === 'botanical' && (
        <div className="absolute inset-0 bg-[#ECF1ED]">
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#CAD8CE]/60 blur-2xl" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-[#A3B8AB]/40 blur-3xl" />
          {/* Abstract Leaf Waves */}
          <svg className="absolute right-0 bottom-0 w-80 h-80 text-[#3A5343]/15 fill-current" viewBox="0 0 200 200">
            <path d="M45.7,-70.5C58.9,-62.5,69.3,-49.4,75.9,-34.7C82.5,-20,85.4,-3.7,82.8,11.5C80.2,26.7,72.1,40.8,61.1,51.8C50.1,62.8,36.2,70.7,21.1,75.3C6,79.9,-10.3,81.2,-25.1,76.6C-39.9,72,-53.2,61.5,-63.3,48.4C-73.4,35.3,-80.3,19.6,-81.4,3.3C-82.5,-13,-77.8,-29.9,-68.5,-43.5C-59.2,-57.1,-45.3,-67.4,-30.9,-74.5C-16.5,-81.6,-1.6,-85.5,13.8,-84.3C29.2,-83.1,44.6,-76.8,45.7,-70.5Z" transform="translate(140 140) scale(0.9)" />
          </svg>
          <svg className="absolute left-0 top-0 w-64 h-64 text-[#52705C]/10 fill-current" viewBox="0 0 200 200">
            <path d="M39.9,-65.7C54.1,-55.9,69.7,-46.9,76.9,-33.8C84.1,-20.7,82.9,-3.5,78.2,12C73.5,27.5,65.3,41.3,53.8,51.9C42.3,62.5,27.5,69.9,11.7,73.5C-4.1,77.1,-20.9,76.9,-35.8,71.1C-50.7,65.3,-63.7,53.9,-72.1,39.6C-80.5,25.3,-84.3,8.1,-82,-7.9C-79.7,-23.9,-71.3,-38.7,-60,-49C-48.7,-59.3,-34.5,-65.1,-20.5,-68C-6.5,-70.9,7.3,-70.9,20.8,-68.9C34.3,-66.9,47.5,-62.9,39.9,-65.7Z" transform="translate(60 60) scale(0.8)" />
          </svg>
        </div>
      )}

      {/* Retrowave Halftone Wave Theme */}
      {preset === 'halftone-wave' && (
        <div className="absolute inset-0 bg-[#120824]">
          {/* Retrowave Sun */}
          <div className="absolute top-16 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-gradient-to-t from-fuchsia-600 via-amber-500 to-yellow-300 opacity-80 blur-[2px]">
            {/* Sun horizontal cuts */}
            <div className="absolute bottom-4 inset-x-0 h-1 bg-[#120824]" />
            <div className="absolute bottom-8 inset-x-0 h-1.5 bg-[#120824]" />
            <div className="absolute bottom-13 inset-x-0 h-2 bg-[#120824]" />
            <div className="absolute bottom-19 inset-x-0 h-3 bg-[#120824]" />
            <div className="absolute bottom-26 inset-x-0 h-4 bg-[#120824]" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#120824]/60 to-[#120824]" />
          {/* Neon Purple Ambient Glow */}
          <div className="absolute bottom-0 inset-x-0 h-64 bg-purple-600/30 blur-[100px]" />
        </div>
      )}

      {/* Frosted Neon Glass Theme */}
      {preset === 'neon-glass' && (
        <div className="absolute inset-0 bg-zinc-950">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/30 blur-[110px]" />
          <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full bg-teal-500/20 blur-[90px]" />
          {/* Fine Dots Pattern */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(rgba(16,185,129,0.4) 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />
        </div>
      )}

      {/* Monochrome Editorial Theme */}
      {preset === 'monochrome-editorial' && (
        <div className="absolute inset-0 bg-black">
          {/* High Fashion Geometric Frames */}
          <div className="absolute inset-6 border border-zinc-800 opacity-60 pointer-events-none" />
          <div className="absolute inset-8 border border-zinc-800/40 opacity-40 pointer-events-none" />
          {/* Stark White Accent Circle */}
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full border border-zinc-800 bg-zinc-900/40" />
          <div className="absolute top-10 right-10 w-16 h-1 bg-white opacity-40" />
        </div>
      )}
    </div>
  );
};
