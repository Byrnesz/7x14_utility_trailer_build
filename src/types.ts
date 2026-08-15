export type ImageSize = '1K' | '2K' | '4K';
export type AspectRatio = '16:9' | '4:3' | '1:1' | '9:16' | '3:4';

export type ExteriorColor =
  | 'Charcoal Metallic'
  | 'Matte Black'
  | 'Gloss White'
  | 'Indigo Blue'
  | 'Victory Red'
  | 'Pewter Metallic'
  | 'Silver Frost'
  | 'Army Green / OD';

export type TrimPackage = 'Blackout' | 'Polished Chrome & Diamond Plate' | 'Brushed Stainless';

export type InteriorWallFinish =
  | '3/8" White Vinyl Plywood'
  | 'Raw 3/8" Engineered Plywood'
  | 'Silver Aluminum Sheeting'
  | 'Diamond Plate Wainscoting';

export type FlooringType =
  | 'Heavy-Duty Coin Rubber'
  | '3/4" Marine-Grade Plywood'
  | 'Diamond Plate Aluminum'
  | 'Polyurea Textured Coating';

export type LightingMode = 'bright-daylight' | 'warm-amber' | 'work-accent' | 'night-red' | 'all-off';

export interface TrailerConfiguration {
  // Dimensions
  widthFt: number; // 7
  lengthFt: number; // 14
  vNoseFt: number; // 2
  interiorHeightFt: number; // 7.0 (84") or 6.5 (78")
  interiorHeightInches: number; // 84 or 78

  // Exterior
  exteriorColor: ExteriorColor;
  trimPackage: TrimPackage;
  stoneguardHeightInches: number;
  wheels: '15" Black Aluminum Mag Rims' | '15" Silver Modular Steel Rims' | '15" Chrome Spoke Rims';
  tongueJack: 'Manual Crank with Foot Pad' | 'Heavy-Duty 3500lb Electric Tongue Jack';
  roofVent: boolean;
  sideDoorWindow: boolean;

  // Doors
  rampDoorOpen: boolean;
  rampTransitionFlap: boolean;
  rampSpringAssist: boolean;
  sideDoorOpen: boolean;

  // Interior & Lighting
  interiorLightingOn: boolean;
  lightingMode: LightingMode;
  ledStripCount: number; // 2 or 4 ceiling rails
  floorRunwayLeds: boolean;
  exteriorRampFloodLights: boolean;
  electricalPackage: '12V Battery Package' | '30-Amp Electrical with Inverter & 110V Outlets' | 'Basic 12V Hitch Powered';

  // Interior Finish
  interiorWalls: InteriorWallFinish;
  flooring: FlooringType;
  eTrackWallRails: boolean;
  eTrackFloorRails: boolean;
  dRingCount: number;
  frontWorkbench: boolean;
  overheadCabinets: boolean;

  // Context & scene for AI rendering
  sceneSetting: 'Modern Detailing Garage' | 'Outdoor Twilight Campsite' | 'Contractor Jobsite' | 'Race Track Paddock' | 'Clean Studio Gradient';
  viewAngle: 'Exterior 3/4 Front' | 'Rear Ramp Open & Interior LED Glow' | 'Walk-in Interior POV' | 'Night Loading Action' | 'Top-down Blueprint Perspective';
  cargoDescription: string;
}

export interface CargoItem {
  id: string;
  name: string;
  category: 'vehicles' | 'tools' | 'storage' | 'equipment';
  widthFt: number;
  lengthFt: number;
  weightLbs: number;
  x: number; // in feet from trailer front (0 to 14)
  y: number; // in feet from left wall (0 to 7)
  color: string;
  iconName: string;
}

export interface GeneratedTrailerImage {
  id: string;
  url: string;
  prompt: string;
  imageSize: ImageSize;
  aspectRatio: AspectRatio;
  timestamp: number;
  presetName?: string;
  viewAngle?: string;
  configSnapshot: TrailerConfiguration;
}
