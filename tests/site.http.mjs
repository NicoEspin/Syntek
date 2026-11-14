import assert from "node:assert/strict";
import { get as httpGet } from "node:http";
import { get as httpsGet } from "node:https";
import test from "node:test";

// Run against a production build with npm run start, or set SITE_TEST_URL.
const base = process.env.SITE_TEST_URL ?? "http://localhost:3000";
const origin = "https://www.synttek.com";
const markdown = "text/markdown; charset=utf-8";

const request = (path, accept, options = {}) => fetch(new URL(path, base), {
  ...options,
  headers: { ...(accept === undefined ? {} : { Accept: accept }), ...options.headers },
});

function getHeaders(path, headers = {}) {
  const url = new URL(path, base);
  const get = url.protocol === "https:" ? httpsGet : httpGet;
  return new Promise((resolve, reject) => {
    get(url, { headers }, (response) => {
      response.resume();
      response.on("end", () => resolve(response));
      response.on("error", reject);
    }).on("error", reject);
  });
}

function checkMarkdown(response, status, locale) {
  assert.equal(response.status, status);
  assert.equal(response.headers.get("content-type"), markdown);
  assert.equal(response.headers.get("content-language"), locale);
  assert.match(response.headers.get("cache-control"), /\bno-store\b/);
  for (const header of ["accept", "rsc", "next-router-state-tree", "next-router-prefetch", "next-router-segment-prefetch"]) {
    assert.ok(response.headers.get("vary").toLowerCase().split(/,\s*/).includes(header));
  }
}

const getLinks = (body) => [...body.matchAll(/\]\((https:\/\/www\.synttek\.com[^)]+)\)/g)]
  .map(([, href]) => new URL(href).pathname);

