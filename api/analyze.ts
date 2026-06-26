import { analyzeReport } from "../src/lib/analyzer";

export default async function handler(req: any, res: any) {
  // Handle CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { text } = req.body || {};
    const apiKey = process.env.GEMINI_API_KEY;
    const result = await analyzeReport(text, apiKey);

    if (result.error) {
      return res.status(400).json({ error: result.error });
    }
    return res.status(200).json(result);
  } catch (error: any) {
    console.error("Vercel Serverless API Error:", error);
    return res.status(500).json({
      error: error.message || "보고서를 분석하는 중 오류가 발생했습니다."
    });
  }
}
