<script lang="ts">
    import { buildWhatsAppUrl, whatsappMessages, getFullStreetAddress, siteProfile } from "$lib/data/siteProfile";
    import {
        experienceNavItems,
        primaryServiceItems,
    } from "$lib/data/siteNavigation";
</script>

<footer class="footer">
    <div class="container footer-quick-actions">
        <a href="/servicos/psicoterapia-individual/" class="footer-action-card">
            <strong>Quero atendimento individual</strong>
            <span>Veja como funciona o processo, o ritmo das sessões e o que pode ser trabalhado em terapia.</span>
        </a>
        <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/" class="footer-action-card">
            <strong>Quero ver localização e acesso</strong>
            <span>Confira fotos do consultório, endereço e a logística para encaixar o cuidado na sua rotina.</span>
        </a>
        <a
            href={buildWhatsAppUrl(whatsappMessages.default)}
            class="footer-action-card"
        >
            <strong>Quero iniciar pelo WhatsApp</strong>
            <span>Basta me escrever. Combinamos o horário e o formato por mensagem.</span>
        </a>
    </div>

    <div class="container footer-grid">
        <!-- Column 1: Logo & About -->
        <div class="footer-col">
            <a href="/" class="footer-logo">
                <img src="/images/site/marca-clara.svg" alt="" width="46" height="40" loading="lazy" />
                Bernardo Carielo
            </a>
            <p class="footer-about">
                Atendimento psicológico com base na Abordagem Centrada na Pessoa.
                Um espaço de acolhimento e autoconhecimento em Vitória e online.
            </p>
            <p class="footer-note">
                Atendimento preferencial por WhatsApp, com consultório em frente à UFES
                e horários de {siteProfile.hours.displayDays.toLowerCase()}, {siteProfile.hours.displayTime}.
            </p>
        </div>

        <!-- Column 2: Serviços -->
        <div class="footer-col">
            <h3 class="footer-title">Serviços</h3>
            <ul class="footer-list footer-list--links">
                <li class="footer-item"><a href="/servicos/">Visão geral dos serviços</a></li>
                {#each primaryServiceItems as item}
                    <li class="footer-item"><a href={item.href}>{item.name}</a></li>
                {/each}
            </ul>
        </div>

        <!-- Column 3: Como posso ajudar -->
        <div class="footer-col">
            <h3 class="footer-title">Como posso ajudar</h3>
            <ul class="footer-list footer-list--links">
                <li class="footer-item"><a href="/experiencia/">Ver todas as demandas</a></li>
                {#each experienceNavItems as item}
                    <li class="footer-item"><a href={item.href}>{item.name}</a></li>
                {/each}
            </ul>
        </div>

        <!-- Column 4: Localização e conteúdo -->
        <div class="footer-col">
            <h3 class="footer-title">Localização e conteúdo</h3>
            <ul class="footer-list footer-list--links">
                <li class="footer-item"><a href="/">Psicólogo em Vitória ES</a></li>
                <li class="footer-item"><a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Consultório em Jardim da Penha</a></li>
                <li class="footer-item"><a href="/artigos/">Artigos</a></li>
                <li class="footer-item"><a href="/contato/">Contato</a></li>
            </ul>
        </div>

        <!-- Column 5: Contato e CRP -->
        <div class="footer-col">
            <h3 class="footer-title">Contato e CRP</h3>
            <ul class="footer-list">
                <li class="footer-item">
                    <span>
                        {getFullStreetAddress()}<br />
                        <a
                            href="/psicologo-vitoria-es/psicologo-jardim-da-penha/"
                            class="address-link"
                            >{siteProfile.address.neighborhood}, {siteProfile.address.city} - {siteProfile.address.state}</a
                        ><br />
                        CEP {siteProfile.address.postalCode}
                    </span>
                </li>
                <li class="footer-item">
                    <a href={siteProfile.phoneHref}>{siteProfile.phoneDisplay}</a>
                </li>
                <li class="footer-item">
                    <a href={`mailto:${siteProfile.officialEmail}`}>{siteProfile.officialEmail}</a>
                </li>
            </ul>

            <p class="crp-text">
                <a
                    href="https://cadastro.cfp.org.br/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <strong>{siteProfile.crp}</strong>
                </a>
            </p>

            <div class="regulation-links">
                <a
                    href="https://crp16.org.br/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="reg-link"
                >
                    Conselho Regional de Psicologia - 16ª Região
                </a>
                <a
                    href="https://site.cfp.org.br/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="reg-link"
                >
                    Conselho Federal de Psicologia
                </a>
                <a
                    href="https://site.cfp.org.br/wp-content/uploads/2012/07/codigo_etica.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="reg-link"
                >
                    Código de Ética
                </a>
                <a
                    href="https://www.legisweb.com.br/legislacao/?id=462577"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="reg-link"
                >
                    Resolução 9/2024
                </a>
            </div>
        </div>
    </div>

    <div class="footer-bottom">
        <div class="container footer-bottom-content">
            <p>
                &copy; {new Date().getFullYear()} Bernardo Carielo. Todos os direitos
                reservados.
            </p>
            <div class="legal-links">
                <a href="/politica-editorial/">Política Editorial</a>
                <a href="/politica-privacidade/">Privacidade</a>
                <a href="/termos-uso/">Termos</a>
            </div>
        </div>
    </div>
</footer>

<style>
    .footer {
        background: var(--petroleo);
        color: #fff;
        font-size: 0.98rem;
        line-height: 1.55;
    }

    .footer a {
        text-decoration: none;
    }

    .footer a:hover {
        text-decoration: underline;
        text-underline-offset: 0.3em;
    }

    .footer-quick-actions {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 24px clamp(24px, 4vw, 64px);
    }

    .footer-action-card {
        display: block;
        padding-block: 1.6rem;
        border-top: 1px solid #ffffff52;
    }

    .footer .footer-action-card:hover {
        text-decoration: none;
    }

    .footer-action-card strong {
        display: block;
        font-size: 1.12rem;
        letter-spacing: -0.012em;
    }

    .footer-action-card:hover strong {
        text-decoration: underline;
        text-decoration-color: #5fe3cb;
        text-underline-offset: 0.3em;
    }

    .footer-action-card span {
        display: block;
        margin-top: 0.3rem;
    }

    .footer-grid {
        display: grid;
        grid-template-columns: 1.45fr 1fr 1fr 1fr 1.45fr;
        gap: 40px clamp(20px, 2.8vw, 44px);
        margin-top: 44px;
    }

    .footer-logo {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 1rem;
        font-size: 1.0625rem;
        font-weight: 600;
        letter-spacing: -0.015em;
    }

    .footer-note {
        margin-top: 0.8rem;
    }

    .footer-title {
        margin-bottom: 0.5rem;
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.4;
        letter-spacing: 0;
    }

    .footer-list a,
    .reg-link,
    .crp-text a {
        display: inline-block;
        padding-block: 5px;
    }

    .footer-item .address-link {
        padding-block: 0;
    }

    .crp-text {
        margin-top: 0.8rem;
    }

    .reg-link {
        display: table;
    }

    .footer-bottom {
        margin-top: 44px;
        padding-bottom: 32px;
        font-size: 0.92rem;
    }

    .footer-bottom-content {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 6px 28px;
    }

    .legal-links {
        display: flex;
        flex-wrap: wrap;
        gap: 0 22px;
    }

    .legal-links a {
        padding-block: 6px;
    }

    @media (max-width: 1100px) {
        .footer-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }
    }

    @media (max-width: 760px) {
        .footer-quick-actions,
        .footer-grid {
            grid-template-columns: minmax(0, 1fr);
        }

        .footer-quick-actions {
            gap: 0;
        }

        .footer-grid {
            gap: 28px;
            margin-top: 24px;
        }

        .footer-bottom {
            padding-bottom: 104px;
        }
    }
</style>
