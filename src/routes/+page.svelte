<script lang="ts">
	import { onMount } from "svelte";
	import { organizationFullNode, personFullNode } from "$lib/seo/entities";
	import {
		At,
		Button,
		Faq,
		Foto,
		Section,
		SEO,
		buildWhatsAppUrl,
		whatsappMessages,
		getFullStreetAddress,
		schemaIds,
		siteProfile,
		primaryServiceItems,
		themeItems,
	} from "$lib";
	import BuscaArtigos from "$lib/components/BuscaArtigos.svelte";
	import Seta from "$lib/components/Seta.svelte";

	const whatsapp = buildWhatsAppUrl(whatsappMessages.default);

	// FAQ da home — mantém dúvidas recorrentes também no schema FAQPage
	const faqEntries = [
		{
			question: "Como funciona a primeira sessão?",
			answer: "A primeira sessão já é um encontro de terapia. Você conta o que quiser contar, no seu tempo, e no fim vemos juntos se faz sentido continuar.",
		},
		{
			question: "Como funciona a terapia pela Abordagem Centrada na Pessoa?",
			answer: "A terapia acontece em um espaço de escuta empática e genuína, onde você pode falar sobre o que sente sem julgamentos. O foco é ajudar você a se compreender e tomar decisões mais alinhadas a quem é.",
		},
		{
			question: "Atende presencial e online?",
			answer: "Sim. O atendimento presencial acontece em Vitória/ES, no bairro Jardim da Penha. Também realizo atendimentos online para todo o Brasil e para brasileiros que vivem no exterior.",
		},
		{
			question: "Aceita convênio?",
			answer: "Não trabalho com convênios. Os atendimentos são particulares, o que garante maior flexibilidade de horários e um cuidado personalizado. Emito Nota Fiscal em conformidade com a política de reembolso dos principais planos de saúde.",
		},
		{
			question: "Como agendar uma consulta?",
			answer: "Basta me escrever pelo WhatsApp. Combinamos o horário e o formato, e conversamos com calma na primeira sessão. Se preferir, você também pode escolher um horário na agenda do site.",
		},
	];

	let mapVisible = $state(false);

	// O tema em destaque acompanha o mouse; no toque, a rolagem.
	let theme = $state(0);
	let themeList: HTMLElement;

	onMount(() => {
		if (matchMedia("(hover: hover)").matches) return;
		const rows = [...themeList.children];
		const watcher = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) theme = rows.indexOf(entry.target);
				}
			},
			{ rootMargin: "-42% 0px -50% 0px" },
		);
		rows.forEach((row) => watcher.observe(row));
		return () => watcher.disconnect();
	});

	const articles = [
		{
			href: "/psicoterapia/terapia-presencial-ou-online-como-escolher/",
			title: "Terapia presencial ou online: como escolher?",
			description:
				"Critérios práticos para decidir qual modalidade funciona melhor para a sua rotina.",
		},
		{
			href: "/psicoterapia/como-funciona-terapia-primeira-sessao/",
			title: "Como funciona a primeira sessão de terapia?",
			description:
				"O que esperar, o que você pode trazer e por que não precisa ter tudo pronto.",
		},
	];

	// Schema — using siteProfile (no hardcoded strings)
	const homeSchema = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebSite",
				"@id": schemaIds.website,
				url: `${siteProfile.siteUrl}/`,
				name: siteProfile.siteName,
				description: siteProfile.description,
				inLanguage: "pt-BR",
				publisher: {
					"@id": schemaIds.organization,
				},
			},
			{
				"@type": "WebPage",
				"@id": `${siteProfile.siteUrl}/#webpage`,
				url: `${siteProfile.siteUrl}/`,
				name: siteProfile.clinicalBrandName,
				description: siteProfile.description,
				inLanguage: "pt-BR",
				isPartOf: {
					"@id": schemaIds.website,
				},
				about: {
					"@id": schemaIds.organization,
				},
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: siteProfile.ogImageUrl,
				},
			},
			personFullNode(),
			organizationFullNode(),
			{
				"@type": "FAQPage",
				"@id": `${siteProfile.siteUrl}/#faq`,
				mainEntity: faqEntries.map((item) => ({
					"@type": "Question",
					name: item.question,
					acceptedAnswer: {
						"@type": "Answer",
						text: item.answer,
					},
				})),
			},
		],
	};
