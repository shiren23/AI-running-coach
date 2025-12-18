
import { GoogleGenAI, Type } from "@google/genai";
import { RunData, HealthStats, AIAnalysis } from "../types";

const API_KEY = process.env.API_KEY || "";
const PROVIDER = (process.env.AI_PROVIDER || "gemini").toLowerCase();
const BASE_URL = process.env.AI_BASE_URL || "https://api.openai.com/v1";
const MODEL = process.env.AI_MODEL || (PROVIDER === "gemini" ? "gemini-3-flash-preview" : "gpt-4o");

// Gemini SDK 初始化
const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = "你是一个世界级的跑步教练。你不仅懂训练科学（间歇跑、长距离慢跑、LSD、乳酸阈值），还懂得运动营养和伤病预防。请用鼓励且专业的语气回答。";

export const analyzeRunData = async (runs: RunData[], health: HealthStats): Promise<AIAnalysis> => {
  const latestRun = runs[0];
  const userPrompt = `
    最近跑步: 距离 ${latestRun.distance}km, 配速 ${latestRun.pace}, 平均心率 ${latestRun.avgHeartRate}, 步频 ${latestRun.cadence}。
    过去几次跑步趋势: ${JSON.stringify(runs.map(r => ({ dist: r.distance, pace: r.pace, hr: r.avgHeartRate })))}。
    当前健康状态: 静息心率 ${health.restingHR}, VO2Max ${health.vo2Max}, 恢复状态 ${health.recoveryStatus}%。
    请给出专业的AI分析。
  `;

  if (PROVIDER === "gemini") {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: userPrompt,
      config: {
        systemInstruction: "作为一名资深专业跑步教练，请分析我的最近跑步数据和健康指标。",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            trainingEffect: { type: Type.STRING },
            recoverySuggestion: { type: Type.STRING },
            nextWorkoutPlan: { type: Type.STRING },
            potentialRisks: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["summary", "trainingEffect", "recoverySuggestion", "nextWorkoutPlan", "potentialRisks"]
        },
      },
    });
    return JSON.parse(response.text || "{}") as AIAnalysis;
  } else {
    // OpenAI 兼容 API 调用
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: "你是一名资深跑步教练。分析用户数据并以JSON格式返回结果。字段: summary, trainingEffect, recoverySuggestion, nextWorkoutPlan, potentialRisks (数组)。" },
          { role: "user", content: userPrompt }
        ],
        response_format: { type: "json_object" }
      })
    });
    const data = await response.json();
    return JSON.parse(data.choices[0].message.content) as AIAnalysis;
  }
};

export const getCoachChat = async (history: { role: string, text: string }[], message: string) => {
  if (PROVIDER === "gemini") {
    const chat = ai.chats.create({
      model: MODEL,
      config: { systemInstruction: SYSTEM_INSTRUCTION }
    });
    const response = await chat.sendMessage({ message });
    return response.text;
  } else {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: SYSTEM_INSTRUCTION },
          ...history.map(m => ({
            role: m.role === "coach" ? "assistant" : "user",
            content: m.text
          })),
          { role: "user", content: message }
        ]
      })
    });
    const data = await response.json();
    return data.choices[0].message.content;
  }
};
