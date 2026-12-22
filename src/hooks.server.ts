import { redirect, type Handle } from '@sveltejs/kit';
import { addTrailingSlashToInternalLinks } from '$lib/seo/trailingSlash';

// Map of old blog URLs to new category-based URLs
const blogRedirects: Record<string, string> = {
    // Blog index -> Artigos
    '/blog': '/artigos',
    '/blog/': '/artigos/',

    // Individual posts - redirecting to category-specific URLs
    // Jardim da Penha (reclassified to thematic categories)
    '/blog/terapia-para-estudantes-ufes-vitoria': '/psicoterapia/terapia-para-estudantes-ufes-vitoria',
    '/blog/onde-cuidar-saude-mental-jardim-da-penha': '/saude-mental/onde-cuidar-saude-mental-jardim-da-penha',

    // Vitória ES (reclassified to thematic categories)
    '/blog/como-escolher-psicologo-em-vitoria-es': '/psicoterapia/como-escolher-psicologo-em-vitoria-es',

    // ACP
    '/blog/autenticidade-qualidade-vida': '/acp/autenticidade-qualidade-vida',
    '/blog/terapia-centrada-pessoa-explicacao': '/acp/abordagem-centrada-pessoa',
    '/blog/abordagem-centrada-pessoa': '/acp/abordagem-centrada-pessoa',

    // Saúde Mental
    '/blog/estresse-desgaste-emocional': '/saude-mental/burnout-o-que-e-quando-corpo-para',
    '/blog/obrigacao-estar-bem': '/saude-mental/vida-acelerou-demais',
    '/blog/vida-acelerou-demais': '/saude-mental/vida-acelerou-demais',
    '/blog/nao-somos-maquinas': '/saude-mental/vida-acelerou-demais',
    '/blog/trabalho-interno-vs-performance': '/psicoterapia/trabalho-interno-vs-performance',
    '/saude-mental/trabalho-interno-vs-performance': '/psicoterapia/trabalho-interno-vs-performance',
    '/blog/quando-automatico-vira-modo-de-vida': '/saude-mental/quando-automatico-vira-modo-de-vida',
    '/blog/ansiedade-sinais-desacelerar': '/saude-mental/ansiedade-sinais-desacelerar',
    '/blog/corpo-e-emocoes': '/saude-mental/corpo-e-emocoes',
    '/blog/crises-existenciais': '/saude-mental/crises-existenciais',

    // Psicoterapia
    '/blog/terapia-online-funciona': '/psicoterapia/terapia-presencial-ou-online-como-escolher',

    // Homens
    '/blog/terapia-para-homens': '/homens/terapia-para-homens',

    // Also redirect /artigos/slug to /categoria/slug
    '/artigos/terapia-para-estudantes-ufes-vitoria': '/psicoterapia/terapia-para-estudantes-ufes-vitoria',
    '/artigos/onde-cuidar-saude-mental-jardim-da-penha': '/saude-mental/onde-cuidar-saude-mental-jardim-da-penha',
    '/artigos/como-escolher-psicologo-em-vitoria-es': '/psicoterapia/como-escolher-psicologo-em-vitoria-es',
    '/artigos/autenticidade-qualidade-vida': '/acp/autenticidade-qualidade-vida',
    '/artigos/terapia-centrada-pessoa-explicacao': '/acp/abordagem-centrada-pessoa',
    '/artigos/abordagem-centrada-pessoa': '/acp/abordagem-centrada-pessoa',
    '/artigos/estresse-desgaste-emocional': '/saude-mental/burnout-o-que-e-quando-corpo-para',
    '/artigos/obrigacao-estar-bem': '/saude-mental/vida-acelerou-demais',
    '/artigos/vida-acelerou-demais': '/saude-mental/vida-acelerou-demais',
    '/artigos/nao-somos-maquinas': '/saude-mental/vida-acelerou-demais',
    '/artigos/trabalho-interno-vs-performance': '/psicoterapia/trabalho-interno-vs-performance',
    '/artigos/quando-automatico-vira-modo-de-vida': '/saude-mental/quando-automatico-vira-modo-de-vida',
    '/artigos/ansiedade-sinais-desacelerar': '/saude-mental/ansiedade-sinais-desacelerar',
    '/artigos/corpo-e-emocoes': '/saude-mental/corpo-e-emocoes',
    '/artigos/crises-existenciais': '/saude-mental/crises-existenciais',
    '/artigos/terapia-online-funciona': '/psicoterapia/terapia-presencial-ou-online-como-escolher',
    '/artigos/terapia-para-homens': '/homens/terapia-para-homens',
};

// Redirects for location pages — old /localizacao/* structure moved to root level.
// All entries point directly to final URLs (no redirect chains).
const locationRedirects: Record<string, string> = {
    // Hub page
    '/localizacao': '/psicologo-vitoria-es/psicologo-jardim-da-penha',

    // City and neighborhood pages (old structure → new root paths)
    '/localizacao/psicologo-vitoria-es': '/',
    '/localizacao/psicologo-jardim-da-penha': '/psicologo-vitoria-es/psicologo-jardim-da-penha',

    // Previously removed pages — redirect directly to final destination (no intermediate hop)
    '/localizacao/psicologo-mata-da-praia': '/psicologo-vitoria-es/psicologo-jardim-da-penha',
    '/localizacao/psicologo-praia-do-canto': '/',
    '/localizacao/psicologo-vila-velha': '/',
    '/localizacao/psicologo-serra-es': '/',
};

// Redirects for removed geographic category archive pages
const geoCategoryRedirects = ['/vitoria-es', '/jardim-da-penha'];

export const handle: Handle = async ({ event, resolve }) => {
    const pathname = event.url.pathname;
    const pathnameWithoutSlash = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    const trailingSlash = pathname.endsWith('/') ? '/' : '';

    // Location redirects (removed pages → main hubs)
    if (locationRedirects[pathnameWithoutSlash]) {
        const target = locationRedirects[pathnameWithoutSlash];
        throw redirect(301, target === '/' ? target : target + trailingSlash);
    }

    // Geographic category archive index redirects → /artigos/
    // (sub-paths like /vitoria-es/slug are handled by the [categoria]/[slug] route)
    if (geoCategoryRedirects.includes(pathnameWithoutSlash)) {
        throw redirect(301, '/artigos/');
    }

    // Check for exact match first
    if (blogRedirects[pathname]) {
        throw redirect(301, blogRedirects[pathname]);
    }

    // Check for match without trailing slash
    if (blogRedirects[pathnameWithoutSlash]) {
        throw redirect(301, blogRedirects[pathnameWithoutSlash] + trailingSlash);
    }

    // Fallback: redirect /blog to /artigos
    if (pathname.startsWith('/blog/')) {
        const newPath = pathname.replace('/blog/', '/artigos/');
        throw redirect(301, newPath);
    }
    if (pathname === '/blog') {
        throw redirect(301, '/artigos');
    }

    // Junta o HTML inteiro antes de corrigir os links, para nunca cortar um
    // `href` ao meio entre dois pedaços da página.
    let html = '';
    return resolve(event, {
        transformPageChunk: ({ html: chunk, done }) => {
            html += chunk;
            if (!done) return '';
            const result = addTrailingSlashToInternalLinks(html);
            html = '';
            return result;
        }
    });
};
