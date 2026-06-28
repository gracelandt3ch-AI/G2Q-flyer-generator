import React, { useState } from 'react';
import { FlyerData, PresetTemplate } from './types';
import { DEFAULT_FLYER, STARTER_PRESETS } from './data';
import { ContentSidebar } from './components/ContentSidebar';
import { DesignSidebar } from './components/DesignSidebar';
import { FlyerCanvas } from './components/FlyerCanvas';
import { ExportModal } from './components/ExportModal';
import { Sparkles, Download, Palette, FileText, LayoutTemplate, ZoomIn, ZoomOut, RotateCcw, Award, Check, Video, MapPin, Share2 } from 'lucide-react';

export default function App() {
  const [flyer, setFlyer] = useState<FlyerData>(DEFAULT_FLYER);
  const [activeTab, setActiveTab] = useState<'content' | 'design' | 'presets'>('content');
  const [scale, setScale] = useState<number>(0.85);
  const [isExportOpen, setIsExportOpen] = useState(false);

  const handleUpdate = (updated: Partial<FlyerData>) => {
    setFlyer((prev) => ({ ...prev, ...updated }));
  };

  const loadPreset = (preset: PresetTemplate) => {
    setFlyer((prev) => ({
      ...prev,
      ...preset.data,
      title: preset.data.title || prev.title,
      subtitle: preset.data.subtitle || prev.subtitle,
      badge: preset.data.badge || prev.badge,
      eventType: preset.data.eventType || prev.eventType,
      date: preset.data.date || prev.date,
      time: preset.data.time || prev.time,
      location: preset.data.location || prev.location,
      platform: preset.data.platform || prev.platform,
      cta: preset.data.cta || prev.cta,
      speakers: preset.data.speakers || prev.speakers,
      themePreset: preset.data.themePreset || prev.themePreset,
      fontPairing: preset.data.fontPairing || prev.fontPairing
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Header Navigation */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl px-4 lg:px-8 flex items-center justify-between z-30 sticky top-0">
        <div className="flex items-center gap-3.5">
          {/* G2Q Crown Logo Badge */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 via-zinc-800 to-slate-900 border border-amber-500/40 flex items-center justify-center shadow-lg shadow-amber-500/10 shrink-0">
            <svg className="w-6 h-6 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5ZM19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z" />
            </svg>
          </div>
          <div>
            <h1 className="font-extrabold text-sm sm:text-base tracking-tight flex items-center gap-2">
              <span className="bg-gradient-to-r from-white via-slate-200 to-amber-300 bg-clip-text text-transparent font-black tracking-wide">G2Q DESIGNS</span>
            </h1>
            <p className="text-[11px] text-slate-400 hidden sm:block leading-none mt-0.5 font-medium">
              Standalone AI Flyer Studio • Virtual & Physical Events
            </p>
          </div>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExportOpen(true)}
            className="py-2 px-4 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 hover:opacity-90 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all shadow-lg shadow-cyan-500/20"
          >
            <Download className="w-4 h-4" />
            <span>Export & Share Flyer</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Grid */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Left Control Panel */}
        <aside className="w-full lg:w-[420px] xl:w-[450px] border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-900/40 flex flex-col h-[50vh] lg:h-auto overflow-hidden shrink-0">
          {/* Navigation Tabs */}
          <div className="grid grid-cols-3 p-3 border-b border-slate-800 gap-2 shrink-0 bg-slate-900/60">
            <button
              onClick={() => setActiveTab('content')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                activeTab === 'content'
                  ? 'bg-slate-800 text-cyan-400 border border-cyan-500/30 shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Content</span>
            </button>

            <button
              onClick={() => setActiveTab('design')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                activeTab === 'design'
                  ? 'bg-slate-800 text-cyan-400 border border-cyan-500/30 shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Design</span>
            </button>

            <button
              onClick={() => setActiveTab('presets')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                activeTab === 'presets'
                  ? 'bg-slate-800 text-cyan-400 border border-cyan-500/30 shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <LayoutTemplate className="w-3.5 h-3.5" />
              <span>Templates</span>
            </button>
          </div>

          {/* Tab Content Area */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-6 custom-scrollbar">
            {activeTab === 'content' && (
              <ContentSidebar data={flyer} onChange={handleUpdate} />
            )}

            {activeTab === 'design' && (
              <DesignSidebar data={flyer} onChange={handleUpdate} />
            )}

            {activeTab === 'presets' && (
              <div className="space-y-4 pb-12">
                <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 mb-4">
                  <h3 className="text-xs font-bold text-indigo-300 uppercase flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span>Instant Event Starters</span>
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Pick a handcrafted preset to populate both content and procedural artwork styling.
                  </p>
                </div>

                <div className="space-y-3">
                  {STARTER_PRESETS.map((preset) => (
                    <div
                      key={preset.id}
                      onClick={() => {
                        loadPreset(preset);
                        setActiveTab('content');
                      }}
                      className="p-4 bg-slate-900/80 hover:bg-slate-800/90 rounded-2xl border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all space-y-2 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {preset.name}
                        </span>
                        <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                          {preset.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-snug">
                        {preset.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Center Canvas Stage Preview */}
        <main className="flex-1 bg-slate-950 relative flex flex-col items-center justify-center p-6 sm:p-10 overflow-auto custom-scrollbar">
          {/* Zoom Toolbar */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-full px-4 py-1.5 flex items-center gap-3 shadow-2xl">
            <button
              onClick={() => setScale((s) => Math.max(0.4, Number((s - 0.1).toFixed(2))))}
              className="p-1 hover:text-cyan-400 cursor-pointer transition-colors text-slate-300"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            
            <span className="text-xs font-mono font-bold w-12 text-center text-slate-300 select-none">
              {Math.round(scale * 100)}%
            </span>

            <button
              onClick={() => setScale((s) => Math.min(1.5, Number((s + 0.1).toFixed(2))))}
              className="p-1 hover:text-cyan-400 cursor-pointer transition-colors text-slate-300"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <div className="h-3 w-px bg-slate-700 mx-1" />

            <button
              onClick={() => setScale(0.85)}
              className="p-1 hover:text-amber-400 cursor-pointer transition-colors text-slate-400 text-xs font-semibold flex items-center gap-1"
              title="Reset Zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Fit</span>
            </button>
          </div>

          {/* Canvas Wrapper */}
          <div className="my-auto transition-transform flex items-center justify-center">
            <FlyerCanvas data={flyer} scale={scale} />
          </div>
        </main>
      </div>

      {/* Export Modal */}
      <ExportModal
        data={flyer}
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />
    </div>
  );
}
