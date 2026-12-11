import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { submissionSchema, type Experience } from "./experiences";

// Only VITE_* vars are injected into the dev/preview bundle, so read those as a
// fallback — the same order the generated browser client uses. Taken as a pair so
// a URL and key from different backends can never be mixed.
function supabaseConfig(): { url: string; key: string } | null {
  const env: Record<string, string | undefined> = typeof process === "undefined" ? {} : process.env;
  const serverUrl = env["SUPABASE_URL"];
  const serverKey = env["SUPABASE_PUBLISHABLE_KEY"];
  if (serverUrl && serverKey) return { url: serverUrl, key: serverKey };

  const publicUrl = import.meta.env["VITE_SUPABASE_URL"];
  const publicKey = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (publicUrl && publicKey) return { url: publicUrl, key: publicKey };

  return null;
}

function publicClient(config: { url: string; key: string }) {
  const key = config.key;
  return createClient<Database>(config.url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const listApprovedExperiences = createServerFn({ method: "GET" }).handler(async () => {
  // Never throw: the page's loader awaits this, so a throw here blanks the route.
  const config = supabaseConfig();
  if (!config) {
    console.error("listApprovedExperiences: missing SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY");
    return { experiences: [] as Experience[], error: "Stories aren't available right now — the backend isn't configured." };
  }
  try {
    const { data, error } = await publicClient(config)
      .from("experiences")
      .select("id, company, course, role, location, title, body, author_name, difficulty, outcome, helpful, featured, created_at")
      .eq("status", "approved")
      .order("helpful", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) {
      console.error("listApprovedExperiences", error);
      return { experiences: [] as Experience[], error: "Couldn't load stories right now." };
    }
    return { experiences: (data ?? []) as Experience[], error: null as string | null };
  } catch (cause) {
    console.error("listApprovedExperiences", cause);
    return { experiences: [] as Experience[], error: "Couldn't load stories right now." };
  }
});

export const submitExperience = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => submissionSchema.parse(input))
  .handler(async ({ data }) => {
    const config = supabaseConfig();
    if (!config) {
      console.error("submitExperience: missing SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY");
      return { ok: false as const, error: "Sharing isn't available right now — the backend isn't configured." };
    }
    try {
      const { error } = await publicClient(config)
        .from("experiences")
        .insert({ ...data, author_name: data.author_name || "Anonymous", status: "pending" });
      if (error) {
        console.error("submitExperience", error);
        return { ok: false as const, error: "Couldn't send your story. Please try again." };
      }
      return { ok: true as const, error: null };
    } catch (cause) {
      console.error("submitExperience", cause);
      return { ok: false as const, error: "Couldn't send your story. Please try again." };
    }
  });
