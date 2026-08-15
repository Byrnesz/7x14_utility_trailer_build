import React, { useState } from 'react';
import {
  Package,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Scale,
  ShieldAlert,
  Lightbulb,
  Move,
  RotateCcw,
} from 'lucide-react';
import { CargoItem, TrailerConfiguration } from '../types';
import { AVAILABLE_CARGO_ITEMS } from '../data/trailerPresets';

interface Props {
  config: TrailerConfiguration;
  cargoList: CargoItem[];
  onUpdateCargo: (list: CargoItem[]) => void;
}

export const CargoPlanner: React.FC<Props> = ({
  config,
  cargoList,
  onUpdateCargo,
}) => {
  const [selectedCargoId, setSelectedCargoId] = useState<string | null>(null);
  const [showLedCoverage, setShowLedCoverage] = useState<boolean>(true);

  const CURB_WEIGHT_LBS = 2120;
  const GVWR_LIMIT_LBS = 7000;
  const TANDEM_AXLE_CENTER_FT = 8.5; // Axle centerline from front box (14ft box)

  // Calculations
  const totalCargoWeight = cargoList.reduce((acc, item) => acc + item.weightLbs, 0);
  const grossTrailerWeight = CURB_WEIGHT_LBS + totalCargoWeight;
  const payloadRemaining = Math.max(0, GVWR_LIMIT_LBS - grossTrailerWeight);

  // Tongue Weight Estimation
  // Calculate weighted center of mass from hitch
  const baseTrailerTongue = 320; // lbs (empty trailer tongue weight)
  let cargoTongueMoment = 0;

  cargoList.forEach((item) => {
    // Distance from rear axle center: items in front of axle add to tongue, items behind reduce
    const distFromAxle = TANDEM_AXLE_CENTER_FT - (item.x + item.lengthFt / 2);
    // Leverage ratio approx (distance from axle / total tongue lever ~ 11 ft)
    const weightToTongue = item.weightLbs * (distFromAxle / 11.0);
    cargoTongueMoment += weightToTongue;
  });

  const estimatedTongueWeightLbs = Math.max(100, Math.round(baseTrailerTongue + cargoTongueMoment));
  const tongueWeightPercentage = Number(((estimatedTongueWeightLbs / grossTrailerWeight) * 100).toFixed(1));

  // Safety evaluations
  const isTongueWeightSafe = tongueWeightPercentage >= 10.0 && tongueWeightPercentage <= 15.0;
  const isTongueTooLight = tongueWeightPercentage < 10.0;
  const isOverweight = grossTrailerWeight > GVWR_LIMIT_LBS;

  // Add Item
  const handleAddItem = (presetItem: (typeof AVAILABLE_CARGO_ITEMS)[0]) => {
    const newItem: CargoItem = {
      id: `cargo-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: presetItem.name,
      category: presetItem.category,
      widthFt: presetItem.widthFt,
      lengthFt: presetItem.lengthFt,
      weightLbs: presetItem.weightLbs,
      x: 3.5 + (cargoList.length * 1.5) % 8,
      y: 1.5,
      color: presetItem.color,
      iconName: presetItem.iconName,
    };
    onUpdateCargo([...cargoList, newItem]);
    setSelectedCargoId(newItem.id);
  };

  // Remove Item
  const handleRemoveItem = (id: string) => {
    onUpdateCargo(cargoList.filter((item) => item.id !== id));
    if (selectedCargoId === id) setSelectedCargoId(null);
  };

  // Move item coordinates
  const handleMoveItem = (id: string, deltaX: number, deltaY: number) => {
    onUpdateCargo(
      cargoList.map((item) => {
        if (item.id !== id) return item;
        const newX = Math.max(0.5, Math.min(13.5 - item.lengthFt, item.x + deltaX));
        const newY = Math.max(0.3, Math.min(6.7 - item.widthFt, item.y + deltaY));
        return { ...item, x: Number(newX.toFixed(1)), y: Number(newY.toFixed(1)) };
      })
    );
  };

  // Clear all
  const handleClearAll = () => {
    onUpdateCargo([]);
    setSelectedCargoId(null);
  };

  return (
    <div id="cargo-planner-section" className="space-y-5">
      {/* Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Gross Weight Card */}
        <div className="p-3.5 bg-slate-900 border border-slate-800">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>GROSS WEIGHT (GVW)</span>
            <Scale className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <div className="text-xl font-black font-mono text-slate-100 mt-1">
            {grossTrailerWeight.toLocaleString()} <span className="text-xs font-normal text-slate-400">LBS</span>
          </div>
          <div className="w-full h-1.5 bg-slate-950 border border-slate-800 mt-2 overflow-hidden">
            <div
              className={`h-full ${isOverweight ? 'bg-red-500' : 'bg-orange-500'}`}
              style={{ width: `${Math.min(100, (grossTrailerWeight / GVWR_LIMIT_LBS) * 100)}%` }}
            />
          </div>
          <div className="text-[10px] font-mono text-slate-500 mt-1 flex justify-between">
            <span>LIMIT: {GVWR_LIMIT_LBS.toLocaleString()} LBS</span>
            <span>{((grossTrailerWeight / GVWR_LIMIT_LBS) * 100).toFixed(0)}%</span>
          </div>
        </div>

        {/* Payload Remaining Card */}
        <div className="p-3.5 bg-slate-900 border border-slate-800">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">REMAINING PAYLOAD</div>
          <div className="text-xl font-black font-mono text-emerald-400 mt-1">
            {payloadRemaining.toLocaleString()} <span className="text-xs font-normal text-slate-400">LBS</span>
          </div>
          <div className="text-[10px] font-mono text-slate-500 mt-3">
            CURB: {CURB_WEIGHT_LBS} • CARGO: {totalCargoWeight} LBS
          </div>
        </div>

        {/* Tongue Weight Card */}
        <div className={`p-3.5 border ${
          isTongueWeightSafe
            ? 'bg-slate-900 border-slate-800'
            : isTongueTooLight
            ? 'bg-orange-950/30 border-orange-800/80'
            : 'bg-red-950/30 border-red-800/80'
        }`}>
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>TONGUE WEIGHT</span>
            {isTongueWeightSafe ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5 text-orange-400" />
            )}
          </div>
          <div className="text-xl font-black font-mono text-slate-100 mt-1">
            {estimatedTongueWeightLbs} <span className="text-xs font-normal text-slate-400">LBS</span>
          </div>
          <div className="text-[11px] font-mono font-bold text-orange-400 mt-1">
            {tongueWeightPercentage}% <span className="text-[10px] font-normal text-slate-400">(10-15% TARGET)</span>
          </div>
        </div>

        {/* Axle Centerline / Balance Status */}
        <div className="p-3.5 bg-slate-900 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">TOW DYNAMICS</div>
            <div className="text-xs font-bold font-mono mt-1">
              {isTongueWeightSafe ? (
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> OPTIMAL (NO SWAY)
                </span>
              ) : isTongueTooLight ? (
                <span className="text-orange-400 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> LIGHT (SHIFT FORWARD)
                </span>
              ) : (
                <span className="text-red-400 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> HEAVY (SHIFT REAR)
                </span>
              )}
            </div>
          </div>
          <div className="text-[10px] font-mono text-slate-500">
            TANDEM 3.5K DEXTER E-Z LUBE
          </div>
        </div>
      </div>

      {/* Interactive 7x14 Blueprint Canvas */}
      <div className="p-5 bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-black text-orange-500 uppercase tracking-[0.2em]">
              7' × 14' INTERIOR DECK FLOORPLAN (+ 2' V-NOSE)
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-0.5">
              Drag or adjust items on the deck. E-track tie-down points keep vehicles locked down.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowLedCoverage(!showLedCoverage)}
              className={`px-3 py-1.5 border text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors ${
                showLedCoverage
                  ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>LED Footprint</span>
            </button>

            {cargoList.length > 0 && (
              <button
                onClick={handleClearAll}
                className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-mono uppercase border border-slate-800 transition-colors"
              >
                Clear Deck
              </button>
            )}
          </div>
        </div>

        {/* 2D Deck Floorplan View */}
        <div className="relative w-full h-[360px] bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center p-4">
          <svg viewBox="0 0 880 380" className="w-full h-full select-none" preserveAspectRatio="xMidYMid meet">
            <defs>
              <pattern id="cargoGridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <rect width="40" height="40" fill="#020617" />
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.8" />
              </pattern>

              <radialGradient id="ledConeLight" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
                <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
              </radialGradient>
            </defs>

            {/* Grid Floor */}
            <g transform="translate(40, 30)">
              {/* 14 Ft Box Body (560px wide by 280px tall -> 40px per foot) */}
              <rect x="120" y="20" width="560" height="280" fill="url(#cargoGridPattern)" stroke="#f97316" strokeWidth="1.5" />
              
              {/* 2 Ft V-Nose (80px forward wedge) */}
              <polygon points="120,20 40,160 120,300" fill="url(#cargoGridPattern)" stroke="#f97316" strokeWidth="1.5" />

              {/* Hitch & Coupler */}
              <polygon points="40,160 0,160" stroke="#64748b" strokeWidth="6" />
              <circle cx="0" cy="160" r="8" fill="#f97316" />
              <text x="-5" y="190" fill="#f97316" fontSize="10" fontFamily="monospace">TONGUE</text>

              {/* Tandem Axle Centerline Indicator */}
              <line x1="460" y1="10" x2="460" y2="310" stroke="#f97316" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.8" />
              <text x="465" y="18" fill="#f97316" fontSize="10" fontFamily="monospace">AXLE CENTERLINE (BALANCED PIVOT)</text>

              {/* Wall E-Track Rails */}
              <line x1="130" y1="30" x2="670" y2="30" stroke="#64748b" strokeWidth="4" strokeDasharray="8 4" />
              <line x1="130" y1="290" x2="670" y2="290" stroke="#64748b" strokeWidth="4" strokeDasharray="8 4" />

              {/* Floor E-Track Rails */}
              <line x1="130" y1="100" x2="670" y2="100" stroke="#94a3b8" strokeWidth="5" strokeDasharray="10 4" />
              <line x1="130" y1="220" x2="670" y2="220" stroke="#94a3b8" strokeWidth="5" strokeDasharray="10 4" />

              {/* LED Lighting Cones */}
              {showLedCoverage && config.interiorLightingOn && (
                <g id="led-light-cones">
                  <ellipse cx="260" cy="100" rx="140" ry="80" fill="url(#ledConeLight)" />
                  <ellipse cx="260" cy="220" rx="140" ry="80" fill="url(#ledConeLight)" />
                  <ellipse cx="500" cy="100" rx="140" ry="80" fill="url(#ledConeLight)" />
                  <ellipse cx="500" cy="220" rx="140" ry="80" fill="url(#ledConeLight)" />
                  <line x1="130" y1="80" x2="670" y2="80" stroke="#38bdf8" strokeWidth="3" filter="drop-shadow(0 0 6px rgba(56,189,248,0.8))" />
                  <line x1="130" y1="240" x2="670" y2="240" stroke="#38bdf8" strokeWidth="3" filter="drop-shadow(0 0 6px rgba(56,189,248,0.8))" />
                </g>
              )}

              {/* Rear Ramp Door */}
              {config.rampDoorOpen ? (
                <g>
                  <rect x="680" y="30" width="120" height="260" fill="#0f172a" stroke="#f97316" strokeWidth="1.5" />
                  <line x1="800" y1="30" x2="800" y2="290" stroke="#e2e8f0" strokeWidth="3" />
                  <text x="700" y="165" fill="#94a3b8" fontSize="11" fontFamily="monospace">REAR RAMP</text>
                </g>
              ) : (
                <line x1="680" y1="20" x2="680" y2="300" stroke="#ef4444" strokeWidth="6" />
              )}

              {/* Front V-Nose Built-in Workbench */}
              {config.frontWorkbench && (
                <polygon points="120,40 65,160 120,280 120,40" fill="#ea580c" opacity="0.6" stroke="#c2410c" strokeWidth="1" />
              )}

              {/* Placed Cargo Items */}
              {cargoList.map((item) => {
                const pxX = 120 + item.x * 40;
                const pxY = 20 + item.y * 40;
                const pxW = item.lengthFt * 40;
                const pxH = item.widthFt * 40;
                const isSelected = selectedCargoId === item.id;

                return (
                  <g
                    key={item.id}
                    onClick={() => setSelectedCargoId(item.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={pxX}
                      y={pxY}
                      width={pxW}
                      height={pxH}
                      rx="2"
                      fill={item.color}
                      stroke={isSelected ? '#ffffff' : '#000000'}
                      strokeWidth={isSelected ? '2.5' : '1'}
                      filter={isSelected ? 'drop-shadow(0 0 8px rgba(255,255,255,0.8))' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'}
                    />
                    <text
                      x={pxX + pxW / 2}
                      y={pxY + pxH / 2 + 4}
                      fill="#ffffff"
                      fontSize="10"
                      fontWeight="bold"
                      textAnchor="middle"
                      fontFamily="monospace"
                    >
                      {item.name.split(' ')[0]} ({item.weightLbs}#)
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Selected Item Controls */}
        {selectedCargoId && (
          <div className="p-3.5 bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
            {(() => {
              const item = cargoList.find((i) => i.id === selectedCargoId);
              if (!item) return null;
              return (
                <>
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-none" style={{ backgroundColor: item.color }} />
                    <div>
                      <span className="text-xs font-bold font-mono text-slate-100 uppercase">{item.name}</span>
                      <span className="text-xs font-mono text-slate-400 ml-2">
                        {item.weightLbs} LBS • {item.lengthFt}'L × {item.widthFt}'W
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400">POSITION:</span>
                    <button
                      onClick={() => handleMoveItem(item.id, -0.5, 0)}
                      className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200"
                      title="Move Forward"
                    >
                      ← Front
                    </button>
                    <button
                      onClick={() => handleMoveItem(item.id, 0.5, 0)}
                      className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200"
                      title="Move Back"
                    >
                      Rear →
                    </button>
                    <button
                      onClick={() => handleMoveItem(item.id, 0, -0.5)}
                      className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200"
                      title="Move Left"
                    >
                      ↑ Left
                    </button>
                    <button
                      onClick={() => handleMoveItem(item.id, 0, 0.5)}
                      className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200"
                      title="Move Right"
                    >
                      ↓ Right
                    </button>

                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-1.5 bg-red-950/60 hover:bg-red-900 border border-red-800 text-red-300 ml-2"
                      title="Remove Item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* Cargo Catalog: Quick Add Items */}
        <div className="space-y-2 pt-2">
          <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
            ADD EQUIPMENT & VEHICLES TO 7X14 DECK
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {AVAILABLE_CARGO_ITEMS.map((item, idx) => (
              <button
                key={idx}
                id={`add-cargo-${idx}-btn`}
                onClick={() => handleAddItem(item)}
                className="p-2.5 border border-slate-800 bg-slate-950 hover:bg-slate-900 hover:border-orange-500/60 text-left transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-bold font-mono text-slate-200 group-hover:text-orange-400 truncate uppercase">
                    {item.name}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                    {item.lengthFt}' × {item.widthFt}' • {item.weightLbs} lbs
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-800">
                  <span className="text-[10px] text-orange-400 font-mono font-bold">+ STAGE ITEM</span>
                  <span className="w-2.5 h-2.5" style={{ backgroundColor: item.color }} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
