import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  Bookmark,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Loader2,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  companiesByCourse,
  courses,
  difficulties,
  outcomes,
  submissionSchema,
  timeAgo,
  type Course,
} from "@/lib/experiences";
import { listApprovedExperiences, submitExperience } from "@/lib/experiences.functions";

const experiencesQuery = queryOptions({
  queryKey: ["experiences", "approved"],
  queryFn: () => listApprovedExperiences(),
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Student Sphere — Real Interview Experiences" },
      {
        name: "description",
        content: "Read real interview experiences by course and company, shared by students who've been through them.",
      },
      { property: "og:title", content: "Student Sphere — Real Interview Experiences" },
      {
        property: "og:description",
        content: "Interview experiences from B.Tech, MBA, BCA, Journalism students and more — sorted by course and company.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(experiencesQuery),
  component: Index,
});

const SAVED_KEY = "student-sphere:saved";

function Index() {
  const { data } = useSuspenseQuery(experiencesQuery);
  const experiences = data.experiences;
  const [showFilters, setShowFilters] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"course" | "company">("course");
  const [course, setCourse] = useState<Course | null>(null);
  const [company, setCompany] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      if (raw) setSaved(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const toggleSaved = (id: string) =>
    setSaved((items) => {
      const next = items.includes(id) ? items.filter((x) => x !== id) : [...items, id];
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      return next;
    });

  const companyOptions = useMemo(() => {
    const base = course ? companiesByCourse[course] : courses.flatMap((item) => companiesByCourse[item]);
    const fromStories = experiences.filter((e) => !course || e.course === course).map((e) => e.company);
    return Array.from(new Set([...base, ...fromStories]));
  }, [course, experiences]);

  const filtered = useMemo(
    () => experiences.filter((item) => (!course || item.course === course) && (!company || item.company === company)),
    [experiences, course, company],
  );

  const trending = useMemo(() => {
    const counts = new Map<string, number>();
    experiences.forEach((e) => counts.set(e.company, (counts.get(e.company) ?? 0) + e.helpful + 1));
    const totals = new Map<string, number>();
    experiences.forEach((e) => totals.set(e.company, (totals.get(e.company) ?? 0) + 1));
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name]) => ({ company: name, count: totals.get(name) ?? 0 }));
  }, [experiences]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header id="top" className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><GraduationCap className="size-5" /></span>
            <span className="font-display text-lg font-bold tracking-tight">Student Sphere</span>
          </a>
          <button
            className="flex items-center gap-1.5 font-display text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            onClick={() => setShareOpen(true)}
          >
            <Sparkles className="size-4" /> <span className="hidden sm:inline">Share experience</span><span className="sm:hidden">Share</span>
          </button>
        </div>
      </header>

      <section id="sort" className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-5 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                className="flex items-center gap-1.5 font-display text-sm font-semibold text-foreground transition-colors hover:text-primary"
                aria-expanded={showFilters}
                onClick={() => setShowFilters((value) => !value)}
              >
                <SlidersHorizontal className="size-4" /> Sort
              </button>
              {course && (
                <Badge variant="secondary" className="h-9 gap-1.5 rounded-md px-3 text-sm font-medium">
                  {course}
                  <button aria-label={`Clear ${course}`} onClick={() => { setCourse(null); setCompany(null); }} className="text-muted-foreground hover:text-foreground"><X className="size-3.5" /></button>
                </Badge>
              )}
              {company && (
                <Badge variant="secondary" className="h-9 gap-1.5 rounded-md px-3 text-sm font-medium">
                  {company}
                  <button aria-label={`Clear ${company}`} onClick={() => setCompany(null)} className="text-muted-foreground hover:text-foreground"><X className="size-3.5" /></button>
                </Badge>
              )}
            </div>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <TrendingUp className="size-4 text-primary" /> {experiences.length} {experiences.length === 1 ? "story" : "stories"} shared
            </span>
          </div>
          {showFilters && (
            <div className="mt-4 rounded-lg border border-border bg-background p-4">
              <div className="flex max-w-xs gap-1 rounded-md bg-secondary p-1" role="tablist" aria-label="Sort by">
                {(["course", "company"] as const).map((option) => (
                  <button
                    key={option}
                    role="tab"
                    aria-selected={sortBy === option}
                    onClick={() => setSortBy(option)}
                    className={`flex-1 rounded px-3 py-1.5 text-sm font-medium capitalize transition-colors ${sortBy === option ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {sortBy === "course" ? (
                  <>
                    <Button size="sm" variant={course === null ? "default" : "outline"} onClick={() => { setCourse(null); setCompany(null); }}>All courses</Button>
                    {courses.map((item) => (
                      <Button key={item} size="sm" variant={course === item ? "default" : "outline"} onClick={() => { setCourse(item); setCompany(null); }}>{item}</Button>
                    ))}
                  </>
                ) : (
                  <>
                    <Button size="sm" variant={company === null ? "default" : "outline"} onClick={() => setCompany(null)}>All companies</Button>
                    {companyOptions.map((item) => (
                      <Button key={item} size="sm" variant={company === item ? "default" : "outline"} onClick={() => setCompany(item)}>{item}</Button>
                    ))}
                  </>
                )}
              </div>
              {sortBy === "company" && course && (
                <p className="mt-3 text-xs text-muted-foreground">Showing companies that hire {course} students.</p>
              )}
            </div>
          )}
        </div>
      </section>

      <section id="experiences" className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="mb-1.5 text-xs font-semibold tracking-wider text-primary">FEATURED INTERVIEWS</p>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Top rated experiences</h2>
          </div>
          <p className="text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? "experience" : "experiences"}</p>
        </div>

        {data.error && (
          <p className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">{data.error}</p>
        )}

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
          <div className="space-y-4">
            {filtered.length ? filtered.map((experience) => (
              <article key={experience.id} className="rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md sm:p-5 md:p-6">
                <div className="flex gap-3 sm:gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent font-display text-lg font-bold text-primary sm:size-11">{experience.company.charAt(0).toUpperCase()}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display font-semibold">{experience.company}</h3>
                          {experience.featured && <Badge className="bg-primary/10 text-primary shadow-none hover:bg-primary/10">Top story</Badge>}
                        </div>
                        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><BriefcaseBusiness className="size-3.5" />{experience.role}</span>
                          {experience.location && <span className="flex items-center gap-1"><MapPin className="size-3.5" />{experience.location}</span>}
                          <span className="flex items-center gap-1"><GraduationCap className="size-3.5" />{experience.course}</span>
                        </div>
                      </div>
                      <Button size="icon" variant="ghost" className="-mr-2 -mt-1 shrink-0" aria-label={`Save ${experience.company} experience`} onClick={() => toggleSaved(experience.id)}>
                        <Bookmark className={saved.includes(experience.id) ? "fill-primary text-primary" : ""} />
                      </Button>
                    </div>
                    <h4 className="mt-4 font-display text-lg font-semibold leading-7">{experience.title}</h4>
                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-muted-foreground">{experience.body}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">{experience.author_name}</span><span>·</span><Clock3 className="size-3.5" /><span>{timeAgo(experience.created_at)}</span>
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
              <div className="rounded-xl border border-dashed border-border py-16 text-center">
                <Search className="mx-auto size-7 text-muted-foreground" />
                <h3 className="mt-4 font-semibold">No experiences yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">Try another course or company — or be the first to share one.</p>
                <Button className="mt-5" variant="outline" onClick={() => setShareOpen(true)}>Share an experience</Button>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {trending.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold">Trending companies</h3>
                <div className="mt-3 divide-y divide-border rounded-lg border border-border bg-card px-4">
                  {trending.map((item, index) => (
                    <button key={item.company} onClick={() => { setCourse(null); setCompany(item.company); setSortBy("company"); setShowFilters(true); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex w-full cursor-pointer items-center gap-3 py-3.5 text-left hover:text-primary">
                      <span className="w-4 text-xs text-muted-foreground">{index + 1}</span>
                      <span className="grid size-8 place-items-center rounded-md bg-secondary text-sm font-bold">{item.company.charAt(0).toUpperCase()}</span>
                      <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{item.company}</span><span className="block text-xs text-muted-foreground">{item.count} {item.count === 1 ? "experience" : "experiences"}</span></span>
                      <ArrowRight className="size-3.5 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="rounded-lg bg-foreground p-6 text-background">
              <p className="text-xs font-semibold text-background/70">PAY IT FORWARD</p>
              <h3 className="mt-3 font-display text-xl font-semibold">Your story could help someone prepare.</h3>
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
          <div className="flex gap-5">
            <a href="#top" className="hover:text-foreground">Community guidelines</a>
            <a href="#top" className="hover:text-foreground">Privacy</a>
            <Link to="/admin" className="hover:text-foreground">Review stories</Link>
          </div>
        </div>
      </footer>

      {shareOpen && <ShareDialog onClose={() => setShareOpen(false)} />}
    </main>
  );
}

const fieldClass = "mt-1.5 h-10";
const selectClass = "mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-1 focus:ring-ring";

function ShareDialog({ onClose }: { onClose: () => void }) {
  const submit = useServerFn(submitExperience);
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    company: "",
    course: "B.Tech" as Course,
    role: "",
    location: "",
    title: "",
    body: "",
    author_name: "",
    difficulty: "Medium" as (typeof difficulties)[number],
    outcome: "Offer" as (typeof outcomes)[number],
  });
  type ErrorKey = "company" | "role" | "title" | "body" | "form";
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: (values: typeof form) => submit({ data: values }),
    onSuccess: (result) => {
      if (result.ok) {
        setDone(true);
        queryClient.invalidateQueries({ queryKey: ["experiences"] });
      } else {
        setErrors({ form: result.error ?? "Something went wrong." });
      }
    },
    onError: () => setErrors({ form: "Couldn't send your story. Please check the fields and try again." }),
  });

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = submissionSchema.safeParse(form);
    if (!parsed.success) {
      const next: Partial<Record<ErrorKey, string>> = {};
      parsed.error.issues.forEach((issue) => { const k = String(issue.path[0]) as ErrorKey; next[k] ??= issue.message; });
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(form);
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-foreground/40 p-4" role="dialog" aria-modal="true" aria-label="Share interview experience">
      <div className="my-8 w-full max-w-lg rounded-xl bg-card p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold">Share your experience</h2>
            <p className="mt-1 text-sm text-muted-foreground">Help the next candidate know what to expect.</p>
          </div>
          <Button size="icon" variant="ghost" aria-label="Close" onClick={onClose}><X /></Button>
        </div>

        {done ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto size-10 text-primary" />
            <h3 className="mt-4 font-display text-lg font-semibold">Thanks — your story was sent!</h3>
            <p className="mt-1 text-sm text-muted-foreground">It will appear on the page once it's been reviewed.</p>
            <Button className="mt-6" onClick={onClose}>Done</Button>
          </div>
        ) : (
          <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={onSubmit} noValidate>
            <label className="block text-sm font-medium">Company
              <Input className={fieldClass} value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="e.g. Infosys" maxLength={80} />
              {errors.company && <span className="mt-1 block text-xs text-destructive">{errors.company}</span>}
            </label>
            <label className="block text-sm font-medium">Your course
              <select className={selectClass} value={form.course} onChange={(e) => set("course", e.target.value as Course)}>
                {courses.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium">Role
              <Input className={fieldClass} value={form.role} onChange={(e) => set("role", e.target.value)} placeholder="Role you interviewed for" maxLength={100} />
              {errors.role && <span className="mt-1 block text-xs text-destructive">{errors.role}</span>}
            </label>
            <label className="block text-sm font-medium">Location <span className="font-normal text-muted-foreground">(optional)</span>
              <Input className={fieldClass} value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="City" maxLength={80} />
            </label>
            <label className="block text-sm font-medium">Difficulty
              <select className={selectClass} value={form.difficulty} onChange={(e) => set("difficulty", e.target.value as typeof form.difficulty)}>
                {difficulties.map((d) => <option key={d}>{d}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium">Result
              <select className={selectClass} value={form.outcome} onChange={(e) => set("outcome", e.target.value as typeof form.outcome)}>
                {outcomes.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium sm:col-span-2">Title
              <Input className={fieldClass} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Sum up your interview in one line" maxLength={160} />
              {errors.title && <span className="mt-1 block text-xs text-destructive">{errors.title}</span>}
            </label>
            <label className="block text-sm font-medium sm:col-span-2">Your experience
              <textarea className="mt-1.5 min-h-32 w-full rounded-md border border-input bg-background p-3 text-sm outline-none focus:ring-1 focus:ring-ring" value={form.body} onChange={(e) => set("body", e.target.value)} placeholder="Rounds, questions asked, and tips for others" maxLength={5000} />
              {errors.body && <span className="mt-1 block text-xs text-destructive">{errors.body}</span>}
            </label>
            <label className="block text-sm font-medium sm:col-span-2">Your name <span className="font-normal text-muted-foreground">(leave blank to post anonymously)</span>
              <Input className={fieldClass} value={form.author_name} onChange={(e) => set("author_name", e.target.value)} placeholder="e.g. Priya S." maxLength={60} />
            </label>
            {errors.form && <p className="text-sm text-destructive sm:col-span-2">{errors.form}</p>}
            <Button type="submit" className="w-full sm:col-span-2" disabled={mutation.isPending}>
              {mutation.isPending ? <><Loader2 className="animate-spin" /> Sending…</> : "Submit for review"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
