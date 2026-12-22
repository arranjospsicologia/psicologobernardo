// Artigos que foram juntados a outro artigo de tema parecido (dez/2026).
// O endereço antigo continua existindo e leva ao artigo que ficou, para não
// perder links nem o histórico do Google. Chave: "categoria/slug" antigo.
export const MERGED_POSTS: Record<string, string> = {
    "psicoterapia/terapia-sem-pauta-autoconhecimento": "/psicoterapia/o-que-falar-na-primeira-sessao-de-terapia/",
    "saude-mental/nao-somos-maquinas": "/saude-mental/vida-acelerou-demais/",
    "saude-mental/obrigacao-estar-bem": "/saude-mental/vida-acelerou-demais/",
    "psicoterapia/onde-encontrar-psicologo-perto-da-ufes": "/psicoterapia/terapia-para-estudantes-ufes-vitoria/",
    "psicoterapia/terapia-online-funciona": "/psicoterapia/terapia-presencial-ou-online-como-escolher/",
    "acp/terapia-centrada-pessoa-explicacao": "/acp/abordagem-centrada-pessoa/",
    // Disputava "psicólogo em Jardim da Penha" com a página de atendimento do bairro
    "psicoterapia/por-que-escolher-um-psicologo-em-jardim-da-penha": "/psicologo-vitoria-es/psicologo-jardim-da-penha/",
    "saude-mental/estresse-desgaste-emocional": "/saude-mental/burnout-o-que-e-quando-corpo-para/",
};

export function getMergedPostTarget(categoria: string, slug: string) {
    return MERGED_POSTS[`${categoria}/${slug}`];
}

export function getMergedPostEntries() {
    return Object.keys(MERGED_POSTS).map((key) => {
        const [categoria, slug] = key.split("/");
        return { categoria, slug };
    });
}
