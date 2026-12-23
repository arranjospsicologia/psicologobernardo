// Components
export { default as Button } from './components/Button.svelte';
export { default as Section } from './components/Section.svelte';
export { default as Card } from './components/Card.svelte';
export { default as Header } from './components/Header.svelte';
export { default as Footer } from './components/Footer.svelte';
export { default as Breadcrumb } from './components/Breadcrumb.svelte';
export { default as Citacao } from './components/Citacao.svelte';
export { default as SEO } from './components/SEO.svelte';
export { default as TrustPanel } from './components/TrustPanel.svelte';
export { default as JourneyShortcuts } from './components/JourneyShortcuts.svelte';
export { default as At } from './components/At.svelte';
export { default as Faq } from './components/Faq.svelte';
export { default as Foto } from './components/Foto.svelte';
export { default as Pagination } from './components/Pagination.svelte';

// LazyDoctoraliaWidget should be imported directly where used
// to avoid bundling it in shared chunks:
// import LazyDoctoraliaWidget from '$lib/components/LazyDoctoraliaWidget.svelte';


// GSAP utils should be imported dynamically to avoid SSR issues
// Use: const { scrollReveal } = await import('$lib/utils/gsap');

// Data
export * from './data/siteProfile';
export * from './data/siteNavigation';
