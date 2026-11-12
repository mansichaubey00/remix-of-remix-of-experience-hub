import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Bookmark,
  BriefcaseBusiness,
  Clock3,
  Compass,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Student Sphere — Real Interview Experiences" },
      {
        name: "description",
        content: "Explore honest interview experiences, hiring processes, and practical advice shared by candidates.",
      },
      { property: "og:title", content: "Student Sphere — Real Interview Experiences" },
      {
        property: "og:description",
        content: "Explore honest interview experiences and practical advice shared by candidates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Experience = {
  id: number;
  company: string;
  mark: string;
  role: string;
  location: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  difficulty: "Easy" | "Medium" | "Hard";
  outcome: string;
  helpful: number;
  featured?: boolean;
};

const experiences: Experience[] = [
  {
    id: 1,
    company: "Airbnb",
    mark: "A",
    role: "Product Designer",
    location: "San Francisco",
    title: "A thoughtful design loop that valued the process, not just the polish",
    excerpt:
      "The portfolio review felt more like a working session than a presentation. They cared about the decisions I made, what changed, and where I would take the work next.",
    author: "Maya R.",
    date: "2 days ago",
    difficulty: "Medium",
    outcome: "Offer",
    helpful: 284,
    featured: true,
  },
  {
    id: 2,
    company: "Stripe",
    mark: "S",
    role: "Software Engineer",
    location: "Remote",
    title: "Five rounds, excellent communication, and no algorithm tricks",
    excerpt:
      "The technical rounds focused on real systems work. Every interviewer explained the goal clearly, and recruiting shared an update after each stage.",
    author: "Jordan K.",
    date: "4 days ago",
    difficulty: "Hard",
    outcome: "Offer",
    helpful: 219,
  },
  {
    id: 3,
    company: "Notion",
    mark: "N",
    role: "Product Manager",
    location: "New York",
    title: "The product sense interview was challenging but genuinely collaborative",
    excerpt:
      "The prompt was broad, but the interviewer helped define constraints. Come prepared to explain trade-offs and change direction when new information appears.",
    author: "Priya S.",
    date: "1 week ago",
    difficulty: "Medium",
    outcome: "Final round",
    helpful: 176,
  },
  {
    id: 4,
    company: "Figma",
    mark: "F",
    role: "Data Analyst",
    location: "London",
    title: "A practical case study with a refreshingly realistic dataset",
    excerpt:
      "I had 48 hours for the take-home and then presented to three teammates. The follow-up questions were specific, fair, and focused on impact.",
    author: "Alex T.",
    date: "1 week ago",
    difficulty: "Easy",
    outcome: "Offer",
    helpful: 143,
  },
];

const trending = [
  { company: "Airbnb", count: "1.2k", change: "+18%", mark: "A" },
  { company: "Stripe", count: "948", change: "+12%", mark: "S" },
  { company: "Notion", count: "764", change: "+9%", mark: "N" },
  { company: "Figma", count: "639", change: "+7%", mark: "F" },
];

