"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  MessageCircle,
  Settings,
  LogOut,
  Smartphone,
  Bot,
  History,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Conectar WhatsApp", href: "/dashboard/conectar-whatsapp", icon: Smartphone },
  { name: "Conversas", href: "/dashboard/conversas", icon: MessageCircle },
  { name: "Agentes de IA", href: "/dashboard/agentes", icon: Bot },
  { name: "Configuração IA", href: "/dashboard/configuracao", icon: Settings },
  { name: "Histórico", href: "/dashboard/historico", icon: History },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    if (typeof localStorage !== "undefined") localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile Overlay - só aparece no mobile quando o menu está aberto */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 transform transition-transform duration-300 ease-in-out bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0 md:static`}>
        <div className="flex h-full flex-col">
          <div className="h-16 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
              <span className="font-bold text-gray-900 dark:text-white">NEXA AI</span>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="md:hidden p-2 text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-6 py-3 text-sm font-medium rounded-lg transition-colors",
                  "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden relative">
        {/* Mobile Header */}
        <header className="fixed inset-x-0 top-0 z-20 h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 md:hidden">
          <div className="flex items-center justify-between px-4 h-full">
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-gray-500 hover:text-gray-700">
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700" />
              <span className="hidden sm:block text-sm font-medium text-gray-900 dark:text-white">Administrador</span>
            </div>
          </div>
        </header>

        {/* Mobile Menu Drawer */}
        <div className={`fixed inset-y-0 right-0 z-40 w-64 transform transition-transform duration-300 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"} md:hidden`}>
          <div className="flex h-full flex-col">
            <nav className="flex-1 overflow-y-auto py-8 space-y-1 px-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                    "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg">
                <LogOut className="w-5 h-5" />
                Sair
              </button>
            </div>
          </div>
        </div>

        <main className="flex-1 pt-20 md:pt-0 overflow-y-auto bg-gray-50 dark:bg-gray-950 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
