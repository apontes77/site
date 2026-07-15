import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "Alexandre Pontes de Queiroz — Senior Software Engineer",
    description: "Senior Software Engineer specializing in distributed systems, cloud-native platforms, fintech and insurance.",
    openGraph: {
      title: "Alexandre Pontes de Queiroz — Senior Software Engineer",
      description: "Reliable systems. Clear engineering. Measurable outcomes.",
      type: "website",
      url: origin,
      images: [{ url: `${origin}/og.png`, width: 1200, height: 630, alt: "Alexandre Pontes de Queiroz — Senior Software Engineer" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Alexandre Pontes de Queiroz — Senior Software Engineer",
      description: "Reliable systems. Clear engineering. Measurable outcomes.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
