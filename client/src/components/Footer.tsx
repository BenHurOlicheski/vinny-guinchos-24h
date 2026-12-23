import React from "react";
import { MapPin, Phone, Clock, FileText, Shield } from "lucide-react";
import { COMPANY_CONFIG } from "../config/company";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t-2 border-[#FFC400] bg-black text-zinc-300 text-xs sm:text-sm">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Coluna 1: Empresa */}
          <div>
            <h3 className="text-[#FFC400] font-black text-lg mb-3 uppercase">
              {COMPANY_CONFIG.name}
            </h3>
            <p className="text-xs leading-relaxed text-zinc-300">
              Empresa homologada com ampla experiência em resgate automotivo, transporte de
              máquinas, veículos leves e pesados em vias urbanas e rodovias.
            </p>
            <div className="mt-4 flex items-center gap-2 text-[#FFC400] text-xs font-bold">
              <Shield className="h-4 w-4" />
              Operação 100% Segurada
            </div>
          </div>

          {/* Coluna 2: Contato & Plantão */}
          <div>
            <h4 className="text-white font-black text-sm mb-3">Atendimento 24 Horas</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#FFC400] shrink-0" />
                <span className="text-white font-bold">{COMPANY_CONFIG.phoneDisplay} (WhatsApp / Ligação)</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#FFC400] shrink-0" />
                <span>Domingo a Domingo - 24 Horas Ininterruptas</span>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Base Operacional */}
          <div>
            <h4 className="text-white font-black text-sm mb-3">Base Principal</h4>
            <div className="flex items-start gap-2 text-xs">
              <MapPin className="h-4 w-4 text-[#FFC400] shrink-0 mt-0.5" />
              <span>
                {COMPANY_CONFIG.address.street}, {COMPANY_CONFIG.address.neighborhood}
                <br />
                {COMPANY_CONFIG.address.city} - {COMPANY_CONFIG.address.state}
                <br />
                CEP: {COMPANY_CONFIG.address.zipCode}
              </span>
            </div>
          </div>

          {/* Coluna 4: Cobertura */}
          <div>
            <h4 className="text-white font-black text-sm mb-3">Principais Regiões</h4>
            <ul className="space-y-1 text-xs">
              {COMPANY_CONFIG.coverageAreas.map((area, idx) => (
                <li key={idx} className="text-zinc-300">
                  • {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Rodapé Final com CNPJ */}
        <div className="mt-12 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-400 gap-4">
          <div className="flex items-center gap-2">
            <FileText className="h-3.5 w-3.5 text-[#FFC400]" />
            <span>
              Razão Social: {COMPANY_CONFIG.legalName} | CNPJ: {COMPANY_CONFIG.cnpj}
            </span>
          </div>
          <div>
            © {new Date().getFullYear()} {COMPANY_CONFIG.name}. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};
