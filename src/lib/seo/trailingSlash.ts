// Garante barra final nos links internos do HTML gerado.
//
// O site usa `trailingSlash = 'always'` e é publicado como arquivos estáticos
// (`pasta/index.html`). Um link interno sem barra final (`/saude-mental/post`)
// faz o servidor responder com um redirecionamento para `/saude-mental/post/`,
// e o Google passa a conhecer as duas versões do mesmo endereço. Isso aparece
// no Search Console como páginas repetidas, com e sem barra final.
//
// Esta função corrige todos os `href` internos de uma vez, na hora de gerar o
// HTML, incluindo os links escritos à mão dentro dos posts em Markdown.

const SITE_ORIGIN = "https://psicologobernardo.com.br";

const INTERNAL_HREF =
    /href="((?:https:\/\/psicologobernardo\.com\.br)?)(\/(?!\/)[^"#?]*)([?#][^"]*)?"/g;

export function withTrailingSlash(path: string): string {
    if (path === "" || path.endsWith("/")) return path;
    const lastSegment = path.slice(path.lastIndexOf("/") + 1);
    // Arquivos (imagens, fontes, .xml, .txt, .webmanifest...) ficam como estão.
    if (lastSegment.includes(".")) return path;
    return `${path}/`;
}

export function addTrailingSlashToInternalLinks(html: string): string {
    return html.replace(
        INTERNAL_HREF,
        (_match, origin: string, path: string, rest: string | undefined) =>
            `href="${origin}${withTrailingSlash(path)}${rest ?? ""}"`,
    );
}

/** URL absoluta do site, sempre com barra final (para JSON-LD). */
export function absoluteSiteUrl(path: string): string {
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `${SITE_ORIGIN}${withTrailingSlash(normalized)}`;
}
