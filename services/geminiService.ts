import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const enhanceDescription = async (
  name: string,
  shortDesc: string,
  lang: 'ar' | 'en'
): Promise<string> => {
  const client = getClient();
  if (!client) return shortDesc;

  try {
    const prompt = lang === 'ar'
      ? `أنت كاتب تقني محترف. قم بكتابة وصف مفصل واحترافي للمشروع التالي ليكون جاهزاً لصفحة التوثيق العامة.
         اسم المشروع: ${name}
         نبذة: ${shortDesc}
         اكتب الوصف باللغة العربية، بشكل جذاب ومنظم، ولا تزد عن 200 كلمة.`
      : `You are a professional technical writer. Write a detailed and professional description for the following project, ready for a public documentation page.
         Project Name: ${name}
         Summary: ${shortDesc}
         Write the description in English, engaging and organized, max 200 words.`;

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || shortDesc;
  } catch (error) {
    console.error("Error generating content:", error);
    return shortDesc; // Fallback to original
  }
};