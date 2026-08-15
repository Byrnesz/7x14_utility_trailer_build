import React from 'react';
import {
  FileText,
  ShieldCheck,
  Zap,
  CheckCircle,
  Truck,
  Lightbulb,
  Printer,
  Sliders,
} from 'lucide-react';
import { TrailerConfiguration } from '../types';

interface Props {
  config: TrailerConfiguration;
}

export const TechSpecsSheet: React.FC<Props> = ({ config }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="tech-specs-sheet" className="space-y-5">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-900 border border-slate-800">
        <div>
          <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <FileText className="w-4 h-4 text-orange-400" />
            <span>OFFICIAL FACTORY BUILD SHEET // 7' × 14' TANDEM</span>
          </h2>
          <p className="text-xs font-mono text-slate-400 mt-0.5">
            Certified technical parameters for 7' × 14' Tandem Axle Enclosed Cargo Hauler with Ramp Gate & 6000K LEDs.
          </p>
        </div>

        <button
          id="print-spec-sheet-btn"
          onClick={handlePrint}
          className="flex items-center gap-2 px-3.5 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-mono font-bold uppercase border border-slate-700 transition-colors"
        >
          <Printer className="w-3.5 h-3.5 text-orange-400" />
          <span>Print Spec Sticker</span>
        </button>
      </div>

      {/* Main Spec Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Dimensions & Capacities */}
        <div className="p-4 bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-orange-400 font-bold text-xs font-mono uppercase tracking-wider border-b border-slate-800 pb-2">
            <Truck className="w-4 h-4" />
            <span>Dimensions & Ratings</span>
          </div>

          <div className="space-y-1.5 text-xs font-mono">
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Model Dimensions</span>
              <span className="font-bold text-slate-200">7' Wide × 14' Long</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Front Wedge</span>
              <span className="text-slate-200">24" Slanted Aerodynamic V-Nose</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Interior Height</span>
              <span className="font-bold text-orange-400">
                {(config.interiorHeightInches || (config.interiorHeightFt === 6.5 ? 78 : 84))}" ({(config.interiorHeightFt || 7.0).toFixed(1)}' Extended Stand-Up)
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Ramp Door Opening</span>
              <span className="text-slate-200">
                {(config.interiorHeightInches === 78 || config.interiorHeightFt === 6.5) ? '72" Clearance Height' : '78" Clearance Height'}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Interior Width</span>
              <span className="text-slate-200">80.5" (Between Wall Posts)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Total Cargo Volume</span>
              <span className="text-slate-200">
                {(config.interiorHeightInches === 78 || config.interiorHeightFt === 6.5) ? '~682 cu. ft.' : '~735 cu. ft.'}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Overall Exterior Height</span>
              <span className="text-slate-200">
                {(config.interiorHeightInches === 78 || config.interiorHeightFt === 6.5) ? '98" (8\' 2")' : '104" (8\' 8")'}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">GVWR (Gross Rating)</span>
              <span className="font-bold text-orange-400">7,000 lbs</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Approx. Empty Weight</span>
              <span className="text-slate-200">2,120 lbs</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Payload Capacity</span>
              <span className="font-bold text-emerald-400">4,880 lbs</span>
            </div>
          </div>
        </div>

        {/* Ramp Door & Access Physics */}
        <div className="p-4 bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-orange-400 font-bold text-xs font-mono uppercase tracking-wider border-b border-slate-800 pb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Ramp Door & Structural Frame</span>
          </div>

          <div className="space-y-1.5 text-xs font-mono">
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Rear Ramp Type</span>
              <span className="font-bold text-slate-200">Spring-Assisted Ramp Door</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Ramp Capacity</span>
              <span className="font-bold text-slate-200">4,000 lbs Distributed</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Transition Flap</span>
              <span className="text-slate-200">16" Aluminum Treadplate Flap</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Main Frame Tubing</span>
              <span className="text-slate-200">4" × 2" Steel Box Tube</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Crossmembers & Studs</span>
              <span className="text-slate-200">16" OC Floor & Walls</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Side Door</span>
              <span className="text-slate-200">36" RV Door with Flush Lock</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Coupler & Jack</span>
              <span className="text-slate-200">2-5/16" Ball / {config.tongueJack}</span>
            </div>
          </div>
        </div>

        {/* Interior LED Lighting & Electrical */}
        <div className="p-4 bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs font-mono uppercase tracking-wider border-b border-slate-800 pb-2">
            <Lightbulb className="w-4 h-4" />
            <span>Interior LED Lighting Specs</span>
          </div>

          <div className="space-y-1.5 text-xs font-mono">
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Ceiling Lighting</span>
              <span className="font-bold text-slate-200">{config.ledStripCount} High-Output LED Rails</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Color Temperature</span>
              <span className="text-cyan-400">6000K Pure Daylight</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Total Lumen Output</span>
              <span className="font-bold text-emerald-400">8,400 Lumens (Ultra-Bright)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Floor Runway Lights</span>
              <span className="text-slate-200">{config.floorRunwayLeds ? 'Equipped (Dual Blue/Amber)' : 'None'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Ramp Flood Lights</span>
              <span className="text-slate-200">{config.exteriorRampFloodLights ? '2x Rear High-Power LED' : 'None'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Electrical System</span>
              <span className="text-slate-200 truncate max-w-[170px]">{config.electricalPackage}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Trailer Harness</span>
              <span className="text-slate-200">7-Way RV Bargman Plug</span>
            </div>
          </div>
        </div>
      </div>

      {/* Running Gear & Axles */}
      <div className="p-4 bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-xs font-mono uppercase tracking-wider border-b border-slate-800 pb-2">
          <Zap className="w-4 h-4" />
          <span>Running Gear & Chassis Specifications</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3 bg-slate-950 border border-slate-800 font-mono">
            <div className="text-[10px] text-slate-500 uppercase">Axles</div>
            <div className="text-xs font-bold text-slate-200 mt-1">Dual 3,500 lb Dexter E-Z Lube</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Tandem Drop Leaf Spring Axles</div>
          </div>

          <div className="p-3 bg-slate-950 border border-slate-800 font-mono">
            <div className="text-[10px] text-slate-500 uppercase">Braking System</div>
            <div className="text-xs font-bold text-slate-200 mt-1">4-Wheel Electric Brakes</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Breakaway switch with battery backup</div>
          </div>

          <div className="p-3 bg-slate-950 border border-slate-800 font-mono">
            <div className="text-[10px] text-slate-500 uppercase">Tires & Wheels</div>
            <div className="text-xs font-bold text-slate-200 mt-1">ST205/75R15 Radial Tires</div>
            <div className="text-[10px] text-slate-400 mt-0.5">{config.wheels}</div>
          </div>

          <div className="p-3 bg-slate-950 border border-slate-800 font-mono">
            <div className="text-[10px] text-slate-500 uppercase">Exterior Skin</div>
            <div className="text-xs font-bold text-slate-200 mt-1">0.030 Semi-Screwless Aluminum</div>
            <div className="text-[10px] text-slate-400 mt-0.5">{config.exteriorColor} ({config.trimPackage})</div>
          </div>
        </div>
      </div>
    </div>
  );
};
