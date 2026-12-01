"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { getStats } from "@/lib/api";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    conversasAtivas: 0,
    mensagensHoje: 0,
    iaAtivas: 0,
    atendimentoHumano: 0,
  });

  useEffect(() => {
    getStats()
      .then((data) => setStats(data || {}))
      .catch(() => setStats({ conversasAtivas: 0, mensagensHoje: 0, iaAtivas: 0, atendimentoHumano: 0 }));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Acompanhe atendimentos, clientes e indicadores em tempo real
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Sistema online
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Conversas Ativas" value={stats.conversasAtivas} icon={<TrendingUp />} color="bg-blue-100 text-blue-600" />
        <StatCard title="Mensagens Hoje" value={stats.mensagensHoje} icon={<Clock />} color="bg-indigo-100 text-indigo-600" />
        <StatCard title="IA Ativa" value={stats.iaAtivas} icon={<CheckCircle />} color="bg-green-100 text-green-600" />
        <StatCard title="Atendimento Humano" value={stats.atendimentoHumano} icon={<AlertCircle />} color="bg-orange-100 text-orange-600" />
      </div>

      <div className="card">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Conversas Recentes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 font-medium">Cliente</th>
                <th className="px-4 py-3 font-medium">Última mensagem</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Atendente</th>
                <th className="px-4 py-3 font-medium text-right">Ação</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-medium">
                      MS
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 dark:text-white truncate">Maria Silva</div>
                      <div className="text-xs text-gray-500">+55 11 9****-****</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400">Oi, gostaria de saber o preço do plano premium</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">IA Ativa</span>
                </td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400">IA</td>
                <td className="px-4 py-3 text-right">
                  <button className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 text-sm font-medium">Abrir</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: number; icon: React.ReactNode; color: string }) {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}