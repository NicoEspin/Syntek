import { getTranslations } from "next-intl/server";
import { blogPosts } from "@/data/blogPosts";
import { getFeaturedProjects, getProjectById, getProjects, projects } from "@/data/projects";
import { getPrimaryServices, getServiceBySlug, services } from "@/data/services";
import { routing } from "@/i18n/routing";
import { getCanonicalUrl } from "@/lib/seo";
import { BUSINESS_EMAIL } from "@/lib/business";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/site";

// Match the same internal routes and content IDs that the HTML pages use.
const collectionEntries = {
  "/blogs": new Set(blogPosts.map(({ slug }) => slug)),
  "/projects": new Set(projects.map(({ id }) => id)),
  "/servicios": new Set(services.map(({ slug }) => slug)),
};

function pageExists(path) {
  if (Object.hasOwn(routing.pathnames, path) && !path.includes("[")) return true;

  const [, section, id, ...rest] = path.split("/");
  return rest.length === 0 &&
    Object.hasOwn(collectionEntries, `/${section}`) &&
    collectionEntries[`/${section}`].has(id);
}

const list = (items) => items.map((item) => `- ${item}`).join("\n");
const link = (label, locale, path) => `[${label}](${getCanonicalUrl(locale, path)})`;
const projectLinks = (projects, locale) => list(projects.map((project) =>
  `${link(project.title, locale, `/projects/${project.id}`)} — ${project.description.short}`
));
const serviceLinks = (locale) => list(getPrimaryServices(locale).map((service) =>
  `${link(service.shortLabel, locale, `/servicios/${service.slug}`)} — ${service.description}`
));

async function renderHome(locale, t) {
  const hero = await getTranslations({ locale, namespace: "HomeV2.hero" });
  return [
    `# ${SITE_NAME}`,
    `## ${hero.raw("headline").replace(/<\/?accent>/g, "")}`,
    t("description"),
    hero("subtitle"),
    `## ${t("services")}`,
    serviceLinks(locale),
    `## ${t("useCasesTitle")}`,
    list(t.raw("useCases")),
    `## ${t("projects")}`,
    projectLinks(getFeaturedProjects(locale), locale),
    link(t("allProjects"), locale, "/projects"),
    `## ${t("contact")}`,
    t("consultation"),
    link(t("contact"), locale, "/contacto"),
  ];
}

async function renderPage(path, locale, t) {
  if (path === "/") return renderHome(locale, t);
  const [, section, id] = path.split("/");
  const messages = (namespace) => getTranslations({ locale, namespace });
  const email = `[${BUSINESS_EMAIL}](mailto:${BUSINESS_EMAIL})`;

  switch (section) {
    case "servicios": {
      if (!id) {
        const copy = await messages("ServicesIndexPage");
        return [`# ${t("services")}`, copy("description"), serviceLinks(locale)];
      }
      const service = getServiceBySlug(id, locale);
      return [
        `# ${service.title}`,
        service.description,
        list(service.heroPoints),
        ...service.includes.map(({ title, body }) => `## ${title}\n\n${body}`),
        link(t("contact"), locale, "/contacto"),
      ];
    }
    case "projects": {
      if (!id) {
        const copy = await messages("Projects");
        return [`# ${copy("pageHeading")}`, copy("pageIntro"), projectLinks(getProjects(locale), locale)];
      }
      const project = getProjectById(id, locale);
      return [`# ${project.title}`, project.subtitle, project.description.long || project.description.short];
    }
    case "sobre-nosotros": {
      const copy = await messages("AboutPage.hero");
      return [`# ${copy.raw("headline").replace(/<\/?hl>/g, "").replaceAll("\n", " ")}`, copy("paragraph"), link(t("contact"), locale, "/contacto")];
    }
    case "contacto": {
      const copy = await messages("ContactPage");
      return [`# ${t("contact")}`, copy("description"), t("consultation"), email, link(t("contact"), locale, "/contacto")];
    }
    case "privacidad": {
      const copy = await messages("Privacy");
      return [`# ${copy("title")}`, copy("description"), ...copy.raw("sections").map(({ title, body }) => `## ${title}\n\n${body}`), email];
    }
    default:
      return null;
  }
}

export async function getDocumentRepresentation({ internalPath, locale, htmlAccepted, markdownPreferred }) {
  const exists = pageExists(internalPath);
  const t = await getTranslations({ locale, namespace: "Discovery" });
  if (markdownPreferred) {
    const blocks = exists
      ? await renderPage(internalPath, locale, t)
      : [`# ${t("missingTitle")}`, t("missingBody"), `${link(t("home"), locale, "/")} · [llms.txt](${SITE_ORIGIN}/llms.txt)`];
    if (blocks) {
      return { body: blocks.filter(Boolean).join("\n\n") + "\n", status: exists ? 200 : 404, type: "text/markdown" };
    }
  }

  if (htmlAccepted) return null;
  return { body: `${t("unacceptable")}\n`, status: exists ? 406 : 404, type: "text/plain" };
}
