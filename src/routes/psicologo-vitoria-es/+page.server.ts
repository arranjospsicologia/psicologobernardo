import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// A home é a página do site para "psicólogo em Vitória". Esta página repetia o mesmo
// título e dividia a busca com ela. O prerender gera um HTML com meta refresh
// para a home, que o Google trata como redirecionamento permanente.
export const prerender = true;

export const load: PageServerLoad = () => {
    redirect(301, '/');
};
