<script lang="ts">
    import { MessageCircle, ArrowRight, ArrowUpRight } from "lucide-svelte";
    import { buildWhatsAppUrl, siteProfile } from "$lib";

    const whatsappUrl = buildWhatsAppUrl(
        "Olá! Vim pelo Instagram e gostaria de conversar.",
    );

    interface LinkItem {
        label: string;
        sublabel?: string;
        href: string;
        external: boolean;
    }

    interface LinkSection {
        title: string;
        /** Quando true, a seção exibe o botão herói do WhatsApp antes da lista. */
        heroCta?: boolean;
        items: LinkItem[];
    }

    const sections: LinkSection[] = [
        {
            title: "Atendimento",
            heroCta: true,
            items: [
                {
                    label: "Sobre o profissional",
                    sublabel: "Formação, trajetória e abordagem",
                    href: "/sobre/",
                    external: false,
                },
                {
                    label: "Perfil no Doctoralia",
                    sublabel: "Avaliações e agendamento online",
                    href: siteProfile.externalLinks.doctoralia,
                    external: true,
                },
                {
                    label: "Leia sobre",
                    sublabel: "Artigos e reflexões no blog",
                    href: "/artigos/",
                    external: false,
                },
            ],
        },
        {
            title: "Projetos da Arranjos Psicologia",
            items: [
                {
                    label: "Conhecer os projetos",
                    sublabel: "Grupos, cursos e iniciativas da clínica",
                    href: "https://arranjospsicologia.com.br/projetos",
                    external: true,
                },
                {
                    label: "Próximos eventos",
                    sublabel: "Agenda de encontros, rodas e palestras",
                    href: "https://arranjospsicologia.com.br/eventos",
                    external: true,
                },
            ],
        },
        {
            title: "Entre nos grupos",
            items: [
                {
                    label: "Desafios",
                    sublabel: "Para psicólogos da ACP",
                    href: "https://arranjospsicologia.com.br/desafios",
                    external: true,
                },
                {
                    label: "Aprofundamento",
                    sublabel: "Estudo de um conceito por mês",
                    href: "https://arranjospsicologia.com.br/aprofundamento",
                    external: true,
                },
                {
                    label: "Masculinidades",
                    sublabel: "Roda de conversa e reflexão para homens e mulheres",
                    href: "https://arranjospsicologia.com.br/masculinidades",
                    external: true,
                },
            ],
        },
        {
            title: "Mais",
            items: [
                {
                    label: "Conhecer a Arranjos Psicologia",
                    sublabel: "Clínica, grupos e eventos",
                    href: "https://arranjospsicologia.com.br",
                    external: true,
                },
            ],
        },
    ];
</script>

<svelte:head>
    <title>Links | Bernardo Carielo — Psicólogo</title>
    <meta
        name="description"
        content="Bernardo Carielo, psicólogo. Psicoterapia individual, de casais e famílias, presencial e online. Fale pelo WhatsApp e conheça os projetos."
    />
    <meta name="robots" content="noindex,follow" />
</svelte:head>

