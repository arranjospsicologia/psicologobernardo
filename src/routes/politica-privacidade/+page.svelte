<script lang="ts">
    import { Section, Button, Breadcrumb, buildWhatsAppUrl } from "$lib";
</script>

<svelte:head>
    <title
        >Política de Privacidade | Psicólogo Bernardo - Bernardo Carielo</title
    >
    <meta
        name="description"
        content="Política de Privacidade - Como coletamos, usamos e protegemos seus dados pessoais conforme a LGPD"
    />
    <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<!-- Breadcrumb -->
<Breadcrumb
    items={[{ name: "Início", href: "/" }, { name: "Política de Privacidade" }]}
/>

<section class="topo">
    <div class="container topo__texto">
        <h1>Política de <b>Privacidade</b></h1>
        <p>Última atualização: 27 de dezembro de 2026</p>
    </div>
</section>

<Section variant="white">
    <div class="secoes">
        <!-- Índice -->
        <nav class="conversa" aria-label="Índice">
            <h2>Índice</h2>
            <ul class="indice">
                <li>
                    <a href="#intro">1. Introdução</a
                    >
                </li>
                <li>
                    <a href="#responsavel"
                        >2. Responsável pelo Tratamento</a
                    >
                </li>
                <li>
                    <a href="#dados-coletados"
                        >3. Dados Coletados</a
                    >
                </li>
                <li>
                    <a href="#finalidade"
                        >4. Finalidade do Uso</a
                    >
                </li>
                <li>
                    <a href="#base-legal"
                        >5. Base Legal</a
                    >
                </li>
                <li>
                    <a href="#compartilhamento"
                        >6. Compartilhamento</a
                    >
                </li>
                <li>
                    <a href="#cookies">7. Cookies</a>
                </li>
                <li>
                    <a href="#seguranca"
                        >8. Segurança</a
                    >
                </li>
                <li>
                    <a href="#direitos"
                        >9. Seus Direitos</a
                    >
                </li>
                <li>
                    <a href="#retencao"
                        >10. Retenção de Dados</a
                    >
                </li>
                <li>
                    <a href="#contato">11. Contato</a
                    >
                </li>
            </ul>
        </nav>

        <section id="intro" class="conversa">
            <h2>1. Introdução</h2>
            <p>
                A presente Política de Privacidade tem por finalidade demonstrar
                o compromisso de <strong>Bernardo Carielo</strong>, psicólogo
                inscrito no CRP 16/5527, com a privacidade e a proteção dos
                dados pessoais coletados de seus usuários e pacientes.
            </p>
            <p>
                Esta política está em conformidade com a Lei Geral de Proteção
                de Dados Pessoais (LGPD - Lei 13.709/2018) e se aplica a todos
                os dados coletados através do site <strong
                    >psicologobernardo.com.br</strong
                > e demais canais de comunicação.
            </p>
        </section>

        <section id="responsavel" class="conversa">
            <h2>2. Responsável pelo Tratamento de Dados</h2>
            <div class="aviso">
                <h3>Dados do Controlador</h3>
                <p><strong>Nome:</strong> Bernardo Carielo</p>
                <p><strong>CRP:</strong> 16/5527</p>
                <p>
                    <strong>Endereço:</strong> Rua Darcy Grijó, 50 - Sala 409, Jardim
                    da Penha, Vitória - ES
                </p>
                <p>
                    <strong>E-mail:</strong> contato@psicologobernardo.com.br
                </p>
                <p><strong>Telefone:</strong> (27) 99833-1228</p>
            </div>
        </section>

        <section id="dados-coletados" class="conversa">
            <h2>3. Dados Coletados</h2>
            <h3>3.1. Dados fornecidos voluntariamente</h3>
            <p>
                Ao entrar em contato por WhatsApp ou e-mail, podemos coletar:
            </p>
            <ul>
                <li>Nome completo</li>
                <li>Endereço de e-mail</li>
                <li>Número de telefone</li>
                <li>Mensagem/motivo do contato</li>
            </ul>

            <h3>3.2. Dados coletados automaticamente</h3>
            <p>
                Este site utiliza o <strong>Google Analytics</strong> para entender, de forma
                agregada, como as pessoas chegam e navegam pelas páginas (por exemplo: páginas
                visitadas, tempo de permanência, cliques nos botões de contato e agendamento, tipo
                de dispositivo, cidade aproximada e origem do acesso). O conteúdo das mensagens que
                você escreve no WhatsApp não é registrado pelo site. Essas informações servem apenas para melhorar o conteúdo e a
                navegação do site. O endereço IP é tratado de forma anonimizada pelo Google
                Analytics, não há perfil publicitário nem remarketing, e esses dados nunca são
                cruzados com informações de contato ou dados clínicos.
            </p>
            <p>
                Algumas páginas incorporam recursos externos sob demanda: mapas do Google Maps
                (páginas de localização) e widget de agendamento do Doctoralia. Esses serviços podem receber dados técnicos de conexão (como
                endereço IP) conforme suas próprias políticas de privacidade, fora do controle
                deste site.
            </p>

            <h3>3.3. Dados clínicos (pacientes em atendimento)</h3>
            <div class="aviso">
                <p>
                    Os dados clínicos de pacientes são coletados durante o
                    processo terapêutico e armazenados de forma segura e
                    confidencial, em conformidade com o <strong
                        >Código de Ética Profissional do Psicólogo</strong
                    >
                    e a <strong>Resolução CFP nº 01/2009</strong>.
                </p>
                <p>
                    O uso de inteligência artificial na organização dos registros é uma
                    decisão de cada cliente. Sem o seu consentimento, seus registros são
                    feitos sem IA. O
                    <a href="https://arranjospsicologia.com.br/ia-nos-registros" target="_blank" rel="noopener">termo sobre IA nos registros</a>
                    explica o que é usado e quais empresas recebem esses dados.
                </p>
            </div>
        </section>

        <section id="finalidade" class="conversa">
            <h2>4. Finalidade do Uso dos Dados</h2>
            <h3>4.1. Dados de contato do site</h3>
            <ul>
                <li>Responder a solicitações de informações</li>
                <li>Agendar consultas e sessões</li>
                <li>Enviar informações sobre serviços prestados</li>
                <li>Melhorar a experiência de navegação no site</li>
            </ul>

            <h3>4.2. Dados clínicos</h3>
            <ul>
                <li>Prestação de serviços de psicoterapia</li>
                <li>
                    Elaboração de relatórios e documentos, quando solicitados
                </li>
                <li>Cumprimento de obrigações legais e éticas profissionais</li>
            </ul>
        </section>

        <section id="base-legal" class="conversa">
            <h2>5. Base Legal para o Tratamento</h2>
            <p>
                O tratamento dos dados pessoais é realizado com base nas
                seguintes hipóteses legais previstas na LGPD:
            </p>
            <ul>
                <li>
                    <strong>Consentimento:</strong> ao entrar em contato por WhatsApp ou e-mail
                </li>
                <li>
                    <strong>Execução de contrato:</strong> para prestação de serviços
                    psicológicos
                </li>
                <li>
                    <strong>Cumprimento de obrigação legal:</strong> quando exigido
                    por lei ou regulamentação profissional
                </li>
            </ul>
        </section>

        <section id="compartilhamento" class="conversa">
            <h2>6. Compartilhamento de Dados</h2>
            <p>
                <strong
                    >Não compartilhamos seus dados pessoais com terceiros</strong
                >, exceto nas seguintes situações:
            </p>
            <ul>
                <li>Quando exigido por lei ou ordem judicial</li>
                <li>Para proteção de direitos, propriedade ou segurança</li>
                <li>
                    Uso de inteligência artificial nos registros, somente com o
                    consentimento do cliente, como descrito na seção 3.3
                </li>
                <li>
                    Dados de navegação agregados e anonimizados processados pelo Google
                    Analytics, como descrito na seção 3.2
                </li>
            </ul>

            <div class="aviso">
                <h3>Sigilo Profissional</h3>
                <p>
                    Todos os dados clínicos são mantidos em <strong
                        >absoluto sigilo</strong
                    >, conforme determina o Código de Ética Profissional do
                    Psicólogo.
                </p>
            </div>
        </section>

        <section id="cookies" class="conversa">
            <h2>7. Cookies e Tecnologias Similares</h2>
            <p>
                Este site utiliza <strong>cookies de análise de tráfego</strong> do Google
                Analytics (como <code>_ga</code> e <code>_ga_*</code>), que podem permanecer no
                navegador por até 2 anos. Eles ajudam a contar visitas e entender quais páginas
                são mais úteis, de forma agregada. Este site <strong>não utiliza cookies de
                publicidade ou remarketing</strong>. Saiba mais em
                <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR"
                    target="_blank" rel="noopener">Como o Google usa dados de sites parceiros</a>.
            </p>
            <p>
                Você pode apagar ou bloquear esses cookies a qualquer momento nas configurações
                do seu navegador, ou instalar o
                <a href="https://tools.google.com/dlpage/gaoptout?hl=pt-BR" target="_blank"
                    rel="noopener">complemento de desativação do Google Analytics</a>. Ao clicar
                em "Ok" no aviso de cookies, essa escolha fica guardada no seu navegador por
                12 meses, para que o aviso não apareça a cada visita.
            </p>
            <p>
                Recursos incorporados de terceiros (Google Maps e Doctoralia) podem
                utilizar cookies próprios quando carregados, conforme as políticas de privacidade
                de cada plataforma. O próprio navegador pode armazenar dados técnicos essenciais
                para o funcionamento do site, sem coleta ou envio de dados de navegação por
                parte deste site.
            </p>
        </section>

        <section id="seguranca" class="conversa">
            <h2>8. Segurança dos Dados</h2>
            <p>
                Adotamos medidas de segurança técnicas e organizacionais para
                proteger seus dados contra acesso não autorizado, perda ou
                destruição:
            </p>
            <ul>
                <li>Uso de protocolo HTTPS em todo o site</li>
                <li>Armazenamento seguro de dados clínicos</li>
                <li>Acesso restrito a informações sensíveis</li>
                <li>Backups regulares</li>
                <li>
                    Cumprimento das normas do CFP sobre armazenamento de
                    documentos
                </li>
            </ul>
        </section>

        <section id="direitos" class="conversa">
            <h2>9. Direitos do Titular dos Dados</h2>
            <p>De acordo com a LGPD, você tem os seguintes direitos:</p>
            <ul>
                <li>
                    <strong>Confirmação:</strong> saber se tratamos dados seus
                </li>
                <li>
                    <strong>Acesso:</strong> solicitar acesso aos seus dados pessoais
                </li>
                <li>
                    <strong>Correção:</strong> solicitar correção de dados incompletos,
                    inexatos ou desatualizados
                </li>
                <li>
                    <strong>Anonimização, bloqueio ou eliminação:</strong> de dados
                    desnecessários ou tratados em desconformidade
                </li>
                <li>
                    <strong>Portabilidade:</strong> solicitar dados em formato estruturado
                    e interoperável
                </li>
                <li>
                    <strong>Eliminação:</strong> dos dados tratados com base no consentimento
                </li>
                <li>
                    <strong>Informação:</strong> sobre compartilhamento de dados
                    com terceiros
                </li>
                <li>
                    <strong>Revogação do consentimento:</strong> a qualquer momento
                </li>
            </ul>
            <p>
                Para exercer seus direitos, entre em contato através do e-mail: <strong
                    >contato@psicologobernardo.com.br</strong
                >
            </p>

            <div class="aviso">
                <h3>Importante - Dados Clínicos</h3>
                <p>
                    Dados clínicos devem ser mantidos por pelo menos <strong
                        >5 anos</strong
                    > conforme Resolução CFP nº 01/2009, mesmo após solicitação de
                    exclusão.
                </p>
            </div>
        </section>

        <section id="retencao" class="conversa">
            <h2>10. Retenção de Dados</h2>
            <ul>
                <li>
                    <strong>Dados de contato:</strong> mantidos enquanto houver finalidade
                    legítima ou até solicitação de exclusão
                </li>
                <li>
                    <strong>Dados clínicos:</strong> mínimo de 5 anos após o término
                    do atendimento (Resolução CFP nº 01/2009)
                </li>
            </ul>
        </section>

        <section id="contato" class="conversa">
            <h2>11. Contato e Dúvidas</h2>
            <p>
                Em caso de dúvidas sobre esta Política de Privacidade ou sobre o
                tratamento de seus dados pessoais, entre em contato:
            </p>
            <div class="aviso">
                <h3>Entre em Contato</h3>
                <p>
                    <strong>E-mail:</strong> contato@psicologobernardo.com.br
                </p>
                <p><strong>WhatsApp:</strong> (27) 99833-1228</p>
                <p>
                    <strong>Endereço:</strong> Rua Darcy Grijó, 50 - Sala 409, Jardim
                    da Penha, Vitória - ES, CEP 29060-500
                </p>
            </div>

            <div class="aviso">
                <p>
                    Esta Política de Privacidade foi elaborada em conformidade com
                    a
                    <strong
                        >Lei Geral de Proteção de Dados Pessoais (LGPD)</strong
                    >
                    e as normas do
                    <strong>Conselho Federal de Psicologia</strong>.
                </p>
            </div>
        </section>
    </div>
</Section>

<Section variant="gradient">
    <div class="cta-content">
        <h2>Alguma dúvida sobre nossa <b class="sub">política de privacidade?</b></h2>
        <p>Entre em contato e teremos prazer em esclarecer</p>
        <Button
            href={buildWhatsAppUrl("Olá, tenho dúvidas sobre a política de privacidade")}
            variant="secondary"
        >
            Falar no WhatsApp
        </Button>
    </div>
</Section>
