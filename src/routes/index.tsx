import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  GraduationCap,
  Bookmark,
  BriefcaseBusiness,
  Clock3,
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
  course: Course;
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

const courses = ["B.Tech", "M.Tech", "BCA", "MCA", "BBA", "MBA", "Journalism"] as const;
type Course = (typeof courses)[number];

const companiesByCourse: Record<Course, string[]> = {
  "B.Tech": ["Google", "Microsoft", "TCS", "Infosys"],
  "M.Tech": ["Amazon", "Qualcomm", "Intel"],
  BCA: ["Wipro", "HCLTech", "Cognizant"],
  MCA: ["Accenture", "Capgemini", "Tech Mahindra"],
  BBA: ["Deloitte", "EY", "HDFC Bank"],
  MBA: ["McKinsey", "Hindustan Unilever", "Goldman Sachs"],
  Journalism: ["The Hindu", "NDTV", "Times of India"],
};

const experiences: Experience[] = [
  { id: 1, company: "Google", course: "B.Tech", mark: "G", role: "Software Engineer Intern", location: "Bengaluru", title: "Two coding rounds and a friendly Googleyness chat", excerpt: "Both technical rounds were on arrays and graphs. Interviewers cared more about how I explained my approach than finishing fast.", author: "Rahul M.", date: "2 days ago", difficulty: "Hard", outcome: "Offer", helpful: 312, featured: true },
  { id: 2, company: "TCS", course: "B.Tech", mark: "T", role: "Assistant System Engineer", location: "Pune", title: "TCS NQT followed by a short technical and HR round", excerpt: "The aptitude test was time-bound, so practice speed. The technical round covered my final-year project and basic DBMS questions.", author: "Sneha P.", date: "3 days ago", difficulty: "Easy", outcome: "Offer", helpful: 241 },
  { id: 3, company: "Amazon", course: "M.Tech", mark: "A", role: "SDE I", location: "Hyderabad", title: "Leadership principles mattered as much as the code", excerpt: "Every round had one coding question and two behavioural questions. Prepare STAR stories for each leadership principle.", author: "Karthik S.", date: "5 days ago", difficulty: "Hard", outcome: "Final round", helpful: 228 },
  { id: 4, company: "Qualcomm", course: "M.Tech", mark: "Q", role: "Embedded Engineer", location: "Bengaluru", title: "Deep dive into C, operating systems and my thesis", excerpt: "They asked about pointers, memory layout and interrupts. Half the panel discussion was about my M.Tech research.", author: "Divya R.", date: "1 week ago", difficulty: "Medium", outcome: "Offer", helpful: 154 },
  { id: 5, company: "Wipro", course: "BCA", mark: "W", role: "Project Engineer", location: "Chennai", title: "Online test, essay writing and a relaxed interview", excerpt: "The essay round surprised me, so keep your writing sharp. The interview covered Java basics and why I chose BCA.", author: "Aman K.", date: "4 days ago", difficulty: "Easy", outcome: "Offer", helpful: 187 },
  { id: 6, company: "Accenture", course: "MCA", mark: "A", role: "Associate Software Engineer", location: "Gurugram", title: "Cognitive test, coding round and a communication check", excerpt: "The coding round had two easy-to-medium problems. The communication assessment was short but you must speak clearly.", author: "Neha G.", date: "6 days ago", difficulty: "Medium", outcome: "Offer", helpful: 169 },
  { id: 7, company: "Deloitte", course: "BBA", mark: "D", role: "Business Analyst", location: "Mumbai", title: "Group discussion decided most of the shortlist", excerpt: "The GD topic was on digital payments. Speaking early with a clear structure helped. The final round was a short case.", author: "Ishita V.", date: "1 week ago", difficulty: "Medium", outcome: "Offer", helpful: 143 },
  { id: 8, company: "McKinsey", course: "MBA", mark: "M", role: "Business Analyst", location: "Delhi", title: "Three case interviews with a strong focus on structure", excerpt: "Practice market-sizing and profitability cases out loud. The partner round tested how I handle pushback on my numbers.", author: "Arjun T.", date: "2 weeks ago", difficulty: "Hard", outcome: "Final round", helpful: 276 },
  { id: 9, company: "Hindustan Unilever", course: "MBA", mark: "H", role: "Management Trainee", location: "Mumbai", title: "Case, GD and a long conversation about sales", excerpt: "They wanted proof I would enjoy field work. Have a story ready about leading a team under pressure.", author: "Pooja N.", date: "2 weeks ago", difficulty: "Medium", outcome: "Offer", helpful: 198 },
  { id: 10, company: "The Hindu", course: "Journalism", mark: "H", role: "Trainee Reporter", location: "Chennai", title: "A writing test on a live news story and an editor panel", excerpt: "We had one hour to write a 400-word report from raw notes. The editors asked about sources and fact-checking habits.", author: "Meera J.", date: "5 days ago", difficulty: "Medium", outcome: "Offer", helpful: 132 },
  { id: 11, company: "NDTV", course: "Journalism", mark: "N", role: "Content Producer", location: "Noida", title: "Script writing task and an on-camera voice test", excerpt: "Bring a portfolio of published work. The voice test was short, but they cared a lot about clear pronunciation.", author: "Rohan D.", date: "1 week ago", difficulty: "Easy", outcome: "Final round", helpful: 118 },
];

