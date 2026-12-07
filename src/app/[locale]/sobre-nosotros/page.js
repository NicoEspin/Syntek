import dynamic from "next/dynamic";
import { getTranslations } from "next-intl/server";
import Footer from "@/app/components/(common)/Footer";
import Navbar from "@/app/components/(common)/Navbar";
import ScopedIntlProvider from "@/app/components/ScopedIntlProvider";
import JsonLd from "@/components/JsonLd";
import AboutHero from "@/app/sections/about/AboutHero";
import { getCanonicalUrl, getLanguageAlternates } from "@/lib/seo";
import {
  SITE_NAME,
  SITE_ORIGIN,
} from "@/lib/site";
import { buildBreadcrumbJsonLd, buildGraphJsonLd, buildOrganizationJsonLd } from "@/lib/jsonLd";

const FloatingWidgets = dynamic(() => import("@/app/components/FloatingWidgets"));
const GrowthSystem = dynamic(() => import("@/app/sections/about/GrowthSystem"));
const AboutPhilosophy = dynamic(() => import("@/app/sections/about/AboutPhilosophy"));
const AboutTeam = dynamic(() => import("@/app/sections/about/AboutTeam"));
const TestimonialsSection = dynamic(() => import("@/app/sections/home-v2/TestimonialsSection"));
const AboutCta = dynamic(() => import("@/app/sections/about/AboutCta"));

const PATH = "/sobre-nosotros";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isEs = locale === "es";
  const title = isEs
    ? "Sobre nosotros | Synttek — Villa Carlos Paz, Córdoba"
    : "About us | Synttek — Villa Carlos Paz, Córdoba";
  const description = isEs
    ? "Somos el equipo que diagnostica qué necesita tu negocio y lo construye: web, software a medida, agentes de IA y contenido, todo conectado."
    : "We're the team that diagnoses what your business needs and builds it: websites, custom software, AI agents and content, all connected.";
  const socialImage = `${SITE_ORIGIN}/android-chrome-512x512.png`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: getCanonicalUrl(locale, PATH),
      languages: getLanguageAlternates(PATH),
    },
    openGraph: {
      title,
      description,
      url: getCanonicalUrl(locale, PATH),
      siteName: SITE_NAME,
      locale: isEs ? "es_AR" : "en_US",
      type: "website",
      images: [
        {
          url: socialImage,
          width: 512,
          height: 512,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const isEs = locale === "es";
  const t = await getTranslations({ locale, namespace: "Discovery" });

  const structuredData = buildGraphJsonLd([
    {
      ...buildOrganizationJsonLd(t("description")),
      foundingDate: "2025",
      numberOfEmployees: { "@type": "QuantitativeValue", value: 2 },
      employee: [
        { "@type": "Person", name: "Nicolás Espin", jobTitle: "Fundador, Desarrollo y Estrategia", url: "https://nicolasespin.vercel.app/" },
        { "@type": "Person", name: "Antto Cattalano", jobTitle: "Diseño y Contenido" },
      ],
    },
    buildBreadcrumbJsonLd([
      { name: SITE_NAME, item: getCanonicalUrl(locale) },
      {
        name: isEs ? "Sobre nosotros" : "About us",
        item: getCanonicalUrl(locale, PATH),
      },
    ]),
  ]);

  return (
    <>
      <JsonLd data={structuredData} />
      <ScopedIntlProvider
        locale={locale}
        namespaces={["Navbar", "AboutPage", "HomeV2.testimonials", "ChatBot"]}
      >
        <Navbar floating />
        <main className="overflow-hidden bg-[#0a0a0a] text-[#ededed]">
          <AboutHero />
          <GrowthSystem />
          <AboutPhilosophy />
          <AboutTeam />
          <TestimonialsSection />
          <AboutCta />
        </main>
        <FloatingWidgets />
      </ScopedIntlProvider>
      <Footer />
    </>
  );
}
