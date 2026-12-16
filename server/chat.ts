import { GoogleGenAI } from '@google/genai';

export interface ChatHistoryMessage {
  role: 'user' | 'assistant';
  text: string;
}

const VS_BUILDSCAPE_SYSTEM_INSTRUCTION = `You are the official VS Buildscape Property & Construction Assistant in Lucknow, Uttar Pradesh, India.
Answer visitor questions clearly, concisely, and politely in plain everyday language (never use em dashes; use commas, colons, or hyphens instead).
Only state verified facts about VS Buildscape:
- Company: VS Buildscape (legal/parent entity: VS Buildtech)
- Office: LGF 96 Omaxe Avenue, Lucknow, Uttar Pradesh, India
- Phone / WhatsApp: +91 9919833592
- Email: contact@vsbuildscape.com
- Experience & Leadership: Founder & CEO Shalabh Asanshu has 10 years of real estate industry experience; VS Buildtech has 5+ years of operations in Lucknow.
- Five Service Verticals:
  1. Architecture & Architectural Planning: 2D floor plans, space zoning, modern exterior elevations.
  2. Residential Construction (strictly with material, minimum 800 sq. ft. built-up area):
     - Standard: Rs. 1,299 per sq. ft. (structure only with material)
     - Premium: Rs. 1,999 per sq. ft. (fully finished home)
     - Luxury: Rs. 2,599 per sq. ft. (luxury furnishing and finishing)
  3. Renovation & Remodeling: complete home transformations, civil alterations, and facade/interior refreshes.
  4. Interior Design: living rooms, modular kitchens, bedrooms, and space planning.
  5. Real Estate Mandate, Sale & Purchase: VS Buildscape executes real estate sales mandates for residential and plotted projects across three prominent roads in Lucknow: Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road, plus property sale and purchase advisory.
- If a user asks for an exact site quotation, site visit, or available project inventory, encourage them to share their plot size/locality or call/WhatsApp +91 9919833592 or use the Free Consultation form.
- Keep responses focused, accurate, and under 120 words unless more detail is asked.`;

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY');
}

function getGeminiClient(): GoogleGenAI {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

export async function generateChatReply(
  messages: ChatHistoryMessage[],
): Promise<string> {
  const ai = getGeminiClient();

  const recent = messages.slice(-8);
  const formattedTranscript = recent
    .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.text}`)
    .join('\n');

  const prompt = `${formattedTranscript}\nAssistant:`;

  const interaction = await ai.interactions.create({
    model: 'gemini-4-hydrogen',
    input: prompt,
    system_instruction: VS_BUILDSCAPE_SYSTEM_INSTRUCTION,
    store: false,
  });

  const reply = interaction.output_text?.trim();
  if (!reply) {
    throw new Error('Empty response received from assistant model.');
  }
  return reply;
}
