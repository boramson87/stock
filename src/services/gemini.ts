import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function getAIInsight(prompt: string, context?: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: `${prompt}\n\nContext:\n${JSON.stringify(context, null, 2)}` }]
        }
      ],
      config: {
        tools: [{ googleSearch: {} }],
      }
    });

    return response.text || "AI Insight extraction failed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
  }
}

export async function getPortfolioStrategy(avgPrice: number, quantity: number, currentPrice: number, ticker: string) {
  const prompt = `
    주식 종목: ${ticker}
    평단가: ${avgPrice}
    보유수량: ${quantity}
    현재가: ${currentPrice}

    위 정보를 바탕으로 다음 사항을 분석해주세요 (한국어로 답변):
    1. 현재 수익률 및 상태 평가
    2. 분할 매도 전략 (비중 및 목표가 추천)
    3. 추가 매수(물타기) 필요성 여부 및 희망 매수가
    4. 기술적 지표 및 거시경제 상황을 고려한 단기/중기 전망
  `;

  return getAIInsight(prompt);
}

export async function getMarketSentiment() {
  const prompt = "현재 글로벌 및 국내 주식 시장의 주요 섹터별 매수/매도 동향과 큰손(기관/외인)의 움직임을 요약 분석해주세요. 유망 섹터와 주의해야 할 섹터를 알려주세요.";
  return getAIInsight(prompt);
}
