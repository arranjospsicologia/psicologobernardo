<script lang="ts">
    import { onMount } from "svelte";
    import { buildWhatsAppUrl, siteProfile, whatsappMessages } from "$lib/data/siteProfile";

    // O calendário vem inteiro dos servidores da Doctoralia e costuma demorar.
    // Por isso ele começa a carregar assim que a página abre, e o aviso com o
    // WhatsApp só sai quando o calendário de fato aparece.
    const DOCTOR = "bernardo-carielo-macedo-de-oliveira-pinto";
    const SCRIPT_ID = "zl-widget-s";
    const SLOW_AFTER_MS = 10_000;

    let host: HTMLDivElement;
    let status = $state<"loading" | "slow" | "ready">("loading");

    onMount(() => {
        // O script da Doctoralia troca este link por um iframe. O link é criado
        // aqui, fora do controle do Svelte, para a troca não quebrar a página.
        const link = document.createElement("a");
        link.className = "zl-url";
        link.href = siteProfile.externalLinks.doctoralia;
        link.rel = "nofollow";
        link.dataset.zlwDoctor = DOCTOR;
        link.dataset.zlwType = "big_with_calendar";
        link.dataset.zlwOpinion = "false";
        link.dataset.zlwHideBranding = "true";
        link.hidden = true;
        host.append(link);

        const observer = new MutationObserver(() => {
            const frame = host.querySelector("iframe");
            if (!frame) return;
            observer.disconnect();
            frame.addEventListener("load", () => (status = "ready"), { once: true });
        });
        observer.observe(host, { childList: true, subtree: true });

        // O script só procura o link quando é executado: em uma nova visita à
        // página, sem recarregar o site, ele precisa rodar de novo.
        document.getElementById(SCRIPT_ID)?.remove();
        const script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = "https://platform.docplanner.com/js/widget.js";
        script.async = true;
        script.onerror = () => (status = "slow");
        document.body.append(script);

        const timer = setTimeout(() => {
            if (status === "loading") status = "slow";
        }, SLOW_AFTER_MS);

        return () => {
            clearTimeout(timer);
            observer.disconnect();
            host.replaceChildren();
        };
    });
</script>

<svelte:head>
    <link rel="preconnect" href="https://platform.docplanner.com" />
    <link rel="preconnect" href="https://www.doctoralia.com.br" />
</svelte:head>

{#if status !== "ready"}
    <div class="widget-status" role="status">
        {#if status === "loading"}
            <div class="loading-spinner" aria-hidden="true"></div>
            <p>
                Carregando a agenda da Doctoralia. Pode levar alguns segundos. Se preferir, combine
                o horário <a href={buildWhatsAppUrl(whatsappMessages.default)}>pelo WhatsApp</a>.
            </p>
        {:else}
            <p>
                A agenda está demorando para abrir. Você pode combinar o horário
                <a href={buildWhatsAppUrl(whatsappMessages.default)}>pelo WhatsApp</a> ou
                <a href={siteProfile.externalLinks.doctoralia} target="_blank" rel="noopener nofollow"
                    >abrir a agenda na Doctoralia</a
                >.
            </p>
        {/if}
    </div>
{/if}
<div class="widget-wrapper" class:widget-wrapper--ready={status === "ready"} bind:this={host}></div>

<style>
    .widget-status {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
        max-width: 520px;
        margin: 0 auto;
        padding: 2rem 1rem;
        text-align: center;
        color: var(--text-light);
    }

    .widget-status a {
        color: var(--primary-dark);
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .widget-wrapper {
        min-height: 0;
    }

    .widget-wrapper--ready {
        min-height: 400px;
    }
</style>
