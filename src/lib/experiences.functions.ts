import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { submissionSchema, type Experience } from "./experiences";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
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
  const { data, error } = await publicClient()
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
});

export const submitExperience = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => submissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { error } = await publicClient()
      .from("experiences")
      .insert({ ...data, author_name: data.author_name || "Anonymous", status: "pending" });
    if (error) {
      console.error("submitExperience", error);
      return { ok: false as const, error: "Couldn't send your story. Please try again." };
    }
    return { ok: true as const, error: null };
  });