</script>

<SEO
	title="Psicólogo em Vitória (ES), Jardim da Penha | Bernardo Carielo"
	description="Psicólogo em Jardim da Penha, Vitória (ES), em frente à UFES. Atendimento presencial e online pela Abordagem Centrada na Pessoa. Agende pelo WhatsApp."
	canonical="https://psicologobernardo.com.br/"
	image={siteProfile.ogImageUrl}
	imageAlt="Bernardo Carielo, psicólogo em Vitória ES"
	jsonLd={homeSchema}
/>

<!-- Abertura -->
<section class="hero">
	<Foto
		nome="hero"
		larguras={[1600, 2560, 3400]}
		sizes="max(100vw, 1240px)"
		menor={{ nome: "abertura-cel", larguras: [780, 1170, 1560], ate: 980 }}
		alt="Bernardo Carielo, psicólogo em Vitória ES, sentado no consultório"
		width={2560}
		height={1252}
		prioridade
	/>
	<div class="container">
		<div class="hero__texto">
			<h1>
				<b>Psicólogo em Vitória ES</b>
				<span>Atendimento <span class="sub">presencial e online</span></span>
			</h1>
			<p>
				Psicoterapia para adultos em
				<a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Jardim da Penha</a>, em
				frente à UFES, e online. Um espaço para conversar sobre relacionamentos, ansiedade e
				decisões que trazem incerteza e medo.
			</p>
			<Button href={whatsapp}>Falar pelo WhatsApp</Button>
			<p class="hero__horario">Atendo de segunda a sexta, das 13h30 às 21h.</p>
		</div>
	</div>
</section>

<!-- Informações práticas logo abaixo do topo -->
<div class="fatos">
	<div class="container">
		<ul class="quadro">
			<li><b>Bernardo Carielo</b> <span>CRP-16/5527</span></li>
			<li>
				<b>{siteProfile.address.streetAddress.replace(", ", ",\u00a0")}</b>
				<span>{siteProfile.address.neighborhood}</span>
			</li>
			<li><b>Sessões</b> <span>de {siteProfile.sessionMinutes.individual} minutos</span></li>
			<li><b>Nota fiscal</b> <span>para reembolso</span></li>
		</ul>
	</div>
</div>

