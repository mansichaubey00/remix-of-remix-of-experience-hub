import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, Coins, ExternalLink, NotebookPen, Star, Unlock, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { notesDestination } from "@/lib/notes-navigation";

export const Route = createFileRoute("/notes")({
  validateSearch: (search: Record<string, unknown>): { view: "home" | "library" | "upload" } => ({
    view: search['view'] === "library" || search['view'] === "upload" ? search['view'] : "home",
  }),
  head: () => ({
    meta: [
      { title: "NoteSwap Study Notes — Student Sphere" },
      { name: "description", content: "Browse, share, preview and download study notes through the connected NoteSwap library." },
      { property: "og:title", content: "NoteSwap Study Notes — Student Sphere" },
      { property: "og:description", content: "Explore the connected NoteSwap study library or share your own notes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Manrope:wght@400;500;600;700&display=swap" }],
  }),
  component: NotesPage,
});

const creditDetails = [
  { icon: Coins, points: "+50", title: "Welcome bonus", text: "Every new member starts with 50 credits." },
  { icon: Upload, points: "+20", title: "Upload a note", text: "Share your notes and earn 20 credits each." },
  { icon: Star, points: "+20", title: "Rated above 3.5", text: "When your note’s rating passes 3.5, earn 20 more." },
  { icon: Unlock, points: "−10", title: "Unlock a note", text: "Spend 10 credits to access someone’s notes." },
];

function NotesPage() {
  const { view } = Route.useSearch();
  return (
    <main className="noteswap min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-card/90 backdrop-blur">
        <div className="mx-auto flex min-h-[60px] max-w-6xl items-center gap-3 px-5">
          <Button asChild variant="ghost" size="icon" className="shrink-0" title="Back to Student Sphere">
            <Link to="/" aria-label="Back to Student Sphere"><ChevronLeft /></Link>
          </Button>
          <Button asChild variant="ghost" className="noteswap-brand gap-2 px-0 hover:bg-transparent">
            <Link to="/notes" search={{ view: "home" }}><NotebookPen className="text-accent" />NoteSwap</Link>
          </Button>
          <nav aria-label="NoteSwap navigation" className="ml-auto flex items-center gap-1 text-sm">
            <Button asChild variant="ghost" className={view === "library" ? "text-accent" : ""}>
              <Link to="/notes" search={{ view: "library" }}>Library</Link>
            </Button>
            <Button asChild variant="ghost" className={view === "upload" ? "text-accent" : ""}>
              <Link to="/notes" search={{ view: "upload" }}>Upload</Link>
            </Button>
          </nav>
        </div>
      </header>
      {view === "home" ? (
        <>
          <section className="noteswap-lines border-b border-border">
            <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">Study smarter, together</p>
              <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.05] md:text-7xl">Your notes are <span className="noteswap-marker">worth something.</span></h1>
              <p className="mt-6 max-w-xl text-lg leading-7 text-muted-foreground">Upload what you’ve written, earn credits, and spend them on the best notes from other students — rated and reviewed by the community.</p>
              <p className="mt-3 max-w-2xl text-sm leading-5 text-muted-foreground">New here? The library already has free pre-uploaded notes on Python, DSA, web development and more.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg"><Link to="/notes" search={{ view: "library" }}>Browse notes</Link></Button>
                <Button asChild size="lg" variant="outline"><Link to="/notes" search={{ view: "upload" }}>Upload &amp; earn</Link></Button>
              </div>
            </div>
          </section>
          <section className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="text-3xl font-semibold">How credits work</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {creditDetails.map((detail) => (
                <article key={detail.title} className="noteswap-paper rounded-lg border border-border bg-card p-6">
                  <div className="flex items-center justify-between"><detail.icon className="size-6 text-accent" /><span className="noteswap-display text-2xl font-semibold">{detail.points}</span></div>
                  <h3 className="mt-4 text-lg font-semibold">{detail.title}</h3>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">{detail.text}</p>
                </article>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section aria-label={view === "library" ? "NoteSwap library" : "NoteSwap upload"}>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-3">
            <Button asChild variant="ghost" size="sm"><Link to="/notes" search={{ view: "home" }}><ChevronLeft />Back to Notes</Link></Button>
            <Button asChild variant="link" size="sm"><a href={notesDestination(view)} target="_self" referrerPolicy="no-referrer">Open directly <ExternalLink /></a></Button>
          </div>
          <iframe key={view} src={notesDestination(view)} title={view === "library" ? "NoteSwap library" : "NoteSwap upload"} referrerPolicy="no-referrer" className="block h-[calc(100dvh-116px)] min-h-[500px] w-full border-0 bg-background" />
        </section>
      )}
    </main>
  );
}
