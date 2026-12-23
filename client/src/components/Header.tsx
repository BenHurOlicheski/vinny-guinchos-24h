import React from "react";
import { Phone } from "lucide-react";
import { COMPANY_CONFIG } from "../config/company";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-[#FFC400] bg-black/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Identidade Visual */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg bg-[#FFC400] text-black font-black text-lg sm:text-xl shadow-md">
            24h
          </div>
          <div className="min-w-0 truncate">
            <span className="text-base sm:text-lg font-black tracking-tight text-white block truncate uppercase">
              {COMPANY_CONFIG.name}
            </span>
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#FFC400] font-bold">
              <span className="inline-block h-2 w-2 rounded-full bg-[#25D366] animate-pulse shrink-0" />
              <span className="truncate">Plantão Ativo • {COMPANY_CONFIG.etaMinutes} min</span>
            </div>
          </div>
        </div>

        {/* Telefone Rápido (CTA) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:+${COMPANY_CONFIG.phoneRaw}`}
            className="flex items-center gap-1.5 sm:gap-2 rounded-lg bg-[#FFC400] px-3.5 py-2.5 text-xs sm:text-sm font-black text-black transition hover:bg-[#E6B000] active:scale-95 shadow-md"
            aria-label="Ligar para socorro emergencial agora"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Ligar:</span>
            <span>{COMPANY_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
};
