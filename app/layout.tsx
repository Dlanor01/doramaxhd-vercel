import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000",
  ),
  title: "DoramaxHD — Doramas em Full HD, sem mensalidade",
  description: "Acesso imediato a um catálogo completo de doramas, lançamentos e clássicos em Full HD. Pagamento único e acesso vitalício.",
  keywords: ["doramas", "doramas online", "dorama full hd", "séries asiáticas", "DoramaxHD"],
  openGraph: {
    title: "DoramaxHD — Seu universo de doramas",
    description: "Mais de 1.500 histórias para maratonar sem anúncios e sem mensalidade.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/brand/Doramaxhd em Rosa Neon.png", width: 1080, height: 1080, alt: "DoramaxHD" }],
  },
  icons: { icon: "/brand/Doramaxhd em Rosa Neon.png", shortcut: "/brand/Doramaxhd em Rosa Neon.png" },
  robots: { index: true, follow: true },
  other: { "codex-preview": "development" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
