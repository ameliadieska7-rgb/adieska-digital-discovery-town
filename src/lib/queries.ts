import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type Category = Tables<"categories">;
export type Product = Tables<"products"> & { categories: { name: string } | null };
export type Tool = Tables<"digital_tools"> & { categories: { name: string } | null };
export type Affiliate = Tables<"affiliate_products"> & { categories: { name: string } | null };
export type Ebook = Tables<"ebooks"> & { categories: { name: string } | null };
export type Post = Tables<"blog_posts"> & { categories: { name: string } | null };

async function must<R extends { data: unknown; error: { message: string } | null }>(p: PromiseLike<R>): Promise<NonNullable<R["data"]>> {
  const res = await p;
  if (res.error) throw new Error(res.error.message);
  if (res.data === null || res.data === undefined) throw new Error("No data");
  return res.data;
}

export const categoriesQuery = (scope: string) =>
  queryOptions({ queryKey: ["categories", scope], queryFn: () => must(supabase.from("categories").select("*").eq("scope", scope).order("name")) });

export const productsQuery = () =>
  queryOptions({ queryKey: ["products"], queryFn: () => must(supabase.from("products").select("*, categories(name)").eq("published", true).order("created_at", { ascending: false })) });

export const productQuery = (id: string) =>
  queryOptions({ queryKey: ["product", id], queryFn: async () => { const { data } = await supabase.from("products").select("*, categories(name)").eq("id", id).maybeSingle(); return data; } });

export const toolsQuery = () =>
  queryOptions({ queryKey: ["tools"], queryFn: () => must(supabase.from("digital_tools").select("*, categories(name)").eq("published", true).order("sort_order").order("created_at", { ascending: false })) });

export const affiliatesQuery = () =>
  queryOptions({ queryKey: ["affiliates"], queryFn: () => must(supabase.from("affiliate_products").select("*, categories(name)").eq("published", true).order("created_at", { ascending: false })) });

export const ebooksQuery = () =>
  queryOptions({ queryKey: ["ebooks"], queryFn: () => must(supabase.from("ebooks").select("*, categories(name)").eq("published", true).order("created_at", { ascending: false })) });

export const postsQuery = () =>
  queryOptions({ queryKey: ["posts"], queryFn: () => must(supabase.from("blog_posts").select("*, categories(name)").eq("status", "published").order("published_at", { ascending: false })) });

export const postQuery = (slug: string) =>
  queryOptions({ queryKey: ["post", slug], queryFn: async () => { const { data } = await supabase.from("blog_posts").select("*, categories(name)").eq("slug", slug).maybeSingle(); return data; } });

export const settingsQuery = () =>
  queryOptions({ queryKey: ["settings"], queryFn: () => must(supabase.from("site_settings").select("*").eq("id", 1).single()) });
