"use client";

import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode-svg";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";

export default function ConectarWhatsAppPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [qrData, setQrData] = useState<string>("");
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (scanned) return;

    // Simular conexão (em produção, o backend faria a verificação)
    const timer = setTimeout(() => {
      setStatus("success");
      setQrData("data:image/png;base64,..."); // Dados reais viriam do backend
    }, 2000);

    return () => clearTimeout(timer);
  }, [scanned]);

  const handleScan = () => {
    setScanned(true);
    setStatus("loading");
  };

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Conectar WhatsApp</h2>
          <p className="text-gray-500 dark:text-gray-400">
            Escaneie o QR Code para vincular seu WhatsApp comercial
          </p>
        </div>

        <div className="space-y-4">
          {status === "idle" && (
            <div className="p-6 border border-dashed border-indigo-200 rounded-lg text-center">
              <p className="text-gray-600">
                Primeiro, inicie o seu WhatsApp comercial no computador.
              </p>
              <p className="mt-4">
                Em seguida, escaneie o QR Code abaixo com seu celular
              </p>
            </div>
          )}

          {status === "loading" && (
            <div className="p-6 border border-dashed border-indigo-200 rounded-lg text-center">
              <div className="w-16 h-16 animate-spin border-4 border-indigo-200 border-t-4 border-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-gray-600">Aguardando conexão com o WhatsApp...</p>
            </div>
          )}

          {status === "success" && (
            <div className="p-6 border border-dashed border-green-200 rounded-lg text-center">
              <div className="w-32 h-32 mb-4">
                <QRCodeSVG
                  value="https://nexai.example.com/connect?token=abc123"
                  size={150}
                  type="image/svg+xml"
                />
              </div>
              <p className="text-xl font-semibold text-green-800">
                Conexão estabelecida com sucesso!
              </p>
              <p className="text-gray-600 mt-2">
                Você pode fechar este navegador ou continuar usando o painel.
              </p>
            </div>
          )}

          {status === "error" && (
            <div className="p-6 border border-dashed border-red-200 rounded-lg text-center">
              <div className="w-16 h-16 animate-spin border-4 border-red-200 border-t-4 border-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-xl font-semibold text-red-800">Falha na conexão</p>
              <p className="text-gray-600 mt-2">
                Verifique se o WhatsApp está aberto e tente novamente.
              </p>
            </div>
          )}

          <div className="flex justify-center gap-4">
            <Button
              onClick={handleScan}
              className="w-full py-3 px-6 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
              disabled={status !== "idle"}
            >
              {status === "idle" ? "Iniciar Conexão" : "Tentar Novamente"}
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}