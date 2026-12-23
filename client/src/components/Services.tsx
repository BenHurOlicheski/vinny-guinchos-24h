import React from "react";
import { BatteryCharging, Wrench, Fuel, Car } from "lucide-react";
import { useEmergencyModal } from "../context/EmergencyModalContext";

export const Services: React.FC = () => {
  const { openEmergencyModal } = useEmergencyModal();

  const services = [
    {
      icon: Car,
      title: "Asa Delta / Reboque Leve",
      desc: "Atendimento ágil para carros e motos, inclusive em garagens subterrâneas e acessos difíceis.",
      badge: "Mais Solicitado",
    },
    {
      icon: BatteryCharging,
      title: "Carga de Bateria (Chupeta)",
      desc: "Socorro no local com equipamento profissional de arranque sem risco à injeção eletrônica.",
      badge: "Rápido",
    },
    {
      icon: Wrench,
      title: "Troca de Pneu no Local",
      desc: "Substituição emergencial de pneus furados com ferramentas adequadas para você seguir viagem.",
      badge: "24 Horas",
    },
    {
      icon: Fuel,
      title: "Pane Seca (Combustível)",
      desc: "Entrega emergencial de combustível no acostamento ou via expressa para chegar ao posto mais próximo.",
      badge: "Emergência",
    },
  ];

  return (
    <section id="servicos" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-black uppercase tracking-wider text-[#FFC400]">
          Serviços Especializados
        </span>
        <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
          Soluções Completas para Qualquer Situação
        </h2>
        <p className="mt-2 text-sm text-zinc-300">
          Equipe preparada para socorro imediato de veículos leves e motos com agilidade e segurança.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition hover:border-[#FFC400]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFC400] text-black">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-black border border-[#FFC400]/60 px-3 py-1 text-[11px] font-black text-[#FFC400] uppercase">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-lg font-black text-white mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-300 leading-relaxed">{item.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800">
                <button
                  onClick={openEmergencyModal}
                  className="inline-flex items-center text-xs font-black text-[#FFC400] hover:underline transition-colors cursor-pointer uppercase tracking-wide"
                >
                  Solicitar este serviço →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
