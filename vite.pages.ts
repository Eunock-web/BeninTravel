import { readFileSync } from "node:fs";
import type { Plugin } from "vite";
import { pages, pagesPubliques, titreComplet, URL_SITE } from "./src/data/pages";
import type { InfosPage } from "./src/data/pages";

const echapper = (texte: string) =>
    texte.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const balises = ({ titre, description, chemin }: InfosPage) => {
    const nom = echapper(titreComplet(titre));
    const resume = echapper(description ?? "");
    return [
        `<title>${nom}</title>`,
        `<meta name="description" content="${resume}" />`,
        `<meta name="robots" content="${chemin ? "index, follow" : "noindex"}" />`,
        ...(chemin
            ? [
                  `<link rel="canonical" href="${URL_SITE}${chemin}" />`,
                  `<meta property="og:url" content="${URL_SITE}${chemin}" />`,
              ]
            : []),
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="BeninTravel" />`,
        `<meta property="og:locale" content="fr_FR" />`,
        `<meta property="og:title" content="${nom}" />`,
        `<meta property="og:description" content="${resume}" />`,
        `<meta property="og:image" content="${URL_SITE}/apercu.png" />`,
        `<meta property="og:image:width" content="1280" />`,
        `<meta property="og:image:height" content="640" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
    ].join("\n    ");
};

const planDuSite = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pagesPubliques.map(({ chemin }) => `  <url><loc>${URL_SITE}${chemin}</loc></url>`).join("\n")}
</urlset>
`;

/**
 * Crée un fichier HTML par page, avec son titre, sa description et son aperçu.
 * WhatsApp, Facebook et LinkedIn n'exécutent pas le JavaScript : ils ne lisent que ces fichiers.
 */
export function pagesStatiques(): Plugin {
    return {
        name: "pages-statiques",
        transformIndexHtml: {
            order: "post",
            handler: (html) => html.replace("<title>BeninTravel</title>", () => balises(pages.accueil)),
        },
        generateBundle: {
            order: "post",
            handler(_, fichiers) {
                const accueil = fichiers["index.html"];
                if (accueil?.type !== "asset") return this.error("index.html est introuvable.");

                const modele = String(accueil.source);
                if (!modele.includes(balises(pages.accueil))) return this.error("Titre absent de index.html.");

                const creer = (fileName: string, source: string | Uint8Array) =>
                    this.emitFile({ type: "asset", fileName, source });
                const creerPage = (fileName: string, page: InfosPage) =>
                    creer(fileName, modele.replace(balises(pages.accueil), () => balises(page)));

                for (const page of pagesPubliques) {
                    if (page.chemin && page.chemin !== "/") creerPage(`${page.chemin.slice(1)}/index.html`, page);
                }
                creerPage("reservation/index.html", pages.reservation);
                creerPage("404.html", pages.introuvable);
                creer("sitemap.xml", planDuSite());
                creer("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${URL_SITE}/sitemap.xml\n`);
                creer("apercu.png", readFileSync(new URL("./docs/apercu-github.png", import.meta.url)));
            },
        },
    };
}
