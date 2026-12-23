export const COMPANY_CONFIG = {
  name: "Vinny Guinchos",
  legalName: "Vinny Guinchos 24 Horas Ltda",
  cnpj: "12.345.678/0001-90",
  phoneDisplay: "(47) 98875-1068",
  phoneRaw: "5547988751068", // Formato E.164 (55 + DDD 47 + 988751068)
  phoneLandline: "(47) 98875-1068",
  whatsappMessage: "🚨 Central Vinny Guinchos 24h acionada!\n\nPara calcularmos o tempo exato de chegada do guincho, por favor toque no clipe 📎 (ou ➕) e envie sua Localização Atual agora mesmo.\n\nOlá! Preciso de um guincho urgente com atendimento rápido.",
  address: {
    street: "Av. das Nações Unidas, 12000",
    neighborhood: "Brooklin",
    city: "São Paulo",
    state: "SP",
    zipCode: "04578-000",
    latitude: -23.6085,
    longitude: -46.6975,
  },
  googlePlaceId: "SEU_PLACE_ID_AQUI", // ID do Google Meu Negócio
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=SEU_PLACE_ID_AQUI",
  etaMinutes: "20 a 30", // Tempo médio de chegada
  coverageAreas: [
    "São Paulo Capital (Centro, Zonas Sul, Norte, Leste, Oeste)",
    "Marginal Pinheiros e Marginal Tietê",
    "Rodovias: Anhanguera, Bandeirantes, Castelo Branco, Imigrantes e Anchieta",
    "Rodoanel Mário Covas (Trechos Sul, Oeste, Leste)",
    "Grande São Paulo e ABC Paulista (Santo André, São Bernardo, São Caetano)"
  ]
} as const;
