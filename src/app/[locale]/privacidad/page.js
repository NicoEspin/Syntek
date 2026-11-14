import { getTranslations } from "next-intl/server";
import Footer from "@/app/components/(common)/Footer";
import Navbar from "@/app/components/(common)/Navbar";
import ScopedIntlProvider from "@/app/components/ScopedIntlProvider";
import { BUSINESS_EMAIL } from "@/lib/business";
import { getCanonicalUrl, getLanguageAlternates } from "@/lib/seo";

const PATH = "/privacidad";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Privacy" });
  const title = t("title");
  const description = t("description");
  const url = getCanonicalUrl(locale, PATH);
  return {
    title,
    description,
    alternates: { canonical: url, languages: getLanguageAlternates(PATH) },
    openGraph: { title, description, url },
    twitter: { title, description },
  };
}

export default async function PrivacyPage({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Privacy" });

  return (
    <>
      <ScopedIntlProvider locale={locale} namespaces={["Navbar"]}>
        <Navbar />
      </ScopedIntlProvider>
      <main className="bg-[#0a0a0a] px-4 py-24 text-[#ededed] md:px-5 lg:px-10 xl:px-24">
        <article className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-4xl font-semibold tracking-tight md:text-6xl">{t("title")}</h1>
          <p className="text-lg leading-relaxed text-white/75">{t("description")}</p>
          {t.raw("sections").map(({ title, body }) => (
            <section key={title} className="mt-10">
              <h2 className="mb-3 text-2xl font-medium">{title}</h2>
              <p className="leading-relaxed text-white/75">{body}</p>
            </section>
          ))}
          <a href={`mailto:${BUSINESS_EMAIL}`} className="mt-4 inline-block text-primary1 underline underline-offset-4">
            {BUSINESS_EMAIL}
          </a>
        </article>
      </main>
      <Footer />
    </>
  );
}
