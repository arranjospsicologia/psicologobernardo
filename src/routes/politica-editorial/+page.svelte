<script lang="ts">
    import { Section, Breadcrumb, SEO, siteProfile } from "$lib";
</script>

<SEO
    title="Política Editorial — Como este blog é escrito e revisado | Psicólogo Bernardo"
    description="Entenda como os artigos do blog são produzidos: processo de redação, revisão clínica, uso de referências, limites éticos e política de uso de IA."
    canonical="https://psicologobernardo.com.br/politica-editorial/"
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Artigos", href: "/artigos/" },
        { name: "Política Editorial" },
    ]}
/>

<section class="topo">
    <div class="container topo__texto">
        <p class="rotulo">Transparência editorial</p>
        <h1>Como este blog é <b>escrito e revisado</b></h1>
        <p>
            Cada texto publicado aqui passa por um processo editorial com
            revisão clínica e cuidado com os limites éticos da psicologia.
            Esta página explica como esse processo funciona.
        </p>
        <p class="nota">
            Responsável editorial: <strong>{siteProfile.personName}</strong> — CRP 16/5527<br />
            Última revisão desta política: <time datetime="2026-12-22">22 de dezembro de 2026</time>
        </p>
    </div>
</section>

<Section variant="white">
    <div class="secoes">

        <section class="conversa">
            <h2>Quem escreve</h2>
            <p>
                Os artigos são de minha autoria e responsabilidade. Sou <a href="/sobre/">Bernardo Carielo</a>,
                psicólogo clínico (CRP 16/5527), formado pela Universidade Federal do
                Espírito Santo (UFES) e orientado pela Abordagem Centrada na Pessoa
                (ACP) de Carl Rogers.
            </p>
            <p>
                Os textos partem do que noto ser frequente na clínica, de pensamentos
                que me atravessam e do estudo da Abordagem Centrada na Pessoa. Não
                conto a história de ninguém que atendi. Quando há um exemplo, ele é
                inventado.
            </p>
            <p>
                O conteúdo não é delegado a terceiros nem gerado automaticamente sem
                supervisão humana.
            </p>
        </section>

        <section class="conversa">
            <h2>Uso de inteligência artificial</h2>
            <p>
                Alguns textos deste site são feitos assim: eu debato um tema com a IA e
                criamos o texto juntos, de um jeito fácil de ler, mas sem deixar de fora
                o que é fundamental. A criação é conjunta, e eu reviso várias vezes no
                processo.
            </p>
            <p>
                A IA não substitui o julgamento clínico, a revisão ética nem a voz
                editorial do autor. Nenhum artigo é publicado sem revisão e aprovação
                humana explícita.
            </p>
        </section>

        <section class="conversa">
            <h2>Referências bibliográficas</h2>
            <p>
                Artigos de caráter psicoeducativo (identificados como "Artigo" no
                sistema) incluem referências bibliográficas no formato APA 7ª edição,
                listadas ao final do texto. As fontes preferidas são periódicos
                indexados, obras acadêmicas reconhecidas, publicações do CFP e da APA,
                e recursos de organizações internacionais como a OMS.
            </p>
            <p>
                Textos reflexivos e ensaios (identificados como "Post") podem não
                incluir referências formais, mas partem da mesma base clínica e teórica
                da ACP.
            </p>
        </section>

        <section class="conversa">
            <h2>Para quem este conteúdo serve</h2>
            <p>
                Os textos são escritos para pessoas que desejam entender melhor sua
                experiência emocional, aprender sobre psicoterapia e a Abordagem
                Centrada na Pessoa, ou refletir sobre saúde mental de forma acessível
                e sem julgamento.
            </p>
            <p>
                O conteúdo é informativo e reflexivo. Não é direcionado ao tratamento
                de condições clínicas específicas nem substitui a avaliação e o
                acompanhamento de um psicólogo.
            </p>
        </section>

        <section class="conversa">
            <h2>Limites deste conteúdo</h2>
            <ul>
                <li>
                    <strong>Não substitui atendimento clínico.</strong> Nenhum artigo
                    equivale a uma sessão de psicoterapia ou a uma avaliação
                    psicológica individual.
                </li>
                <li>
                    <strong>Não realiza diagnósticos.</strong> Os textos não descrevem
                    nem sugerem diagnósticos para o leitor. Diagnósticos são atos
                    clínicos reservados ao profissional responsável.
                </li>
                <li>
                    <strong>Não oferece atendimento emergencial.</strong> Em situações
                    de crise ou risco, procure o CVV (ligue <strong>188</strong>) ou
                    um serviço de emergência.
                </li>
                <li>
                    <strong>Conteúdo datado.</strong> Cada artigo indica a data de
                    publicação e, quando aplicável, a data da última revisão clínica.
                    O campo "conhecimento" em psicologia evolui; artigos mais antigos
                    podem não refletir desenvolvimentos recentes.
                </li>
            </ul>
        </section>

        <section class="conversa">
            <h2>Ética profissional e regulação</h2>
            <p>
                A produção de conteúdo segue o
                <a
                    href="https://site.cfp.org.br/wp-content/uploads/2012/07/codigo-de-etica-psicologia.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                >Código de Ética Profissional do Psicólogo</a>
                (CFP, 2005) e a
                <a
                    href="https://www.legisweb.com.br/legislacao/?id=462577"
                    target="_blank"
                    rel="noopener noreferrer"
                >Resolução CFP nº 9/2024</a>
                (regulamentação do atendimento psicológico mediado por tecnologia).
            </p>
            <p>
                Dúvidas sobre esta política ou sobre o conteúdo publicado podem ser
                enviadas pelo <a href="/contato/">formulário de contato</a>.
            </p>
        </section>

        <p class="observacao">
            Bernardo Carielo é o nome profissional de {siteProfile.fullName}, psicólogo,
            {siteProfile.crp}.
        </p>

    </div>
</Section>
