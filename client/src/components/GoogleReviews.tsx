import React from "react";
import { Star, ExternalLink, CheckCircle2, MessageSquare } from "lucide-react";
import { useGoogleReviews } from "../hooks/useGoogleReviews";
import { COMPANY_CONFIG } from "../config/company";

export const GoogleReviews: React.FC = () => {
  const { data, isLoading } = useGoogleReviews();

  return (
    <section id="avaliacoes" className="py-16 bg-zinc-950 border-t border-zinc-800 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Cabeçalho de Avaliações */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-10 border-b border-zinc-800">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-[#FFC400]">
              Avaliações Verificadas
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-black text-white">
              O que dizem os motoristas atendidos
            </h2>
          </div>

          {/* Card Resumo Google Meu Negócio */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-black border border-zinc-800 rounded-2xl p-4 shadow-md w-full sm:w-auto">
            <div className="flex sm:flex-col items-center justify-center gap-3 sm:gap-0 sm:pr-4 sm:border-r border-zinc-800 text-center">
              <span className="text-3xl font-black text-[#FFC400]">
                {data.averageRating.toFixed(1)}
              </span>
              <div className="flex items-center gap-0.5 text-[#FFC400] sm:mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#FFC400]" />
                ))}
              </div>
              <span className="text-[11px] text-zinc-300 block">
                ({data.totalReviews} avaliações)
              </span>
            </div>

            <a
              href={COMPANY_CONFIG.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#FFC400] px-4 py-2.5 text-xs font-black text-black transition hover:bg-[#E6B000] active:scale-95 shadow-md"
            >
              <MessageSquare className="h-4 w-4" />
              Avalie-nos no Google
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Grid de Depoimentos */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-3 text-center py-10 text-zinc-400">
              Carregando avaliações em tempo real...
            </div>
          ) : (
            data.reviews.map((review) => (
              <div
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-black p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1 text-[#FFC400]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#FFC400]" />
                      ))}
                    </div>
                    <span className="text-xs text-zinc-400">{review.relativeTimeDescription}</span>
                  </div>
                  <p className="text-sm text-zinc-200 leading-relaxed italic">
                    "{review.text}"
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{review.authorName}</span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-[#25D366]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Cliente Google
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
