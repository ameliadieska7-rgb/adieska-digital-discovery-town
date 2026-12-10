import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

// The admin manager edits several tables through one config-driven form, so it
// uses a schema-less view of the same signed-in client. RLS still applies.
function loose(c: SupabaseClient): SupabaseClient {
  return c;
}
export const db = loose(supabase);

const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

/** Uploads an image to the private media bucket and returns a long-lived signed URL. */
export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("File harus berupa gambar.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Ukuran gambar maksimal 10 MB.");
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "png";
  const path = `${crypto.randomUUID()}.${ext}`;
  const up = await supabase.storage.from("media").upload(path, file, { contentType: file.type });
  if (up.error) throw new Error(up.error.message);
  const signed = await supabase.storage.from("media").createSignedUrl(path, TEN_YEARS);
  if (signed.error) throw new Error(signed.error.message);
  return signed.data.signedUrl;
}
