<script lang="ts">
    import { entityNodes, vitoriaCity } from "$lib/seo/entities";
    import {
        Section,
        Button,
        Breadcrumb,
        SEO,
        TrustPanel,
        buildWhatsAppUrl,
        whatsappMessages,
        schemaIds,
        siteProfile,
        Faq,
        Foto,
    } from "$lib";

    const faqItems = [
        {
            question: "Quando a terapia de casal costuma fazer sentido?",
            answer: "Ela costuma fazer sentido quando o casal percebe conflitos recorrentes, dificuldade de diálogo, afastamento emocional, quebra de confiança ou decisões importantes que não conseguem atravessar sozinhos.",
        },
        {
            question: "É preciso que os dois estejam convencidos?",
            answer: "Nem sempre. O ideal é que ambos estejam minimamente disponíveis para o processo, mas é comum que um chegue mais convencido que o outro no início.",
        },
        {
            question: "A terapia de casal serve para evitar separação?",
            answer: "O objetivo não é manter a relação a qualquer custo. O foco é ajudar o casal a enxergar melhor sua dinâmica e tomar decisões mais conscientes e respeitosas.",
        },
        {
            question: "Existe atendimento online?",
            answer: "Sim. Casais que preferem mais flexibilidade ou vivem em cidades diferentes também podem fazer terapia de casal online para todo o Brasil e brasileiros no exterior.",
        },
    ];

    const serviceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/terapia-de-casal/#webpage",
                url: "https://psicologobernardo.com.br/servicos/terapia-de-casal/",
                name: "Terapia de casal em Vitória ES",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": schemaIds.serviceCouple,
                },
            },
            {
                "@type": "Service",
                "@id": schemaIds.serviceCouple,
                serviceType: "Terapia de Casal",
                name: "Terapia de casal em Vitória",
                description:
                    "Atendimento para casais em Vitória ES e online, com foco em diálogo, conflitos recorrentes e reconstrução de vínculo.",
                provider: {
                    "@id": schemaIds.organization,
                },
                areaServed: [
                    vitoriaCity,
                    {
                        "@type": "Country",
                        name: "Brasil",
                    },
                ],
            },
            {
                "@type": "FAQPage",
                "@id": "https://psicologobernardo.com.br/servicos/terapia-de-casal/#faq",
                mainEntity: faqItems.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: item.answer,
                    },
                })),
            },
        ],
    });
</script>

<SEO
    title="Terapia de casal em Vitória ES | Psicólogo de casal"
    description="Terapia de casal com o psicólogo Bernardo Carielo em Jardim da Penha, Vitória ES, e online. Veja quando procurar, como funciona e o que esperar das sessões."
    canonical="https://psicologobernardo.com.br/servicos/terapia-de-casal/"
    jsonLd={serviceSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Terapia de Casal" },
    ]}
/>

