<script lang="ts">
    import Button from "./Button.svelte";
    import { siteProfile } from "$lib/data/siteProfile";

    type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

    interface Props {
        title?: string;
        intro?: string;
        primaryHref?: string;
        primaryLabel?: string;
        primaryVariant?: ButtonVariant;
        secondaryHref?: string;
        secondaryLabel?: string;
        secondaryVariant?: ButtonVariant;
        sessionLabel?: string;
        /** false em serviços sem reembolso pelo plano (supervisão, grupos, laudos) */
        refundable?: boolean;
        /** true em serviços feitos só no consultório (laudos) */
        onsiteOnly?: boolean;
        class?: string;
    }

    let {
        title = "O que você provavelmente quer saber antes",
        intro = "O que costumam me perguntar antes de marcar.",
        primaryHref,
        primaryLabel,
        primaryVariant = "primary",
        secondaryHref,
        secondaryLabel,
        secondaryVariant = "outline",
        sessionLabel = `Sessões de ${siteProfile.sessionMinutes.individual} minutos no atendimento individual`,
        refundable = true,
        onsiteOnly = false,
        class: className = "",
    }: Props = $props();

    const signals = $derived([
        {
            title: siteProfile.crp,
            description: "Registro ativo no Conselho Regional de Psicologia do Espírito Santo.",
        },
        {
            title: `${siteProfile.address.neighborhood}, ${siteProfile.address.city}`,
            description: "Consultório em frente à UFES, com acesso fácil para diferentes bairros de Vitória.",
        },
        {
            title: onsiteOnly ? "Só presencial" : "Presencial e online",
            description: onsiteOnly
                ? "No consultório em Jardim da Penha, Vitória."
                : "No consultório em Vitória ou por videochamada, de onde você estiver.",
        },
        {
            title: sessionLabel,
            description: `${siteProfile.hours.displayDays}, ${siteProfile.hours.displayTime}.`,
        },
        {
            title: "WhatsApp como primeiro contato",
            description: "Basta me escrever. Combinamos horário e formato por mensagem.",
        },
        {
            title: refundable ? "Nota fiscal para reembolso" : "Nota fiscal",
            description: refundable
                ? "Atendimento particular, com nota fiscal para você pedir reembolso ao plano, se ele oferecer."
                : "Serviço particular, com emissão de nota fiscal.",
        },
    ]);
</script>

<div class="antes duas {className}">
    <div class="section-header">
        <h2>{title}</h2>
        <p>{intro}</p>
    </div>

    <div>
        <div class="fatos-lista quadro">
            {#each signals as signal}
                <div>
                    <h3>{signal.title}</h3>
                    <p>{signal.description}</p>
                </div>
            {/each}
        </div>

        {#if primaryHref || secondaryHref}
            <div class="botoes">
                {#if primaryHref && primaryLabel}
                    <Button href={primaryHref} variant={primaryVariant}>{primaryLabel}</Button>
                {/if}
                {#if secondaryHref && secondaryLabel}
                    <Button href={secondaryHref} variant={secondaryVariant}>{secondaryLabel}</Button>
                {/if}
            </div>
        {/if}
    </div>
</div>
