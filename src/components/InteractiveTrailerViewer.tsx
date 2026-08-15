import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lightbulb,
  Moon,
  Sun,
  Maximize2,
  Layers,
  RotateCcw,
  Sparkles,
  Zap,
  Eye,
  CheckCircle2,
  Box,
} from 'lucide-react';
import { TrailerConfiguration } from '../types';

interface Props {
  config: TrailerConfiguration;
  onChange: (updated: Partial<TrailerConfiguration>) => void;
  onQuickGenerate: () => void;
}

type ViewerPerspective = 'exterior-iso' | 'rear-ramp' | 'interior-cutaway' | 'floorplan';

export const InteractiveTrailerViewer: React.FC<Props> = ({
  config,
  onChange,
  onQuickGenerate,
}) => {
  const [perspective, setPerspective] = useState<ViewerPerspective>('rear-ramp');
  const [isNightMode, setIsNightMode] = useState<boolean>(true);

  // Color mapping helper
  const getColorHex = (colorName: string): { base: string; dark: string; light: string; accent: string } => {
    switch (colorName) {
      case 'Matte Black':
        return { base: '#18181b', dark: '#09090b', light: '#27272a', accent: '#3f3f46' };
      case 'Gloss White':
        return { base: '#f8fafc', dark: '#cbd5e1', light: '#ffffff', accent: '#94a3b8' };
      case 'Indigo Blue':
        return { base: '#1e3a8a', dark: '#172554', light: '#2563eb', accent: '#60a5fa' };
      case 'Victory Red':
        return { base: '#b91c1c', dark: '#7f1d1d', light: '#dc2626', accent: '#ef4444' };
      case 'Pewter Metallic':
        return { base: '#64748b', dark: '#475569', light: '#94a3b8', accent: '#cbd5e1' };
      case 'Silver Frost':
        return { base: '#94a3b8', dark: '#64748b', light: '#e2e8f0', accent: '#f1f5f9' };
      case 'Army Green / OD':
        return { base: '#3f4f34', dark: '#2b3624', light: '#566a48', accent: '#789366' };
      case 'Charcoal Metallic':
      default:
        return { base: '#334155', dark: '#1e293b', light: '#475569', accent: '#64748b' };
    }
  };

  const themeColors = getColorHex(config.exteriorColor);
  const isBlackout = config.trimPackage === 'Blackout';

  // Light color calculations
  const getLightingGlowColor = () => {
    if (!config.interiorLightingOn) return 'rgba(0,0,0,0)';
    switch (config.lightingMode) {
      case 'warm-amber':
        return 'rgba(251, 191, 36, 0.75)';
      case 'night-red':
        return 'rgba(239, 68, 68, 0.75)';
      case 'work-accent':
        return 'rgba(56, 189, 248, 0.75)';
      case 'bright-daylight':
      default:
        return 'rgba(255, 255, 255, 0.95)';
    }
  };

  const getLightBeamFill = () => {
    if (!config.interiorLightingOn) return 'transparent';
    switch (config.lightingMode) {
      case 'warm-amber':
        return 'url(#amberGlowBeam)';
      case 'night-red':
        return 'url(#redGlowBeam)';
      case 'work-accent':
        return 'url(#cyanGlowBeam)';
      case 'bright-daylight':
      default:
        return 'url(#whiteGlowBeam)';
    }
  };

  // Height scaling math:
  // 78" (6'6") is baseline standard. 84" (7'0") provides +24px SVG vertical expansion.
  const heightInches = config.interiorHeightInches || (config.interiorHeightFt === 6.5 ? 78 : 84);
  const is84Inch = heightInches >= 84;
  const extraH = (heightInches - 78) * 4.0;
  const roofY = 90 - extraH;
  const boxHeight = 280 + extraH;
  const openingY = 115 - extraH;
  const openingHeight = 245 + extraH;
  const frontCeilingY = 170 - extraH * 0.7;

  return (
    <div id="trailer-interactive-stage" className="relative flex flex-col border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-2.5 bg-slate-900 border-b border-slate-800 z-20">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
            7'W × 14'L + 2' V-NOSE
          </div>
          <div className="px-2 py-0.5 bg-orange-500/10 border border-orange-500/30 text-[11px] font-mono text-orange-400 font-bold">
            {heightInches}" INTERIOR HT ({config.interiorHeightFt === 6.5 ? "6'6\"" : "7'0\""})
          </div>
          <span className="hidden md:inline text-[11px] font-mono text-slate-500">
            TANDEM AXLE 7,000 LB GVWR
          </span>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center bg-slate-950 p-0.5 border border-slate-800">
          <button
            id="view-rear-ramp-btn"
            onClick={() => setPerspective('rear-ramp')}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all ${
              perspective === 'rear-ramp'
                ? 'bg-slate-800 text-orange-400 border border-slate-700 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Ramp & LEDs
          </button>
          <button
            id="view-exterior-btn"
            onClick={() => setPerspective('exterior-iso')}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all ${
              perspective === 'exterior-iso'
                ? 'bg-slate-800 text-orange-400 border border-slate-700 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Exterior 3/4
          </button>
          <button
            id="view-cutaway-btn"
            onClick={() => setPerspective('interior-cutaway')}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all ${
              perspective === 'interior-cutaway'
                ? 'bg-slate-800 text-orange-400 border border-slate-700 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Cutaway
          </button>
          <button
            id="view-floorplan-btn"
            onClick={() => setPerspective('floorplan')}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all ${
              perspective === 'floorplan'
                ? 'bg-slate-800 text-orange-400 border border-slate-700 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Blueprint 2D
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          {/* Day/Night Ambient Toggle */}
          <button
            id="toggle-night-mode-btn"
            onClick={() => setIsNightMode(!isNightMode)}
            title="Toggle Day/Night Environment"
            className={`px-2.5 py-1 border text-xs font-mono flex items-center gap-1.5 transition-colors ${
              isNightMode
                ? 'bg-slate-950 border-slate-700 text-cyan-400'
                : 'bg-slate-950 border-orange-500/50 text-orange-400'
            }`}
          >
            {isNightMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            <span className="hidden md:inline uppercase">{isNightMode ? 'NIGHT_BAY' : 'DAYLIGHT'}</span>
          </button>

          {/* Master LED Toggle */}
          <button
            id="toggle-interior-lights-btn"
            onClick={() => onChange({ interiorLightingOn: !config.interiorLightingOn })}
            className={`px-2.5 py-1 border text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
              config.interiorLightingOn
                ? 'bg-cyan-950 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.3)]'
                : 'bg-slate-950 border-slate-800 text-slate-500'
            }`}
          >
            <Lightbulb className={`w-3.5 h-3.5 ${config.interiorLightingOn ? 'text-cyan-400 fill-cyan-400' : ''}`} />
            <span>LEDs {config.interiorLightingOn ? 'ON' : 'OFF'}</span>
          </button>

          {/* Ramp Door Toggle */}
          <button
            id="toggle-ramp-door-btn"
            onClick={() => onChange({ rampDoorOpen: !config.rampDoorOpen })}
            className={`px-2.5 py-1 border text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
              config.rampDoorOpen
                ? 'bg-orange-500/10 border-orange-500 text-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.2)]'
                : 'bg-slate-950 border-slate-800 text-slate-500'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            <span>Ramp {config.rampDoorOpen ? 'DOWN' : 'UP'}</span>
          </button>
        </div>
      </div>

      {/* Main Visualizer Stage */}
      <div className={`relative w-full h-[460px] md:h-[520px] flex items-center justify-center transition-colors duration-700 ${
        isNightMode
          ? 'bg-gradient-to-b from-slate-950 via-[#070c18] to-slate-950'
          : 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950'
      }`}>
        {/* Ambient Grid Floor */}
        <div className="absolute inset-0 opacity-25 pointer-events-none bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px]"></div>

        {/* HUD Crosshairs Overlay */}
        <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="text-[9px] font-mono text-slate-600 space-y-0.5">
              <div>GRID_RES: 24PX // CAD_RENDER</div>
              <div>STANCE: 7'0"W × 14'0"L + 24" NOSE</div>
            </div>
            <div className="text-[9px] font-mono text-slate-600 text-right">
              <div>X_AXIS: 14.00' | Y_AXIS: 7.00'</div>
              <div>PERSPECTIVE: {perspective.toUpperCase()}</div>
            </div>
          </div>
          <div className="flex justify-between items-end">
            <div className="text-[9px] font-mono text-orange-500/60">
              [+] CALIBRATED 1:1 PROPORTIONS
            </div>
            <div className="text-[9px] font-mono text-cyan-400/60">
              LED_LUMENS: {config.interiorLightingOn ? '12,800 LM' : '0 LM'}
            </div>
          </div>
        </div>

        {/* Ambient Glow from open ramp & lights */}
        {config.interiorLightingOn && config.rampDoorOpen && (
          <div
            className="absolute bottom-12 w-96 h-36 blur-3xl opacity-60 pointer-events-none transition-all duration-500 rounded-full"
            style={{
              backgroundColor:
                config.lightingMode === 'warm-amber'
                  ? 'rgba(245, 158, 11, 0.45)'
                  : config.lightingMode === 'night-red'
                  ? 'rgba(239, 68, 68, 0.45)'
                  : config.lightingMode === 'work-accent'
                  ? 'rgba(6, 182, 212, 0.45)'
                  : 'rgba(255, 255, 255, 0.65)',
            }}
          />
        )}

        {/* SVG Interactive Canvas */}
        <svg
          viewBox="0 0 900 500"
          className="w-full h-full max-w-4xl select-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="whiteGlowBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#e2e8f0" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.0" />
            </linearGradient>

            <linearGradient id="amberGlowBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#d97706" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#b45309" stopOpacity="0.0" />
            </linearGradient>

            <linearGradient id="redGlowBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#b91c1c" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.0" />
            </linearGradient>

            <linearGradient id="cyanGlowBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#0284c7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.0" />
            </linearGradient>

            {/* Diamond Plate Pattern */}
            <pattern id="atpPattern" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill={isBlackout ? '#18181b' : '#94a3b8'} />
              <line x1="2" y1="2" x2="6" y2="6" stroke={isBlackout ? '#3f3f46' : '#e2e8f0'} strokeWidth="1.5" />
              <line x1="8" y1="8" x2="12" y2="12" stroke={isBlackout ? '#3f3f46' : '#e2e8f0'} strokeWidth="1.5" />
            </pattern>

            {/* Coin Rubber Floor Pattern */}
            <pattern id="coinFloorPattern" width="16" height="16" patternUnits="userSpaceOnUse">
              <rect width="16" height="16" fill="#1f2937" />
              <circle cx="8" cy="8" r="3.5" fill="#374151" />
            </pattern>

            {/* Glow Filter */}
            <filter id="ledGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. PERSPECTIVE: REAR RAMP VIEW (DEFAULT HERO) */}
          {perspective === 'rear-ramp' && (
            <g id="perspective-rear-ramp" className="transition-all duration-500">
              {/* Ground Shadow */}
              <ellipse cx="450" cy="425" rx="340" ry="30" fill="rgba(0,0,0,0.6)" filter="blur(8px)" />

              {/* Exterior Shell Box Frame - Scaled Vertically */}
              <rect
                x="210"
                y={roofY}
                width="480"
                height={boxHeight}
                rx="6"
                fill={themeColors.dark}
                stroke={isBlackout ? '#18181b' : '#cbd5e1'}
                strokeWidth="4"
              />

              {/* Top Exterior LED Marker Lights */}
              <circle cx="250" cy={roofY + 8} r="3.5" fill="#ef4444" filter={config.interiorLightingOn ? 'url(#ledGlow)' : undefined} />
              <circle cx="430" cy={roofY + 8} r="3.5" fill="#ef4444" filter={config.interiorLightingOn ? 'url(#ledGlow)' : undefined} />
              <circle cx="450" cy={roofY + 8} r="3.5" fill="#ef4444" filter={config.interiorLightingOn ? 'url(#ledGlow)' : undefined} />
              <circle cx="470" cy={roofY + 8} r="3.5" fill="#ef4444" filter={config.interiorLightingOn ? 'url(#ledGlow)' : undefined} />
              <circle cx="650" cy={roofY + 8} r="3.5" fill="#ef4444" filter={config.interiorLightingOn ? 'url(#ledGlow)' : undefined} />

              {/* Exterior Rear LED Loading Floodlights */}
              {config.exteriorRampFloodLights && (
                <>
                  <rect x="290" y={roofY + 3} width="24" height="8" rx="2" fill="#e2e8f0" />
                  <rect x="586" y={roofY + 3} width="24" height="8" rx="2" fill="#e2e8f0" />
                  {config.interiorLightingOn && (
                    <>
                      <polygon points={`290,${roofY + 11} 220,280 380,280 314,${roofY + 11}`} fill="url(#whiteGlowBeam)" opacity="0.4" />
                      <polygon points={`586,${roofY + 11} 516,280 676,280 610,${roofY + 11}`} fill="url(#whiteGlowBeam)" opacity="0.4" />
                    </>
                  )}
                </>
              )}

              {/* Tail Lights */}
              <rect x="216" y="240" width="8" height="40" rx="3" fill="#dc2626" />
              <rect x="676" y="240" width="8" height="40" rx="3" fill="#dc2626" />

              {/* Tandem Axle Wheels Silhouette on sides */}
              <rect x="195" y="310" width="16" height="45" rx="3" fill="#18181b" />
              <rect x="689" y="310" width="16" height="45" rx="3" fill="#18181b" />

              {/* REAR OPENING / INTERIOR CAVITY - Scaled to Interior Height */}
              <path
                d={`M 230,${openingY} L 670,${openingY} L 670,360 L 230,360 Z`}
                fill={config.interiorLightingOn ? '#0f172a' : '#05070d'}
                stroke="#334155"
                strokeWidth="2"
              />

              {/* Interior Perspective Wall Planes */}
              {/* Left Wall */}
              <polygon points={`230,${openingY} 320,${frontCeilingY} 320,320 230,360`} fill={config.interiorWalls.includes('White') ? '#cbd5e1' : '#475569'} opacity="0.9" />
              {/* Right Wall */}
              <polygon points={`670,${openingY} 580,${frontCeilingY} 580,320 670,360`} fill={config.interiorWalls.includes('White') ? '#cbd5e1' : '#475569'} opacity="0.9" />
              {/* Ceiling */}
              <polygon points={`230,${openingY} 670,${openingY} 580,${frontCeilingY} 320,${frontCeilingY}`} fill="#e2e8f0" opacity="0.95" />
              {/* Front V-Nose Wall */}
              <polygon points={`320,${frontCeilingY} 580,${frontCeilingY} 580,320 320,320`} fill={config.interiorWalls.includes('White') ? '#f1f5f9' : '#334155'} />
              {/* Floor */}
              <polygon points="320,320 580,320 670,360 230,360" fill="url(#coinFloorPattern)" />

              {/* E-Track Rails along Left & Right Walls */}
              {config.eTrackWallRails && (
                <>
                  <line x1="230" y1="240" x2="320" y2="245" stroke="#94a3b8" strokeWidth="4" strokeDasharray="3 2" />
                  <line x1="670" y1="240" x2="580" y2="245" stroke="#94a3b8" strokeWidth="4" strokeDasharray="3 2" />
                </>
              )}

              {/* Front Workbench & Cabinets */}
              {config.frontWorkbench && (
                <g id="interior-front-workbench">
                  <polygon points="340,260 560,260 560,320 340,320" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
                  <polygon points="340,250 560,250 560,260 340,260" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
                  {/* Tool chest drawers lines */}
                  <line x1="360" y1="275" x2="540" y2="275" stroke="#7f1d1d" strokeWidth="1.5" />
                  <line x1="360" y1="290" x2="540" y2="290" stroke="#7f1d1d" strokeWidth="1.5" />
                  <line x1="360" y1="305" x2="540" y2="305" stroke="#7f1d1d" strokeWidth="1.5" />
                </g>
              )}

              {/* Overhead Cabinets */}
              {config.overheadCabinets && (
                <polygon points={`330,${frontCeilingY + 2} 570,${frontCeilingY + 2} 570,${frontCeilingY + 25} 330,${frontCeilingY + 25}`} fill="#1e293b" stroke="#475569" strokeWidth="1" />
              )}

              {/* INTERIOR CEILING HIGH-OUTPUT LED LIGHT STRIPS */}
              {config.interiorLightingOn && (
                <g id="interior-ceiling-leds">
                  {/* Light Glow Beams falling down */}
                  <polygon points={`260,${openingY + 3} 640,${openingY + 3} 670,360 230,360`} fill={getLightBeamFill()} opacity="0.65" />

                  {/* 4 Continuous High Output LED Rails */}
                  <line x1="280" y1={openingY + 5} x2="360" y2={frontCeilingY - 2} stroke="#ffffff" strokeWidth="4" filter="url(#ledGlow)" />
                  <line x1="380" y1={openingY + 5} x2="430" y2={frontCeilingY - 2} stroke="#ffffff" strokeWidth="4" filter="url(#ledGlow)" />
                  <line x1="520" y1={openingY + 5} x2="470" y2={frontCeilingY - 2} stroke="#ffffff" strokeWidth="4" filter="url(#ledGlow)" />
                  <line x1="620" y1={openingY + 5} x2="540" y2={frontCeilingY - 2} stroke="#ffffff" strokeWidth="4" filter="url(#ledGlow)" />

                  {/* Center Dome Lights */}
                  <ellipse cx="450" cy={(openingY + frontCeilingY) / 2} rx="12" ry="4" fill="#ffffff" filter="url(#ledGlow)" />
                </g>
              )}

              {/* FLOOR RUNWAY LED STRIP LIGHTS */}
              {config.interiorLightingOn && config.floorRunwayLeds && (
                <g id="floor-runway-leds">
                  <line x1="250" y1="356" x2="335" y2="320" stroke="#38bdf8" strokeWidth="3" filter="url(#ledGlow)" />
                  <line x1="650" y1="356" x2="565" y2="320" stroke="#38bdf8" strokeWidth="3" filter="url(#ledGlow)" />
                </g>
              )}

              {/* REAR RAMP DOOR (OPEN VS CLOSED) */}
              {config.rampDoorOpen ? (
                <g id="ramp-door-open" className="transition-all duration-500">
                  {/* Spring assist cables */}
                  {config.rampSpringAssist && (
                    <>
                      <line x1="230" y1={openingY + 15} x2="190" y2="430" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 2" />
                      <line x1="670" y1={openingY + 15} x2="710" y2="430" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 2" />
                      {/* Overhead Spring Drum Roller Tube */}
                      <rect x="235" y={openingY - 3} width="430" height="6" fill="#64748b" rx="2" />
                    </>
                  )}

                  {/* Ramp Door Planking (Extended out onto ground) */}
                  <polygon
                    points="230,360 670,360 720,440 180,440"
                    fill="url(#atpPattern)"
                    stroke={isBlackout ? '#27272a' : '#94a3b8'}
                    strokeWidth="2"
                  />

                  {/* Transition Flap at the tip */}
                  {config.rampTransitionFlap && (
                    <polygon
                      points="180,440 720,440 735,462 165,462"
                      fill="#e2e8f0"
                      stroke="#94a3b8"
                      strokeWidth="1.5"
                    />
                  )}

                  {/* Light Reflection spilled on ramp */}
                  {config.interiorLightingOn && (
                    <polygon
                      points="240,360 660,360 700,438 200,438"
                      fill="url(#whiteGlowBeam)"
                      opacity="0.3"
                    />
                  )}

                  {/* Ramp Heavy Duty Rubber Bumpers */}
                  <rect x="190" y="435" width="16" height="8" rx="2" fill="#09090b" />
                  <rect x="694" y="435" width="16" height="8" rx="2" fill="#09090b" />
                </g>
              ) : (
                /* CLOSED RAMP DOOR */
                <g id="ramp-door-closed" className="transition-all duration-500">
                  <rect
                    x="230"
                    y={openingY}
                    width="440"
                    height={openingHeight}
                    rx="3"
                    fill={themeColors.base}
                    stroke={isBlackout ? '#27272a' : '#cbd5e1'}
                    strokeWidth="3"
                  />

                  {/* Cam-Bar Lock Latches (Dual vertical locking bars) */}
                  <rect x="310" y={openingY} width="8" height={openingHeight} fill={isBlackout ? '#18181b' : '#e2e8f0'} />
                  <rect x="580" y={openingY} width="8" height={openingHeight} fill={isBlackout ? '#18181b' : '#e2e8f0'} />
                  {/* Locking handles */}
                  <rect x="306" y="240" width="16" height="24" rx="2" fill="#dc2626" />
                  <rect x="576" y="240" width="16" height="24" rx="2" fill="#dc2626" />

                  {/* Spring Drum at top */}
                  <rect x="235" y={openingY - 5} width="430" height="8" fill="#475569" rx="2" />
                  {/* License Plate Mount */}
                  <rect x="245" y="320" width="45" height="25" fill="#f8fafc" stroke="#94a3b8" rx="2" />
                </g>
              )}

              {/* Front A-Frame Tongue & Electric Jack Silhouette beneath */}
              <polygon points="450,380 430,430 470,430" fill="#1e293b" />
              <rect x="444" y="390" width="12" height="35" fill="#475569" />

              {/* Height Dimension Annotation Callout */}
              <g id="rear-dimension-callout" opacity="0.9">
                <line x1="165" y1={openingY} x2="165" y2="360" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="155" y1={openingY} x2="175" y2={openingY} stroke="#f97316" strokeWidth="1.5" />
                <line x1="155" y1="360" x2="175" y2="360" stroke="#f97316" strokeWidth="1.5" />
                <polygon points={`165,${openingY} 162,${openingY + 8} 168,${openingY + 8}`} fill="#f97316" />
                <polygon points="165,360 162,352 168,352" fill="#f97316" />
                <text x="145" y={(openingY + 360) / 2} fill="#f97316" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle" transform={`rotate(-90 145 ${(openingY + 360) / 2})`}>
                  {heightInches}" INTERIOR HT ({is84Inch ? "7'0\" STAND-UP" : "6'6\""})
                </text>
              </g>
            </g>
          )}

          {/* 2. PERSPECTIVE: EXTERIOR 3/4 ISOMETRIC */}
          {perspective === 'exterior-iso' && (
            <g id="perspective-exterior-iso">
              {/* Ground Shadow */}
              <ellipse cx="460" cy="410" rx="380" ry="25" fill="rgba(0,0,0,0.6)" filter="blur(10px)" />

              {/* Trailer Body Main Side (14 ft) - Scaled to Height */}
              <polygon
                points={`240,${150 - extraH} 680,${110 - extraH} 680,330 240,360`}
                fill={themeColors.base}
                stroke={isBlackout ? '#18181b' : '#cbd5e1'}
                strokeWidth="2"
              />

              {/* V-Nose Front Wedge (2 ft wedge) - Scaled */}
              <polygon
                points={`240,${150 - extraH} 140,${180 - extraH} 140,370 240,360`}
                fill={themeColors.dark}
                stroke={isBlackout ? '#18181b' : '#cbd5e1'}
                strokeWidth="2"
              />

              {/* Roof Cap Sheet */}
              <polygon
                points={`240,${150 - extraH} 140,${180 - extraH} 580,${140 - extraH} 680,${110 - extraH}`}
                fill={themeColors.light}
                opacity="0.9"
              />

              {/* Roof Vent */}
              {config.roofVent && (
                <polygon points={`380,${148 - extraH} 420,${144 - extraH} 430,${152 - extraH} 390,${156 - extraH}`} fill="#f8fafc" stroke="#64748b" />
              )}

              {/* 24-inch Aluminum Treadplate (ATP) Stone Guard along bottom */}
              <polygon
                points="140,325 240,320 240,360 140,370"
                fill="url(#atpPattern)"
                stroke={isBlackout ? '#27272a' : '#cbd5e1'}
              />
              <polygon
                points="240,320 680,295 680,330 240,360"
                fill="url(#atpPattern)"
                stroke={isBlackout ? '#27272a' : '#cbd5e1'}
              />

              {/* 36-inch RV Side Entry Door with Bar Lock */}
              <polygon
                points={`340,${175 - extraH * 0.5} 420,${168 - extraH * 0.5} 420,330 340,336`}
                fill={themeColors.dark}
                stroke={isBlackout ? '#09090b' : '#cbd5e1'}
                strokeWidth="2"
              />
              {/* RV Door Window */}
              {config.sideDoorWindow && (
                <polygon points={`360,${195 - extraH * 0.5} 400,${192 - extraH * 0.5} 400,${230 - extraH * 0.5} 360,${234 - extraH * 0.5}`} fill="#0284c7" opacity="0.6" stroke="#e2e8f0" strokeWidth="1" />
              )}
              {/* Door Bar Lock */}
              <line x1="415" y1={180 - extraH * 0.5} x2="415" y2="320" stroke={isBlackout ? '#18181b' : '#e2e8f0'} strokeWidth="3" />
              <rect x="410" y="245" width="8" height="12" fill="#dc2626" rx="2" />

              {/* Tandem Axle Fenders & Wheels (Dual 3500 lb Dexter Axles) */}
              <g id="tandem-wheels">
                {/* Tandem Teardrop Aluminum Fender */}
                <polygon
                  points="470,285 640,270 645,340 465,355"
                  fill={isBlackout ? '#18181b' : '#cbd5e1'}
                  stroke="#475569"
                  strokeWidth="2"
                />

                {/* Front Wheel */}
                <ellipse cx="510" cy="355" rx="30" ry="32" fill="#09090b" />
                <ellipse cx="510" cy="355" rx="20" ry="22" fill={isBlackout ? '#27272a' : '#e2e8f0'} stroke="#3b82f6" strokeWidth="2" />
                <circle cx="510" cy="355" r="8" fill="#18181b" />

                {/* Rear Tandem Wheel */}
                <ellipse cx="595" cy="347" rx="30" ry="32" fill="#09090b" />
                <ellipse cx="595" cy="347" rx="20" ry="22" fill={isBlackout ? '#27272a' : '#e2e8f0'} stroke="#3b82f6" strokeWidth="2" />
                <circle cx="595" cy="347" r="8" fill="#18181b" />
              </g>

              {/* A-Frame Tongue, Coupler, and Jack */}
              <polygon points="140,355 60,385 110,385" fill="#1e293b" />
              <rect x="75" y="340" width="8" height="48" fill="#475569" />
              {/* Coupler */}
              <circle cx="60" cy="385" r="7" fill="#64748b" />
              {/* Electric Jack Head */}
              {config.tongueJack.includes('Electric') && (
                <rect x="70" y="325" width="18" height="16" fill="#18181b" rx="3" />
              )}

              {/* Exterior LED Clearance & Marker Lights */}
              <ellipse cx="145" cy={185 - extraH} rx="3" ry="2" fill="#f59e0b" filter={config.interiorLightingOn ? 'url(#ledGlow)' : undefined} />
              <ellipse cx="380" cy={158 - extraH} rx="3" ry="2" fill="#f59e0b" filter={config.interiorLightingOn ? 'url(#ledGlow)' : undefined} />
              <ellipse cx="675" cy={115 - extraH} rx="3" ry="2" fill="#ef4444" filter={config.interiorLightingOn ? 'url(#ledGlow)' : undefined} />

              {/* Dimension callout on side */}
              <g id="iso-dimension-callout">
                <line x1="720" y1={110 - extraH} x2="720" y2="330" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="710" y1={110 - extraH} x2="730" y2={110 - extraH} stroke="#f97316" strokeWidth="1.5" />
                <line x1="710" y1="330" x2="730" y2="330" stroke="#f97316" strokeWidth="1.5" />
                <polygon points={`720,${110 - extraH} 717,${118 - extraH} 723,${118 - extraH}`} fill="#f97316" />
                <polygon points="720,330 717,322 723,322" fill="#f97316" />
                <text x="745" y={(110 - extraH + 330) / 2 + 4} fill="#f97316" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  {heightInches}" EXT. HT
                </text>
              </g>
            </g>
          )}

          {/* 3. PERSPECTIVE: INTERIOR CUTAWAY */}
          {perspective === 'interior-cutaway' && (
            <g id="perspective-interior-cutaway">
              {/* Ground Shadow */}
              <ellipse cx="450" cy="420" rx="360" ry="25" fill="rgba(0,0,0,0.6)" filter="blur(8px)" />

              {/* Outer Shell Cutaway outline - Scaled */}
              <polygon points={`160,${180 - extraH} 260,${130 - extraH} 740,${130 - extraH} 740,370 160,370`} fill="#0f172a" stroke="#334155" strokeWidth="3" />

              {/* Ceiling LED Light Strip Fixtures - Scaled */}
              {config.interiorLightingOn && (
                <>
                  <polygon points={`260,${135 - extraH} 730,${135 - extraH} 730,360 260,360`} fill={getLightBeamFill()} opacity="0.5" />
                  <line x1="280" y1={140 - extraH} x2="720" y2={140 - extraH} stroke="#ffffff" strokeWidth="6" filter="url(#ledGlow)" />
                  <line x1="280" y1={155 - extraH} x2="720" y2={155 - extraH} stroke="#ffffff" strokeWidth="6" filter="url(#ledGlow)" />
                </>
              )}

              {/* Back Wall (Finished White Vinyl or Wood) - Scaled */}
              <polygon points={`260,${165 - extraH * 0.7} 740,${165 - extraH * 0.7} 740,330 260,330`} fill={config.interiorWalls.includes('White') ? '#f1f5f9' : '#b45309'} />

              {/* E-Track Rails across length */}
              {config.eTrackWallRails && (
                <>
                  <line x1="260" y1={210 - extraH * 0.4} x2="740" y2={210 - extraH * 0.4} stroke="#94a3b8" strokeWidth="6" strokeDasharray="6 3" />
                  <line x1="260" y1="270" x2="740" y2="270" stroke="#94a3b8" strokeWidth="6" strokeDasharray="6 3" />
                </>
              )}

              {/* Floor Surface */}
              <polygon points="260,330 740,330 740,370 160,370" fill="url(#coinFloorPattern)" />

              {/* Floor E-Track */}
              {config.eTrackFloorRails && (
                <line x1="180" y1="355" x2="740" y2="355" stroke="#94a3b8" strokeWidth="4" strokeDasharray="6 3" />
              )}

              {/* V-Nose Front Area Workbench */}
              {config.frontWorkbench && (
                <g id="cutaway-workbench">
                  <rect x="180" y="240" width="90" height="90" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
                  <rect x="175" y="232" width="100" height="10" fill="#e2e8f0" rx="1" />
                  <line x1="185" y1="260" x2="265" y2="260" stroke="#7f1d1d" strokeWidth="2" />
                  <line x1="185" y1="280" x2="265" y2="280" stroke="#7f1d1d" strokeWidth="2" />
                  <line x1="185" y1="300" x2="265" y2="300" stroke="#7f1d1d" strokeWidth="2" />
                </g>
              )}

              {/* 30A Breaker / 12V Battery Box */}
              <rect x="280" y="235" width="30" height="40" fill="#475569" stroke="#94a3b8" rx="2" />
              <circle cx="295" cy="250" r="4" fill="#22c55e" />

              {/* Interior Cargo Silhouette: Motorcycle */}
              <g id="cutaway-cargo-bike" transform="translate(420, 240)">
                <ellipse cx="25" cy="90" rx="18" ry="18" fill="#18181b" stroke="#f97316" strokeWidth="3" />
                <ellipse cx="115" cy="90" rx="18" ry="18" fill="#18181b" stroke="#f97316" strokeWidth="3" />
                <path d="M 25,90 L 60,65 L 100,60 L 115,90" stroke="#f97316" strokeWidth="4" fill="none" />
                <path d="M 60,65 L 80,40 L 95,45" stroke="#f97316" strokeWidth="3" fill="none" />
                <circle cx="80" cy="40" r="4" fill="#e2e8f0" />
              </g>

              {/* Rear Ramp Extended at Right */}
              {config.rampDoorOpen ? (
                <polygon points="740,370 860,420 875,420 740,360" fill="url(#atpPattern)" stroke="#94a3b8" strokeWidth="2" />
              ) : (
                <rect x="735" y={130 - extraH} width="10" height={240 + extraH} fill="#dc2626" />
              )}

              {/* Cutaway Dimension Annotation */}
              <g id="cutaway-dimension-callout">
                <line x1="770" y1={130 - extraH} x2="770" y2="370" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="760" y1={130 - extraH} x2="780" y2={130 - extraH} stroke="#38bdf8" strokeWidth="1.5" />
                <line x1="760" y1="370" x2="780" y2="370" stroke="#38bdf8" strokeWidth="1.5" />
                <polygon points={`770,${130 - extraH} 767,${138 - extraH} 773,${138 - extraH}`} fill="#38bdf8" />
                <polygon points="770,370 767,362 773,362" fill="#38bdf8" />
                <text x="795" y={(130 - extraH + 370) / 2 + 4} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  {heightInches}" HEADROOM
                </text>
              </g>
            </g>
          )}

          {/* 4. PERSPECTIVE: FLOORPLAN BLUEPRINT 2D */}
          {perspective === 'floorplan' && (
            <g id="perspective-floorplan" transform="translate(60, 40)">
              {/* Trailer Blueprint Dimensions Grid */}
              <rect x="150" y="80" width="560" height="260" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              {/* V-Nose Front Cap (2 ft) */}
              <polygon points="150,80 50,210 150,340" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />

              {/* Blueprint Grid Lines every 2 feet */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <line key={`vgrid-${i}`} x1={150 + i * 80} y1="80" x2={150 + i * 80} y2="340" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
              ))}
              {[0, 1, 2, 3].map((i) => (
                <line key={`hgrid-${i}`} x1="50" y1={80 + i * 86.6} x2="710" y2={80 + i * 86.6} stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
              ))}

              {/* E-Track Floor Rails on Floorplan */}
              {config.eTrackFloorRails && (
                <>
                  <line x1="160" y1="130" x2="700" y2="130" stroke="#94a3b8" strokeWidth="5" strokeDasharray="8 4" />
                  <line x1="160" y1="290" x2="700" y2="290" stroke="#94a3b8" strokeWidth="5" strokeDasharray="8 4" />
                </>
              )}

              {/* Ceiling LED Light Fixtures (Overhead Projection) */}
              {config.interiorLightingOn && (
                <g id="blueprint-led-rails">
                  <line x1="160" y1="110" x2="690" y2="110" stroke="#facc15" strokeWidth="4" filter="url(#ledGlow)" />
                  <line x1="160" y1="310" x2="690" y2="310" stroke="#facc15" strokeWidth="4" filter="url(#ledGlow)" />
                  <circle cx="350" cy="210" r="10" fill="#ffffff" filter="url(#ledGlow)" />
                  <circle cx="550" cy="210" r="10" fill="#ffffff" filter="url(#ledGlow)" />
                </g>
              )}

              {/* Side RV Door on Floorplan */}
              <rect x="250" y="74" width="80" height="8" fill="#22c55e" />
              <path d="M 250,74 A 80 80 0 0 1 330,74" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Rear Ramp Door on Floorplan */}
              {config.rampDoorOpen ? (
                <g>
                  <rect x="710" y="90" width="120" height="240" fill="url(#atpPattern)" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="730" y="215" fill="#e2e8f0" fontSize="12" fontFamily="monospace">RAMP DOOR (OPEN)</text>
                </g>
              ) : (
                <rect x="706" y="80" width="8" height="260" fill="#dc2626" stroke="#991b1b" />
              )}

              {/* Front Workbench & Cabinets */}
              {config.frontWorkbench && (
                <polygon points="150,90 80,210 150,330 150,90" fill="#dc2626" stroke="#991b1b" strokeWidth="1" opacity="0.8" />
              )}

              {/* Dimension Annotations */}
              <g id="dimension-labels" fill="#38bdf8" fontSize="12" fontFamily="monospace">
                {/* 14 FT Length */}
                <line x1="150" y1="365" x2="710" y2="365" stroke="#38bdf8" strokeWidth="1.5" />
                <line x1="150" y1="355" x2="150" y2="375" stroke="#38bdf8" strokeWidth="1.5" />
                <line x1="710" y1="355" x2="710" y2="375" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="400" y="385" textAnchor="middle" fill="#38bdf8" fontWeight="bold">14' BOX LENGTH</text>

                {/* 2 FT V-Nose */}
                <line x1="50" y1="365" x2="150" y2="365" stroke="#f59e0b" strokeWidth="1.5" />
                <line x1="50" y1="355" x2="50" y2="375" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="100" y="385" textAnchor="middle" fill="#f59e0b" fontWeight="bold">+2' V-NOSE</text>

                {/* 7 FT Width */}
                <line x1="20" y1="80" x2="20" y2="340" stroke="#38bdf8" strokeWidth="1.5" />
                <line x1="10" y1="80" x2="30" y2="80" stroke="#38bdf8" strokeWidth="1.5" />
                <line x1="10" y1="340" x2="30" y2="340" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="15" y="215" textAnchor="middle" transform="rotate(-90 15 215)" fill="#38bdf8" fontWeight="bold">7' 0" WIDTH</text>

                {/* Height Callout Pill on Blueprint */}
                <rect x="250" y="25" width="260" height="24" rx="3" fill="#1e293b" stroke="#f97316" strokeWidth="1" />
                <text x="380" y="41" textAnchor="middle" fill="#f97316" fontSize="11" fontWeight="bold">
                  INTERIOR CLEARANCE: {heightInches}" [7'0" EXTENDED]
                </text>
              </g>
            </g>
          )}
        </svg>

        {/* Live Spec Badges Overlay */}
        <div className="absolute bottom-4 left-5 flex flex-wrap gap-2 pointer-events-none z-10">
          <div className="px-2.5 py-1 bg-slate-950/90 border border-slate-800 backdrop-blur-md text-[10px] font-mono text-orange-400 font-bold">
            <span className="text-slate-500 font-normal">INT_HT:</span> {heightInches}" ({config.interiorHeightFt === 6.5 ? "6'6\"" : "7'0\""})
          </div>
          <div className="px-2.5 py-1 bg-slate-950/90 border border-slate-800 backdrop-blur-md text-[10px] font-mono text-slate-300">
            <span className="text-slate-500">HUE:</span> {config.exteriorColor.toUpperCase()}
          </div>
          <div className="px-2.5 py-1 bg-slate-950/90 border border-slate-800 backdrop-blur-md text-[10px] font-mono text-slate-300">
            <span className="text-slate-500">TRIM:</span> {config.trimPackage.toUpperCase()}
          </div>
          <div className="px-2.5 py-1 bg-slate-950/90 border border-slate-800 backdrop-blur-md text-[10px] font-mono text-slate-300">
            <span className="text-slate-500">LED_MATRIX:</span> {config.interiorLightingOn ? `${config.lightingMode.replace('-', '_').toUpperCase()}` : 'OFF'}
          </div>
        </div>

        {/* Quick AI Render Trigger Button */}
        <div className="absolute bottom-4 right-5 z-10">
          <button
            id="quick-ai-render-btn"
            onClick={onQuickGenerate}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-400 text-black font-bold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 fill-black" />
            <span>AI RENDER STUDIO (4K/2K/1K)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