<!-- Hero -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Terapia de Casal</b> em Vitória</h1>
            <p>
                Sou psicólogo e atendo casais em Jardim da Penha, em frente à UFES, e online. Um lugar para vocês conversarem sobre o que está difícil, no ritmo de cada um.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl(whatsappMessages.couple)}
                    variant="primary"
                >
                    Conversar pelo WhatsApp
                </Button>
                <Button href="/psicologo-vitoria-es/psicologo-jardim-da-penha/" variant="outline">
                    Conhecer o consultório
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto topo__foto--base">
        <Foto
            nome="casal"
            larguras={[780, 1200]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Sala de atendimento do consultório em Jardim da Penha, com sofá de dois lugares, plantas na parede e cortina de macramê"
            width={1200}
            height={1200}
            prioridade
        />
    </div>
</section>

<!-- TrustPanel -->
<Section variant="white">
    <TrustPanel
        title="O que vale saber antes de começar"
        intro="Como acontecem as sessões de casal no dia a dia."
        primaryHref={buildWhatsAppUrl(whatsappMessages.couple)}
        primaryLabel="Agendar primeira sessão"
        secondaryHref="/agendar/"
        secondaryLabel="Ver horários disponíveis"
        sessionLabel={`Sessões de ${siteProfile.sessionMinutes.couple} minutos para encontros de casal`}
    />
</Section>

<!-- Content -->
<Section variant="white">
    <article class="conversa">
        <!-- Answer Box -->
        <div class="answer-box">
            <p>
                A terapia de casal em Vitória pode fazer sentido quando a relação entra em ciclos de
                conflito, silêncio, afastamento, desgaste ou dúvida importante. O objetivo não é provar
                quem está certo, mas criar um espaço em que o casal possa compreender melhor sua dinâmica
                e tomar decisões mais conscientes através de sessões de {siteProfile.sessionMinutes.couple} minutos.
            </p>
        </div>

        <!-- Decision Grid -->
        <div class="colunas">
            <article>
                <h3>Quando procurar</h3>
                <p>Quando as conversas travam, os mesmos conflitos voltam e o casal começa a se perder na própria dinâmica.</p>
            </article>
            <article>
                <h3>Como funciona</h3>
                <p>Um enquadre para falar e ouvir de forma menos reativa, sem arbitragem simplista nem busca de culpados.</p>
            </article>
            <article>
                <h3>Quando pode não bastar sozinho</h3>
                <p>Em alguns casos, uma das pessoas também precisa de cuidado individual para sustentar o processo.</p>
            </article>
        </div>

        <h2>Quando a terapia de casal costuma fazer sentido</h2>
        <p>
            A terapia de casal é um espaço para escutar e ser escutado dentro da
            relação. Muitas vezes, o conflito não é sinal de fracasso, mas um
            pedido de reconexão. Costuma ser procurada em casos de:
        </p>
        <ul>
            <li><strong>Dificuldades de comunicação e discussões recorrentes</strong></li>
            <li><strong>Crises de confiança, ciúmes ou distanciamento afetivo</strong></li>
            <li><strong>Questões de intimidade e sexualidade</strong></li>
            <li><strong>Descompasso em decisões importantes (filhos, carreira, moradia)</strong></li>
            <li><strong>Desejo de reconstruir a relação com mais clareza e respeito</strong></li>
        </ul>

        <h2>Como funciona, na prática</h2>
        <p>
            A terapia de casal pela <strong>Abordagem Centrada na Pessoa</strong>
            parte do princípio de que cada pessoa traz uma verdade legítima. O papel do terapeuta
            não é julgar quem está certo ou errado, mas atuar como facilitador do diálogo, ajudando cada 
            pessoa a se expressar de forma autêntica e a compreender a perspectiva do outro com empatia.
        </p>
        <p>
            Meu papel é sustentar um ambiente seguro para que a comunicação possa sair do impasse habitual. 
            As sessões duram aproximadamente <strong>{siteProfile.sessionMinutes.couple} minutos</strong> e podem acontecer
            presencialmente em Vitória ou online.
        </p>

        <!-- Mid-CTA -->
        <div class="mid-cta-box">
            <h3>Se um dos dois ainda está em dúvida, isso não impede a primeira sessão.</h3>
            <p>
                Na primeira sessão conversamos sobre o momento da relação e vemos juntos se a terapia de casal é o melhor caminho agora.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl(whatsappMessages.couple)}
                    variant="primary"
                >
                    Tirar dúvidas
                </Button>
                <Button href="/servicos/psicoterapia-individual/" variant="outline">
                    Ver psicoterapia individual
                </Button>
            </div>
        </div>

        <h2>O que esperar das sessões</h2>
        <p>
            No início, o mais comum é que cada pessoa chegue com sua própria leitura do problema. 
            Isso faz parte. O trabalho é justamente começar a enxergar como a dinâmica se organiza entre os
            dois, e não apenas no argumento individual de cada um. Vocês terão espaço para:
        </p>
        <ul>
            <li>
                <strong>Falar e ser ouvido</strong> — sem medo de julgamento imediato
            </li>
            <li>
                <strong>Compreender a perspectiva do outro</strong> — mesmo que não
                concordem plenamente
            </li>
            <li>
                <strong>Identificar padrões</strong> — dinâmicas de comportamento que se repetem e geram impasse
            </li>
            <li>
                <strong>Reconstruir a conexão</strong> — restabelecer o vínculo emocional e a confiança
            </li>
        </ul>

        <h2>Quando a terapia de casal pode não ser suficiente sozinha</h2>
        <p>
            Em alguns cenários, pode ser importante considerar também acompanhamento individual, seja
            porque uma das pessoas está muito sobrecarregada emocionalmente, seja porque parte da questão
            ultrapassa a relação em si. Nesses casos, a
            <a href="/servicos/psicoterapia-individual/">psicoterapia individual</a> pode entrar como
            apoio complementar indispensável.
        </p>

        <h2>Atendimento em Vitória e online</h2>
        <p>
            O consultório fica em <strong
                ><a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Jardim da Penha (Vitória - ES)</a></strong>
            e também ofereço terapia de casal
            <a href="/servicos/terapia-online/">online</a> para casais que precisam de mais flexibilidade 
            ou que vivem em diferentes localidades.
        </p>
        <p>
            Se vocês chegaram até aqui por uma dificuldade específica em lidar com o outro, também 
            podem explorar a página sobre <a href="/experiencia/relacionamento/">demandas de relacionamento</a>.
        </p>
    </article>
</Section>

<!-- CTA Box -->
<Section variant="beige">
    <div class="cta-box">
        <h3>Agendem a <b>primeira sessão</b></h3>
        <p>
            Basta me escreverem. Combinamos o horário e conversamos com calma no nosso encontro.
        </p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.couple)}
            variant="primary"
        >
            Falar no WhatsApp
        </Button>
        <p class="cta-box__alt">
            Preferem escolher pela agenda? <a href="/agendar/">Veja os horários disponíveis</a>.
        </p>
    </div>
</Section>

<!-- Related Links -->
<Section variant="white">
    <div class="related-links duas">
        <h3>Veja também</h3>
        <ul>
            <li><a href="/servicos/psicoterapia-individual/">Psicoterapia individual</a></li>
            <li><a href="/servicos/terapia-online/">Terapia online</a></li>
            <li><a href="/experiencia/relacionamento/">Dificuldades nos relacionamentos</a></li>
            <li><a href="/">Psicólogo em Vitória ES</a></li>
        </ul>
    </div>
</Section>

<!-- FAQ -->
<Section variant="white" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Perguntas frequentes sobre <b>terapia de casal</b></h2>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<!-- CTA Final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2>Quando fizer sentido, <b>o primeiro passo pode ser <span class="sub">simples</span></b></h2>
        <p>
            Basta me escreverem. Combinamos o horário e conversamos com calma no nosso encontro.
        </p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.couple)}
            variant="secondary"
        >
            Agendar Consulta
        </Button>
    </div>
</Section>
