import React, { useState } from 'react';
import { EventType, FlyerData, Speaker } from '../types';
import { Sparkles, Plus, Trash2, Calendar, Clock, MapPin, Video, User, MessageSquare, Wand2, Loader2, Tag, ChevronDown, Check } from 'lucide-react';

interface ContentSidebarProps {
  data: FlyerData;
  onChange: (updated: Partial<FlyerData>) => void;
}

export const ContentSidebar: React.FC<ContentSidebarProps> = ({ data, onChange }) => {
  const [magicPrompt, setMagicPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [enhancingField, setEnhancingField] = useState<string | null>(null);
  const [enhanceOptions, setEnhanceOptions] = useState<{ field: string; options: string[] } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Call Server-Side Gemini API to generate entire flyer copy from prompt
  const handleMagicGenerate = async () => {
    if (!magicPrompt.trim()) return;
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/generate-flyer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: magicPrompt, eventType: data.eventType })
      });
      const result = await res.json();
      if (!res.ok || result.error) {
        throw new Error(result.error || 'Failed to generate content');
      }
      if (result.success && result.data) {
        const d = result.data;
        onChange({
          title: d.title || data.title,
          subtitle: d.subtitle || data.subtitle,
          badge: d.badge || data.badge,
          date: d.date || data.date,
          time: d.time || data.time,
          location: d.location || data.location,
          platform: d.platform || data.platform,
          cta: d.cta || data.cta,
          speakers: d.speakers ? d.speakers.map((s: any, idx: number) => ({
            id: `gen-${idx}-${Date.now()}`,
            name: s.name || '',
            role: s.role || ''
          })) : data.speakers,
          themePreset: d.themePreset || data.themePreset,
          fontPairing: d.fontPairing || data.fontPairing,
          socialCaption: d.socialCaption || data.socialCaption,
          hashtags: d.hashtags || data.hashtags
        });
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Could not reach AI service. Please check your Gemini API key.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Call API to enhance headline or subtitle with 3 catchy alternatives
  const handleEnhanceField = async (field: 'title' | 'subtitle' | 'cta') => {
    const currentText = data[field];
    if (!currentText) return;
    setEnhancingField(field);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/enhance-copy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: currentText, field, style: 'punchy and professional' })
      });
      const result = await res.json();
      if (res.ok && result.options && result.options.length > 0) {
        setEnhanceOptions({ field, options: result.options });
      }
    } catch (err: any) {
      setErrorMsg('Failed to enhance text.');
    } finally {
      setEnhancingField(null);
    }
  };

  const addSpeaker = () => {
    const newSpk: Speaker = {
      id: `spk-${Date.now()}`,
      name: 'New Speaker',
      role: 'Special Guest'
    };
    onChange({ speakers: [...(data.speakers || []), newSpk] });
  };

  const updateSpeaker = (index: number, field: keyof Speaker, val: string) => {
    const updated = [...(data.speakers || [])];
    updated[index] = { ...updated[index], [field]: val };
    onChange({ speakers: updated });
  };

  const removeSpeaker = (index: number) => {
    const updated = [...(data.speakers || [])];
    updated.splice(index, 1);
    onChange({ speakers: updated });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* AI Magic Flyer Generator Studio Box */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-900/40 via-purple-900/30 to-pink-900/30 border border-indigo-500/30 shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm">
          <Wand2 className="w-4 h-4 text-fuchsia-400 animate-pulse" />
          <span>✨ AI Magic Flyer Assist</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Type a rough description of your virtual talk, physical meetup, or party. Gemini AI will write punchy copy and configure design tokens instantly.
        </p>
        
        <div className="space-y-2.5">
          <textarea
            value={magicPrompt}
            onChange={(e) => setMagicPrompt(e.target.value)}
            placeholder="e.g., A virtual masterclass on AI agentic design next Friday at 4 PM hosted by Sarah Vance from Vertex Labs..."
            rows={3}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none"
          />
          
          {errorMsg && (
            <div className="text-xs text-rose-400 bg-rose-950/50 p-2.5 rounded-lg border border-rose-500/30 leading-snug">
              ⚠️ {errorMsg}
            </div>
          )}

          <button
            onClick={handleMagicGenerate}
            disabled={isGenerating || !magicPrompt.trim()}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-90 disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-purple-500/20"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Crafting Flyer Copy & Art...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Auto-Generate Flyer Content</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Core Event Information */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-cyan-400" />
          <span>Core Event Details</span>
        </h3>

        {/* Headline / Title */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">Event Headline (Title)</label>
            <button
              onClick={() => handleEnhanceField('title')}
              disabled={enhancingField === 'title'}
              className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer transition-colors"
              title="Get 3 AI Rewrite suggestions"
            >
              {enhancingField === 'title' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
              <span>AI Enhance</span>
            </button>
          </div>
          <input
            type="text"
            value={data.title}
            onChange={(e) => onChange({ title: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors font-bold"
            placeholder="e.g. AI DESIGN MASTERCLASS"
          />
          
          {/* Enhanced Suggestions Popup */}
          {enhanceOptions?.field === 'title' && (
            <div className="p-3 bg-slate-800 rounded-xl border border-indigo-500/40 space-y-2 mt-2">
              <div className="text-[10px] font-bold text-indigo-300 uppercase flex justify-between">
                <span>✨ Choose an AI Rewrite</span>
                <span className="cursor-pointer text-slate-400 hover:text-white" onClick={() => setEnhanceOptions(null)}>✕</span>
              </div>
              <div className="space-y-1.5">
                {enhanceOptions.options.map((opt, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      onChange({ title: opt });
                      setEnhanceOptions(null);
                    }}
                    className="p-2 bg-slate-900 hover:bg-indigo-950/80 rounded-lg text-xs text-slate-200 cursor-pointer border border-slate-700 hover:border-indigo-500/50 transition-colors flex items-center justify-between group"
                  >
                    <span>{opt}</span>
                    <Check className="w-3 h-3 text-indigo-400 opacity-0 group-hover:opacity-100 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Subtitle */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">Subtitle / Value Proposition</label>
            <button
              onClick={() => handleEnhanceField('subtitle')}
              disabled={enhancingField === 'subtitle'}
              className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer transition-colors"
            >
              {enhancingField === 'subtitle' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
              <span>AI Enhance</span>
            </button>
          </div>
          <textarea
            value={data.subtitle}
            onChange={(e) => onChange({ subtitle: e.target.value })}
            rows={2}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors resize-none"
            placeholder="Brief explanation of what attendees will learn or experience..."
          />
          {enhanceOptions?.field === 'subtitle' && (
            <div className="p-3 bg-slate-800 rounded-xl border border-indigo-500/40 space-y-2 mt-2">
              <div className="text-[10px] font-bold text-indigo-300 uppercase flex justify-between">
                <span>✨ Choose Subtitle Suggestion</span>
                <span className="cursor-pointer text-slate-400" onClick={() => setEnhanceOptions(null)}>✕</span>
              </div>
              <div className="space-y-1.5">
                {enhanceOptions.options.map((opt, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      onChange({ subtitle: opt });
                      setEnhanceOptions(null);
                    }}
                    className="p-2 bg-slate-900 hover:bg-indigo-950/80 rounded-lg text-xs text-slate-200 cursor-pointer border border-slate-700 hover:border-indigo-500/50 transition-colors flex items-center justify-between group"
                  >
                    <span>{opt}</span>
                    <Check className="w-3 h-3 text-indigo-400 opacity-0 group-hover:opacity-100 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Badge & Event Type */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Category Badge</label>
            <input
              type="text"
              value={data.badge}
              onChange={(e) => onChange({ badge: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
              placeholder="e.g. KEYNOTE TALK"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Event Mode</label>
            <select
              value={data.eventType}
              onChange={(e) => onChange({ eventType: e.target.value as EventType })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="virtual">🌐 Virtual Event</option>
              <option value="physical">📍 Physical Venue</option>
              <option value="hybrid">✨ Hybrid Program</option>
            </select>
          </div>
        </div>
      </div>

      {/* Date, Time & Location */}
      <div className="space-y-4 pt-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-fuchsia-400" />
          <span>Schedule & Venue</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Calendar className="w-3 h-3 text-cyan-400" /> Date
            </label>
            <input
              type="text"
              value={data.date}
              onChange={(e) => onChange({ date: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
              placeholder="Saturday, Nov 15, 2026"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-fuchsia-400" /> Time
            </label>
            <input
              type="text"
              value={data.time}
              onChange={(e) => onChange({ time: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
              placeholder="5:00 PM PST"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-emerald-400" /> Venue / Stage
            </label>
            <input
              type="text"
              value={data.location}
              onChange={(e) => onChange({ location: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
              placeholder="Google Meet or Moscone Center"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Video className="w-3 h-3 text-cyan-400" /> Platform App
            </label>
            <input
              type="text"
              value={data.platform}
              onChange={(e) => onChange({ platform: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
              placeholder="Zoom, Google Meet, Discord..."
            />
          </div>
        </div>
      </div>

      {/* Keynote Speakers Manager */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <User className="w-3.5 h-3.5 text-indigo-400" />
            <span>Keynote Speakers ({data.speakers?.length || 0})</span>
          </h3>
          <button
            onClick={addSpeaker}
            className="text-xs px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 flex items-center gap-1 cursor-pointer transition-colors font-semibold"
          >
            <Plus className="w-3 h-3" /> Add Speaker
          </button>
        </div>

        <div className="space-y-3">
          {data.speakers && data.speakers.map((spk, idx) => (
            <div key={spk.id || idx} className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-indigo-400 shrink-0 uppercase">
                {spk.name ? spk.name.charAt(0) : '?'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1 min-w-0">
                <input
                  type="text"
                  value={spk.name}
                  onChange={(e) => updateSpeaker(idx, 'name', e.target.value)}
                  placeholder="Speaker Name"
                  className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="text"
                  value={spk.role}
                  onChange={(e) => updateSpeaker(idx, 'role', e.target.value)}
                  placeholder="Title & Company"
                  className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>
              <button
                onClick={() => removeSpeaker(idx)}
                className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 rounded-lg cursor-pointer transition-colors shrink-0"
                title="Remove speaker"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
          {(!data.speakers || data.speakers.length === 0) && (
            <div className="text-xs text-slate-500 italic text-center py-4 bg-slate-900/40 rounded-xl border border-dashed border-slate-800">
              No speakers added yet. Click "Add Speaker" to list event guests.
            </div>
          )}
        </div>
      </div>

      {/* Action Button & Registration Link */}
      <div className="space-y-4 pt-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
          <span>Call to Action (CTA)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Button Label</label>
            <input
              type="text"
              value={data.cta}
              onChange={(e) => onChange({ cta: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold focus:outline-none focus:border-cyan-500"
              placeholder="e.g. RSVP FREE SPOT"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">QR Code Link (URL)</label>
            <input
              type="text"
              value={data.qrCodeUrl || ''}
              onChange={(e) => onChange({ qrCodeUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
              placeholder="https://lu.ma/my-event"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
