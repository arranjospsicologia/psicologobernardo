// Mede no Google Analytics os cliques que indicam vontade de contato:
//  - clique_whatsapp: qualquer link para o WhatsApp
//  - clique_agenda: link para a Doctoralia ou primeiro uso do calendário em /agendar/
// A página de origem vai automaticamente em page_location. O texto da
// mensagem do WhatsApp nunca é enviado.

type GtagWindow = Window & {
    gtag?: (command: "event", name: string, params: Record<string, string>) => void;
};

function sendEvent(name: string, local: string) {
    (window as GtagWindow).gtag?.("event", name, {
        local,
        pagina: window.location.pathname,
        transport_type: "beacon",
    });
}

function getLocal(element: Element) {
    const marked = element.closest<HTMLElement>("[data-contato-local]");
    if (marked?.dataset.contatoLocal) return marked.dataset.contatoLocal;
    if (element.closest("header")) return "cabecalho";
    if (element.closest("footer")) return "rodape";
    return "conteudo";
}

function getEventName(href: string) {
    const { hostname } = new URL(href, window.location.href);
    if (hostname === "wa.me" || hostname.endsWith("whatsapp.com")) return "clique_whatsapp";
    if (hostname.endsWith("doctoralia.com.br")) return "clique_agenda";
    return null;
}

export function trackContactClicks() {
    let calendarTracked = false;

    function onClick(event: MouseEvent) {
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest<HTMLAnchorElement>("a[href]");
        if (!link) return;
        const name = getEventName(link.href);
        if (name) sendEvent(name, getLocal(link));
    }

    // O calendário fica em um iframe de outro domínio: não dá para ver o que
    // acontece dentro dele, só que a pessoa começou a usá-lo.
    function onBlur() {
        if (calendarTracked) return;
        const active = document.activeElement;
        if (active instanceof HTMLIFrameElement && active.closest(".widget-wrapper")) {
            calendarTracked = true;
            sendEvent("clique_agenda", "calendario");
        }
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("blur", onBlur);

    return () => {
        document.removeEventListener("click", onClick, true);
        window.removeEventListener("blur", onBlur);
    };
}
