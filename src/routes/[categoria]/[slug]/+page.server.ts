import { error, redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import {
    getPostBySlug,
    getCategoryBySlug,
    getAllPublishedPosts,
    getAllBlogRouteEntries,
} from "$lib/server/blog/loader";
import { getRelatedPosts } from "$lib/server/blog/related";
import {
    getMergedPostTarget,
    getMergedPostEntries,
} from "$lib/server/blog/mergedPosts";

export const load: PageServerLoad = ({ params }) => {
    // Artigos juntados a outro: o endereço antigo leva ao artigo que ficou
    const mergedTarget = getMergedPostTarget(params.categoria, params.slug);
    if (mergedTarget) {
        throw redirect(301, mergedTarget);
    }

    // Handle legacy /blog/slug or /artigos/slug redirects
    if (params.categoria === "blog" || params.categoria === "artigos") {
        const post = getPostBySlug(params.slug);
        if (post) {
            throw redirect(301, `/${post.categorySlug}/${post.slug}/`);
        }
    }

    // Handle legacy geographic category URLs (jardim-da-penha, vitoria-es)
    const LEGACY_GEO_CATEGORIES = ["jardim-da-penha", "vitoria-es"];
    if (LEGACY_GEO_CATEGORIES.includes(params.categoria)) {
        const post = getPostBySlug(params.slug);
        if (post) {
            throw redirect(301, `/${post.categorySlug}/${post.slug}/`);
        }
        throw error(404, "Artigo não encontrado");
    }

    const category = getCategoryBySlug(params.categoria);

    if (!category) {
        throw error(404, "Categoria não encontrada");
    }

    const post = getPostBySlug(params.slug);

    if (!post) {
        throw error(404, "Artigo não encontrado");
    }

    // Verify post belongs to this category
    if (post.categorySlug !== params.categoria) {
        throw redirect(301, `/${post.categorySlug}/${post.slug}/`);
    }

    const relatedPosts = getRelatedPosts(post, getAllPublishedPosts());

    return {
        categoria: params.categoria,
        category,
        slug: params.slug,
        post,
        relatedPosts,
    };
};

export function entries() {
    return [...getAllBlogRouteEntries(), ...getMergedPostEntries()];
}
