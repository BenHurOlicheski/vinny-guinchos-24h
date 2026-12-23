import React from "react";
import { X, MessageCircle, Phone, Paperclip, Navigation, MapPin, AlertTriangle } from "lucide-react";
import { useEmergencyModal } from "../context/EmergencyModalContext";
import { COMPANY_CONFIG } from "../config/company";

export const EmergencyModal: React.FC = () => {
  const { isOpen, closeEmergencyModal } = useEmergencyModal();

  if (!isOpen) return null;

  const handleOpenWhatsApp = () => {
    const whatsappUrl = `https://wa.me/${COMPANY_CONFIG.phoneRaw}?text=${encodeURIComponent(
      COMPANY_CONFIG.whatsappMessage
    )}`;
    window.open(whatsappUrl, "_blank");
    closeEmergencyModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div
        className="relative w-full max-w-md rounded-3xl border-2 border-[#FFC400] bg-zinc-950 p-6 sm:p-7 shadow-2xl"
        role="dialog"
        aria-modal="true"
      >
        {/* Botão Fechar */}
        <button
          onClick={closeEmergencyModal}
          className="absolute top-4 right-4 rounded-full p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition cursor-pointer"
          aria-label="Fechar confirmação"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Título de Emergência */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFC400] text-black shrink-0">
            <Navigation className="h-6 w-6 text-black" />
          </div>
          <div>
            <h3 className="text-lg font-black text-white">Como Enviar a Localização</h3>
            <p className="text-xs text-[#FFC400] font-bold">
              {COMPANY_CONFIG.name} • Plantão 24h
            </p>
          </div>
        </div>

        {/* Recado em Destaque */}
        <div className="rounded-2xl border-2 border-[#FFC400] bg-[#FFC400]/10 p-4 mb-4 text-left">
          <p className="text-xs font-black text-[#FFC400] mb-1">
            🚨 Central {COMPANY_CONFIG.name} acionada!
          </p>
          <p className="text-xs text-white leading-relaxed">
            Para calcularmos o tempo exato de chegada do guincho, por favor toque no clipe{" "}
            <strong className="text-[#FFC400]">📎</strong> (ou <strong>➕</strong>) e envie sua{" "}
            <strong>Localização Atual</strong> agora mesmo.
          </p>
        </div>

        {/* Passo a passo visual */}
        <div className="rounded-2xl border border-zinc-800 bg-black p-4 mb-4 space-y-3">
          <div className="flex items-center gap-3 pb-2 border-b border-zinc-800">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFC400] text-black text-xs font-black shrink-0">
              1
            </span>
            <span className="text-xs text-zinc-200">
              Na conversa, toque no ícone de anexo{" "}
              <strong className="text-[#FFC400] inline-flex items-center gap-1">
                <Paperclip className="h-3.5 w-3.5 inline" /> clipe
              </strong>{" "}
              (Android) ou <strong>➕</strong> (iPhone).
            </span>
          </div>

          <div className="flex items-center gap-3 pb-2 border-b border-zinc-800">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFC400] text-black text-xs font-black shrink-0">
              2
            </span>
            <span className="text-xs text-zinc-200">
              Toque em <strong className="text-[#25D366]">"Localização"</strong>.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFC400] text-black text-xs font-black shrink-0">
              3
            </span>
            <span className="text-xs text-zinc-200">
              Toque em{" "}
              <strong className="text-[#FFC400] inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 inline" /> "Localização atual"
              </strong>{" "}
              ou em tempo real.
            </span>
          </div>
        </div>

        {/* Alerta de GPS do celular ativado */}
        <div className="rounded-xl border border-[#FFC400]/40 bg-zinc-900 p-3 mb-5 flex items-start gap-2.5 text-xs text-zinc-200">
          <AlertTriangle className="h-4 w-4 shrink-0 text-[#FFC400] mt-0.5" />
          <span>
            <strong className="text-[#FFC400]">Importante:</strong> Deixe o{" "}
            <strong className="text-white">GPS / Localização</strong> do aparelho ativado na barra do celular.
          </span>
        </div>

        {/* Botões de Ação */}
        <div className="flex flex-col gap-2.5">
          <button
            onClick={handleOpenWhatsApp}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-4 px-4 font-black text-black shadow-lg transition hover:bg-[#20BD5A] active:scale-95 cursor-pointer text-base"
          >
            <MessageCircle className="h-5 w-5 text-black" />
            Abrir WhatsApp e Enviar Localização
          </button>

          <a
            href={`tel:+${COMPANY_CONFIG.phoneRaw}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 py-3 px-4 text-xs font-bold text-white transition hover:bg-zinc-800"
          >
            <Phone className="h-4 w-4 text-[#FFC400]" />
            Prefiro ligar direto: {COMPANY_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
};
