// Fonte única de verdade para metadados técnicos de SEO de páginas estáticas.
//
// Use este módulo para registrar:
//  - páginas não indexáveis (`noindex`)
//  - lastmod real (data da última alteração significativa de conteúdo)
//
// Artigos e páginas do blog continuam usando `date` / `lastReviewed`
// como fonte primária — não há duplicação aqui.
//
// Ao editar uma página estática, atualize o `lastmod` correspondente.

export interface StaticPageMeta {
    /** Rota absoluta (sem domínio, com "/" inicial, sem "/" final, exceto "/"). */
    route: string;
    /** Data ISO (YYYY-MM-DD) da última alteração real. */
    lastmod: string;
    /** true se a página deve ser excluída do sitemap e marcada como noindex. */
    noindex?: boolean;
}

// Páginas explicitamente fora do índice do Google.
// Referenciadas também na geração do sitemap para garantir coerência.
// As rotas /localizacao/* foram movidas para /psicologo-vitoria-es/* e redirecionam via 301.
// Incluí-las aqui garante que não apareçam no sitemap mesmo que os arquivos ainda existam.
export const NOINDEX_ROUTES: readonly string[] = [
    "/politica-privacidade",
    "/termos-uso",
    "/localizacao",
    "/localizacao/psicologo-vitoria-es",
    "/localizacao/psicologo-jardim-da-penha",
    // Hub de "links na bio" (Instagram) — não deve ser indexado nem competir na busca.
    "/links",
] as const;

// Lastmod real por rota. Cada página estática indexável DEVE ter uma entrada
// aqui — a validação (`npm run seo:validate`) falha caso alguma URL do sitemap
// caia no fallback de build date.
//
// Observação: as rotas devem bater exatamente com a pasta em src/routes.
// Ex.: `terapia-de-casal` (com "de"), não `terapia-casal`.
export const STATIC_PAGE_LASTMOD: Record<string, string> = {
    "/": "2026-12-22",
    "/sobre": "2026-12-22",
    "/contato": "2026-12-22",
    "/agendar": "2026-12-22",

    "/servicos": "2026-12-22",
    "/servicos/psicoterapia-individual": "2026-12-22",
    "/servicos/psicologo-para-homens": "2026-12-22",
    "/servicos/terapia-de-casal": "2026-12-22",
    "/servicos/terapia-online": "2026-12-22",
    "/servicos/grupos-e-rodas": "2026-12-22",
    "/servicos/laudos-psicologicos": "2026-12-22",
    "/servicos/supervisao-profissional": "2026-12-22",

    "/experiencia": "2026-12-22",
    "/experiencia/ansiedade": "2026-12-22",
    "/experiencia/depressao": "2026-12-22",
    "/experiencia/burnout": "2026-12-22",
    "/experiencia/relacionamento": "2026-12-22",
    "/experiencia/autoestima": "2026-12-22",

    "/psicologo-vitoria-es/psicologo-jardim-da-penha": "2026-12-22",

    "/artigos": "2026-12-22",

    "/politica-editorial": "2026-12-22",
};

// Data da última mudança no texto fixo das páginas de categoria (nome, descrição ou
// introdução em blog/constants.ts). O sitemap usa a maior entre esta data e a do
// artigo mais recente da categoria.
export const CATEGORY_PAGE_LASTMOD: Record<string, string> = {
    "/saude-mental": "2026-12-22",
    "/acp": "2026-12-22",
    "/homens": "2026-12-22",
    "/psicoterapia": "2026-12-22",
};

export function isNoIndexRoute(route: string): boolean {
    return NOINDEX_ROUTES.includes(route);
}
