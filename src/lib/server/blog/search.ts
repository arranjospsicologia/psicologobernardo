import { getAllPublishedPosts, getPostBySlug } from "./loader";
import type { SearchEntry } from "$lib/utils/busca";

const MIN_LENGTH = 4;
/** Uma palavra do corpo entra no índice quando o artigo a repete, sinal de que é assunto dele. */
const MIN_REPEATS = 3;

const normalize = (text: string) =>
    text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

const words = (html: string) =>
    normalize(html.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " "))
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length >= MIN_LENGTH);

/**
 * Índice da busca de artigos. O navegador só o baixa quando a pessoa toca no
 * campo de busca, por isso ele leva palavras soltas, e não os textos inteiros.
 */
export function getSearchIndex(): SearchEntry[] {
    return getAllPublishedPosts().map((item) => {
        const post = getPostBySlug(item.slug)!;
        const titles = [...post.htmlContent.matchAll(/<h[23][^>]*>(.*?)<\/h[23]>/gs)].map((m) => m[1]);
        const picked = new Set(
            words([...titles, ...(post.faq ?? []).map((f) => f.question), post.summaryQuestion ?? ""].join(" ")),
        );

        const count = new Map<string, number>();
        for (const word of words(post.htmlContent)) count.set(word, (count.get(word) ?? 0) + 1);
        for (const [word, times] of count) if (times >= MIN_REPEATS) picked.add(word);

        // O que já está no título, na descrição ou nas palavras-chave não precisa repetir.
        const known = new Set(words([post.title, post.description, ...post.tags].join(" ")));
        return {
            href: `/${post.categorySlug}/${post.slug}/`,
            title: post.title,
            description: post.description,
            tags: post.tags,
            words: [...picked].filter((word) => !known.has(word)).sort().join(" "),
        };
    });
}
