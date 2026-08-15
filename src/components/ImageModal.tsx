import React, { useState } from 'react';
import {
  X,
  Download,
  Copy,
  Check,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Info,
  Calendar,
} from 'lucide-react';
import { GeneratedTrailerImage } from '../types';

interface Props {
  image: GeneratedTrailerImage | null;
  onClose: () => void;
}

export const ImageModal: React.FC<Props> = ({ image, onClose }) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  if (!image) return null;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(image.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.5, 1));
  };

  return (
    <div
      id="image-inspector-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-orange-500"></span>
            <span className="text-xs sm:text-sm font-bold font-mono text-slate-100 uppercase">
              7x14 Trailer Master Render ({image.imageSize})
            </span>
            <span className="px-2 py-0.5 text-[9px] font-mono text-orange-400 font-bold bg-orange-500/10 border border-orange-500/30">
              gemini-3-pro-image-preview
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Zoom Controls */}
            <div className="flex items-center bg-slate-950 border border-slate-800 p-0.5">
              <button
                onClick={handleZoomOut}
                disabled={zoomLevel <= 1}
                className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 text-[11px] font-mono text-slate-300">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                onClick={handleZoomIn}
                disabled={zoomLevel >= 3}
                className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Download */}
            <a
              href={image.url}
              download={`7x14-enclosed-trailer-${image.imageSize}-${image.timestamp}.png`}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-500 hover:bg-orange-400 text-black font-bold text-xs uppercase font-mono transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download {image.imageSize}</span>
            </a>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Image Viewport */}
        <div className="flex-1 overflow-auto flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 relative min-h-[380px]">
          <div
            className="transition-transform duration-200 origin-center"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            <img
              src={image.url}
              alt="7x14 Enclosed Trailer Render"
              referrerPolicy="no-referrer"
              className="max-h-[60vh] max-w-full object-contain shadow-2xl border border-slate-800"
            />
          </div>
        </div>

        {/* Modal Footer & Prompt Specs */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 space-y-2.5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono">
                <span className="text-xs font-bold text-slate-300 uppercase">PROMPT DIRECTIVE:</span>
                <span className="text-[10px] text-slate-500">
                  {new Date(image.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400 leading-relaxed max-h-20 overflow-y-auto pr-2">
                {image.prompt}
              </p>
            </div>

            <button
              onClick={handleCopyPrompt}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-mono font-bold uppercase border border-slate-700 transition-colors shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'COPIED' : 'COPY PROMPT'}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-800 text-[11px] font-mono text-slate-400">
            <span className="px-2 py-0.5 bg-slate-950 border border-slate-800">
              RESOLUTION: <b className="text-orange-400">{image.imageSize}</b>
            </span>
            <span className="px-2 py-0.5 bg-slate-950 border border-slate-800">
              ASPECT: <b className="text-slate-200">{image.aspectRatio}</b>
            </span>
            <span className="px-2 py-0.5 bg-slate-950 border border-slate-800">
              COLOR: <b className="text-slate-200">{image.configSnapshot.exteriorColor}</b>
            </span>
            <span className="px-2 py-0.5 bg-slate-950 border border-slate-800">
              RAMP: <b className="text-slate-200">{image.configSnapshot.rampDoorOpen ? 'OPEN' : 'CLOSED'}</b>
            </span>
            <span className="px-2 py-0.5 bg-slate-950 border border-slate-800">
              LEDS: <b className="text-cyan-300">{image.configSnapshot.interiorLightingOn ? '6000K ACTIVE' : 'OFF'}</b>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
