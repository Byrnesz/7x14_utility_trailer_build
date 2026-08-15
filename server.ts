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

  // Prompt enhancement endpoint
  app.post('/api/enhance-prompt', async (req, res) => {
    try {
      const { trailerConfig, promptType = 'detailed' } = req.body;
      const ai = getGenAI();

      const baseDetails = `
7x14 Enclosed Utility Trailer:
- Size: 7 feet wide by 14 feet long with 24-inch V-nose front wedge.
- Exterior Color: ${trailerConfig?.exteriorColor || 'Charcoal Metallic'}
- Trim Package: ${trailerConfig?.trimPackage || 'Blackout Package with black aluminum wheels and black stoneguard'}
- Rear Door: Heavy duty spring-assisted ramp door with transition flap ${trailerConfig?.rampOpen ? 'OPEN down to the ground showing entrance' : 'closed with cam-bar latch locks'}
- Interior Lighting: High-output 6000K crisp cool-white LED strip lights along ceiling roof rails, floor LED runway lights, and interior ceiling dome lights ${trailerConfig?.lightingOn ? 'BRIGHTLY ILLUMINATED casting clear white glow' : 'off'}
- Exterior Lights: Slimline LED tail lights, amber/red LED clearance markers, and rear LED loading floodlights over ramp door.
- Flooring & Interior: ${trailerConfig?.interiorWalls || 'White vinyl walls with aluminum trim and heavy duty coin rubber flooring'}, with E-track tie down rails.
- Cargo/Setup: ${trailerConfig?.cargoDescription || 'clean interior ready for hauling motorcycles, tools, or gear'}
- Scene Setting: ${trailerConfig?.sceneSetting || 'parked in a modern clean workshop or outdoor twilight driveway'}
- View Perspective: ${trailerConfig?.viewAngle || 'exterior 3/4 angled view highlighting the 7x14 proportions, rear ramp door, and interior glowing LED lights'}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: `You are an expert commercial automotive and trailer photographer. Generate a single highly detailed, realistic image generation prompt for a 7x14 enclosed utility trailer with a ramp door and interior LED lighting.

Specifications:
${baseDetails}

Generate ONLY the final descriptive image prompt without preamble, quotes, or markdown headers. Keep it cinematic, photorealistic, and focused on physical materials, lighting dynamics, reflection on aluminum, and authentic commercial trailer details.`,
      });

      res.json({ prompt: response.text?.trim() || '' });
    } catch (error: any) {
      console.error('Error enhancing prompt:', error);
      res.status(500).json({ error: error.message || 'Failed to enhance prompt' });
    }
  });

  // Image Generation endpoint using gemini-3-pro-image-preview
  app.post('/api/generate-trailer-image', async (req, res) => {
    try {
      const {
        prompt,
        imageSize = '1K', // '1K' | '2K' | '4K'
        aspectRatio = '16:9', // '16:9' | '4:3' | '1:1' | '9:16' | '3:4'
        viewAngle,
        trailerConfig,
      } = req.body;

      const ai = getGenAI();

      // Ensure valid image size according to requirements (1K, 2K, 4K)
      const validSizes = ['1K', '2K', '4K'];
      const finalImageSize = validSizes.includes(imageSize) ? imageSize : '1K';

      // Build a comprehensive, high-detail prompt if a simple prompt or config was passed
      let effectivePrompt = prompt;
      if (!effectivePrompt || effectivePrompt.length < 20) {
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

        effectivePrompt = `Commercial ultra-detailed photorealistic 8K render of a premium 7x14 tandem axle enclosed utility cargo trailer. 7 feet wide by 14 feet long with an aerodynamic 24-inch V-nose front cap. Exterior finished in glossy ${color} with ${trim}. Features ${rampStatus}. Interior features ${lights}, ${walls}, ${floor}. Tandem 3,500 lb axles with custom 15-inch aluminum wheels and radial tires, 32-inch side RV entry door, DOT approved exterior LED slimline lights. Shot with professional automotive camera at ${angle}, crisp studio lighting reflections on sheet metal, high dynamic range, sharp architectural focus.`;
      }

      console.log(`Generating image with model: gemini-3-pro-image-preview, size: ${finalImageSize}, aspect: ${aspectRatio}`);

      let response;
      try {
        response = await ai.models.generateContent({
          model: 'gemini-3-pro-image-preview',
          contents: {
            parts: [
              {
                text: effectivePrompt,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: aspectRatio,
              imageSize: finalImageSize as '1K' | '2K' | '4K',
            },
          },
        });
      } catch (primaryErr: any) {
        console.warn('Primary model gemini-3-pro-image-preview failed, attempting fallback to gemini-3.1-flash-image:', primaryErr.message);
        // Fallback to gemini-3.1-flash-image if pro preview has region or quota constraint
        response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-image',
          contents: {
            parts: [
              {
                text: effectivePrompt,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: aspectRatio,
              imageSize: finalImageSize as '1K' | '2K' | '4K',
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

      if (!imageUrl) {
        throw new Error('No image was generated in the model response. ' + (modelText ? `Details: ${modelText}` : ''));
      }

      res.json({
        success: true,
        imageUrl,
        prompt: effectivePrompt,
        imageSize: finalImageSize,
        aspectRatio,
        modelText: modelText.trim(),
      });
    } catch (error: any) {
      console.error('Image generation error:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to generate trailer image',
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
