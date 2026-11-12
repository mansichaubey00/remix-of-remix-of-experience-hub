// Rule: shared stories only appear on the page after the owner approves them.
import { createClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";

const url = import.meta.env['VITE_SUPABASE_URL'] as string;
const key = import.meta.env['VITE_SUPABASE_PUBLISHABLE_KEY'] as string;
const anon = createClient(url, key, { auth: { persistSession: false } });

const story = {
  company: "Test Co",
  course: "BCA",
  role: "Tester",
  title: "Moderation rule check",
  body: "This row must never be stored because it tries to skip review.",
};

describe.skipIf(!url || !key)("story moderation", () => {
  it("visitors cannot publish a story directly as approved", async () => {
    const { error } = await anon.from("experiences").insert({ ...story, status: "approved" });
    expect(error).not.toBeNull();
  });

  it("visitors cannot mark their own story as featured", async () => {
    const { error } = await anon.from("experiences").insert({ ...story, status: "pending", featured: true });
    expect(error).not.toBeNull();
  });

  it("visitors only ever see approved stories", async () => {
    const { data, error } = await anon.from("experiences").select("status");
    expect(error).toBeNull();
    expect(data!.length).toBeGreaterThan(0);
    expect(data!.every((row) => row.status === "approved")).toBe(true);
  });
});
