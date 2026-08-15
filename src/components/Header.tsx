import React from 'react';
import {
  Sparkles,
  Lightbulb,
  Truck,
  Layers,
  FileText,
  Sliders,
  Scale,
  Shield,
  Box,
} from 'lucide-react';
import { TrailerConfiguration } from '../types';

export type ActiveTab = 'visualizer' | 'generator' | 'cargo' | 'specs';

interface Props {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  config: TrailerConfiguration;
  onToggleLighting: () => void;
}

export const Header: React.FC<Props> = ({
  activeTab,
  onTabChange,
  config,
  onToggleLighting,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900 border-b border-slate-800 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand & Badge */}
        <div className="flex items-center gap-3.5 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 text-black px-2.5 py-1 font-black text-[11px] uppercase tracking-tighter rounded-none shadow-sm">
              IRONCLAD MFG.
            </div>
            <div className="h-6 w-px bg-slate-700"></div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-100 uppercase">
                  V-NOSE 714-X SERIES <span className="text-slate-500 font-medium ml-1">PRO UTILITY</span>
                </h1>
                <span className="hidden lg:inline px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider bg-orange-500/10 border border-orange-500/30 text-orange-400">
                  7'×14' TANDEM AXLE
                </span>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 mt-0.5">
                <span>GVWR: 7,000 LBS</span>
                <span>•</span>
                <span>RAMP + INTERIOR LED MATRIX</span>
                <span>•</span>
                <span className="text-cyan-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]"></span>
                  AI 4K/2K/1K
                </span>
              </div>
            </div>
          </div>

          {/* Quick SKU & LED Toggle on Mobile */}
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block md:hidden">
              <div className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Inventory SKU</div>
              <div className="text-xs font-mono text-orange-400">IC-714-TA-88219</div>
            </div>
            <button
              id="quick-mobile-led-btn"
              onClick={onToggleLighting}
              className={`md:hidden p-2 rounded-none border text-xs transition-colors ${
                config.interiorLightingOn
                  ? 'bg-cyan-950/80 border-cyan-500 text-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.4)]'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
              title="Toggle Interior LEDs"
            >
              <Lightbulb className={`w-4 h-4 ${config.interiorLightingOn ? 'fill-cyan-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Right Section: SKU + Navigation Tabs */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="text-right hidden xl:block">
            <div className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Current Inventory SKU</div>
            <div className="text-xs font-mono text-orange-400">IC-714-TA-88219</div>
          </div>

          <div className="flex items-center gap-1 bg-slate-950 p-1 border border-slate-800 w-full md:w-auto overflow-x-auto">
            <button
              id="nav-tab-visualizer-btn"
              onClick={() => onTabChange('visualizer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeTab === 'visualizer'
                  ? 'bg-slate-800 text-orange-400 border border-slate-700 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 text-orange-400" />
              <span>3D Viewer & Spec</span>
            </button>

            <button
              id="nav-tab-generator-btn"
              onClick={() => onTabChange('generator')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeTab === 'generator'
                  ? 'bg-orange-500 text-black shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Studio (4K/2K/1K)</span>
            </button>

            <button
              id="nav-tab-cargo-btn"
              onClick={() => onTabChange('cargo')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeTab === 'cargo'
                  ? 'bg-slate-800 text-orange-400 border border-slate-700 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Scale className="w-3.5 h-3.5 text-orange-400" />
              <span>Cargo & Balance</span>
            </button>

            <button
              id="nav-tab-specs-btn"
              onClick={() => onTabChange('specs')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeTab === 'specs'
                  ? 'bg-slate-800 text-orange-400 border border-slate-700 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-orange-400" />
              <span>Data Sheet</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