test("root redirect preserves negotiation and query string", async () => {
  const redirect = await request("/?source=agent", "text/markdown", { redirect: "manual" });
  assert.equal(redirect.status, 308);
  assert.equal(new URL(redirect.headers.get("location"), base).pathname, "/es");
  assert.equal(new URL(redirect.headers.get("location"), base).search, "?source=agent");
  const response = await request("/", "text/markdown");
  checkMarkdown(response, 200, "es");
  assert.match(await response.text(), /^# Synttek\n/);
});

test("the proxy canonicalizes the apex host without dropping the query", {
  skip: !["localhost", "127.0.0.1"].includes(new URL(base).hostname),
}, async () => {
  const response = await getHeaders("/?source=agent", { Host: "synttek.com", Accept: "text/markdown" });
  assert.equal(response.statusCode, 308);
  assert.equal(response.headers.location, `${origin}/es?source=agent`);
});

for (const [locale, services, contact, about, privacy] of [
  ["es", "servicios", "contacto", "sobre-nosotros", "privacidad"],
  ["en", "services", "contact", "about", "privacy"],
]) {
  test(`${locale}: HTML, Markdown and HEAD coexist at the canonical URL`, async () => {
    const path = `/${locale}`;
    const initial = await request(path, "text/html");
    assert.equal(initial.status, 200);
    const etag = initial.headers.get("etag");
    await initial.text();

    const response = await request(path, "text/markdown", {
      headers: etag ? { "If-None-Match": etag } : {},
    });
    checkMarkdown(response, 200, locale);
    const content = await response.text();
    assert.match(content, /^# Synttek\n/);
    assert.match(content, /agente[s]? de IA|AI agents?/);
    assert.match(content, new RegExp(`/${locale}/${services}/automatizaciones`));
    assert.match(content, new RegExp(`/${locale}/projects/[^)]+`));
    assert.ok(getLinks(content).includes(`/${locale}/${contact}`));
    for (const link of new Set(getLinks(content))) {
      const linked = await request(link, "text/markdown", { redirect: "manual" });
      checkMarkdown(linked, 200, locale);
      assert.match(await linked.text(), /^# /);
    }

    const head = await request(path, "text/markdown", { method: "HEAD" });
    checkMarkdown(head, 200, locale);
    assert.equal(await head.text(), "");

    const html = await request(path, "text/html");
    assert.equal(html.status, 200);
    assert.match(html.headers.get("content-type"), /^text\/html/);
    assert.match(html.headers.get("vary"), /next-router-state-tree/i);
    assert.ok(/\bAccept\b/i.test(html.headers.get("vary")) ||
      /\bprivate\b.*\bno-cache\b/i.test(html.headers.get("cache-control")));
    const body = await html.text();
    assert.match(body, new RegExp(`<html lang="${locale}"`));
    assert.equal((body.match(/<h1\b/g) ?? []).length, 1);
    assert.ok(body.includes(`rel="canonical" href="${origin}/${locale}"`));
    for (const [language, url] of [["es", "/es"], ["en", "/en"], ["x-default", "/es"]]) {
      assert.ok(body.includes(`hrefLang="${language}" href="${origin}${url}"`));
    }

    const graph = JSON.parse(body.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])["@graph"];
    const organizations = graph.filter((node) => node["@type"] === "Organization");
    assert.equal(organizations.length, 1);
    const [organization] = organizations;
    assert.equal(organization["@id"], `${origin}/#organization`);
    assert.ok(organization.description.includes("Synttek"));
    assert.ok(organization.description.length > 100);
    assert.equal(graph.find((node) => node["@type"] === "WebSite").publisher["@id"], organization["@id"]);
    assert.equal(organization.hasOfferCatalog.itemListElement.length, 6);
    assert.ok(organization.hasOfferCatalog.itemListElement.every(
      ({ itemOffered }) => itemOffered.provider["@id"] === organization["@id"],
    ));
    assert.equal(organization.aggregateRating, undefined);
  });

  test(`${locale}: trust pages are indexable, linked and localized`, async () => {
    for (const slug of [contact, about, privacy, services, `${services}/automatizaciones`]) {
      const response = await request(`/${locale}/${slug}`, "text/html", { redirect: "manual" });
      assert.equal(response.status, 200);
      const body = await response.text();
      assert.doesNotMatch(body, /name="robots" content="[^"]*noindex/i);
      assert.ok(body.includes(`rel="canonical" href="${origin}/${locale}/${slug}"`));
      assert.ok(/<h1\b/.test(body), slug);
      assert.ok(body.includes(`href="/${locale}/${privacy}"`));
    }

    const body = await (await request(`/${locale}/${privacy}`, "text/html")).text();
    const article = body.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)[1];
    assert.ok(article.replace(/<[^>]+>/g, "").length > 500);
    for (const term of ["EmailJS", "WhatsApp", "Google Tag Manager", "Vercel", "NEXT_LOCALE", "mailto:"]) {
      assert.ok(article.includes(term));
    }
    assert.ok(body.includes(`hrefLang="es" href="${origin}/es/privacidad"`));
    assert.ok(body.includes(`hrefLang="en" href="${origin}/en/privacy"`));
  });
}

