import fetch from "node-fetch";
import { db } from "../data/database";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export interface IAConfig {
  model: string;
  promptTemplate: string;
  temperature: number;
  maxTokens: number;
  enabled: boolean;
}

export class IAService {
  private config: IAConfig;

  constructor(config: IAConfig) {
    this.config = config;
  }

  async generateResponse(message: string, context?: string[]): Promise<string> {
    if (!this.config.enabled) {
      throw new Error("IA desabilitada");
    }

    const systemPrompt = this.config.promptTemplate || 
      "Você é um assistente de atendimento ao cliente no WhatsApp. Responda de forma profissional, em português, curta e objetiva. Se não souber a resposta, informe que um humano irá atender em breve.";

    const messages = [
      { role: "system", content: systemPrompt },
      ...(context || []).map((ctx) => ({ role: "user", content: ctx })),
      { role: "user", content: message },
    ];

    const payload = {
      model: this.config.model || "llama-3.3-70b-versatile",
      messages,
      temperature: this.config.temperature || 0.7,
      max_tokens: this.config.maxTokens || 1000,
    };

    try {
      const response = await fetch(GROQ_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Groq API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error("IA generation error:", error);
      return "Desculpe, estou com dificuldades no momento. Um humano irá atender em breve.";
    }
  }

  getConfig() {
    return this.config;
  }

  updateConfig(newConfig: Partial<IAConfig>) {
    this.config = { ...this.config, ...newConfig };
  }
}