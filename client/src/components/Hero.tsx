import React from "react";
import { MessageCircle, Phone, Clock, MapPin, Zap, ShieldAlert } from "lucide-react";
import { COMPANY_CONFIG } from "../config/company";
import { useEmergencyModal } from "../context/EmergencyModalContext";

export const Hero: React.FC = () => {
  const { openEmergencyModal } = useEmergencyModal();

  return (
    <section className="relative overflow-hidden bg-black py-12 px-4 sm:py-20 sm:px-6 border-b border-zinc-800">
      <div className="relative mx-auto max-w-5xl text-center">
        {/* Badge de Urgência */}
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFC400] bg-[#FFC400]/10 px-4 py-1.5 text-xs sm:text-sm font-black text-[#FFC400] mb-6 uppercase tracking-wide">
          <Clock className="h-4 w-4" />
          Socorro Rápido 24 Horas • {COMPANY_CONFIG.name}
        </div>

        {/* Headline Principal de Alto Contraste */}
        <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
          Seu veículo parou? <br />
          <span className="text-[#FFC400]">
            Guincho no local em {COMPANY_CONFIG.etaMinutes} minutos.
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-200 sm:text-lg font-medium">
          Atendimento emergencial para carros, motos, vans, utilitários e caminhões. Plataforma moderna,
          motoristas credenciados e pagamento no cartão ou Pix.
        </p>

        {/* CTAs de Emergência Principais */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          {/* Botão WhatsApp Principal */}
          <button
            onClick={openEmergencyModal}
            className="flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#25D366] px-8 py-4 text-lg font-black text-black shadow-xl transition hover:bg-[#20BD5A] active:scale-95 cursor-pointer"
          >
            <MessageCircle className="h-6 w-6 text-black" />
            Chamar no WhatsApp
          </button>

          {/* Botão de Ligação Direta */}
          <a
            href={`tel:+${COMPANY_CONFIG.phoneRaw}`}
            className="flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl border-2 border-[#FFC400] bg-black px-8 py-4 text-lg font-black text-[#FFC400] transition hover:bg-[#FFC400] hover:text-black active:scale-95"
          >
            <Phone className="h-6 w-6" />
            Ligar para a Central
          </a>
        </div>

        {/* Dica de Agilidade e Localização */}
        <p className="mt-5 text-xs sm:text-sm text-zinc-300 flex items-center justify-center gap-1.5 px-2">
          <MapPin className="h-4 w-4 text-[#FFC400] shrink-0" />
          <span>
            Dica rápida: envie sua <strong className="text-white">localização atual</strong> no WhatsApp para despacharmos o guincho mais próximo.
          </span>
        </p>

        {/* Mini Destaques Informativos */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 text-left">
          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
            <Zap className="h-5 w-5 text-[#FFC400] shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-white">Chegada Rápida</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
            <ShieldAlert className="h-5 w-5 text-[#FFC400] shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-white">Carga Segurada</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
            <MapPin className="h-5 w-5 text-[#FFC400] shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-white">Rastreio em Tempo Real</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
            <Clock className="h-5 w-5 text-[#FFC400] shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-white">Plantão 24/7/365</span>
          </div>
        </div>
      </div>
    </section>
  );
};
