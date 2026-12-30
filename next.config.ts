import type { NextConfig } from "next";
const dev = process.env.NODE_ENV !== "production";
/**
 * CSP sem dependências externas. 'unsafe-inline' em scripts é exigido pelos scripts de
 * hidratação do App Router sem nonce; 'unsafe-eval' e ws: somente no desenvolvimento (HMR).
 */
const csp = (frameAncestors: string) =>
  [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${dev ? " ws: wss:" : ""}`,
    "frame-src 'self'",
    `frame-ancestors ${frameAncestors}`,
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
// HSTS apenas quando a origem pública configurada no build/início usa HTTPS.
const hsts = process.env.PORTAL_ORIGIN?.startsWith("https:")
  ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]
  : [];
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  serverExternalPackages: ["exceljs"],
  // 90: foto principal do carrossel da trajetória; o restante usa o padrão 75.
  images: { qualities: [75, 90] },
  // Dados operacionais são provisionados em execução, nunca junto do pacote da aplicação.
  outputFileTracingExcludes: {
    "/*": ["./.local/**/*", "./tmp/**/*", "./temp/**/*", "./referencias/**/*", "./Artes das Jornadas/**/*", "./Detalhes das Jornadas/**/*", "./Dados das Formações/**/*", "./.env*", "./.git/**/*", "./test-results/**/*", "./playwright-report/**/*"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Content-Security-Policy", value: csp("'none'") },
          ...hsts,
        ],
      },
      {
        // Regra posterior substitui as chaves iguais da regra global nesta prévia incorporada.
        source:"/admin/jornadas/:id/previsualizar",
        has:[{type:"query",key:"embed",value:"1"}],
        headers:[{key:"X-Frame-Options",value:"SAMEORIGIN"},{key:"Content-Security-Policy",value:csp("'self'")}],
      },
    ];
  },
};
export default config;
