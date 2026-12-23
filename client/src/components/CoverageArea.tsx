import React from "react";
import { MapPin, Navigation, Clock } from "lucide-react";
import { COMPANY_CONFIG } from "../config/company";

export const CoverageArea: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-zinc-800">
      <div className="bg-zinc-950 border-2 border-[#FFC400]/50 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFC400] bg-[#FFC400]/10 px-3.5 py-1 text-xs font-black text-[#FFC400] mb-4">
            <Navigation className="h-3.5 w-3.5" />
            Ampla Cobertura Regional
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Onde prestamos atendimento imediato?
          </h2>
          <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
            A <strong className="text-white">{COMPANY_CONFIG.name}</strong> mantém bases móveis estrategicamente posicionadas nos principais acessos, anéis viários e rodovias para garantir o tempo de resposta mais veloz.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {COMPANY_CONFIG.coverageAreas.map((area, index) => (
              <div key={index} className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#FFC400] shrink-0 mt-0.5" />
                <span className="text-sm font-bold text-white">{area}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3 text-xs text-black font-black bg-[#FFC400] rounded-xl p-3.5 inline-flex">
            <Clock className="h-4 w-4 shrink-0" />
            Em qualquer ponto da região: tempo estimado de {COMPANY_CONFIG.etaMinutes} minutos
          </div>
        </div>
      </div>
    </section>
  );
};
