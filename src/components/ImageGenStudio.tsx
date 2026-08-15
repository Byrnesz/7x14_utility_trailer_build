import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Download,
  Maximize2,
  RefreshCw,
  Sliders,
  Camera,
  Layers,
  Wand2,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  Clock,
  Eye,
  Zap,
} from 'lucide-react';
import {
  TrailerConfiguration,
  ImageSize,
  AspectRatio,
  GeneratedTrailerImage,
} from '../types';

interface Props {
  config: TrailerConfiguration;
  onConfigChange: (updated: Partial<TrailerConfiguration>) => void;
  gallery: GeneratedTrailerImage[];
  onAddImage: (img: GeneratedTrailerImage) => void;
  onSelectImageForModal: (img: GeneratedTrailerImage) => void;
}

export const ImageGenStudio: React.FC<Props> = ({
  config,
  onConfigChange,
  gallery,
  onAddImage,
  onSelectImageForModal,
}) => {
  // Image Generation Settings (Default to 4K or user choice)
  const [selectedSize, setSelectedSize] = useState<ImageSize>('4K');
  const [selectedAspect, setSelectedAspect] = useState<AspectRatio>('16:9');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isEnhancingPrompt, setIsEnhancingPrompt] = useState<boolean>(false);
  const [generationStep, setGenerationStep] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'studio' | 'history'>('studio');

  // Available camera angles
  const viewAngles = [
    {
      id: 'rear-ramp-led',
      label: 'Rear Ramp & Interior LED',
      desc: 'Open ramp door showing glowing 6000K LED ceiling light bars',
      angle: 'Rear Ramp Open & Interior LED Glow' as const,
      icon: '💡',
    },
    {
      id: 'exterior-hero',
      label: 'Exterior 3/4 Stance',
      desc: 'Sleek side profile showing 14ft length, V-nose & blackout rims',
      angle: 'Exterior 3/4 Front' as const,
      icon: '🚚',
    },
    {
      id: 'interior-walkin',
      label: 'Walk-In Interior POV',
      desc: 'Looking into workshop from ramp with workbench & E-track',
      angle: 'Walk-in Interior POV' as const,
      icon: '🔍',
    },
    {
      id: 'night-loading',
      label: 'Twilight Loading Scene',
      desc: 'Nighttime scene with exterior LED floodlights over ramp',
      angle: 'Night Loading Action' as const,
      icon: '🌙',
    },
  ];

  // Quick tag chips to inject into custom prompt
  const promptTags = [
    '6000K crisp cool-white LED roof strips',
    'Blackout Package with black diamond plate',
    'Heavy-duty spring-assisted ramp door down',
    'Dual adventure motorcycles strapped to E-track',
    'Polished coin-rubber floor with LED runway glow',
    'Custom red master craftsman workbench in V-nose',
    'Towed by modern heavy-duty truck at twilight',
    'Pristine automotive commercial showroom reflection',
  ];

  const handleAddTag = (tag: string) => {
    setCustomPrompt((prev) => (prev ? `${prev}, ${tag}` : tag));
  };

  // AI Prompt Enhancer
  const handleEnhancePrompt = async () => {
    setIsEnhancingPrompt(true);
    setErrorMessage(null);
    try {
      const response = await fetch('/api/enhance-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trailerConfig: {
            exteriorColor: config.exteriorColor,
            trimPackage: config.trimPackage,
            rampOpen: config.rampDoorOpen,
            lightingOn: config.interiorLightingOn,
            interiorWalls: config.interiorWalls,
            flooring: config.flooring,
            viewAngle: config.viewAngle,
            sceneSetting: config.sceneSetting,
            cargoDescription: customPrompt || config.cargoDescription,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to enhance prompt');
      }

      const data = await response.json();
      if (data.prompt) {
        setCustomPrompt(data.prompt);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Could not enhance prompt');
    } finally {
      setIsEnhancingPrompt(false);
    }
  };

  // Main Generator using gemini-3.1-flash-image / gemini-3-pro-image with studio fallback
  const handleGenerate = async () => {
    setIsGenerating(true);
    setErrorMessage(null);
    setNoticeMessage(null);
    setGenerationStep('Connecting to Gemini Studio Image Engine...');

    try {
      // Step simulated progress for polish
      setTimeout(() => setGenerationStep('Synthesizing 7x14 proportions & V-Nose geometry...'), 700);
      setTimeout(() => setGenerationStep('Simulating 6000K interior LED lumens & ramp reflections...'), 1800);
      setTimeout(() => setGenerationStep(`Upscaling to ${selectedSize} master resolution...`), 3200);

      const response = await fetch('/api/generate-trailer-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: customPrompt.trim(),
          imageSize: selectedSize, // '1K' | '2K' | '4K'
          aspectRatio: selectedAspect, // '16:9' | '4:3' | '1:1' | '9:16' | '3:4'
          viewAngle: config.viewAngle,
          trailerConfig: {
            exteriorColor: config.exteriorColor,
            trimPackage: config.trimPackage,
            rampOpen: config.rampDoorOpen,
            lightingOn: config.interiorLightingOn,
            interiorWalls: config.interiorWalls,
            flooring: config.flooring,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with status ${response.status}`);
      }

      const result = await response.json();

      if (!result.imageUrl) {
        throw new Error('No image was returned from the generator.');
      }

      if (result.notice) {
        setNoticeMessage(result.notice);
      }

      const newImage: GeneratedTrailerImage = {
        id: `img-${Date.now()}`,
        url: result.imageUrl,
        prompt: result.prompt,
        imageSize: result.imageSize || selectedSize,
        aspectRatio: result.aspectRatio || selectedAspect,
        timestamp: Date.now(),
        presetName: config.viewAngle,
        viewAngle: config.viewAngle,
        configSnapshot: { ...config },
      };

      onAddImage(newImage);
      setActiveTab('studio');
    } catch (err: any) {
      console.error('Image Generation Error:', err);
      setErrorMessage(err.message || 'Image generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
      setGenerationStep('');
    }
  };

  const latestImage = gallery[0] || null;

  return (
    <div id="image-gen-studio" className="space-y-5">
      {/* Studio Header & Tab Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-500/10 border border-orange-500/30 text-orange-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-100 uppercase tracking-tight flex items-center gap-2">
                GEMINI 3 PRO PHOTOREALISTIC STUDIO
                <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider bg-orange-500/20 border border-orange-500/40 text-orange-400">
                  gemini-3-pro-image-preview
                </span>
              </h2>
              <p className="text-xs font-mono text-slate-500">
                1K • 2K • 4K Renders of 7x14 Utility Trailer with Ramp & 6000K Interior LEDs
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="tab-studio-btn"
            onClick={() => setActiveTab('studio')}
            className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider border transition-all ${
              activeTab === 'studio'
                ? 'bg-orange-500 text-black border-orange-500 shadow-sm'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            Studio Generator
          </button>
          <button
            id="tab-history-btn"
            onClick={() => setActiveTab('history')}
            className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider border flex items-center gap-1.5 transition-all ${
              activeTab === 'history'
                ? 'bg-orange-500 text-black border-orange-500 shadow-sm'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            <span>Render Gallery</span>
            <span className="px-1.5 py-0.2 bg-slate-900 text-[10px] font-mono text-slate-300">
              {gallery.length}
            </span>
          </button>
        </div>
      </div>

      {/* Main Studio Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Generator Controls */}
        <div className="lg:col-span-6 space-y-4">
          {/* REQUIRED FEATURE: AFFORDANCE FOR IMAGE SIZE (1K, 2K, 4K) */}
          <div id="image-size-affordance-panel" className="p-4 bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-orange-400" />
                <span>RENDER RESOLUTION AFFORDANCE (1K • 2K • 4K)</span>
              </label>
              <span className="text-[10px] font-mono text-orange-400 font-bold">
                {selectedSize === '4K'
                  ? '4096 PX ULTRA-RES MASTER'
                  : selectedSize === '2K'
                  ? '2048 PX HIGH DEFINITION'
                  : '1024 PX STANDARD HD'}
              </span>
            </div>

            {/* 1K / 2K / 4K Pill Selector */}
            <div className="grid grid-cols-3 gap-2">
              {(['1K', '2K', '4K'] as ImageSize[]).map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    id={`image-size-${size}-btn`}
                    onClick={() => setSelectedSize(size)}
                    className={`relative p-3 border text-center transition-all ${
                      isSelected
                        ? 'bg-orange-500/15 border-orange-500 text-orange-300 shadow-[0_0_10px_rgba(249,115,22,0.15)]'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-orange-500 text-black flex items-center justify-center text-[9px] font-bold">
                        ✓
                      </span>
                    )}
                    <div className="text-base font-extrabold tracking-tight font-mono">{size}</div>
                    <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                      {size === '1K' ? '1024 px' : size === '2K' ? '2048 px' : '4096 px (Max)'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Aspect Ratio Selector */}
          <div className="p-4 bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Aspect Ratio Frame
              </label>
              <span className="text-[11px] font-mono text-orange-400 font-bold">{selectedAspect}</span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {(['16:9', '4:3', '1:1', '9:16', '3:4'] as AspectRatio[]).map((aspect) => {
                const isSelected = selectedAspect === aspect;
                return (
                  <button
                    key={aspect}
                    id={`aspect-ratio-${aspect.replace(':', '-')}-btn`}
                    onClick={() => setSelectedAspect(aspect)}
                    className={`py-2 px-1 border text-center text-xs font-mono font-medium transition-all ${
                      isSelected
                        ? 'bg-orange-500/15 border-orange-500 text-orange-300 font-bold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {aspect}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Camera View Angles */}
          <div className="p-4 bg-slate-900 border border-slate-800 space-y-3">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-orange-400" />
              <span>Camera Angle & Lighting POV</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {viewAngles.map((item) => {
                const isSelected = config.viewAngle === item.angle;
                return (
                  <button
                    key={item.id}
                    id={`view-angle-${item.id}-btn`}
                    onClick={() => onConfigChange({ viewAngle: item.angle })}
                    className={`p-3 border text-left transition-all ${
                      isSelected
                        ? 'bg-orange-500/10 border-orange-500 text-slate-100 shadow-sm'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{item.icon}</span>
                      <span className="text-xs font-bold text-slate-200 uppercase">{item.label}</span>
                    </div>
                    <p className="text-[11px] font-mono text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prompt Editor & AI Enhancer */}
          <div className="p-4 bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 text-orange-400" />
                <span>PROMPT DIRECTIVES // 7X14 TRAILER</span>
              </label>

              <button
                id="enhance-prompt-btn"
                onClick={handleEnhancePrompt}
                disabled={isEnhancingPrompt}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-950 hover:bg-slate-800 text-orange-400 text-xs font-mono font-bold uppercase border border-slate-700 transition-colors disabled:opacity-50"
              >
                <Sparkles className={`w-3 h-3 ${isEnhancingPrompt ? 'animate-spin' : ''}`} />
                <span>{isEnhancingPrompt ? 'ENHANCING...' : 'AI EXPAND'}</span>
              </button>
            </div>

            <textarea
              id="custom-render-prompt-input"
              rows={3}
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="E.g., 7x14 enclosed utility trailer with open ramp door, high-output 6000K crisp cool-white interior LED ceiling strips illuminating diamond plate floor and motorcycles, charcoal metallic exterior, blackout rims, parked at dusk."
              className="w-full p-3 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-orange-500 resize-none leading-relaxed"
            />

            {/* Quick Tag Injector Chips */}
            <div>
              <div className="text-[10px] font-mono text-slate-500 font-medium mb-1.5 uppercase">Quick Add Directives:</div>
              <div className="flex flex-wrap gap-1.5">
                {promptTags.slice(0, 6).map((tag, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAddTag(tag)}
                    className="px-2 py-0.5 bg-slate-950 border border-slate-800 hover:border-orange-500/50 text-[10px] font-mono text-slate-400 hover:text-orange-300 transition-colors"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Notice Feedback */}
          {noticeMessage && (
            <div className="p-3 bg-amber-950/40 border border-amber-800/80 text-amber-200 text-xs flex items-start gap-2.5">
              <Zap className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold uppercase font-mono text-amber-300">Studio Schematic Render Engine Active</p>
                <p className="text-[11px] font-mono text-amber-200/90 mt-0.5">{noticeMessage}</p>
              </div>
            </div>
          )}

          {/* Error Feedback */}
          {errorMessage && (
            <div className="p-3.5 bg-red-950/50 border border-red-800 text-red-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold uppercase font-mono">Generation Error</p>
                <p className="text-[11px] font-mono opacity-90 mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Generate Button */}
          <button
            id="generate-image-main-btn"
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`w-full py-3.5 px-5 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 transition-all shadow-xl ${
              isGenerating
                ? 'bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-700'
                : 'bg-orange-500 hover:bg-orange-400 text-black shadow-orange-500/20 active:scale-[0.99]'
            }`}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-black" />
                <span>{generationStep || 'RENDERING 7X14 TRAILER...'}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 fill-black" />
                <span>RENDER WITH GEMINI 3 PRO ({selectedSize})</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: High-Res Render Viewport */}
        <div className="lg:col-span-6 flex flex-col">
          {activeTab === 'studio' ? (
            <div id="render-viewport-container" className="flex-1 flex flex-col bg-slate-900 border border-slate-800 overflow-hidden min-h-[440px]">
              {/* Viewport Header */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                    {latestImage ? 'Latest Render Output' : 'Studio Preview'}
                  </span>
                </div>

                {latestImage && (
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-[10px] font-mono text-orange-400">
                      {latestImage.imageSize} • {latestImage.aspectRatio}
                    </span>
                    <button
                      id="view-fullscreen-btn"
                      onClick={() => onSelectImageForModal(latestImage)}
                      className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                      title="Inspect Fullscreen"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={latestImage.url}
                      download={`7x14-trailer-${latestImage.imageSize.toLowerCase()}-${Date.now()}.png`}
                      className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                      title="Download Image"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              {/* Viewport Body */}
              <div className="flex-1 relative flex items-center justify-center p-4 bg-slate-950">
                {isGenerating ? (
                  <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <div className="relative">
                      <div className="w-16 h-16 bg-orange-500/10 border border-orange-500/30 flex items-center justify-center animate-pulse">
                        <Sparkles className="w-8 h-8 text-orange-400" />
                      </div>
                      <div className="absolute -inset-2 border-2 border-orange-500/20 animate-ping pointer-events-none"></div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase font-mono text-slate-100">
                        Generating {selectedSize} Master Render
                      </h4>
                      <p className="text-xs font-mono text-slate-400 mt-1 max-w-xs">{generationStep}</p>
                    </div>
                    <div className="w-48 h-1.5 bg-slate-800 overflow-hidden">
                      <div className="w-full h-full bg-orange-500 animate-[pulse_1.5s_infinite]"></div>
                    </div>
                  </div>
                ) : latestImage ? (
                  <div className="relative w-full h-full flex items-center justify-center group cursor-pointer" onClick={() => onSelectImageForModal(latestImage)}>
                    <img
                      src={latestImage.url}
                      alt="7x14 Enclosed Utility Trailer"
                      referrerPolicy="no-referrer"
                      className="max-h-[460px] w-auto max-w-full object-contain shadow-2xl border border-slate-800 group-hover:scale-[1.01] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                      <span className="px-3.5 py-1.5 bg-slate-900 border border-slate-700 text-white text-xs font-mono uppercase font-bold flex items-center gap-1.5 shadow-lg">
                        <Maximize2 className="w-3.5 h-3.5 text-orange-400" />
                        INSPECT {latestImage.imageSize} RESOLUTION
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-8 space-y-3">
                    <div className="w-12 h-12 bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                      <Camera className="w-6 h-6" />
                    </div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">Ready to Render</h4>
                    <p className="text-xs font-mono text-slate-500 max-w-xs mx-auto">
                      Select your resolution (1K, 2K, or 4K), pick an angle, and execute render.
                    </p>
                  </div>
                )}
              </div>

              {/* Viewport Footer Metadata */}
              {latestImage && (
                <div className="px-4 py-3 bg-slate-950 border-t border-slate-800 text-[11px] font-mono text-slate-400">
                  <p className="line-clamp-2">
                    <span className="font-bold text-slate-300">PROMPT:</span> {latestImage.prompt}
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* Render Gallery Tab */
            <div id="render-gallery-container" className="flex-1 flex flex-col bg-slate-900 border border-slate-800 p-4 space-y-4 min-h-[440px]">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  RENDER ARCHIVE ({gallery.length})
                </h3>
              </div>

              {gallery.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-500 text-xs font-mono">
                  <Camera className="w-8 h-8 mb-2 opacity-40" />
                  <p>NO RENDERS IN ARCHIVE.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-y-auto max-h-[480px] pr-1">
                  {gallery.map((img) => (
                    <div
                      key={img.id}
                      onClick={() => onSelectImageForModal(img)}
                      className="group relative overflow-hidden border border-slate-800 bg-slate-950 cursor-pointer hover:border-orange-500 transition-all aspect-video"
                    >
                      <img
                        src={img.url}
                        alt="7x14 Trailer Render"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/80 backdrop-blur-sm text-[9px] font-mono font-bold text-orange-400">
                        {img.imageSize}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-end">
                        <span className="text-[10px] font-mono text-slate-200 font-medium truncate uppercase">
                          {img.viewAngle || '7X14 TRAILER'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
