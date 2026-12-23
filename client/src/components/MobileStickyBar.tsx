import React from "react";
import { MessageCircle } from "lucide-react";
import { useEmergencyModal } from "../context/EmergencyModalContext";

export const MobileStickyBar: React.FC = () => {
  const { openEmergencyModal } = useEmergencyModal();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 block md:hidden bg-black/95 backdrop-blur-lg border-t-2 border-[#FFC400] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_25px_rgba(0,0,0,0.9)]">
      <button
        onClick={openEmergencyModal}
        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] py-4 px-5 text-lg font-black text-black shadow-lg active:scale-95 transition-transform cursor-pointer"
        aria-label="Chamar no WhatsApp agora"
      >
        <MessageCircle className="h-6 w-6 text-black shrink-0" />
        <span>Chamar no WhatsApp</span>
      </button>
    </div>
  );
};
