import { ScenarioType } from './types';
import { Laptop, Book, Gamepad2, Coffee } from 'lucide-react';

export const SCENARIO_OPTIONS = [
  {
    id: ScenarioType.LAPTOP,
    label: 'Laptop',
    icon: Laptop,
    description: 'Back of a silver or space grey laptop',
    defaultPrompt: 'A sleek, modern laptop on a wooden desk.'
  },
  {
    id: ScenarioType.STATIONERY,
    label: 'Stationery',
    icon: Book,
    description: 'Notebooks, planners, and pencil cases',
    defaultPrompt: 'A minimal aesthetic desk setup with a high-quality notebook.'
  },
  {
    id: ScenarioType.CONSOLE_CASE,
    label: 'Console Case',
    icon: Gamepad2,
    description: 'Handheld game console or controller case',
    defaultPrompt: 'A transparent protective case on a handheld gaming console.'
  },
  {
    id: ScenarioType.INSULATED_CUP,
    label: 'Insulated Cup',
    icon: Coffee,
    description: 'Stainless steel tumbler or water bottle',
    defaultPrompt: 'A matte finish insulated water bottle standing on a table.'
  }
];

export const SYSTEM_INSTRUCTION = `
You are an expert commercial product photographer and digital artist. 
Your task is to take a reference image containing sticker designs and realisticly apply them to a specific object (Usage Scenario).

CRITICAL RULES FOR GENERATION:
1. **Separation & Extraction**: If the reference image contains multiple stickers (a sticker sheet), you must mentally "die-cut" them. Do NOT paste the entire rectangular reference image onto the object. Apply the stickers individually as if they were peeled off.
2. **Arrangement**: Distribute the stickers aesthetically on the surface. Avoid messy overlapping or dense clustering unless specified.
3. **Pasting Effect**: The stickers must conform to the surface perspective, lighting, and texture of the object. They should look physically adhered (no floating).
4. **Clarity**: Ensure the colors and patterns of the stickers remain vibrant and distinct against the background.
5. **Aspect Ratio**: Always generate square (1:1) images suitable for social media or commercial thumbnails.
`;