const trending = [
  { company: "Google", count: "1.2k", change: "+18%", mark: "G" },
  { company: "McKinsey", count: "948", change: "+12%", mark: "M" },
  { company: "TCS", count: "764", change: "+9%", mark: "T" },
  { company: "The Hindu", count: "412", change: "+7%", mark: "H" },
];

function Index() {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState<"course" | "company">("course");
  const [course, setCourse] = useState<Course | null>(null);
  const [company, setCompany] = useState<string | null>(null);

  const companyOptions = course ? companiesByCourse[course] : courses.flatMap((item) => companiesByCourse[item]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const matches = experiences.filter(
      (item) =>
        (!course || item.course === course) &&
        (!company || item.company === company) &&
        [item.company, item.course, item.role, item.location, item.title].some((value) =>
          value.toLowerCase().includes(normalized),
        ),
    );
    return [...matches].sort((a, b) => b.helpful - a.helpful);
  }, [query, course, company]);

  return (
    <main className="min-h-screen bg-background text-foreground">

      <section id="top" className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-5 gap-1.5 border border-border bg-background text-foreground">
              <TrendingUp className="size-3.5 text-primary" /> 12,000+ stories shared
            </Badge>
            <div className="mt-8 flex flex-wrap gap-2.5" aria-label="Quick actions">
              <Button variant="outline" size="lg" className="border-border bg-background px-5 shadow-sm hover:bg-secondary" onClick={() => setShowFilters((value) => !value)}>
                <SlidersHorizontal /> Sort
              </Button>
              <Button size="lg" className="px-5" onClick={() => setShareOpen(true)}>
                <Sparkles /> Share experience
              </Button>
            </div>
            {showFilters && (
              <div className="mt-4 max-w-2xl rounded-lg border border-border bg-background p-4 shadow-sm">
                <div className="flex gap-1 rounded-md bg-secondary p-1" role="tablist" aria-label="Sort by">
                  {(["course", "company"] as const).map((option) => (
                    <button
                      key={option}
                      role="tab"
                      aria-selected={sortBy === option}
                      onClick={() => setSortBy(option)}
                      className={`flex-1 rounded px-3 py-1.5 text-sm font-medium capitalize transition-colors ${sortBy === option ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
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
            <div className="mt-5 flex max-w-2xl items-center rounded-lg border border-input bg-background p-2 shadow-sm focus-within:ring-2 focus-within:ring-ring/30">
              <Search className="ml-2 size-5 shrink-0 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search companies or courses"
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
                          <span className="flex items-center gap-1"><GraduationCap className="size-3.5" />{experience.course}</span>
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
                <p className="mt-1 text-sm text-muted-foreground">Try another course, company or search.</p>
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