function Index() {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const matches = experiences.filter((item) =>
      [item.company, item.role, item.location, item.title].some((value) =>
        value.toLowerCase().includes(normalized),
      ),
    );
    return [...matches].sort((a, b) => b.helpful - a.helpful);
  }, [query]);

  return (
    <main className="min-h-screen bg-background text-foreground">

      <section id="top" className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-5 gap-1.5 border border-border bg-background text-foreground">
              <TrendingUp className="size-3.5 text-primary" /> 12,000+ stories shared
            </Badge>
            <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
              Know what the interview is <span className="text-primary">really like.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              Honest experiences from candidates who have been there—so you can walk into your next interview prepared.
            </p>
            <div className="mt-8 flex flex-wrap gap-2.5" aria-label="Quick actions">
              <Button variant="outline" size="lg" className="border-border bg-background px-5 shadow-sm hover:bg-secondary" onClick={() => setShowFilters((value) => !value)}>
                <SlidersHorizontal /> Sort
              </Button>
              <Button variant="outline" size="lg" className="border-border bg-background px-5 shadow-sm hover:bg-secondary" onClick={() => document.querySelector("#experiences")?.scrollIntoView({ behavior: "smooth" })}>
                <Compass /> Explore
              </Button>
              <Button size="lg" className="px-5" onClick={() => setShareOpen(true)}>
                <Sparkles /> Share experience
              </Button>
            </div>
            <div className="mt-5 flex max-w-2xl items-center rounded-lg border border-input bg-background p-2 shadow-sm focus-within:ring-2 focus-within:ring-ring/30">
              <Search className="ml-2 size-5 shrink-0 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search companies"
                aria-label="Search companies"
                className="h-11 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
              />
              {query && (
                <Button size="icon" variant="ghost" aria-label="Clear search" onClick={() => setQuery("")}>
                  <X />
                </Button>
              )}
              <Button className="hidden sm:inline-flex" onClick={() => document.querySelector("#experiences")?.scrollIntoView({ behavior: "smooth" })}>
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="experiences" className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
        <div className="mb-7">
          <p className="mb-2 text-sm font-semibold text-primary">FEATURED INTERVIEWS</p>
          <h2 className="text-2xl font-bold md:text-3xl">Top rated experiences</h2>
        </div>

        {showFilters && (
          <div className="mb-6 flex flex-wrap gap-2 border-y border-border py-4">
            {["All roles", "Engineering", "Design", "Product", "Remote"].map((filter, index) => (
              <Button key={filter} size="sm" variant={index === 0 ? "secondary" : "ghost"}>{filter}</Button>
            ))}
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-4">
            {filtered.length ? filtered.map((experience) => (
              <article key={experience.id} className="rounded-lg border border-border bg-card p-5 transition-shadow hover:shadow-md md:p-6">
                <div className="flex gap-4">
                  <div className="grid size-11 shrink-0 place-items-center rounded-md bg-secondary text-lg font-bold text-primary">{experience.mark}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold">{experience.company}</h3>
                          {experience.featured && <Badge className="bg-primary/10 text-primary shadow-none hover:bg-primary/10">Top story</Badge>}
                        </div>
                        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><BriefcaseBusiness className="size-3.5" />{experience.role}</span>
                          <span className="flex items-center gap-1"><MapPin className="size-3.5" />{experience.location}</span>
                        </div>
                      </div>
                      <Button size="icon" variant="ghost" aria-label={`Save ${experience.company} experience`} onClick={() => setSaved((items) => items.includes(experience.id) ? items.filter((id) => id !== experience.id) : [...items, experience.id])}>
                        <Bookmark className={saved.includes(experience.id) ? "fill-primary text-primary" : ""} />
                      </Button>
                    </div>
                    <h4 className="mt-5 text-lg font-semibold leading-7">{experience.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{experience.excerpt}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">{experience.author}</span><span>·</span><Clock3 className="size-3.5" /><span>{experience.date}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <Badge variant="outline">{experience.difficulty}</Badge>
                        <Badge variant="secondary">{experience.outcome}</Badge>
                        <span className="flex items-center gap-1 text-muted-foreground"><Star className="size-3.5" />{experience.helpful} helpful</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )) : (
              <div className="border-y border-border py-16 text-center">
                <Search className="mx-auto size-7 text-muted-foreground" />
                <h3 className="mt-4 font-semibold">No experiences found</h3>
                <p className="mt-1 text-sm text-muted-foreground">Try another company or role.</p>
              </div>
            )}
          </div>

          <aside className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold">Trending companies</h3>
              <div className="mt-3 divide-y divide-border border-y border-border">
                {trending.map((item, index) => (
                  <button key={item.company} onClick={() => setQuery(item.company)} className="flex w-full cursor-pointer items-center gap-3 py-3.5 text-left hover:text-primary">
                    <span className="w-4 text-xs text-muted-foreground">{index + 1}</span>
                    <span className="grid size-8 place-items-center rounded-md bg-secondary text-sm font-bold">{item.mark}</span>
                    <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{item.company}</span><span className="block text-xs text-muted-foreground">{item.count} experiences</span></span>
                    <span className="text-xs font-medium text-primary">{item.change}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-foreground p-6 text-background">
              <p className="text-xs font-semibold text-background/70">PAY IT FORWARD</p>
              <h3 className="mt-3 text-xl font-semibold">Your story could help someone prepare.</h3>
              <p className="mt-2 text-sm leading-6 text-background/70">Share anonymously in about five minutes.</p>
              <Button className="mt-5 w-full bg-background text-foreground hover:bg-background/90" onClick={() => setShareOpen(true)}>
                Share your experience <ArrowRight />
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© 2026 Student Sphere. Built on honest experiences.</span>
          <div className="flex gap-5"><a href="#top" className="hover:text-foreground">Community guidelines</a><a href="#top" className="hover:text-foreground">Privacy</a></div>
        </div>
      </footer>

      {shareOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4" role="dialog" aria-modal="true" aria-label="Share interview experience">
          <div className="w-full max-w-md rounded-lg bg-card p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div><h2 className="text-xl font-semibold">Share your experience</h2><p className="mt-1 text-sm text-muted-foreground">Help the next candidate know what to expect.</p></div>
              <Button size="icon" variant="ghost" aria-label="Close" onClick={() => setShareOpen(false)}><X /></Button>
            </div>
            <div className="mt-6 space-y-4">
              <label className="block text-sm font-medium">Company<Input className="mt-2 h-10" placeholder="Company name" /></label>
              <label className="block text-sm font-medium">Role<Input className="mt-2 h-10" placeholder="Role you interviewed for" /></label>
              <label className="block text-sm font-medium">Your experience<textarea className="mt-2 min-h-28 w-full rounded-md border border-input bg-background p-3 text-sm outline-none focus:ring-1 focus:ring-ring" placeholder="What happened, and what should others know?" /></label>
              <Button className="w-full" onClick={() => setShareOpen(false)}>Continue</Button>
              <p className="text-center text-xs text-muted-foreground">You can choose to post anonymously.</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}