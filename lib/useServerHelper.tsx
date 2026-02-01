"use server";
import { getNewsBySlug } from "@/lib/news";


export async function getNewsItem(params: Promise<{ slug: string }>) {
    const { slug } = await params;
    return getNewsBySlug(slug);
}