test("missing pages and collection IDs retain HTTP 404", async () => {
  for (const path of ["/agent-readiness-missing", "/en/agent-readiness-missing", "/en/services/missing", "/es/projects/missing", "/en/blogs/missing"]) {
    const locale = path.startsWith("/en/") ? "en" : "es";
    const response = await request(path, "text/markdown");
    checkMarkdown(response, 404, locale);
    const body = await response.text();
    assert.match(body, /^# (Página no encontrada|Page not found)/);
    assert.ok(body.length > 20);
    assert.ok(getLinks(body).includes("/llms.txt"));
    assert.doesNotMatch(response.headers.get("link") ?? "", /hreflang/i);

    const html = await request(path, "text/html");
    assert.equal(html.status, 404);
    assert.match(html.headers.get("content-type"), /^text\/html/);
    const htmlBody = await html.text();
    assert.ok(htmlBody.includes("NotFoundPage"), path);
    assert.ok(htmlBody.includes('name="robots" content="noindex"'), path);
    assert.ok(!htmlBody.includes('name="robots" content="index, follow"'), path);
    assert.doesNotMatch(html.headers.get("link") ?? "", /hreflang/i);
  }
});

test("an HTTP request without an Accept header defaults to HTML", async () => {
  const response = await getHeaders("/en");
  assert.equal(response.statusCode, 200);
  assert.match(response.headers["content-type"], /^text\/html/);
});

test("mixed preferences, wildcards and unacceptable content work over HTTP", async () => {
  for (const [accept, status, type] of [
    ["*/*", 200, "text/html"],
    ["text/markdown;q=0.9,text/html;q=0.4", 200, "text/markdown"],
    ["text/markdown;q=0.4,text/html;q=0.9", 200, "text/html"],
    ["text/markdown;q=0,*/*", 200, "text/html"],
    ["text/html;q=0,text/*", 200, "text/markdown"],
    ["text/markdown; charset=utf-8", 200, "text/markdown"],
    ["application/json", 406, "text/plain"],
    ["text/html;q=0,text/markdown;q=0", 406, "text/plain"],
  ]) {
    const response = await request("/en", accept);
    assert.equal(response.status, status, accept);
    assert.equal(response.headers.get("content-type").split(";")[0], type, accept);
    assert.ok((await response.text()).length > 20);
  }
});

test("preserves the service alias, Flight, prefetch, Server Action requests and assets", async () => {
  const alias = await request("/en/servicios/automatizaciones", "text/markdown", { redirect: "manual" });
  assert.equal(alias.status, 308);
  assert.match(alias.headers.get("location"), /\/en\/services\/automatizaciones$/);

  for (const headers of [{ RSC: "1" }, { RSC: "1", "Next-Router-Prefetch": "1" }]) {
    const flight = await request("/en/contact", "text/markdown", { headers });
    assert.equal(flight.status, 200);
    assert.match(flight.headers.get("content-type"), /^text\/x-component/);
    assert.ok((await flight.text()).length > 20);
  }
  const action = await request("/en", "text/markdown", {
    method: "POST", headers: { "Next-Action": "test-action" },
  });
  const baselineAction = await request("/en", "text/html", {
    method: "POST", headers: { "Next-Action": "test-action" },
  });
  assert.equal(action.status, baselineAction.status);
  assert.equal(action.headers.get("content-type"), baselineAction.headers.get("content-type"));
  assert.notEqual(action.headers.get("content-type"), markdown);
  assert.notEqual(action.status, 406);
  await Promise.all([action.text(), baselineAction.text()]);

  const image = await request("/favicon-32x32.png", "text/markdown");
  assert.equal(image.status, 200);
  assert.match(image.headers.get("content-type"), /^image\/png/);
  const api = await request("/api/missing", "text/markdown", { redirect: "manual" });
  assert.equal(api.status, 404);
  assert.notEqual(api.headers.get("content-type"), markdown);
});

test("discovery links resolve and sitemap entries are canonical and indexable", async () => {
  const robots = await request("/robots.txt", "text/markdown");
  assert.equal(robots.status, 200);
  const rules = await robots.text();
  assert.match(rules, /User-Agent: \*\s+Allow: \//i);
  assert.ok(rules.includes(`Sitemap: ${origin}/sitemap.xml`));
  const sitemap = await request("/sitemap.xml", "text/markdown");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type"), /xml/);
  const xml = await sitemap.text();
  assert.ok(xml.includes(`${origin}/es/privacidad`) && xml.includes(`${origin}/en/privacy`));
  assert.doesNotMatch(xml, /nueva-home/);
  const guide = await request("/llms.txt", "text/markdown");
  assert.equal(guide.status, 200);
  const guideText = await guide.text();
  assert.match(guideText, /^# Synttek\s+> /);
  assert.match(guideText, /autoservicio/);

  const sitemapLinks = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.equal(new Set(sitemapLinks).size, sitemapLinks.length);
  for (const url of sitemapLinks) {
    assert.equal(new URL(url).origin, origin);
  }
  const paths = new Set([...getLinks(guideText), ...sitemapLinks.map((url) => new URL(url).pathname)]);
  for (const path of paths) {
    const response = await request(path, "text/html", { redirect: "manual" });
    assert.equal(response.status, 200, path);
    const body = await response.text();
    if (sitemapLinks.includes(`${origin}${path}`)) {
      assert.ok(body.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.doesNotMatch(body, /name="robots" content="[^"]*noindex/i, path);
    }
  }
});
