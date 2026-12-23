<script lang="ts">
    import { ArrowRight, ArrowUpRight } from "lucide-svelte";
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
                    sublabel: "Perfil e agendamento online",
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
                src="/images/site/marca.svg"
                width="58"
                height="50"
                alt="Logotipo de Bernardo Carielo, psicólogo"
            />
            <h1 class="profile-name"><b>Bernardo Carielo</b> — Psicólogo</h1>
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
        min-height: 100dvh;
        padding: 2.5rem 20px 3rem;
        background: var(--creme);
    }

    .links-shell {
        display: grid;
        gap: 2.2rem;
        max-width: 30rem;
        margin-inline: auto;
    }

    .profile-logo {
        width: 58px;
        height: 50px;
    }

    .profile-name {
        margin-top: 1rem;
        font-size: 1.9rem;
        line-height: 1.12;
    }

    .profile-tagline {
        margin-top: 0.5rem;
        color: var(--tinta-foto);
    }

    .section-title {
        margin-bottom: 0.7rem;
        font-size: 1.0625rem;
        font-weight: 600;
        letter-spacing: -0.012em;
    }

    .hero-cta {
        display: block;
        margin-bottom: 0.9rem;
        padding: 1.05rem 1.3rem;
        border-radius: 12px;
        background: var(--petroleo);
        color: #fff;
        line-height: 1.35;
        text-decoration: none;
        transition: background 0.2s;
    }

    .hero-cta:hover {
        background: var(--petroleo-2);
    }

    .hero-cta-title,
    .hero-cta-sub,
    .link-label,
    .link-sub {
        display: block;
    }

    .hero-cta-title {
        font-size: 1.2rem;
        font-weight: 600;
    }

    .link-list li {
        border-top: 1px solid var(--fio);
    }

    .link-list li:last-child {
        border-bottom: 1px solid var(--fio);
    }

    .link-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        min-height: 64px;
        padding-block: 0.8rem;
        line-height: 1.4;
        text-decoration: none;
    }

    .link-label {
        font-size: 1.1rem;
        transition: font-weight 0.3s var(--curva);
    }

    .link-card:hover .link-label {
        font-weight: 600;
    }

    .link-sub {
        font-size: 0.95rem;
        color: var(--tinta-foto);
    }

    .footer-site {
        display: inline-block;
        padding-block: 0.6rem;
        text-underline-offset: 0.3em;
    }
</style>
