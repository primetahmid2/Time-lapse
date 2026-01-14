
import { GoogleGenAI } from "@google/genai";
import { InteractionType } from "../types";

const getInteractionDescription = (interaction: InteractionType): string => {
  switch (interaction) {
    case InteractionType.HUGGING:
      return "sharing a warm, sentimental hug, eyes closed in comfort";
    case InteractionType.WALKING:
      return "walking side-by-side holding hands, the adult looking down at the child with a smile";
    case InteractionType.BENCH:
      return "sitting together on a rustic wooden park bench, deep in a meaningful conversation";
    case InteractionType.ALBUM:
      return "sitting closely together, looking at an old photo album with golden light hitting the pages";
    case InteractionType.TEACHING:
      return "the adult self patiently teaching the younger self how to fold a paper airplane, hands overlapping";
    case InteractionType.SUNSET:
      return "standing side-by-side, backs partially to the camera, looking out at a magnificent glowing sunset over the horizon";
    default:
      return interaction;
  }
};

export const generateTimelessImage = async (
  childImageBase64: string,
  adultImageBase64: string,
  interaction: InteractionType
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const interactionDetail = getInteractionDescription(interaction);

  const prompt = `Create a hyper-realistic, emotionally resonant photograph. 
  The scene features a child (from the first provided image) and an adult man (from the second provided image). 
  The child must be a younger version of the adult man, sharing clear facial similarities.
  They are ${interactionDetail}.
  The lighting should be cinematic and warm (golden hour), emphasizing a nostalgic, dreamlike quality. 
  The background should be soft-focus and naturally beautiful (like a sun-dappled park or a cozy vintage living room). 
  Maintain high fidelity to the facial features of both subjects so the viewer understands they are the same person at different ages.
  The image should evoke a sense of healing, wisdom, and self-love.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: childImageBase64.split(',')[1],
          },
        },
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: adultImageBase64.split(',')[1],
          },
        },
        {
          text: prompt,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "4:3"
      }
    }
  });

  if (!response.candidates?.[0]?.content?.parts) {
    throw new Error("No image generated in the response.");
  }

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("Failed to find image data in response candidates.");
};
