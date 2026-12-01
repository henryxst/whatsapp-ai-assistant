"use client";

import { useState } from "react";
import { Save, RotateCcw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui";

export default function ConfiguracaoPage() {
  const [modelo, setModelo] = useState("llama-3.3-70b-versatile");
  const [prompt, setPrompt] = useState(
    "Você é um assistente de atendimento ao cliente no WhatsApp. Responda de forma profissional, em português, curta e objetiva. Se não souber a resposta, informe que um humano irá atender em breve."
  );
  const [temperatura, setTemperatura] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1000);
  const [iaAtiva, setIaAtiva] = useState(true);
  const [saving, setSaving] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Configuração IA</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Configure o modelo de IA, prompt e comportamento do atendimento automático
          </p>
        </div>
        <Button
          onClick={() => {}}
          disabled={saving}
          className="flex items-center gap-2"
        >
          {saving ? (
            <RotateCcw className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saving ? "Salvando..." : "Salvar alterações"}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Modelo e configurações */}
        <div className="card p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Modelo de IA</h3>
          
          <div className="space-y-3">
            <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-gray-300 hover:border-indigo-500 transition-colors">
              <input type="radio" name="modelo" value="llama-3.3-70b-versatile" checked={modelo === "llama-3.3-70b-versatile"} onChange={() => setModelo("llama-3.3-70b-versatile")} className="sr-only" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                🦙 Llama 3.3 70B (Groq)
              </span>
            </label>
            
            <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-gray-300 hover:border-indigo-500 transition-colors">
              <input type="radio" name="modelo" value="llama-3.1-8b-instant" checked={modelo === "llama-3.1-8b-instant"} onChange={() => setModelo("llama-3.1-8b-instant")} className="sr-only" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                ⚡ Llama 3.1 8B (Groq - mais rápido)
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-gray-300 hover:border-indigo-500 transition-colors">
              <input type="radio" name="modelo" value="mixtral-8x7b-32768" checked={modelo === "mixtral-8x7b-32768"} onChange={() => setModelo("mixtral-8x7b-32768")} className="sr-only" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                🧊 Mixtral 8x7B (Groq)
              </span>
            </label>
          </div>
        </div>

        {/* Prompt do sistema */}
        <div className="card p-6 space-y-4 lg:col-span-2">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Prompt do Sistema</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Instruções que a IA segue ao responder seus clientes
              </p>
            </div>
          </div>
          <textarea
            className="w-full h-48 rounded-lg border border-gray-300 bg-background p-4 text-sm font-mono focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ex: Você é um assistente de atendimento ao cliente..."
          />
        </div>

        {/* Parâmetros */}
        <div className="card p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Parâmetros</h3>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm">
                <label className="text-gray-600 dark:text-gray-400">Temperatura</label>
                <span className="text-indigo-600 font-medium">{temperatura}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={temperatura}
                onChange={(e) => setTemperatura(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label className="text-gray-600 dark:text-gray-400">Max Tokens</label>
                <span className="text-indigo-600 font-medium">{maxTokens}</span>
              </div>
              <input
                type="range"
                min="100"
                max="4000"
                step="100"
                value={maxTokens}
                onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={iaAtiva} onChange={(e) => setIaAtiva(e.target.checked)} className="sr-only" />
                <span className="text-sm text-gray-600 dark:text-gray-400">IA ativa</span>
              </label>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${iaAtiva ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {iaAtiva ? "Ativa" : "Inativa"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6 border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-indigo-900 dark:text-indigo-100">Regra fundamental</h4>
            <p className="text-sm text-indigo-800 dark:text-indigo-200 mt-1">
              Quando você assumir uma conversa manualmente, a IA deverá parar de responder. 
              Ela só voltará quando você devolver o atendimento para o modo automático.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}