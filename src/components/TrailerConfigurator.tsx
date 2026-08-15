import React from 'react';
import {
  Palette,
  Lightbulb,
  Box,
  Wrench,
  Zap,
  Sliders,
  Shield,
  Layers,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  TrailerConfiguration,
  ExteriorColor,
  TrimPackage,
  InteriorWallFinish,
  FlooringType,
  LightingMode,
} from '../types';
import { TRAILER_PRESETS, TrailerPreset } from '../data/trailerPresets';

interface Props {
  config: TrailerConfiguration;
  onChange: (updated: Partial<TrailerConfiguration>) => void;
  onApplyPreset: (preset: TrailerPreset) => void;
}

export const TrailerConfigurator: React.FC<Props> = ({
  config,
  onChange,
  onApplyPreset,
}) => {
  const exteriorColors: { name: ExteriorColor; hex: string }[] = [
    { name: 'Charcoal Metallic', hex: '#334155' },
    { name: 'Matte Black', hex: '#18181b' },
    { name: 'Gloss White', hex: '#f8fafc' },
    { name: 'Victory Red', hex: '#dc2626' },
    { name: 'Indigo Blue', hex: '#2563eb' },
    { name: 'Pewter Metallic', hex: '#64748b' },
    { name: 'Silver Frost', hex: '#cbd5e1' },
    { name: 'Army Green / OD', hex: '#44533b' },
  ];

  const trimPackages: { name: TrimPackage; desc: string }[] = [
    { name: 'Blackout', desc: 'Matte black aluminum ATP stoneguard, trim moldings & black mag rims' },
    { name: 'Polished Chrome & Diamond Plate', desc: 'Mirror polished aluminum diamond plate ATP & chrome wheels' },
    { name: 'Brushed Stainless', desc: 'Heavy-duty industrial brushed stainless steel hardware & accents' },
  ];

  const lightingModes: { id: LightingMode; label: string; desc: string; color: string }[] = [
    { id: 'bright-daylight', label: '6000K Crisp Daylight', desc: 'Maximum lumen white work light', color: '#ffffff' },
    { id: 'warm-amber', label: 'Warm 3000K Amber', desc: 'Cozy camp & evening ambient illumination', color: '#f59e0b' },
    { id: 'work-accent', label: 'Cool Blue Accent', desc: 'Modern race paddock & detailing atmosphere', color: '#38bdf8' },
    { id: 'night-red', label: 'Night Red Mode', desc: 'Preserves night vision & dark adaptation', color: '#ef4444' },
    { id: 'all-off', label: 'Interior Lights Off', desc: 'Auxiliary lights off', color: '#64748b' },
  ];

  const wallFinishes: InteriorWallFinish[] = [
    '3/8" White Vinyl Plywood',
    'Raw 3/8" Engineered Plywood',
    'Silver Aluminum Sheeting',
    'Diamond Plate Wainscoting',
  ];

  const flooringTypes: FlooringType[] = [
    'Heavy-Duty Coin Rubber',
    '3/4" Marine-Grade Plywood',
    'Diamond Plate Aluminum',
    'Polyurea Textured Coating',
  ];

  return (
    <div id="trailer-configurator" className="space-y-5">
      {/* Quick Purpose Presets */}
      <div className="p-4 bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-black uppercase tracking-[0.2em] text-orange-500 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>MISSION BUILDS & FACTORY SPEC PRESETS</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {TRAILER_PRESETS.map((preset) => (
            <button
              key={preset.id}
              id={`preset-${preset.id}-btn`}
              onClick={() => onApplyPreset(preset)}
              className="p-3 border border-slate-800 bg-slate-950 hover:bg-slate-900 hover:border-orange-500/60 text-left transition-all group"
            >
              <div className="text-xs font-bold text-slate-100 group-hover:text-orange-400 uppercase tracking-wider">
                {preset.name}
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {preset.tagline}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Section 1: Exterior & Styling */}
        <div className="p-5 bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
            <Palette className="w-4 h-4 text-orange-400" />
            <h3 className="text-xs font-black text-orange-500 uppercase tracking-[0.2em]">
              1. EXTERIOR & SHELL SPECIFICATION
            </h3>
          </div>

          {/* Exterior Color */}
          <div className="space-y-2">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Exterior Coating (.030 Aluminum)</label>
            <div className="grid grid-cols-4 gap-2">
              {exteriorColors.map((col) => {
                const isSelected = config.exteriorColor === col.name;
                return (
                  <button
                    key={col.name}
                    id={`color-${col.name.replace(/\s+/g, '-').toLowerCase()}-btn`}
                    onClick={() => onChange({ exteriorColor: col.name })}
                    className={`p-2 border flex flex-col items-center gap-1.5 transition-all ${
                      isSelected
                        ? 'border-orange-500 bg-orange-500/10 text-orange-300'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="w-5 h-5 border border-white/20 shadow-sm"
                      style={{ backgroundColor: col.hex }}
                    />
                    <span className="text-[10px] font-mono text-center font-medium truncate w-full">
                      {col.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Trim Package */}
          <div className="space-y-2">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Trim & Hardware Package</label>
            <div className="space-y-2">
              {trimPackages.map((trim) => {
                const isSelected = config.trimPackage === trim.name;
                return (
                  <button
                    key={trim.name}
                    id={`trim-${trim.name.replace(/\s+/g, '-').toLowerCase()}-btn`}
                    onClick={() => onChange({ trimPackage: trim.name })}
                    className={`w-full p-2.5 border text-left flex items-start justify-between transition-all ${
                      isSelected
                        ? 'border-orange-500 bg-orange-500/10 text-slate-100'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-200 uppercase tracking-wide">{trim.name}</div>
                      <div className="text-[10px] font-mono text-slate-400 mt-0.5">{trim.desc}</div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Wheels & Jack */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Wheels & Rims</label>
              <select
                value={config.wheels}
                onChange={(e) => onChange({ wheels: e.target.value as any })}
                className="w-full mt-1 p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-orange-500"
              >
                <option value='15" Black Aluminum Mag Rims'>15" Black Aluminum Mag Rims</option>
                <option value='15" Silver Modular Steel Rims'>15" Silver Modular Steel Rims</option>
                <option value='15" Chrome Spoke Rims'>15" Chrome Spoke Rims</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Tongue Jack</label>
              <select
                value={config.tongueJack}
                onChange={(e) => onChange({ tongueJack: e.target.value as any })}
                className="w-full mt-1 p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-orange-500"
              >
                <option value="Heavy-Duty 3500lb Electric Tongue Jack">3,500lb Electric Jack</option>
                <option value="Manual Crank with Foot Pad">Manual Crank Jack</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Doors, Ramp & Access */}
        <div className="p-5 bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
            <Box className="w-4 h-4 text-orange-400" />
            <h3 className="text-xs font-black text-orange-500 uppercase tracking-[0.2em]">
              2. DOORS & RAMP GATE CONTROL
            </h3>
          </div>

          {/* Ramp Door Controls */}
          <div className="p-3.5 bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-200 uppercase tracking-wide">Rear Ramp Door Position</div>
                <div className="text-[10px] font-mono text-slate-400">Dual spring-assist • 4,000 lb rating</div>
              </div>
              <button
                id="toggle-ramp-door-cfg-btn"
                onClick={() => onChange({ rampDoorOpen: !config.rampDoorOpen })}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border transition-all ${
                  config.rampDoorOpen
                    ? 'bg-orange-500/10 text-orange-400 border-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.2)]'
                    : 'bg-slate-900 text-slate-400 border-slate-700'
                }`}
              >
                {config.rampDoorOpen ? 'LOWERED (OPEN)' : 'CLOSED (LATCHED)'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              <label className="flex items-center gap-2 text-xs font-mono text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.rampTransitionFlap}
                  onChange={(e) => onChange({ rampTransitionFlap: e.target.checked })}
                  className="bg-slate-900 border-slate-700 text-orange-500 focus:ring-0"
                />
                <span>16" Transition Flap</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-mono text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.rampSpringAssist}
                  onChange={(e) => onChange({ rampSpringAssist: e.target.checked })}
                  className="bg-slate-900 border-slate-700 text-orange-500 focus:ring-0"
                />
                <span>Dual Spring Drums</span>
              </label>
            </div>
          </div>

          {/* Side RV Door & Windows */}
          <div className="p-3.5 bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-xs font-bold text-slate-200 uppercase tracking-wide">Side Access & Ventilation</div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <label className="flex items-center gap-2 text-xs font-mono text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.sideDoorWindow}
                  onChange={(e) => onChange({ sideDoorWindow: e.target.checked })}
                  className="bg-slate-900 border-slate-700 text-orange-500 focus:ring-0"
                />
                <span>30"×15" Tinted Window</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-mono text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.roofVent}
                  onChange={(e) => onChange({ roofVent: e.target.checked })}
                  className="bg-slate-900 border-slate-700 text-orange-500 focus:ring-0"
                />
                <span>14" Roof Air Vent</span>
              </label>
            </div>
          </div>

          {/* Height specification */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Interior Height Specification</label>
              <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-500/10 px-1.5 py-0.5 border border-orange-500/30">
                {(config.interiorHeightInches || (config.interiorHeightFt === 6.5 ? 78 : 84))}" CEILING
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                id="height-84-btn"
                onClick={() => onChange({ interiorHeightFt: 7.0, interiorHeightInches: 84 })}
                className={`p-2.5 border text-left transition-all ${
                  (config.interiorHeightInches === 84 || (!config.interiorHeightInches && config.interiorHeightFt === 7.0))
                    ? 'border-orange-500 bg-orange-500/10 text-orange-300 shadow-[0_0_10px_rgba(249,115,22,0.2)]'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono">84" (7' 0" Extended)</span>
                  {(config.interiorHeightInches === 84 || (!config.interiorHeightInches && config.interiorHeightFt === 7.0)) && (
                    <Check className="w-3.5 h-3.5 text-orange-400" />
                  )}
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                  78" Ramp Door Opening • Walk-in Headroom
                </div>
              </button>
              <button
                id="height-78-btn"
                onClick={() => onChange({ interiorHeightFt: 6.5, interiorHeightInches: 78 })}
                className={`p-2.5 border text-left transition-all ${
                  (config.interiorHeightInches === 78 || (!config.interiorHeightInches && config.interiorHeightFt === 6.5))
                    ? 'border-orange-500 bg-orange-500/10 text-orange-300'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono">78" (6' 6" Standard)</span>
                  {(config.interiorHeightInches === 78 || (!config.interiorHeightInches && config.interiorHeightFt === 6.5)) && (
                    <Check className="w-3.5 h-3.5 text-orange-400" />
                  )}
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                  72" Ramp Door Opening • Standard Profile
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Section 3: Interior LED Lighting & Electrical */}
        <div className="p-5 bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
            <Lightbulb className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-black text-cyan-400 uppercase tracking-[0.2em]">
              3. INTERIOR LED LIGHTING MATRIX
            </h3>
          </div>

          {/* Lighting Mode Selection */}
          <div className="space-y-2">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">LED Spectrum & Kelvin Temperature</label>
            <div className="grid grid-cols-2 gap-2">
              {lightingModes.map((mode) => {
                const isSelected = config.lightingMode === mode.id && config.interiorLightingOn;
                return (
                  <button
                    key={mode.id}
                    id={`lighting-mode-${mode.id}-btn`}
                    onClick={() => {
                      if (mode.id === 'all-off') {
                        onChange({ interiorLightingOn: false, lightingMode: 'all-off' });
                      } else {
                        onChange({ interiorLightingOn: true, lightingMode: mode.id });
                      }
                    }}
                    className={`p-2.5 border text-left transition-all ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-950/60 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.2)]'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: mode.color }}
                      />
                      <span className="text-xs font-bold text-slate-200 uppercase">{mode.label}</span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-400 mt-1">{mode.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fixtures Breakdown */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={config.floorRunwayLeds}
                onChange={(e) => onChange({ floorRunwayLeds: e.target.checked })}
                className="bg-slate-900 border-slate-700 text-cyan-500 focus:ring-0"
              />
              <span>Floor Runway LED Strip</span>
            </label>

            <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={config.exteriorRampFloodLights}
                onChange={(e) => onChange({ exteriorRampFloodLights: e.target.checked })}
                className="bg-slate-900 border-slate-700 text-cyan-500 focus:ring-0"
              />
              <span>Rear Ramp Floodlights</span>
            </label>
          </div>

          {/* Electrical System */}
          <div className="space-y-1">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Power & Distribution System</label>
            <select
              value={config.electricalPackage}
              onChange={(e) => onChange({ electricalPackage: e.target.value as any })}
              className="w-full p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="30-Amp Electrical with Inverter & 110V Outlets">
                30-Amp Electrical (Breaker Box, Inverter, 4x 110V Outlets)
              </option>
              <option value="12V Battery Package">12V Deep-Cycle Battery Box & Master Switch</option>
              <option value="Basic 12V Hitch Powered">Basic 12V 7-Way Hitch Powered</option>
            </select>
          </div>
        </div>

        {/* Section 4: Interior Wall & Floor Finish */}
        <div className="p-5 bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
            <Layers className="w-4 h-4 text-orange-400" />
            <h3 className="text-xs font-black text-orange-500 uppercase tracking-[0.2em]">
              4. INTERIOR LINING & TIE-DOWNS
            </h3>
          </div>

          {/* Wall Finish */}
          <div className="space-y-1">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Wall Lining</label>
            <select
              value={config.interiorWalls}
              onChange={(e) => onChange({ interiorWalls: e.target.value as any })}
              className="w-full p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-orange-500"
            >
              {wallFinishes.map((wall) => (
                <option key={wall} value={wall}>
                  {wall}
                </option>
              ))}
            </select>
          </div>

          {/* Flooring */}
          <div className="space-y-1">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Flooring Surface</label>
            <select
              value={config.flooring}
              onChange={(e) => onChange({ flooring: e.target.value as any })}
              className="w-full p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-orange-500"
            >
              {flooringTypes.map((floor) => (
                <option key={floor} value={floor}>
                  {floor}
                </option>
              ))}
            </select>
          </div>

          {/* Tie Down Systems */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={config.eTrackWallRails}
                onChange={(e) => onChange({ eTrackWallRails: e.target.checked })}
                className="bg-slate-900 border-slate-700 text-orange-500 focus:ring-0"
              />
              <span>Wall E-Track Rails</span>
            </label>

            <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={config.eTrackFloorRails}
                onChange={(e) => onChange({ eTrackFloorRails: e.target.checked })}
                className="bg-slate-900 border-slate-700 text-orange-500 focus:ring-0"
              />
              <span>Floor E-Track Rails</span>
            </label>
          </div>

          {/* V-Nose Furniture */}
          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={config.frontWorkbench}
                onChange={(e) => onChange({ frontWorkbench: e.target.checked })}
                className="bg-slate-900 border-slate-700 text-orange-500 focus:ring-0"
              />
              <span>V-Nose Tool Workbench</span>
            </label>

            <label className="flex items-center gap-2 p-2 bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={config.overheadCabinets}
                onChange={(e) => onChange({ overheadCabinets: e.target.checked })}
                className="bg-slate-900 border-slate-700 text-orange-500 focus:ring-0"
              />
              <span>Ceiling Overhead Cabinets</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