<!-- Temas -->
<Section class="temas" id="como-posso-ajudar">
	<div class="duas">
		<div class="section-header">
			<h2>O que costuma trazer <b>as pessoas até aqui</b></h2>
			<p>Você não precisa de um diagnóstico nem saber dar um nome ao que sente. Veja se algum destes temas se aproxima do que você vive.</p>
			<a href="/experiencia/" class="lk">Ver todos os temas</a>
		</div>
		<ul class="linhas" bind:this={themeList}>
			{#each themeItems as item, i}
				<li class:atento={theme === i} onpointerenter={(e) => e.pointerType === "mouse" && (theme = i)}>
					<a href={item.href} class="linhas__link">
						<h3><At texto={item.name} /></h3>
						<p>{item.description}</p>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</Section>

<!-- Serviços: a parede da sala continua e vira a página -->
<section class="servicos" id="servicos">
	<Foto
		nome="visao-w"
		larguras={[1600, 2560, 3400]}
		sizes="max(100vw, 1500px)"
		menor={{ nome: "visao", larguras: [780, 1200, 2000], ate: 1000 }}
		alt="A poltrona do psicólogo, vista de onde o cliente se senta"
		width={2560}
		height={1149}
	/>
	<div class="container">
		<div class="servicos__texto marco">
			<h2>Como posso <b>atender você</b></h2>
			<p>Meu trabalho principal é a psicoterapia individual. Também atendo casais e faço atendimento online.</p>
			<ul class="quadro">
				{#each primaryServiceItems as item}
					<li>
						<a href={item.href}>
							<div>
								<h3>{item.name}</h3>
								<p>{item.description}</p>
							</div>
							<Seta />
						</a>
					</li>
				{/each}
			</ul>
			<div class="lks">
				<a href="/servicos/psicologo-para-homens/" class="lk">Psicoterapia para homens</a>
				<a href="/servicos/" class="lk">Ver todos os serviços</a>
			</div>
		</div>
	</div>
</section>

<!-- Consultório -->
<section class="consultorio" id="consultorio">
	<div class="container marco">
		<h2>Um espaço reservado <b>para a sua escuta</b></h2>
		<div>
			<p>
				A sala é silenciosa e reservada, com luz suave e poltronas confortáveis. Fica em frente à UFES, no Ed. Madison Office Tower.
			</p>
			<p>Atendo de segunda a sexta, das 13h30 às 21h.</p>
			<a class="lk" href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">
				Conhecer o consultório em Jardim da Penha
			</a>
		</div>
	</div>
	<Foto
		nome="sofa"
		larguras={[960, 1600, 2560]}
		sizes="(max-width: 760px) 150vw, 100vw"
		alt="Sala de atendimento do consultório de psicologia em Jardim da Penha, Vitória ES, com sofá, almofadas e luz da janela"
		width={2560}
		height={1460}
	/>
</section>

<!-- Sobre Bernardo -->
<Section variant="beige" class="sobre" id="sobre-bernardo">
	<p class="frase">
		Acredito que cada pessoa pode encontrar <b class="sub">caminhos próprios</b> quando é escutada
		com <b>presença e consideração genuínas.</b>
	</p>
	<div class="sobre__grade">
		<div>
			<h2>Bernardo Carielo</h2>
			<p>{siteProfile.crp}</p>
		</div>
		<div>
			<div class="sobre__texto">
				<p>
					Sou psicólogo clínico (<strong>{siteProfile.crp}</strong>), formado pela UFES e com formação na <strong>Abordagem Centrada na Pessoa</strong> pelo EncontroACP (SP). Minha jornada começou na Física, como professor. Depois, quis me aprofundar nas questões que nos tornam pessoas.
				</p>
				<p>Minha abordagem é direta, sem jargões e sem roteiros prontos.</p>
				<p>
					Também coordeno rodas de conversa e supervisões, buscando tornar o conhecimento sobre psicoterapia efetiva mais acessível. Atendo presencialmente em <strong>Jardim da Penha, Vitória</strong>, e também realizo atendimentos online.
				</p>
			</div>
			<div class="lks">
				<a class="lk" href="/sobre/">Conhecer minha trajetória completa</a>
				<a class="lk" href="/servicos/psicoterapia-individual/">Como funciona a psicoterapia individual</a>
			</div>
			<p class="sobre__contato">
				<a class="lk" href={whatsapp}>Falar pelo WhatsApp</a>
				Respondo no mesmo dia útil
			</p>
		</div>
	</div>
</Section>

<!-- Artigos -->
<Section class="artigos" id="artigos">
	<div class="artigos__grade">
		<div>
			<div class="section-header">
				<h2>Artigos que <b>podem ajudar</b></h2>
				<p>Textos curtos sobre temas que costumam aparecer antes e durante o processo terapêutico.</p>
			</div>
			<BuscaArtigos max={4}>
				<div class="artigos-lista">
					{#each articles as article}
						<article class="linha-artigo">
							<a href={article.href}>
								<div>
									<h3>{article.title}</h3>
									<p>{article.description}</p>
								</div>
							</a>
						</article>
					{/each}
				</div>
			</BuscaArtigos>
			<div class="lks"><a href="/artigos/" class="lk">Ver todos os artigos</a></div>
		</div>
		<a href="/acp/relacao-principal-ferramenta-terapia/" class="destaque">
			<Foto
				nome="relacao"
				larguras={[780, 1000, 1600]}
				sizes="(max-width: 1000px) 92vw, 48vw"
				alt="Dois pufes vazios e, na parede iluminada, a sombra de duas pessoas sentadas, uma de frente para a outra"
				width={1600}
				height={1610}
			/>
			<h3>Por que a relação é a principal ferramenta da terapia?</h3>
			<p>Como a qualidade do vínculo terapêutico impacta diretamente o processo de mudança.</p>
		</a>
	</div>
</Section>

<!-- Onde encontrar -->
<Section variant="beige" id="onde-encontrar">
	<div class="duas">
		<h2>Onde <b>me encontrar</b></h2>
		<dl class="onde quadro">
			<div>
				<dt>Endereço</dt>
				<dd>
					{getFullStreetAddress()}<br />
					{siteProfile.address.neighborhood}, {siteProfile.address.city} - {siteProfile.address.state}<br />
					CEP {siteProfile.address.postalCode}
				</dd>
			</div>
			<div>
				<dt>Horário</dt>
				<dd>{siteProfile.hours.displayDays}<br />{siteProfile.hours.displayTime}</dd>
			</div>
			<div>
				<dt>Contato</dt>
				<dd>
					<a class="lk" href={whatsapp}>Falar pelo WhatsApp</a><br />
					<a class="lk" href={siteProfile.externalLinks.googleMapsPlace} target="_blank" rel="noopener"
						>Ver perfil no Google</a
					>
				</dd>
			</div>
		</dl>
	</div>
	<!-- O mapa do Google só é baixado quando a pessoa pede -->
	{#if mapVisible}
		<div class="mapa">
			<iframe
				src={siteProfile.externalLinks.googleMapsEmbed}
				allowfullscreen
				referrerpolicy="no-referrer-when-downgrade"
				title="Localização do consultório de Bernardo Carielo em Jardim da Penha, Vitória ES"
			></iframe>
		</div>
	{:else}
		<button
			type="button"
			class="lk carregar-mapa"
			onclick={() => (mapVisible = true)}
			aria-label="Carregar mapa interativo do consultório">Carregar mapa</button
		>
	{/if}
</Section>

<!-- Dúvidas -->
<Section id="faq">
	<div class="duas">
		<h2>Dúvidas comuns <b>antes de começar</b></h2>
		<Faq items={faqEntries} />
	</div>
</Section>

<!-- Convite final -->
<Section variant="gradient" id="cta">
	<div class="cta-content">
		<h2 class="curto">Basta <b class="sub">me escrever</b></h2>
		<p>Combinamos o horário e conversamos com calma no nosso encontro.</p>
		<Button href={whatsapp} variant="secondary">Falar pelo WhatsApp</Button>
		<p>Atendo de segunda a sexta, das 13h30 às 21h.</p>
	</div>
</Section>

<style>
	.hero {
		position: relative;
		background: var(--creme);
		overflow: hidden;
	}

	.hero > :global(picture) {
		position: absolute;
		inset: 0;
	}

	.hero > :global(picture img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 100% 22%;
	}

	/* A parede da foto acompanha o creme do cabeçalho */
	@media (min-width: 981px) {
		.hero > :global(picture)::after {
			content: "";
			position: absolute;
			inset: 0;
			background: linear-gradient(90deg, #f5eeec 40%, #fff 72%);
			mix-blend-mode: multiply;
		}
	}

	.hero .container {
		position: relative;
		display: flex;
		align-items: center;
		min-height: clamp(600px, 48.6vw, 800px);
		padding-block: 48px;
	}

	.hero__texto {
		max-width: min(47vw, 660px);
	}

	.hero h1 {
		font-size: clamp(2.5rem, 4.35vw, 4.4rem);
		line-height: 1.04;
	}

	.hero h1 b,
	.hero h1 > span {
		display: block;
	}

	.hero h1 b {
		margin-bottom: 0.1em;
	}

	.hero p {
		max-width: 32em;
		margin: 1.7rem 0 2rem;
		font-size: 1.12rem;
	}

	.hero p a {
		text-decoration-thickness: 1px;
		text-underline-offset: 0.25em;
		text-decoration-color: #10353d66;
	}

	.hero .hero__horario {
		margin: 1.1rem 0 0;
		font-size: 1rem;
		color: var(--tinta-foto);
	}

	.fatos {
		background: var(--claro);
	}

	/* Um painel só, apoiado na borda da abertura */
	.fatos ul {
		position: relative;
		display: grid;
		grid-template-columns: repeat(4, auto);
		margin-top: -46px;
		padding-block: 24px;
	}

	.fatos li {
		padding-inline: clamp(18px, 2vw, 32px);
		line-height: 1.4;
	}

	.fatos li + li {
		border-left: 1px solid var(--fio);
	}

	.fatos b,
	.fatos span {
		display: block;
	}

	.fatos b {
		font-weight: 600;
		letter-spacing: -0.012em;
	}

	.fatos span {
		font-size: 0.97rem;
		color: var(--tinta-2);
	}

	.section-header .lk {
		margin-top: 1rem;
	}

	/* O tema em destaque fica com o peso maior até outro receber atenção */
	.linhas p {
		transition: color 0.35s;
	}

	.atento :global(.at) {
		font-weight: 600;
		text-decoration-color: var(--turquesa);
	}

	.atento p {
		color: var(--tinta);
	}

	.servicos {
		position: relative;
		background: var(--agua);
		overflow: hidden;
	}

	.servicos > :global(picture) {
		position: absolute;
		inset: 0;
	}

	.servicos > :global(picture img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 100% 60%;
	}

	.servicos .container {
		position: relative;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		min-height: clamp(660px, 46vw, 860px);
		padding-block: 46px;
	}

	.servicos__texto {
		width: min(37%, 540px);
	}

	/* Em telas largas a foto cresce: o texto acompanha a parede, sem cobrir o móvel */
	@media (min-width: 1500px) {
		.servicos .container {
			justify-content: flex-start;
			max-width: none;
			padding-left: 64vw;
		}

		.servicos__texto {
			width: min(30vw, 540px);
		}
	}

	.servicos p {
		color: var(--tinta-foto);
	}

	.servicos h2 + p {
		margin-top: 0.9rem;
	}

	.servicos ul {
		margin-top: 1.4rem;
	}

	.servicos li + li {
		border-top: 1px solid var(--fio);
	}

	.servicos li a {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 18px;
		align-items: center;
		margin-inline: 24px;
		padding-block: 19px;
		text-decoration: none;
	}

	.servicos li h3 {
		font-size: 1.28rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.3;
	}

	.servicos li p {
		margin-top: 0.2rem;
		font-size: 1rem;
		line-height: 1.5;
		color: var(--tinta-2);
	}

	.servicos li :global(svg) {
		rotate: -90deg;
		transition: translate 0.25s;
	}

	.servicos li a:hover h3 {
		text-decoration: underline;
		text-decoration-color: var(--turquesa);
		text-decoration-thickness: 2px;
		text-underline-offset: 0.24em;
	}

	.servicos li a:hover :global(svg) {
		translate: 4px 0;
	}

	.consultorio .container {
		display: grid;
		grid-template-columns: 5fr 6fr;
		gap: var(--marco-recuo) clamp(28px, 6vw, 96px);
		align-items: start;
		padding-block: clamp(64px, 7vw, 108px) clamp(44px, 5vw, 76px);
	}

	.consultorio .container::before {
		grid-column: 1 / -1;
		margin-bottom: 0;
	}

	.consultorio p {
		max-width: 36em;
	}

	.consultorio p + p,
	.consultorio .lk {
		margin-top: 0.8rem;
	}

	.consultorio > :global(picture img) {
		width: 100%;
		height: clamp(360px, 47vw, 860px);
		object-fit: cover;
		object-position: 50% 58%;
	}

	.frase {
		max-width: 22em;
		font-size: clamp(1.8rem, 3.55vw, 3.3rem);
		font-weight: 300;
		letter-spacing: -0.034em;
		line-height: 1.14;
		text-wrap: pretty;
	}

	.sobre__grade {
		display: grid;
		grid-template-columns: 3.2fr 8.8fr;
		gap: clamp(28px, 5vw, 80px);
		margin-top: clamp(40px, 5vw, 76px);
	}

	.sobre__grade h2 {
		font-size: 1.5rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.3;
	}

	.sobre__grade h2 + p,
	.sobre__contato {
		color: var(--tinta-2);
	}

	.sobre__texto {
		columns: 2;
		column-gap: clamp(28px, 4vw, 64px);
	}

	.sobre__texto p {
		break-inside: avoid;
		padding-bottom: 1rem;
	}

	.sobre__contato {
		margin-top: 0.4rem;
	}

	.sobre__contato .lk {
		margin-right: 14px;
		color: var(--tinta);
	}

	.artigos__grade {
		display: grid;
		grid-template-columns: minmax(0, 6.4fr) minmax(0, 5.6fr);
		gap: clamp(32px, 5.4vw, 88px);
		align-items: start;
	}

	.artigos__grade .section-header {
		margin-bottom: 1.9rem;
	}

	.artigos__grade .linha-artigo a {
		grid-template-columns: 1fr;
		padding-block: 20px;
	}

	.artigos__grade .linha-artigo h3 {
		font-size: 1.28rem;
	}

	.destaque {
		order: -1;
		text-decoration: none;
	}

	.destaque :global(img) {
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
		border-radius: 16px;
	}

	.destaque h3 {
		margin-top: 1.4rem;
		font-size: clamp(1.5rem, 2.2vw, 2.05rem);
		letter-spacing: -0.028em;
		line-height: 1.18;
		text-wrap: balance;
	}

	.destaque p {
		max-width: 36em;
		margin-top: 0.6rem;
		color: var(--tinta-2);
	}

	.onde {
		display: grid;
		grid-template-columns: 1.5fr 1fr 1.15fr;
		padding-block: 26px;
	}

	.onde > div {
		padding-inline: clamp(20px, 2vw, 30px);
	}

	.onde > div + div {
		border-left: 1px solid var(--fio);
	}

	.onde dt {
		margin-bottom: 0.35rem;
		font-weight: 600;
	}

	.onde dd {
		color: #3f5a62;
	}

	.onde dd .lk:first-child {
		padding-top: 0;
	}

	.carregar-mapa {
		margin-top: 1.2rem;
	}

	.mapa {
		margin-top: 2.4rem;
	}

	@media (max-width: 1239px) and (min-width: 981px) {
		.hero > :global(picture) {
			right: -9vw;
		}
	}

	@media (max-width: 1000px) {
		.consultorio .container,
		.sobre__grade,
		.artigos__grade {
			grid-template-columns: minmax(0, 1fr);
		}

		.destaque {
			order: 0;
		}

		.consultorio .container {
			gap: 20px;
		}

		.servicos > :global(picture) {
			position: static;
		}

		.servicos > :global(picture img) {
			height: auto;
			aspect-ratio: 4 / 3;
			object-position: 50% 50%;
		}

		.servicos .container {
			display: block;
			min-height: 0;
			padding-block: 44px 64px;
		}

		.servicos__texto {
			width: auto;
			max-width: 600px;
		}
	}

	@media (max-width: 980px) {
		.hero > :global(picture) {
			position: static;
		}

		.hero > :global(picture img) {
			height: auto;
			aspect-ratio: 4 / 3;
			object-position: 50% 40%;
		}

		.hero .container {
			display: block;
			min-height: 0;
			padding-block: 40px 88px;
		}

		.hero__texto {
			max-width: 600px;
		}
	}

	@media (max-width: 760px) {
		.hero > :global(picture img) {
			aspect-ratio: 1170 / 1070;
			object-position: 50% 52%;
		}

		.hero .container {
			padding-block: 26px 84px;
		}

		.hero h1 {
			font-size: clamp(2.05rem, 9.3vw, 2.9rem);
		}

		.hero p {
			margin: 1.1rem 0 1.4rem;
			font-size: 1.05rem;
		}

		.hero :global(.btn) {
			width: 100%;
		}

		.hero .hero__horario {
			text-align: center;
		}

		.fatos ul {
			grid-template-columns: auto 1fr;
			margin-top: -52px;
			padding: 4px 16px;
		}

		.fatos li {
			padding: 16px 14px 16px 0;
		}

		.fatos li:nth-child(even) {
			padding-inline: 14px 0;
		}

		.fatos li + li:nth-child(odd) {
			border-left: 0;
		}

		.fatos li:nth-child(n + 3) {
			border-top: 1px solid var(--fio);
		}

		.consultorio > :global(picture img) {
			height: auto;
			aspect-ratio: 1.18;
			object-position: 62% 50%;
		}

		.sobre__texto {
			columns: 1;
		}

		.onde {
			grid-template-columns: 1fr;
			padding: 4px 22px;
		}

		.onde > div {
			padding: 17px 0;
		}

		.onde > div + div {
			border-top: 1px solid var(--fio);
			border-left: 0;
		}
	}
</style>
