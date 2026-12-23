import React from "react";
import { ShieldCheck, Target, HeartHandshake, Award } from "lucide-react";

export const Values: React.FC = () => {
  const valuesData = [
    {
      icon: Target,
      title: "Nossa Missão",
      subtitle: "Socorro Imediato",
      description:
        "Prestar socorro automotivo de urgência com agilidade inegociável, garantindo a máxima segurança do condutor e seu veículo no momento mais delicado.",
    },
    {
      icon: Award,
      title: "Nossa Visão",
      subtitle: "Referência Regional",
      description:
        "Ser a empresa de auto socorro mais confiável e recomendada da região, mantendo frotas modernas e índice zero de avarias no transporte.",
    },
    {
      icon: ShieldCheck,
      title: "Segurança Total",
      subtitle: "Proteção Integral",
      description:
        "Todos os nossos guinchos contam com apólice de seguro contra danos a terceiros e à carga transportada durante todo o trajeto até o destino.",
    },
    {
      icon: HeartHandshake,
      title: "Transparência & Preço Justo",
      subtitle: "Sem Surpresas",
      description:
        "Cotação clara informada antes do deslocamento. Valores definidos por quilometragem e tipo de veículo, sem cobranças adicionais ocultas.",
    },
  ];

  return (
    <section className="py-16 bg-zinc-950 border-b border-zinc-800 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-black uppercase tracking-wider text-[#FFC400]">
            Compromisso e Confiança
          </h2>
          <p className="mt-2 text-2xl font-black text-white sm:text-3xl">
            Por que escolher a Vinny Guinchos?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valuesData.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative rounded-2xl border border-zinc-800 bg-black p-6 transition-all duration-300 hover:border-[#FFC400] hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFC400] text-black mb-5 transition-transform group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold text-[#FFC400] uppercase tracking-wider">
                  {item.subtitle}
                </span>
                <h3 className="mt-1 text-lg font-black text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
