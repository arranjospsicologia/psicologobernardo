// Artigos relacionados, escolhidos pelo assunto e não pela data.
// Compara tags, título, descrição e slug: quanto mais rara a palavra em comum entre os
// artigos do blog, mais ela pesa. Não exige manutenção quando entram artigos novos.
import type { BlogPostIndexItem } from "./types";

const TAG_WEIGHT = 2.5;
const TITLE_WEIGHT = 2;
const DESCRIPTION_WEIGHT = 0.5;
/** Desempate a favor da mesma categoria. */
const SAME_CATEGORY_BONUS = 0.05;

const STOPWORDS = new Set(
    (
        "para como mais quando porque sobre entre isso esse essa este esta pode podem voce ser " +
        "sem com que uma uns nao seu sua seus suas dos das nos nas por pela pelo ate tem ter " +
        "muito muitas muitos cada tudo algo alguem ainda talvez antes depois onde qual quais " +
        "fazer faz sentido entenda saiba veja artigo texto bernardo carielo psicologo " +
        "nome nomear nomeia termo rotulo importa importam olhar vive vivido vida"
    ).split(" "),
);

/** Palavras sem acento, reduzidas a um radical curto (ciúme/ciúmes, possessiva/possessivo). */
function toTerms(text: string): string[] {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 2 && !STOPWORDS.has(word))
        .map((word) => word.replace(/s$/, "").slice(0, 7));
}

function getPostTerms(post: BlogPostIndexItem): Map<string, number> {
    const terms = new Map<string, number>();
    const add = (text: string, weight: number) => {
        for (const term of toTerms(text)) {
            terms.set(term, Math.max(terms.get(term) ?? 0, weight));
        }
    };
    add(post.description, DESCRIPTION_WEIGHT);
    add(post.tags.join(" "), TAG_WEIGHT);
    add(`${post.title} ${post.slug.replaceAll("-", " ")}`, TITLE_WEIGHT);
    return terms;
}

export function getRelatedPosts(
    post: BlogPostIndexItem,
    allPosts: BlogPostIndexItem[],
    limit = 3,
): BlogPostIndexItem[] {
    const termsBySlug = new Map(allPosts.map((p) => [p.slug, getPostTerms(p)]));

    const documentCount = new Map<string, number>();
    for (const terms of termsBySlug.values()) {
        for (const term of terms.keys()) {
            documentCount.set(term, (documentCount.get(term) ?? 0) + 1);
        }
    }

    const weigh = (terms: Map<string, number>) =>
        new Map(
            [...terms].map(([term, weight]) => [
                term,
                weight * Math.log(allPosts.length / (documentCount.get(term) ?? 1)),
            ]),
        );
    const norm = (vector: Map<string, number>) =>
        Math.sqrt([...vector.values()].reduce((sum, value) => sum + value * value, 0)) || 1;

    const own = weigh(termsBySlug.get(post.slug) ?? getPostTerms(post));
    const ownNorm = norm(own);

    return allPosts
        .filter((candidate) => candidate.slug !== post.slug)
        .map((candidate) => {
            const other = weigh(termsBySlug.get(candidate.slug)!);
            let dot = 0;
            for (const [term, value] of own) dot += value * (other.get(term) ?? 0);
            const bonus =
                candidate.categorySlug === post.categorySlug ? SAME_CATEGORY_BONUS : 0;
            return { candidate, score: dot / (ownNorm * norm(other)) + bonus };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(({ candidate }) => candidate);
}
