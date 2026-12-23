# Landing Page Institucional - Auto Socorro e Guincho 24h

Projeto completo e de alto desempenho projetado especificamente para conversão em situações de emergência rodoviária e urbana.

## 🚀 Tecnologias Utilizadas

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide React
- **Backend (Opcional):** Node.js 22, Express, TypeScript, Zod, Google Places API com Cache TTL em memória
- **SEO & Otimização:** Schema.org (EmergencyService), Open Graph tags, Core Web Vitals (LCP < 1.2s), Lazy Loading nativo

## 📁 Estrutura de Pastas

```text
guincho-24h/
├── client/          # Frontend React + Vite + Tailwind
│   ├── src/
│   │   ├── components/  # Header, Hero, Values, Services, Gallery, GoogleReviews, WhatsAppFloating, Footer
│   │   ├── config/      # company.ts (Telefones, WhatsApp, PlaceId, Áreas de Cobertura)
│   │   ├── hooks/       # useGoogleReviews.ts (fallback integrado)
│   │   ├── services/    # api.ts (comunicação com backend)
│   │   └── types/       # interfaces estritas TypeScript
│   └── index.html       # Tags Schema.org/EmergencyService e SEO Local
├── server/          # Backend Node.js Express (Proxy Google Places)
│   └── src/
│       ├── config/      # Validação com Zod e variáveis de ambiente
│       ├── services/    # Google Places com cache de 6 horas
│       └── routes/      # Endpoint /api/reviews
└── README.md
```

## ⚙️ Como Executar

### 1. Instalar as dependências

No terminal PowerShell ou CMD:

```bash
# Frontend
cd D:\PROJETOS\guincho-24h\client
npm install

# Backend
cd D:\PROJETOS\guincho-24h\server
npm install
```

### 2. Iniciar em Modo de Desenvolvimento

```bash
# Iniciar o Frontend (http://localhost:5173)
cd D:\PROJETOS\guincho-24h\client
npm run dev

# Em outro terminal, iniciar o Backend (http://localhost:3001)
cd D:\PROJETOS\guincho-24h\server
npm run dev
```

### 3. Personalizar Dados da Empresa
Basta editar o arquivo `D:\PROJETOS\guincho-24h\client\src\config\company.ts` com o número de WhatsApp, telefone fixo, endereço e chaves da sua empresa.
