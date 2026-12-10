import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ChevronLeft, FileText, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { notesDestination } from "@/lib/notes-navigation";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Study Notes — Student Sphere" },
      { name: "description", content: "Browse, share, preview and download study notes through the connected NoteSwap library." },
      { property: "og:title", content: "Study Notes — Student Sphere" },
      { property: "og:description", content: "Explore the connected NoteSwap study library or share your own notes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NotesPage,
});

function NotesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-card">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center gap-3 px-5 lg:px-8">
          <Button asChild variant="outline" size="icon" className="shrink-0 rounded-full">
            <Link to="/" aria-label="Back to home"><ChevronLeft /></Link>
          </Button>
          <span className="font-display text-lg font-semibold">Notes</span>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-12 lg:px-8 lg:py-16">
        <div className="flex items-center gap-3 text-primary">
          <BookOpen className="size-7" />
          <span className="text-sm font-semibold">Student Sphere / Notes</span>
        </div>
        <h1 className="mt-5 font-display text-4xl font-bold sm:text-5xl">Study notes</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">Your next subject, a fresh perspective. Discover student-shared notes in NoteSwap.</p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="flex flex-col rounded-lg border border-border bg-card p-6 sm:p-8">
            <FileText className="size-10 text-primary" strokeWidth={1.5} />
            <h2 className="mt-6 font-display text-2xl font-semibold">Note library</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">Subject-wise notes, student reviews, and PDF previews. Find material for your next study session.</p>
            <Button asChild className="mt-7 w-fit">
              <a href={notesDestination("library")} target="_self" referrerPolicy="no-referrer">Browse notes <ArrowRight /></a>
            </Button>
          </article>
          <article className="flex flex-col rounded-lg border border-border bg-card p-6 sm:p-8">
            <Upload className="size-10 text-primary" strokeWidth={1.5} />
            <h2 className="mt-6 font-display text-2xl font-semibold">Share your notes</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">Contribute your study material to the NoteSwap community and earn credits for other notes.</p>
            <Button asChild variant="outline" className="mt-7 w-fit">
              <a href={notesDestination("upload")} target="_self" referrerPolicy="no-referrer">Upload notes <ArrowRight /></a>
            </Button>
          </article>
        </div>

        <div className="mt-8 border-l-2 border-primary pl-4 text-sm leading-7 text-muted-foreground" role="note">
          <p className="font-semibold text-foreground">NoteSwap preview</p>
          <p>This connected project is currently a restricted preview. Access may require signing in to Lovable.</p>
          <p>NoteSwap uses a separate account and credit balance from Student Sphere.</p>
        </div>
      </section>
    </main>
  );
}
