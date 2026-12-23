import React, { useState } from "react";
import { FleetVehicle } from "../types";

const FLEET_DATA: FleetVehicle[] = [
  {
    id: "1",
    title: "Sistema Asa Delta para Subsolos",
    category: "Subsolo",
    imageUrl: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=800&q=80",
    altText: "Reboque especial com altura rebaixada para garagens e subsolos",
  },
  {
    id: "2",
    title: "Transporte de Motos e Triciclos",
    category: "Motos",
    imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80",
    altText: "Resgate e fixação profissional para motocicletas",
  },
  {
    id: "3",
    title: "Socorro Rápido em Rodovia",
    category: "Veículos Leves",
    imageUrl: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80",
    altText: "Atendimento imediato para carros em acostamento de rodovia e vias urbanas",
  },
];

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>("Todos");

  const categories = ["Todos", "Veículos Leves", "Motos", "Subsolo"];

  const filteredFleet =
    activeFilter === "Todos"
      ? FLEET_DATA
      : FLEET_DATA.filter((item) => item.category === activeFilter);

  return (
    <section id="frota" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-zinc-800">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-[#FFC400]">
            Atendimento Ágil
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-black text-white">
            Nossa Frota e Tipos de Resgate
          </h2>
          <p className="mt-2 text-sm text-zinc-300">
            Equipamentos modernos com cintas soft touch que preservam as rodas e a suspensão do seu veículo.
          </p>
        </div>

        {/* Filtros de Categoria */}
        <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-black transition cursor-pointer ${
                activeFilter === cat
                  ? "bg-[#FFC400] text-black shadow-md"
                  : "bg-zinc-900 text-white border border-zinc-800 hover:border-[#FFC400]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Imagens Responsivo com Lazy Loading */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFleet.map((vehicle) => (
          <div
            key={vehicle.id}
            className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-lg hover:border-[#FFC400] transition-colors"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
              <img
                src={vehicle.imageUrl}
                alt={vehicle.altText}
                loading="lazy"
                decoding="async"
                width={800}
                height={500}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 rounded-md bg-black/90 px-2.5 py-1 text-xs font-black text-[#FFC400] border border-[#FFC400]/50">
                {vehicle.category}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-black text-white text-base group-hover:text-[#FFC400] transition-colors">
                {vehicle.title}
              </h3>
              <p className="mt-1 text-xs text-zinc-300">{vehicle.altText}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
