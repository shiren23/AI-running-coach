
import { GoogleGenAI, Type } from "@google/genai";
import { RunData, HealthStats, AIAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const analyzeRunData = async (runs: RunData[], health: HealthStats): Promise<AIAnalysis> => {
  const latestRun = runs[0];
  const prompt = `
    作为一名资深专业跑步教练，请分析我的最近跑步数据和健康指标。
    最近跑步: 距离 ${latestRun.distance}km, 配速 ${latestRun.pace}, 平均心率 ${latestRun.avgHeartRate}, 步频 ${latestRun.cadence}。
    过去几次跑步趋势: ${JSON.stringify(runs.map(r => ({ dist: r.distance, pace: r.pace, hr: r.avgHeartRate })))}。
    当前健康状态: 静息心率 ${health.restingHR}, VO2Max ${health.vo2Max}, 恢复状态 ${health.recoveryStatus}%。
    请给出专业的AI分析。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "总体跑步表现评价" },
            trainingEffect: { type: Type.STRING, description: "本次训练对体能的影响" },
            recoverySuggestion: { type: Type.STRING, description: "具体的恢复建议，如拉伸、休息时长" },
            nextWorkoutPlan: { type: Type.STRING, description: "下一次训练建议" },
            potentialRisks: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "潜在风险提示，如过度训练、心率过高等" 
            },
          },
          required: ["summary", "trainingEffect", "recoverySuggestion", "nextWorkoutPlan", "potentialRisks"]
        },
      },
    });

    return JSON.parse(response.text || "{}") as AIAnalysis;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    throw error;
  }
};

export const getCoachChat = async (history: { role: string, text: string }[], message: string) => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: '你是一个世界级的跑步教练。你不仅懂训练科学（间歇跑、长距离慢跑、LSD、乳酸阈值），还懂得运动营养和伤病预防。请用鼓励且专业的语气回答。',
    }
  });

  // Re-simulate history as per API if needed, for simplicity we just send message
  const response = await chat.sendMessage({ message });
  return response.text;
};
