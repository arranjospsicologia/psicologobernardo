export const BLOG_BASE_URL = "https://psicologobernardo.com.br";
export const BLOG_INDEX_PATH = "/artigos";
export const POSTS_PER_PAGE = 9;

export const BLOG_CATEGORIES = [
    {
        slug: "saude-mental",
        label: "Saúde Mental",
        description:
            "Artigos sobre ansiedade, estresse, emoções e bem-estar psicológico",
        intro: [
            "Ansiedade, cansaço, tristeza que não passa, ciúme, solidão, o peso do trabalho e da cidade: os textos desta seção falam de experiências que muita gente vive em silêncio, muitas vezes achando que deveria dar conta sozinha.",
            "A proposta não é oferecer diagnóstico nem lista de sintomas para conferir. Escrevo a partir da Abordagem Centrada na Pessoa, que parte de uma ideia simples: antes de qualquer nome técnico, existe uma pessoa tentando dar sentido ao que sente. Por isso os artigos procuram descrever como essas experiências costumam ser vividas por dentro, o que elas podem estar dizendo e por que nem sempre precisam ser “consertadas” às pressas.",
            "Alguns textos tratam de temas ligados ao cotidiano de Vitória (ES), como a vida universitária perto da UFES ou o ritmo de Jardim da Penha. Para quem procura atendimento na cidade, há também a página sobre <a href=\"/\">psicólogo em Vitória (ES)</a>. Outros abordam questões que atravessam o nosso tempo, como a pressão por produtividade e a dificuldade de desacelerar.",
            "Os artigos têm caráter informativo e não substituem avaliação ou acompanhamento psicológico. Se a leitura tocou em algo que você está vivendo, conversar com um profissional pode ser um bom próximo passo, e você pode ver <a href=\"/servicos/psicoterapia-individual/\">como funciona a psicoterapia individual</a>. Em situação de crise ou risco, procure o CVV (ligue 188, gratuito, 24 horas) ou o serviço de urgência mais próximo.",
        ],
    },
    {
        slug: "acp",
        label: "Abordagem Centrada na Pessoa",
        description:
            "Artigos sobre a ACP, Carl Rogers e psicoterapia humanista",
        intro: [
            "A Abordagem Centrada na Pessoa (ACP) foi desenvolvida pelo psicólogo norte-americano Carl Rogers a partir dos anos 1940 e é a base do meu <a href=\"/servicos/psicoterapia-individual/\">trabalho clínico</a>. Nesta seção reúno textos que explicam suas ideias principais sem jargão, para quem está pensando em fazer terapia, para estudantes de Psicologia e para quem quer entender melhor esse jeito de cuidar.",
            "No centro da ACP está a confiança de que cada pessoa tem em si uma tendência ao crescimento, que Rogers chamou de tendência atualizante. O papel do psicoterapeuta não é dirigir, interpretar ou dizer o que a pessoa deve fazer, e sim oferecer uma relação em que ela possa se ouvir com mais clareza. Rogers descreveu as atitudes que sustentam essa relação: congruência (ser genuíno), consideração positiva incondicional (acolher sem julgar) e compreensão empática (buscar entender a experiência como ela é vivida por quem a vive).",
            "Os artigos percorrem esses conceitos, como as seis condições para a mudança terapêutica, a aceitação incondicional, a abertura à experiência e a autonomia, e mostram como eles aparecem no dia a dia do consultório. A relação terapêutica, aqui, não é um detalhe do método: é o próprio lugar onde o processo acontece.",
        ],
    },
    {
        slug: "homens",
        label: "Masculinidades",
        description:
            "Artigos sobre masculinidades, emoções e saúde mental dos homens",
        intro: [
            "Muitos homens aprenderam cedo que precisam resolver tudo sozinhos, que falar do que sentem é fraqueza e que o próprio valor se mede pelo que produzem. Os textos desta seção olham para essas expectativas com cuidado, sem culpar e sem reforçar estereótipos.",
            "Os temas incluem a dificuldade de nomear emoções, o preço de nunca depender de ninguém, o trabalho que vira a única fonte de identidade e os discursos fáceis sobre masculinidade que circulam na internet. A ideia não é dizer como um homem “deveria” ser, mas abrir espaço para que cada um reconheça o que é seu e o que foi aprendido como obrigação.",
            "Na Abordagem Centrada na Pessoa, base do meu trabalho, a terapia é um lugar para ser escutado sem precisar provar nada. Os artigos têm caráter informativo e não substituem acompanhamento psicológico, mas podem ajudar a dar os primeiros passos para olhar para si. Se quiser conversar, veja como funciona a <a href=\"/servicos/psicologo-para-homens/\">psicoterapia para homens em Vitória</a>.",
        ],
    },
    {
        slug: "psicoterapia",
        label: "Psicoterapia",
        description:
            "Artigos sobre o processo terapêutico, modalidades e dúvidas comuns",
        intro: [
            "Começar uma terapia costuma vir acompanhado de dúvidas: como funciona a primeira sessão, o que falar, quanto tempo dura, se o atendimento online funciona, como escolher um psicólogo. Esta seção reúne respostas a essas perguntas, de forma direta e honesta.",
            "Os textos falam do processo terapêutico como ele é: um trabalho construído na relação, que respeita o ritmo de cada pessoa e não segue receita pronta. Também tratam de modalidades como <a href=\"/servicos/psicoterapia-individual/\">terapia individual</a>, <a href=\"/servicos/terapia-de-casal/\">terapia de casal</a> e <a href=\"/servicos/terapia-online/\">atendimento online</a>, e do que a pesquisa em psicoterapia indica sobre o que faz diferença, como a qualidade da relação entre cliente e terapeuta.",
            "Atendo em <a href=\"/psicologo-vitoria-es/psicologo-jardim-da-penha/\">Jardim da Penha, Vitória (ES)</a>, e online, a partir da Abordagem Centrada na Pessoa. Não existe garantia de resultado em psicoterapia, e desconfiar de promessas rápidas faz parte de uma boa escolha. O que posso oferecer é um espaço sério, ético e cuidadoso para você pensar a sua vida no seu tempo.",
        ],
    },
] as const;

export const BLOG_CATEGORY_MAP = new Map(
    BLOG_CATEGORIES.map((category) => [category.slug, category]),
);

export const VALID_LOCATION_SCOPES = ["vitoria-es"] as const;
export const VALID_NEIGHBORHOODS = ["jardim-da-penha"] as const;
