// Busca de artigos, feita inteira no navegador. O que a pessoa digita não vai
// para o endereço da página nem para o Google Analytics.

export interface SearchEntry {
    href: string;
    title: string;
    description: string;
    tags: string[];
    words: string;
}

interface Prepared {
    entry: SearchEntry;
    title: string;
    description: string;
    tags: string;
}

export interface SearchResult {
    entries: SearchEntry[];
    /** Palavras usadas para destacar o que foi encontrado. */
    terms: string[];
    /** Nenhum artigo tem todas as palavras: estes têm parte delas. */
    partial: boolean;
}

const COMMON = new Set(
    "a o e de da do das dos em no na nos nas que um uma com para por os as como meu minha eu nao".split(" "),
);

const normalize = (text: string) =>
    text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

/** O termo vale no começo de uma palavra: "ansie" encontra "ansiedade". */
const has = (text: string, term: string) =>
    ` ${text.replace(/[^a-z0-9]+/g, " ")}`.includes(` ${term}`);

let index: Promise<Prepared[]> | undefined;

export function loadIndex(): Promise<Prepared[]> {
    // Os arquivos do site ficam guardados por semanas no navegador. "no-cache"
    // confere se há versão nova, para a busca incluir os artigos recentes.
    index ??= fetch("/busca.json", { cache: "no-cache" })
        .then((response) => {
            if (!response.ok) throw new Error(String(response.status));
            return response.json() as Promise<SearchEntry[]>;
        })
        .then((entries) =>
            entries.map((entry) => ({
                entry,
                title: normalize(entry.title),
                description: normalize(entry.description),
                tags: normalize(entry.tags.join(" ")),
            })),
        )
        .catch((error) => {
            index = undefined; // tenta de novo na próxima letra
            throw error;
        });
    return index;
}

function score(item: Prepared, term: string): number {
    return (
        (has(item.title, term) ? 8 : 0) +
        (has(item.tags, term) ? 3 : 0) +
        (has(item.description, term) ? 3 : 0) +
        (has(item.entry.words, term) ? 1 : 0)
    );
}

export async function search(query: string): Promise<SearchResult> {
    const items = await loadIndex();
    const all = normalize(query).split(/[^a-z0-9]+/).filter(Boolean);
    const meaningful = all.filter((term) => !COMMON.has(term));
    const terms = meaningful.length ? meaningful : all;

    const rank = (minimum: number) =>
        items
            .map((item) => {
                let points = 0;
                let matches = 0;
                for (const term of terms) {
                    const value = score(item, term);
                    if (value) matches++;
                    points += value + (item.title.startsWith(term) ? 4 : 0);
                }
                return { entry: item.entry, matches, points: matches * 20 + points };
            })
            .filter((item) => item.matches >= minimum)
            .sort((a, b) => b.points - a.points)
            .map((item) => item.entry);

    if (!terms.length) return { entries: [], terms, partial: false };
    const entries = rank(terms.length);
    if (entries.length || terms.length === 1) return { entries, terms, partial: false };
    return { entries: rank(1).slice(0, 4), terms, partial: true };
}

/** Divide o texto em trechos, marcando as palavras que a busca encontrou. */
export function highlight(text: string, terms: string[]): Array<{ text: string; found: boolean }> {
    return text
        .normalize("NFC")
        .split(/([\p{L}\p{N}]+)/u)
        .filter(Boolean)
        .map((part) => {
            const plain = normalize(part);
            return { text: part, found: terms.some((term) => plain.startsWith(term)) };
        });
}
