import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, GraduationCap, Loader2, LogOut, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { timeAgo } from "@/lib/experiences";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Review stories — Student Sphere" },
      { name: "description", content: "Approve or reject interview stories before they appear on Student Sphere." },
      { property: "og:title", content: "Review stories — Student Sphere" },
      { property: "og:description", content: "Moderation queue for Student Sphere interview stories." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

type Status = "pending" | "approved" | "rejected";

function AdminPage() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Status>("pending");

  const me = useQuery({
    queryKey: ["me", "admin"],
    queryFn: async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;
      if (!user) return { email: null, isAdmin: false };
      const { data } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
      return { email: user.email ?? null, isAdmin: Boolean(data) };
    },
  });

  const stories = useQuery({
    queryKey: ["admin-experiences", tab],
    enabled: me.data?.isAdmin === true,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("experiences")
        .select("*")
        .eq("status", tab)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const update = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Status }) => {
      const { error } = await supabase.from("experiences").update({ status }).eq("id", id);
      if (error) throw error;
      return status;
    },
    onSuccess: (status) => {
      toast.success(status === "approved" ? "Story is now live" : status === "rejected" ? "Story rejected" : "Moved back to pending");
      queryClient.invalidateQueries({ queryKey: ["admin-experiences"] });
      queryClient.invalidateQueries({ queryKey: ["experiences"] });
    },
    onError: () => toast.error("Couldn't update that story"),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("experiences").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Story deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-experiences"] });
      queryClient.invalidateQueries({ queryKey: ["experiences"] });
    },
    onError: () => toast.error("Couldn't delete that story"),
  });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><GraduationCap className="size-5" /></span>
            <span className="font-display text-lg font-bold tracking-tight">Student Sphere</span>
          </Link>
          <Button variant="ghost" size="sm" onClick={() => supabase.auth.signOut()}>
            <LogOut /> Sign out
          </Button>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-5 py-8">
        <h1 className="font-display text-2xl font-bold tracking-tight">Review stories</h1>
        <p className="mt-1 text-sm text-muted-foreground">New stories stay hidden until you approve them.</p>

        {me.isLoading ? (
          <Loader2 className="mt-10 size-6 animate-spin text-muted-foreground" />
        ) : !me.data?.isAdmin ? (
          <div className="mt-8 rounded-xl border border-border bg-card p-6">
            <h2 className="font-semibold">No reviewer access</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {me.data?.email ? `${me.data.email} isn't a reviewer.` : "This account isn't a reviewer."} Only the site owner's account can approve stories.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-6 flex max-w-sm gap-1 rounded-md bg-secondary p-1" role="tablist">
              {(["pending", "approved", "rejected"] as const).map((s) => (
                <button key={s} role="tab" aria-selected={tab === s} onClick={() => setTab(s)}
                  className={`flex-1 rounded px-3 py-1.5 text-sm font-medium capitalize transition-colors ${tab === s ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                  {s}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              {stories.isLoading && <Loader2 className="size-6 animate-spin text-muted-foreground" />}
              {stories.data?.length === 0 && (
                <p className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted-foreground">No {tab} stories.</p>
              )}
              {stories.data?.map((s) => (
                <article key={s.id} className="rounded-xl border border-border bg-card p-5">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-display font-semibold">{s.company}</span>
                    <span className="text-muted-foreground">· {s.role} · {s.course}{s.location ? ` · ${s.location}` : ""}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-muted-foreground">{s.body}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{s.author_name}</span> · {timeAgo(s.created_at)}
                      <Badge variant="outline">{s.difficulty}</Badge>
                      <Badge variant="secondary">{s.outcome}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tab !== "approved" && (
                        <Button size="sm" onClick={() => update.mutate({ id: s.id, status: "approved" })} disabled={update.isPending}><Check /> Approve</Button>
                      )}
                      {tab !== "rejected" && (
                        <Button size="sm" variant="outline" onClick={() => update.mutate({ id: s.id, status: "rejected" })} disabled={update.isPending}><X /> {tab === "approved" ? "Unpublish" : "Reject"}</Button>
                      )}
                      {tab === "rejected" && (
                        <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => { if (confirm("Delete this story for good?")) remove.mutate(s.id); }}><Trash2 /> Delete</Button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
