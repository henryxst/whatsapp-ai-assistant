"use client";

import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

const BACKEND_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001";

export function useSocket() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [newMessage, setNewMessage] = useState<any>(null);

  useEffect(() => {
    const token = typeof localStorage !== "undefined" ? localStorage.getItem("token") : null;
    const socket = io(BACKEND_URL, {
      auth: { token },
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 10,
    });

    socket.on("connect", () => {
      console.log("Conectado ao socket.io:", socket.id);
    });

    socket.on("nova-mensagem", (message) => {
      console.log("Mensagem recebida:", message);
      setNewMessage(message);
    });

    socket.on("disconnect", () => {
      console.log("Desconectado do socket.io");
    });

    setSocket(socket);
    return () => {
      socket.off("nova-mensagem");
      socket.disconnect();
    };
  }, []);

  return { socket, newMessage };
}