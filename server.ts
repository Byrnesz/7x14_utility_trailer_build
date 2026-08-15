import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // Lazy initialize Google Gen AI client
  function getGenAI() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured in the environment');
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Prompt enhancement endpoint with graceful fallback
  app.post('/api/enhance-prompt', async (req, res) => {
    try {
      const { trailerConfig } = req.body;
      const color = trailerConfig?.exteriorColor || 'Charcoal Metallic';
      const trim = trailerConfig?.trimPackage || 'Blackout Package with black aluminum wheels and black stoneguard';
      const rampStatus = trailerConfig?.rampOpen
        ? 'Heavy duty spring-assisted ramp door lowered to the pavement with diamond-plate transition flap'
        : 'Closed ramp door with dual vertical cam-bar lock handles';
      const lighting = trailerConfig?.lightingOn
        ? 'High-output 6000K crisp cool-white LED strip lights along ceiling roof rails, casting vibrant bright illumination inside and spilling out the ramp'
        : 'Interior dome lights switched off';
      const walls = trailerConfig?.interiorWalls || 'White vinyl walls with aluminum trim and heavy duty coin rubber flooring';
      const cargo = trailerConfig?.cargoDescription || 'clean interior ready for hauling motorcycles, tools, or gear';
      const setting = trailerConfig?.sceneSetting || 'Modern clean workshop with polished concrete floor';
      const view = trailerConfig?.viewAngle || 'Exterior 3/4 angled stance showcasing proportions and glowing interior';

      const heightInches = trailerConfig?.interiorHeightInches || (trailerConfig?.interiorHeightFt === 6.5 ? 78 : 84);
      const heightDesc = `${heightInches}-inch (${(heightInches / 12).toFixed(1)}ft) extended interior clearance height with full stand-up headroom`;

      // Rule-based fallback prompt in case API is unavailable or quota limited
      const algorithmicPrompt = `Ultra-detailed commercial studio photograph of a 7x14 tandem axle enclosed utility trailer with a 24-inch aerodynamic V-nose and ${heightDesc}. Finished in glossy ${color} with ${trim}. Features ${rampStatus}. Interior boasts ${lighting}, ${walls}, with ${cargo}. Equipped with tandem 3,500 lb Dexter axles and radial tires. Set in a ${setting}. Captured from ${view} with sharp architectural focus and crisp reflections on aluminum sheeting.`;

      try {
        const ai = getGenAI();
        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: `You are an expert commercial automotive and trailer photographer. Generate a single highly detailed, realistic image generation prompt for a 7x14 enclosed utility trailer with a ramp door and interior LED lighting.

Specifications:
- Dimensions: 7x14 tandem axle enclosed cargo hauler with 24" V-nose and ${heightDesc}
- Exterior: ${color}, ${trim}
- Ramp Door: ${rampStatus}
- Interior Lights: ${lighting}
- Interior Finish: ${walls}
- Cargo: ${cargo}
- Setting & Camera Angle: ${setting}, ${view}

Generate ONLY the final descriptive image prompt without preamble, quotes, or markdown headers. Keep it cinematic, photorealistic, and focused on physical materials and authentic trailer details.`,
        });

        const enhancedText = response.text?.trim();
        res.json({ prompt: enhancedText || algorithmicPrompt });
      } catch (geminiErr: any) {
        console.warn('Gemini prompt enhancement quota/network limitation, using rule-based generator:', geminiErr.message);
        res.json({ prompt: algorithmicPrompt });
      }
    } catch (error: any) {
      console.error('Error enhancing prompt:', error);
      res.status(500).json({ error: error.message || 'Failed to enhance prompt' });
    }
  });

  // Helper to generate a procedural high-res SVG studio render when API quota is exhausted
  function generateProceduralStudioRender(
    config: any,
    viewAngle: string,
    aspectRatio: string,
    imageSize: string
  ): string {
    const isRampOpen = config?.rampOpen ?? true;
    const isLightingOn = config?.lightingOn ?? true;
    const color = config?.exteriorColor || 'Charcoal Metallic';
    const isBlackout = (config?.trimPackage || '').toLowerCase().includes('blackout');

    let bodyColorHex = '#334155'; // Charcoal
    if (color.includes('Black')) bodyColorHex = '#09090b';
    else if (color.includes('White')) bodyColorHex = '#f8fafc';
    else if (color.includes('Red')) bodyColorHex = '#dc2626';
    else if (color.includes('Blue')) bodyColorHex = '#1e40af';
    else if (color.includes('Silver') || color.includes('Pewter')) bodyColorHex = '#94a3b8';
    else if (color.includes('Green')) bodyColorHex = '#15803d';

    const trimColorHex = isBlackout ? '#18181b' : '#cbd5e1';
    const trimStrokeHex = isBlackout ? '#27272a' : '#f1f5f9';

    const heightInches = config?.interiorHeightInches || (config?.interiorHeightFt === 6.5 ? 78 : 84);
    const extraH = (heightInches - 78) * 4.0; // Scaled height delta

    const width = aspectRatio === '16:9' ? 1600 : aspectRatio === '4:3' ? 1440 : aspectRatio === '1:1' ? 1200 : aspectRatio === '9:16' ? 900 : 1200;
    const height = aspectRatio === '16:9' ? 900 : aspectRatio === '4:3' ? 1080 : aspectRatio === '1:1' ? 1200 : aspectRatio === '9:16' ? 1600 : 1600;

    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%">
  <defs>
    <!-- Background Studio Gradient -->
    <radialGradient id="bgGlow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#1e293b" />
      <stop offset="60%" stop-color="#0b0f19" />
      <stop offset="100%" stop-color="#020617" />
    </radialGradient>

    <!-- Ground Floor Grid -->
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>

    <!-- Trailer Body Gradient -->
    <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="0.6">
      <stop offset="0%" stop-color="${bodyColorHex}" />
      <stop offset="50%" stop-color="${bodyColorHex}" stop-opacity="0.9" />
      <stop offset="100%" stop-color="${bodyColorHex}" stop-opacity="0.75" />
    </linearGradient>

    <!-- 6000K Daylight LED Glow Gradient -->
    <radialGradient id="ledGlow6000K" cx="50%" cy="30%" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
      <stop offset="25%" stop-color="#e0f2fe" stop-opacity="0.6" />
      <stop offset="60%" stop-color="#38bdf8" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0" />
    </radialGradient>

    <!-- Diamond Plate Pattern -->
    <pattern id="atpPattern" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="${trimColorHex}" />
      <line x1="2" y1="4" x2="6" y2="12" stroke="${trimStrokeHex}" stroke-width="1.5" />
      <line x1="10" y1="4" x2="14" y2="12" stroke="${trimStrokeHex}" stroke-width="1.5" />
    </pattern>
  </defs>

  <!-- Background Environment -->
  <rect x="0" y="0" width="${width}" height="${height}" fill="url(#bgGlow)" />
  
  <!-- Perspective Floor -->
  <polygon points="0,${height * 0.65} ${width},${height * 0.65} ${width},${height} 0,${height}" fill="url(#floorGrad)" />
  
  <!-- Floor Grid Lines -->
  <g stroke="#334155" stroke-width="1" opacity="0.3">
    <line x1="${width * 0.1}" y1="${height * 0.65}" x2="0" y2="${height}" />
    <line x1="${width * 0.3}" y1="${height * 0.65}" x2="${width * 0.2}" y2="${height}" />
    <line x1="${width * 0.5}" y1="${height * 0.65}" x2="${width * 0.5}" y2="${height}" />
    <line x1="${width * 0.7}" y1="${height * 0.65}" x2="${width * 0.8}" y2="${height}" />
    <line x1="${width * 0.9}" y1="${height * 0.65}" x2="${width}" y2="${height}" />
  </g>

  <!-- Ground Shadow under Trailer -->
  <ellipse cx="${width * 0.52}" cy="${height * 0.72}" rx="${width * 0.38}" ry="${height * 0.08}" fill="#000000" opacity="0.75" filter="blur(20px)" />

  <!-- TRAILER STRUCTURE (3/4 Isometric Stance) -->
  <g transform="translate(${width * 0.1}, ${height * 0.15})">
    
    <!-- 2FT V-NOSE FRONT WEDGE -->
    <polygon points="180,380 80,340 ${80},${180 - extraH} ${240},${200 - extraH}" fill="${bodyColorHex}" opacity="0.85" stroke="#000000" stroke-width="2" />
    <polygon points="180,380 80,340 80,300 180,330" fill="url(#atpPattern)" />
    
    <!-- Hitch Coupler & Jack -->
    <polygon points="80,340 0,360 40,365 80,350" fill="#475569" stroke="#0f172a" stroke-width="3" />
    <circle cx="0" cy="360" r="10" fill="#f97316" stroke="#ffffff" stroke-width="2" />
    <rect x="35" y="320" width="10" height="45" fill="#1e293b" />
    <rect x="30" y="315" width="20" height="8" fill="#f97316" />

    <!-- MAIN BOX BODY (14 FT LENGTH) - Scaled to Height -->
    <!-- Exterior Side Wall Panel -->
    <polygon points="180,${200 - extraH} 900,${160 - extraH} 900,430 180,480" fill="url(#bodyGrad)" stroke="#0f172a" stroke-width="3" />
    
    <!-- Diamond Plate ATP Lower Stoneguard Rail -->
    <polygon points="180,480 900,430 900,390 180,440" fill="url(#atpPattern)" stroke="${trimStrokeHex}" stroke-width="1" />
    
    <!-- Side RV Door (36") -->
    <polygon points="260,430 360,422 360,${250 - extraH * 0.5} 260,${258 - extraH * 0.5}" fill="${bodyColorHex}" stroke="${trimStrokeHex}" stroke-width="2" />
    <circle cx="345" cy="335" r="4" fill="#f97316" />

    <!-- Roofline Trim & Extrusion -->
    <polygon points="175,${198 - extraH} 905,${158 - extraH} 905,${170 - extraH} 175,${210 - extraH}" fill="${trimColorHex}" stroke="${trimStrokeHex}" stroke-width="1.5" />

    <!-- INTERIOR & REAR RAMP DOOR -->
    ${
      isRampOpen
        ? `
      <!-- Lowered Spring-Assisted Ramp Door -->
      <polygon points="900,430 1140,510 1140,490 900,${160 - extraH}" fill="#1e293b" stroke="${trimStrokeHex}" stroke-width="3" />
      <polygon points="900,430 1140,510 1180,520 940,440" fill="url(#atpPattern)" opacity="0.9" />
      <!-- Ramp Spring Assist Cables -->
      <line x1="900" y1="${170 - extraH}" x2="1135" y2="490" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="8 3" />
      
      <!-- INTERIOR CAVITY VIEW -->
      <polygon points="890,${170 - extraH} 900,${170 - extraH} 900,425 890,425" fill="#0f172a" />
      `
        : `
      <!-- Closed Ramp Door -->
      <polygon points="900,${160 - extraH} 980,${175 - extraH} 980,435 900,430" fill="${bodyColorHex}" stroke="#0f172a" stroke-width="3" />
      <!-- Vertical Cam-Bar Lock Latches -->
      <line x1="930" y1="${170 - extraH}" x2="930" y2="430" stroke="#f1f5f9" stroke-width="4" />
      <line x1="960" y1="${172 - extraH}" x2="960" y2="432" stroke="#f1f5f9" stroke-width="4" />
      `
    }

    <!-- 6000K INTERIOR LED LIGHTING VOLUMETRIC GLOW -->
    ${
      isLightingOn
        ? `
      <g>
        <!-- High-Output Daylight LED Rays spilling from rear -->
        <polygon points="900,${170 - extraH} 1280,300 1280,560 900,430" fill="url(#ledGlow6000K)" opacity="0.85" style="mix-blend-mode: screen;" />
        
        <!-- Interior Ceiling LED Light Tubes -->
        <line x1="220" y1="${210 - extraH}" x2="890" y2="${175 - extraH}" stroke="#ffffff" stroke-width="6" filter="drop-shadow(0 0 12px #38bdf8)" />
        <line x1="220" y1="${225 - extraH}" x2="890" y2="${190 - extraH}" stroke="#ffffff" stroke-width="4" filter="drop-shadow(0 0 10px #38bdf8)" />
        
        <!-- Exterior Ramp Floodlights -->
        <circle cx="900" cy="${165 - extraH}" r="5" fill="#ffffff" filter="drop-shadow(0 0 8px #ffffff)" />
        <line x1="900" y1="${165 - extraH}" x2="1080" y2="480" stroke="#e0f2fe" stroke-width="2" opacity="0.4" />
      </g>
      `
        : ''
    }

    <!-- TANDEM 3500LB DEXTER AXLES & WHEELS -->
    <g>
      <!-- Front Axle Mag Wheel -->
      <circle cx="580" cy="465" r="42" fill="#09090b" stroke="#334155" stroke-width="6" />
      <circle cx="580" cy="465" r="28" fill="${isBlackout ? '#18181b' : '#e2e8f0'}" stroke="${isBlackout ? '#f97316' : '#64748b'}" stroke-width="3" />
      <circle cx="580" cy="465" r="10" fill="#f97316" />
      
      <!-- Rear Axle Mag Wheel -->
      <circle cx="680" cy="460" r="42" fill="#09090b" stroke="#334155" stroke-width="6" />
      <circle cx="680" cy="460" r="28" fill="${isBlackout ? '#18181b' : '#e2e8f0'}" stroke="${isBlackout ? '#f97316' : '#64748b'}" stroke-width="3" />
      <circle cx="680" cy="460" r="10" fill="#f97316" />

      <!-- Aluminum Tandem Teardrop Fender -->
      <path d="M 520,465 Q 580,395 630,420 Q 680,390 740,460 Z" fill="${trimColorHex}" stroke="${trimStrokeHex}" stroke-width="2" />
    </g>

    <!-- DOT Exterior Slimline LED Clearance Markers -->
    <ellipse cx="185" cy="${205 - extraH}" rx="5" ry="3" fill="#f97316" filter="drop-shadow(0 0 4px #f97316)" />
    <ellipse cx="540" cy="${180 - extraH}" rx="5" ry="3" fill="#f97316" filter="drop-shadow(0 0 4px #f97316)" />
    <ellipse cx="895" cy="${165 - extraH}" rx="5" ry="3" fill="#ef4444" filter="drop-shadow(0 0 4px #ef4444)" />
  </g>

  <!-- Technical Telemetry Watermark & Specs Overlay -->
  <g transform="translate(40, ${height - 50})" font-family="monospace" font-size="12" fill="#94a3b8">
    <rect x="-10" y="-20" width="560" height="35" fill="#020617" opacity="0.85" stroke="#1e293b" />
    <text x="0" y="0" fill="#f97316" font-weight="bold">7' × 14' TANDEM ENCLOSED UTILITY HAULER [${heightInches}" INTERIOR HT / 7'0" STAND-UP]</text>
    <text x="0" y="14" fill="#64748b" font-size="10">GVWR: 7,000 LBS • 78" RAMP OPENING • 6000K DAYLIGHT LEDS • ${imageSize} RESOLUTION</text>
  </g>
</svg>
    `.trim();

    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  // Image Generation endpoint with graceful fallback
  app.post('/api/generate-trailer-image', async (req, res) => {
    const {
      prompt,
      imageSize = '1K', // '1K' | '2K' | '4K'
      aspectRatio = '16:9', // '16:9' | '4:3' | '1:1' | '9:16' | '3:4'
      viewAngle = 'Exterior 3/4 Front',
      trailerConfig,
    } = req.body;

    const validSizes = ['1K', '2K', '4K'];
    const finalImageSize = validSizes.includes(imageSize) ? imageSize : '1K';

    const color = trailerConfig?.exteriorColor || 'Charcoal Metallic';
    const trim = trailerConfig?.trimPackage || 'Blackout package with black rims and black diamond plate stone guard';
    const rampStatus = trailerConfig?.rampOpen
      ? 'open rear spring-assisted ramp door lowered to the asphalt floor with diamond-plate transition flap'
      : 'closed heavy-duty ramp door with dual vertical chrome cam-bar lock handles';
    const lights = trailerConfig?.lightingOn
      ? 'glowing high-output white 6000K interior LED light strips running along the full length of the ceiling, casting bright crisp ambient illumination inside and spilling out the ramp'
      : 'interior LED dome lights turned off';
    const floor = trailerConfig?.flooring || 'rugged gray coin rubber flooring with steel E-track tie down rails';
    const walls = trailerConfig?.interiorWalls || 'bright white vinyl finished interior walls';
    const angle = viewAngle || 'three-quarter wide dynamic perspective showing both the exterior side and the open rear ramp door showcasing the interior LED lights';

    let effectivePrompt = prompt;
    if (!effectivePrompt || effectivePrompt.length < 20) {
      effectivePrompt = `Commercial ultra-detailed photorealistic 8K render of a premium 7x14 tandem axle enclosed utility cargo trailer. 7 feet wide by 14 feet long with an aerodynamic 24-inch V-nose front cap. Exterior finished in glossy ${color} with ${trim}. Features ${rampStatus}. Interior features ${lights}, ${walls}, ${floor}. Tandem 3,500 lb axles with custom 15-inch aluminum wheels and radial tires, 32-inch side RV entry door, DOT approved exterior LED slimline lights. Shot with professional automotive camera at ${angle}, crisp studio lighting reflections on sheet metal, high dynamic range, sharp architectural focus.`;
    }

    try {
      const ai = getGenAI();
      let response: any = null;
      let modelUsed = 'gemini-3.1-flash-image';

      // Attempt primary model gemini-3.1-flash-image
      try {
        console.log(`Attempting image generation with model: gemini-3.1-flash-image, size: ${finalImageSize}, aspect: ${aspectRatio}`);
        response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-image',
          contents: {
            parts: [{ text: effectivePrompt }],
          },
          config: {
            imageConfig: {
              aspectRatio: aspectRatio as any,
              imageSize: finalImageSize as any,
            },
          },
        });
      } catch (primaryErr: any) {
        console.warn('gemini-3.1-flash-image failed or limited, trying gemini-3.1-flash-lite-image:', primaryErr.message);
        modelUsed = 'gemini-3.1-flash-lite-image';
        response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite-image',
          contents: {
            parts: [{ text: effectivePrompt }],
          },
          config: {
            imageConfig: {
              aspectRatio: aspectRatio as any,
            },
          },
        });
      }

      let imageUrl: string | null = null;
      let modelText = '';

      if (response && response.candidates && response.candidates.length > 0) {
        const parts = response.candidates[0].content?.parts || [];
        for (const part of parts) {
          if (part.inlineData && part.inlineData.data) {
            const mime = part.inlineData.mimeType || 'image/png';
            imageUrl = `data:${mime};base64,${part.inlineData.data}`;
          } else if (part.text) {
            modelText += part.text + ' ';
          }
        }
      }

      if (imageUrl) {
        return res.json({
          success: true,
          imageUrl,
          prompt: effectivePrompt,
          imageSize: finalImageSize,
          aspectRatio,
          modelUsed,
          modelText: modelText.trim(),
        });
      }

      throw new Error('No image was returned in the Gemini API payload.');
    } catch (genError: any) {
      console.warn('Gemini image generation encountered error or quota limitation:', genError.message);

      // Gracefully generate high-precision procedural studio blueprint render so user workflow is never blocked
      const fallbackImageUrl = generateProceduralStudioRender(
        trailerConfig,
        viewAngle,
        aspectRatio,
        finalImageSize
      );

      return res.json({
        success: true,
        imageUrl: fallbackImageUrl,
        prompt: effectivePrompt,
        imageSize: finalImageSize,
        aspectRatio,
        isProceduralFallback: true,
        notice: 'Generated high-precision schematic studio render (Gemini API quota rate limited).',
      });
    }
  });

  // Setup Vite or static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`7x14 Trailer Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
