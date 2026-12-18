import type { Metadata } from "next";
import localFont from "next/font/local";
import { PortalProvider } from "@/components/portal-provider";
import { PortalThemeProvider } from "@/components/portal-theme";
import { Shell } from "@/components/shell";
import { themeCookie, themePreference } from "@/lib/portal-theme";
import "./globals.css";
import { currentAccount } from "@/server/auth";
import { visibleState } from "@/server/store";
import {cookies,headers} from "next/headers";
import {can} from "@/lib/permissions";

const montserrat = localFont({
  src: "./fonts/Montserrat-Variable.ttf",
  weight: "400 700",
  style: "normal",
  variable: "--font-montserrat",
  display: "swap",
});

const anton = localFont({
  src: "./fonts/Anton-Regular.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-anton",
  display: "swap",
});
export const metadata: Metadata = {
  title: {
    default: "Jornadas de Educação | SEE-PB · Protótipo",
    template: "%s | Jornadas de Educação",
  },
  description:
    "Protótipo local do Portal das Jornadas de Educação da SEE-PB. Formações e eventos com dados fictícios.",
  robots: { index: false, follow: false },
};
export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const account = await currentAccount();
  const view=await headers();
  const compact=account&&!account.mustChange&&can(account.role,"events:read")&&view.get("x-portal-journeys-view")==="summary";
  // Inscrições detalhadas somente na gestão legada; demais páginas recebem a projeção pública.
  const state = compact?{events:[],registrations:[],notice:""}:visibleState(account,{staffDetails:view.get("x-portal-registrations")==="detalhes"});
  const preference = themePreference((await cookies()).get(themeCookie)?.value);
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className={`${montserrat.variable} ${anton.variable}`}>
        <PortalProvider initialData={state} initialAccount={account}>
          <PortalThemeProvider initialPreference={preference}>
            <Shell>{children}</Shell>
          </PortalThemeProvider>
        </PortalProvider>
      </body>
    </html>
  );
}
