"use client";

import { useState, useEffect } from "react";
import { Search, Filter, MoreHorizontal, Send, Clock, CheckCircle, Bot, User, RotateCcw, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";

const MOCK_CONVERSAS = [
  {
    id: "1",
    cliente: "Maria Silva",
    telefone: "+55 11 99999-9999",
    avatar: "MS",
    ultimaMensagem: "Oi, gostaria de saber o preço do plano premium",
    horario: "14:30",
    status: "ia_ativa" as const,
    naoLida: true,
    possuiBot: true,
  },
  {
    id: "2",
    cliente: "João Santos",
    telefone: "+55 11 88888-8888",
    avatar: "JS",
    ultimaMensagem: "Preciso de suporte urgente, meu sistema está fora do ar",
    horario: "14:15",
    status: "humano" as const,
    naoLida: true,
    possuiBot: false,
  },
  {
    id: "3",
    cliente: "Ana Costa",
    telefone: "+55 11 77777-7777",
    avatar: "AC",
    ultimaMensagem: "Obrigado pelo atendimento! Até a próxima.",
    horario: "13:45",
    status: "finalizada" as const,
    naoLida: false,
    possuiBot: false,
  },
];

const MOCK_MESSAGES = [
  { id: "1", tipo: "entrada", conteudo: "Olá!", horario: "14:25", status: "entregue" },
  { id: "2", tipo: "saida", conteudo: "Olá! Como posso ajudar?", horario: "14:26", status: "lida", bot: true },
  { id: "3", tipo: "entrada", conteudo: "Gostaria de saber o preço do plano premium", horario: "14:27", status: "lida" },
  { id: "4", tipo: "saida", conteudo: "O plano premium custa R$ 99,90 por mês. Quer saber mais?", horario: "14:28", status: "enviado", bot: true },
];

export default function ConversasPage() {
  const [conversaSelecionada, setConversaSelecionada] = useState<typeof MOCK_CONVERSAS[0] | null>(null);
  const [novaMensagem, setNovaMensagem] = useState("");
  const [statusFiltro, setStatusFiltro] = useState("todos");
  const [busca, setBusca] = useState("");

  const conversasFiltradas = MOCK_CONVERSAS.filter((c) => {
    const matchBusca = c.cliente.toLowerCase().includes(busca.toLowerCase());
    const matchStatus = statusFiltro === "todos" || c.status === statusFiltro;
    return matchBusca && matchStatus;
  });

  const conversaAtiva = conversaSelecionada;

  const mensagensDaConversa = conversaAtiva
    ? MOCK_MESSAGES.filter((m) => m.id.startsWith(conversaAtiva.id))
    : [];

  return (
    <div className="flex h-full overflow-hidden bg-gray-50 dark:bg-gray-950">
      {/* Lista de conversas (esquerda) */}
      <div className="w-full max-w-md lg:w-96 border-r border-gray-200 dark:border-gray-800 flex flex-col h-full">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Ativo</span>
            </div>
          </div>

          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar conversas..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {conversasFiltradas.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setConversaSelecionada(conv)}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors",
                conversaSelecionada?.id === conv.id
                  ? "bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 border border-transparent"
              )}
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-400">
                  {conv.avatar}
                </div>
                {conv.possuiBot && (
                  <div className="w-3 h-3 rounded-full bg-indigo-500 border-2 border-white dark:border-gray-900"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{conv.cliente}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{conv.ultimaMensagem}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-xs text-gray-400">{conv.horario}</span>
                {conv.naoLida && (
                  <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Janela de chat (direita) */}
      <div className="flex-1 flex flex-col h-full bg-white dark:bg-gray-900">
        {!conversaSelecionada ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Selecione uma conversa</h3>
            <p className="text-sm text-gray-500">Clique em um cliente na lista para iniciar o atendimento</p>
          </div>
        ) : (
          <>
            {/* Header do chat */}
            <div className="h-14 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-medium text-gray-600 dark:text-gray-400">
                  {conversaSelecionada.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{conversaSelecionada.cliente}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {conversaSelecionada.status === "ia_ativa" ? "IA Ativa" : 
                     conversaSelecionada.status === "humano" ? "Atendimento Humano" : "Finalizada"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-white">
                  <RotateCcw className="w-4 h-4" />
                </button>
                <MoreHorizontal className="w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Mensagens */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {mensagensDaConversa.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex gap-3 max-w-[80%]",
                    msg.tipo === "entrada" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <div className="flex items-end gap-1">
                    {msg.tipo === "entrada" && (
                      <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-xs text-indigo-600 dark:text-indigo-400">
                        {conversaSelecionada?.avatar}
                      </div>
                    )}
                  </div>
                  <div className={cn(
                    "px-4 py-2 rounded-lg shadow-sm text-sm break-words",
                    msg.tipo === "entrada"
                      ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-tl-none"
                      : "bg-indigo-600 text-white rounded-tr-none"
                  )}>
                    {msg.conteudo}
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-gray-400">
                      <span>{msg.horario}</span>
                      {msg.status === "lida" && <CheckCircle className="w-3 h-3 text-gray-400" />}
                      {msg.status === "entregue" && <Clock className="w-3 h-3 text-gray-400" />}
                    </div>
                  </div>
                </div>
              ))}
              {conversaSelecionada?.possuiBot && (
                <div className="flex gap-3 flex-row">
                  <div className="flex items-end gap-1">
                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">
                      Bot
                    </div>
                  </div>
                  <div className="bg-indigo-50 px-4 py-2 rounded-lg shadow-sm text-sm break-words rounded-tr-none text-indigo-700">
                    IA respondendo automaticamente...
                  </div>
                </div>
              )}
            </div>

            {/* Input de mensagem */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Digite sua mensagem..."
                  className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-gray-900 dark:text-white dark:bg-gray-800 dark:border-gray-600"
                  value={novaMensagem}
                  onChange={(e) => setNovaMensagem(e.target.value)}
                />
                <button
                  onClick={() => {}}
                  disabled={!novaMensagem.trim()}
                  className="p-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
