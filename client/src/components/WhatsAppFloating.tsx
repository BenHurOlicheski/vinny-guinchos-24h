import React from "react";
import { MessageCircle } from "lucide-react";
import { useEmergencyModal } from "../context/EmergencyModalContext";

export const WhatsAppFloating: React.FC = () => {
  const { openEmergencyModal } = useEmergencyModal();

  return (
    <aside
      aria-label="Atendimento rápido pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 hidden md:flex items-center"
    >
      <button
        onClick={openEmergencyModal}
        className="group relative flex items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-base font-black text-black shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#20BD5A] active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/50 cursor-pointer"
        aria-label="Chamar no WhatsApp agora"
      >
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-50 blur-sm animate-ping pointer-events-none" />
        <MessageCircle className="relative h-6 w-6 text-black shrink-0" />
        <span className="relative">Chamar no WhatsApp</span>
      </button>
    </aside>
  );
};