<div class="links-page">
    <main class="links-shell">
        <header class="profile">
            <img
                class="profile-logo"
                src="/images/logo.svg"
                width="96"
                height="96"
                alt="Logotipo de Bernardo Carielo, psicólogo"
            />
            <h1 class="profile-name">Bernardo Carielo — Psicólogo</h1>
            <p class="profile-tagline">O melhor jeito de viver é autêntico.</p>
        </header>

        {#each sections as section (section.title)}
            <section class="link-section" aria-labelledby={`sec-${section.title}`}>
                <h2 class="section-title" id={`sec-${section.title}`}>
                    {section.title}
                </h2>

                {#if section.heroCta}
                    <!-- CTA principal (WhatsApp) -->
                    <a
                        class="hero-cta"
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span class="hero-cta-icon" aria-hidden="true">
                            <MessageCircle size={26} strokeWidth={2.2} />
                        </span>
                        <span class="hero-cta-text">
                            <span class="hero-cta-title">Vamos conversar?</span>
                            <span class="hero-cta-sub">Atendimento pelo WhatsApp</span>
                        </span>
                        <span class="sr-only">(abre o WhatsApp em nova aba)</span>
                    </a>
                {/if}

                <ul class="link-list">
                    {#each section.items as item (item.href)}
                        <li>
                            <a
                                class="link-card"
                                href={item.href}
                                target={item.external ? "_blank" : undefined}
                                rel={item.external
                                    ? "noopener noreferrer"
                                    : undefined}
                            >
                                <span class="link-text">
                                    <span class="link-label">{item.label}</span>
                                    {#if item.sublabel}
                                        <span class="link-sub">{item.sublabel}</span>
                                    {/if}
                                </span>
                                <span class="link-icon" aria-hidden="true">
                                    {#if item.external}
                                        <ArrowUpRight size={20} strokeWidth={2} />
                                    {:else}
                                        <ArrowRight size={20} strokeWidth={2} />
                                    {/if}
                                </span>
                                {#if item.external}
                                    <span class="sr-only">(abre em nova aba)</span>
                                {/if}
                            </a>
                        </li>
                    {/each}
                </ul>
            </section>
        {/each}

        <footer class="links-footer">
            <a class="footer-site" href="/">Conhecer o site Psicólogo Bernardo</a>
        </footer>
    </main>
</div>

<style>
    .links-page {
        min-height: 100vh;
        min-height: 100dvh;
        background: linear-gradient(
            170deg,
            var(--secondary-light) 0%,
            var(--secondary-color) 55%,
            #f3e3dc 100%
        );
        padding: 2.5rem 1.25rem 3rem;
        display: flex;
        justify-content: center;
    }

    .links-shell {
        width: 100%;
        max-width: 30rem;
        display: flex;
        flex-direction: column;
        gap: 1.75rem;
    }

    /* ---- Perfil ---- */
    .profile {
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.4rem;
    }

    .profile-logo {
        width: 96px;
        height: 96px;
        border-radius: 50%;
        background: var(--white);
        box-shadow: var(--shadow-md);
        padding: 0.35rem;
        object-fit: contain;
    }

    .profile-name {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--black);
        margin: 0.25rem 0 0;
        letter-spacing: -0.01em;
    }

    .profile-tagline {
        font-size: 0.95rem;
        color: var(--text-light);
        margin: 0;
        font-style: italic;
    }

    /* ---- CTA principal (WhatsApp) ---- */
    .hero-cta {
        display: flex;
        align-items: center;
        gap: 1rem;
        min-height: 4.25rem;
        padding: 0.9rem 1.25rem;
        border-radius: var(--radius-md);
        background: linear-gradient(
            135deg,
            var(--primary-color) 0%,
            var(--primary-dark) 100%
        );
        color: var(--white);
        text-decoration: none;
        box-shadow: 0 6px 20px rgba(8, 186, 156, 0.35);
        transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
    }

    .hero-cta:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 28px rgba(8, 186, 156, 0.45);
        color: var(--white);
    }

    .hero-cta-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 3rem;
        height: 3rem;
        flex-shrink: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.18);
    }

    .hero-cta-text {
        display: flex;
        flex-direction: column;
        line-height: 1.25;
    }

    .hero-cta-title {
        font-size: 1.15rem;
        font-weight: 600;
    }

    .hero-cta-sub {
        font-size: 0.9rem;
        opacity: 0.92;
    }

    /* ---- Seções ---- */
    .link-section {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
    }

    .section-title {
        font-size: 0.78rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--text-lighter);
        margin: 0 0 0.1rem 0.25rem;
    }

    .link-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
    }

    /* ---- Cartões ---- */
    .link-card {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-height: 3.5rem;
        padding: 0.85rem 1.1rem;
        background: var(--white);
        border-radius: var(--radius-sm);
        border-left: 4px solid var(--primary-color);
        box-shadow: var(--shadow-sm);
        color: var(--text-color);
        text-decoration: none;
        transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
    }

    .link-card:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
        color: var(--text-color);
    }

    .link-text {
        display: flex;
        flex-direction: column;
        gap: 0.1rem;
        flex: 1;
        min-width: 0;
    }

    .link-label {
        font-size: 1rem;
        font-weight: 600;
        color: var(--black);
        line-height: 1.3;
    }

    .link-sub {
        font-size: 0.85rem;
        color: var(--text-light);
        line-height: 1.35;
    }

    .link-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        color: var(--primary-color);
        transition: transform 0.2s ease;
    }

    .link-card:hover .link-icon {
        transform: translateX(2px);
    }

    /* ---- Rodapé ---- */
    .links-footer {
        margin-top: 0.75rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.6rem;
        text-align: center;
    }

    .footer-site {
        font-size: 0.9rem;
        font-weight: 500;
        color: var(--text-light);
        text-decoration: none;
    }

    .footer-site:hover {
        color: var(--primary-dark);
    }

    /* ---- Acessibilidade ---- */
    .hero-cta:focus-visible,
    .link-card:focus-visible,
    .footer-site:focus-visible {
        outline: 2px solid var(--primary-dark);
        outline-offset: 3px;
    }

    @media (prefers-reduced-motion: reduce) {
        .hero-cta,
        .link-card,
        .link-icon {
            transition: none;
        }

        .hero-cta:hover,
        .link-card:hover {
            transform: none;
        }

        .link-card:hover .link-icon {
            transform: none;
        }
    }
</style>
