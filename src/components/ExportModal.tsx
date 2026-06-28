import React, { useState } from 'react';
import { FlyerData } from '../types';
import { toPng, toJpeg } from 'html-to-image';
import confetti from 'canvas-confetti';
import { Download, Copy, Check, Share2, Image as ImageIcon, Sparkles, Loader2, X, FileText } from 'lucide-react';

interface ExportModalProps {
  data: FlyerData;
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ data, isOpen, onClose }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedImg, setCopiedImg] = useState(false);

  if (!isOpen) return null;

  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleDownload = async (format: 'png' | 'jpeg') => {
    const el = document.getElementById('flyer-export-target');
    if (!el) return;
    setIsExporting(true);
    try {
      const dataUrl = format === 'png' 
        ? await toPng(el, { pixelRatio: 3 })
        : await toJpeg(el, { pixelRatio: 3, quality: 0.95 });
      
      const link = document.createElement('a');
      link.download = `${(data.title || 'event-flyer').toLowerCase().replace(/[^a-z0-9]/g, '-')}.${format}`;
      link.href = dataUrl;
      link.click();
      triggerCelebration();
    } catch (err) {
      console.error('Export failed:', err);
      alert('Could not export image. Please try opening in a new tab.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyImage = async () => {
    const el = document.getElementById('flyer-export-target');
    if (!el || !navigator.clipboard || !window.ClipboardItem) {
      alert('Your browser does not support direct image copying. Please use Download PNG.');
      return;
    }
    setIsExporting(true);
    try {
      const blob = await new Promise<Blob | null>((resolve) => {
        toPng(el, { pixelRatio: 2 }).then((url) => {
          fetch(url).then((res) => res.blob()).then(resolve);
        });
      });
      if (blob) {
        await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
        setCopiedImg(true);
        triggerCelebration();
        setTimeout(() => setCopiedImg(false), 3000);
      }
    } catch (err) {
      console.error(err);
      alert('Copy failed. Please download PNG.');
    } finally {
      setIsExporting(false);
    }
  };

  const fullCaptionText = `${data.socialCaption}\n\n📍 ${data.platform || data.location}\n🗓️ ${data.date} @ ${data.time}\n🔗 RSVP: ${data.qrCodeUrl || 'Link in bio'}\n\n${(data.hashtags || []).join(' ')}`;

  const copyCaption = () => {
    navigator.clipboard.writeText(fullCaptionText);
    setCopiedCaption(true);
    triggerCelebration();
    setTimeout(() => setCopiedCaption(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6 relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Download className="w-5 h-5 text-cyan-400" />
            <span>Export Standalone Flyer</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* High Res Export Options */}
        <div className="space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            1. Download High-Res Artwork
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleDownload('png')}
              disabled={isExporting}
              className="py-3.5 px-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50"
            >
              {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
              <span>Download PNG (3x)</span>
            </button>

            <button
              onClick={() => handleDownload('jpeg')}
              disabled={isExporting}
              className="py-3.5 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all border border-slate-700 disabled:opacity-50"
            >
              {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4 text-slate-300" />}
              <span>Download JPEG</span>
            </button>
          </div>

          <button
            onClick={handleCopyImage}
            disabled={isExporting}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors border border-slate-800"
          >
            {copiedImg ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copiedImg ? 'Flyer Image Copied to Clipboard!' : 'Copy Image to Clipboard'}</span>
          </button>
        </div>

        {/* AI Social Caption Generator Output */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
              <span>2. Ready-to-Post Social Caption</span>
            </div>
            <button
              onClick={copyCaption}
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold cursor-pointer"
            >
              {copiedCaption ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCaption ? 'Copied!' : 'Copy Caption'}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 text-xs leading-relaxed max-h-40 overflow-y-auto whitespace-pre-wrap font-sans">
            {fullCaptionText}
          </div>
        </div>

        <div className="text-[11px] text-slate-500 text-center leading-snug">
          ✨ Created standalone & offline-ready using Local Procedural Generative Models. Zero external databases required.
        </div>
      </div>
    </div>
  );
};
