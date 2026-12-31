import { content } from "./src/data/content.js";

const origin = "https://sandunthiwanka.com";
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);

export function portfolioSeo() {
  return {
    name: "portfolio-seo",
    apply: "build",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const { site, hero, about, services, projects, socials, contact } = content;
        const structuredData = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": origin + "/#person",
              name: site.name,
              jobTitle: site.role,
              url: origin + "/",
              image: new URL(hero.image, origin).href,
              description: about.description,
              sameAs: socials.map((social) => social.url),
            },
            {
              "@type": "WebSite",
              "@id": origin + "/#website",
              url: origin + "/",
              name: site.name + " Portfolio",
              inLanguage: "en",
              author: { "@id": origin + "/#person" },
            },
          ],
        };
        const section = (id, title, body) =>
          `<section id="${id}"><h2>${escapeHtml(title)}</h2>${body}</section>`;
        const paragraph = (value) => `<p>${escapeHtml(value)}</p>`;
        const skill = (item) => `<h3>${escapeHtml(item.title)}</h3>${paragraph(item.description)}`;
        const work = projects.items.map((item) =>
          `<article><h3><a href="${escapeHtml(item.link)}">${escapeHtml(item.title)}</a></h3>${paragraph(item.description)}</article>`
        ).join("");
        const body = `<main>
          <section id="home"><h1>${escapeHtml(site.name)} — ${escapeHtml(hero.title)}</h1>${paragraph(hero.tagline)}${paragraph(hero.description)}</section>
          ${section("about", about.title, paragraph(about.description) + paragraph(about.subtext))}
          ${section("services", services.title, services.items.map(skill).join("") + skill(services.featureCard))}
          ${section("projects", projects.title, paragraph(projects.subtitle) + work)}
          ${section("contact", contact.title, paragraph(contact.description) + `<a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a>`)}
        </main>`;
        return html
          .replace("<!-- portfolio-structured-data -->", `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`)
          .replace("<!-- portfolio-content -->", `<noscript>${body}</noscript>`);
      },
    },
  };
}
