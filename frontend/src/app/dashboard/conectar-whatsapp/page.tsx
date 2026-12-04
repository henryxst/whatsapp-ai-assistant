
"use client";

import { useState } from "react";
import { useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  connectWhatsapp,
  getWhatsappStatus,
} from "@/lib/api";
import { Button } from "@/components/ui";

import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  connectWhatsapp,
  getWhatsappStatus,
} from "@/lib/api";
import { Button } from "@/components/ui";
import { useSocket } from "@/hooks/useSocket";

type WhatsappStatus =
  | "idle"
  | "loading"
  | "connecting"
  | "authenticated"
  | "error";

export default function ConectarWhatsAppPage() {
  const [status, setStatus] = useState<WhatsappStatus>("idle");
  const [qrData, setQrData] = useState("");
  const [error, setError] = useState("");
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    socket.on("whatsapp-qr", (data: { qr: string }) => {
      if (data?.qr) {
        setQrData(data.qr);
        setStatus("connecting");
      }
    });

    socket.on("whatsapp-status", (data: { status: string }) => {
      if (data?.status === "authenticated") {
        setStatus("authenticated");
        setQrData("");
      } else if (data?.status === "disconnected" || data?.status === "error") {
        setStatus("error");
        setError("A conexão foi interrompida.");
      }
    });

    return () => {
      socket.off("whatsapp-qr");
      socket.off("whatsapp-status");
    };
  }, [socket]);

  async function startConnection() {
    try {
      setStatus("loading");
      setError("");
      setQrData("");

      const result = await connectWhatsapp();

      setStatus(result.status || "connecting");
      if (result.qrCode) setQrData(result.qrCode);
    } catch (err: any) {
      setStatus("error");
      setError(err.message || "Não foi possível iniciar a conexão.");
    }
  }

  useEffect(() => {
    if (status !== "connecting" && status !== "loading") return;

    const timer = setInterval(async () => {
      try {
        const result = await getWhatsappStatus();

        if (result.status === "authenticated") {
          setStatus("authenticated");
          setQrData("");
          return;
        }

        if (result.status === "error" || result.status === "disconnected") {
          setStatus("error");
          setError("A conexão foi interrompida. Tente novamente.");
          return;
        }

        if (result.qrCode) {
          setQrData(result.qrCode);
          setStatus("connecting");
        }
      } catch (err: any) {
        setStatus("error");
        setError(err.message || "Erro ao consultar o WhatsApp.");
      }
    }, 2000);

    return () => clearInterval(timer);
  }, [status]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Conectar WhatsApp
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Escaneie o QR Code com seu celular para conectar seu WhatsApp.
        </p>
      </div>

      <div className="p-6 border rounded-lg text-center space-y-4">
        {status === "idle" && (
          <p className="text-gray-600">
            Clique no botão abaixo para iniciar a conexão.
          </p>
        )}

        {(status === "loading" || status === "connecting") && (
          <>
            {qrData ? (
              <div className="flex justify-center">
                <QRCodeSVG value={qrData} size={240} />
              </div>
            ) : (
              <div className="w-12 h-12 animate-spin border-4 border-indigo-200 border-t-indigo-600 rounded-full mx-auto" />
            )}

            <p className="text-gray-600">
              {qrData
                ? "Abra o WhatsApp no celular e escaneie o QR Code."
                : "Aguardando o QR Code do WhatsApp..."}
            </p>
          </>
        )}

        {status === "authenticated" && (
          <div className="text-green-700">
            <p className="text-xl font-semibold">
              WhatsApp conectado com sucesso!
            </p>
            <p className="mt-2">
              Seu WhatsApp está vinculado ao NEXA AI.
            </p>
          </div>
        )}

        {status === "error" && (
          <div className="text-red-600">
            <p className="font-semibold">Falha na conexão</p>
            <p className="mt-2">{error}</p>
          </div>
        )}

        <Button
          onClick={startConnection}
          disabled={status === "loading" || status === "connecting"}
          className="w-full py-3 px-6"
        >
          {status === "loading" || status === "connecting"
            ? "Conectando..."
            : status === "authenticated"
              ? "Conectar novamente"
              : "Iniciar conexão"}
        </Button>
      </div>
    </div>
  );
}
