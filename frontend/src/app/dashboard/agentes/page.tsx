"use client";

import { useState, useEffect } from "react";
import { Bot, Save, Loader2, Zap, MessageSquare } from "lucide-react";
import { getIaSettings, saveIaSettings } from "@/lib/api";

export default function AgentesPage() {
  const [settings, setSettings] = useState({
    model_name: "llama-3.3-70b-versatile",
    api_key: "",
    prompt_template: "Você é um assistente de atendimento ao cliente da {business_name}. Responda de forma educada e útil. Produtos: {business_products}",
    temperature: 0.7,
    max_tokens: 1000,
    enabled: true,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await getIaSettings();
      setSettings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await saveIaSettings(settings);
      setMessage({ type: 'success', text: 'Configurações salvas com sucesso!' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Erro ao salvar' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Bot className="h-6 w-6 text-indigo-600" />
          Agentes de IA
        </h1>
        <p className="text-gray-600 mt-1">Configure o modelo de IA para atendimento automático no WhatsApp</p>
      </div>

      {message && (
        <div className={`p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {message.text}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
        <div className="flex items-center gap-2 p-4 bg-indigo-50 rounded-lg">
          <Zap className="h-5 w-5 text-indigo-600" />
          <span className="font-medium text-indigo-800">Powered by Groq (Llama 3.3 70B)</span>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Modelo</label>
            <select
              value={settings.model_name}
              onChange={(e) => setSettings({ ...settings, model_name: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
            >
              <option value="llama-3.3-70b-versatile">Llama 3.3 70B Versatile</option>
              <option value="llama-3.1-8b-instant">Llama 3.1 8B Instant</option>
              <option value="mixtral-8x7b-32768">Mixtral 8x7B</option>
              <option value="gemma2-9b-it">Gemma 2 9B</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Chave da API Groq</label>
            <input
              type="password"
              value={settings.api_key}
              onChange={(e) => setSettings({ ...settings, api_key: e.target.value })}
              placeholder="gsk_..."
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
            />
            <p className="mt-1 text-xs text-gray-500">Obtenha em <a href="https://console.groq.com" target="_blank" rel="noopener" className="text-indigo-600 hover:underline">console.groq.com</a></p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Template do Prompt</label>
            <textarea
              value={settings.prompt_template}
              onChange={(e) => setSettings({ ...settings, prompt_template: e.target.value })}
              rows={4}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 font-mono text-sm"
              placeholder="Você é um assistente de atendimento ao cliente da {business_name}. Responda de forma educada e útil. Produtos: {business_products}"
            />
            <p className="mt-1 text-xs text-gray-500">Variáveis disponíveis: business_name, business_products</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Temperatura ({settings.temperature})</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={settings.temperature}
                onChange={(e) => setSettings({ ...settings, temperature: parseFloat(e.target.value) })}
                className="mt-1 w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Max Tokens ({settings.max_tokens})</label>
              <input
                type="range"
                min="100"
                max="4000"
                step="100"
                value={settings.max_tokens}
                onChange={(e) => setSettings({ ...settings, max_tokens: parseInt(e.target.value) })}
                className="mt-1 w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="enabled"
              checked={settings.enabled}
              onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
            <label htmlFor="enabled" className="text-sm font-medium text-gray-700">
              IA Ativada - Responder automaticamente às mensagens
            </label>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full md:w-auto flex justify-center py-2 px-6 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5 mr-2" />} Salvar Configurações
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-indigo-600" />
          Como funciona
        </h2>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-center gap-2">• IA responde automaticamente a novas mensagens no WhatsApp</li>
          <li className="flex items-center gap-2">• Use o template para personalizar o comportamento</li>
          <li className="flex items-center gap-2">• Temperatura baixa = respostas mais determinísticas</li>
          <li className="flex items-center gap-2">• Configure seus produtos em Configurações</li>
        </ul>
      </div>
    </div>
  );
}