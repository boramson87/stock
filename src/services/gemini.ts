import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function getAIInsight(prompt: string, context?: any) {
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return "API 키가 설정되지 않았습니다. 현재 AI Studio 환경의 오른쪽 상단 **Settings > Secrets** 메뉴에서 `GEMINI_API_KEY`를 등록해주세요.";
  }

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

    return response.text || "AI 분석 결과를 가져오지 못했습니다.";
  } catch (error: any) {
    console.error("Gemini API Error details:", error);
    
    const errorMessage = error?.message || "";
    if (errorMessage.includes("API_KEY_INVALID") || errorMessage.includes("403") || errorMessage.includes("PERMISSION_DENIED")) {
       return "## API 권한 오류\n입력하신 API 키가 유효하지 않거나 권한이 없습니다.\n\n**해결 방법:**\n1. AI Studio 우측 상단 **Settings > Secrets** 확인\n2. `GEMINI_API_KEY`가 정확하게 입력되었는지 확인\n3. 유효한 API 키로 업데이트 후 앱을 새로고침하세요.";
    }
    
    if (errorMessage.includes("RESOURCE_EXHAUSTED") || errorMessage.includes("429")) {
      return "## 할당량 초과\n무료 티어 API 할당량을 모두 소진했습니다. 잠시 후 다시 시도하거나 유료 티어 키를 사용해주세요.";
    }

    return `AI 분석 중 오류가 발생했습니다: ${errorMessage}. 잠시 후 다시 시도해주세요.`;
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
