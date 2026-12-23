import { json } from "@sveltejs/kit";
import { getSearchIndex } from "$lib/server/blog/search";

export const prerender = true;

export const GET = () => json(getSearchIndex());
