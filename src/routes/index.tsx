import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Student Sphere — PYQs, Notes & Placement Stories" },
      { name: "description", content: "Previous year questions, study notes and real placement interview experiences in one place." },
      { property: "og:title", content: "Student Sphere — PYQs, Notes & Placement Stories" },
      { property: "og:description", content: "Pick PYQ, Notes or Placement to start preparing with resources shared by students." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

type Option = {
  to: "/pyq" | "/notes" | "/placement";
  label: string;
  title: string;
  text: string;
  number: string;
  wide?: boolean;
  art: ReactNode;
};

function PyqArt() {
  return (
    <svg viewBox="0 0 120 90" role="img" aria-hidden className="h-full w-full">
      <rect x="14" y="8" width="58" height="74" rx="7" className="fill-card stroke-primary" strokeWidth="2.5" />
      <path d="M58 8h8a7 7 0 0 1 7 7v6H58z" className="fill-accent" />
      <rect x="24" y="26" width="30" height="4.5" rx="2.25" className="fill-primary" />
      <rect x="24" y="38" width="38" height="4" rx="2" className="fill-accent" />
      <rect x="24" y="48" width="34" height="4" rx="2" className="fill-accent" />
      <rect x="24" y="58" width="26" height="4" rx="2" className="fill-accent" />
      <circle cx="86" cy="60" r="19" className="fill-primary" />
      <path d="M78 60l6 6 11-13" className="fill-none stroke-primary-foreground" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="rotate(38 96 22)">
        <rect x="90" y="6" width="10" height="30" rx="2.5" className="fill-primary/25 stroke-primary" strokeWidth="2" />
        <path d="M90 36h10l-5 9z" className="fill-primary" />
      </g>
    </svg>
  );
}

function NotesArt() {
  return (
    <svg viewBox="0 0 120 90" role="img" aria-hidden className="h-full w-full">
      <path d="M60 18c-9-7-20-8-31-6v62c11-2 22-1 31 6z" className="fill-card stroke-primary" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M60 18c9-7 20-8 31-6v62c-11-2-22-1-31 6z" className="fill-accent stroke-primary" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M60 18v62" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" />
      <g className="stroke-primary/45" strokeWidth="2.5" strokeLinecap="round">
        <path d="M36 32h16M36 42h16M36 52h12" />
        <path d="M68 32h16M68 42h16M68 52h12" />
      </g>
      <path d="M78 12v22l6-5 6 5V12z" className="fill-primary" />
      <rect x="24" y="66" width="24" height="5" rx="2.5" className="fill-primary/30" />
    </svg>
  );
}

function PlacementArt() {
  return (
    <svg viewBox="0 0 120 90" role="img" aria-hidden className="h-full w-full">
      <rect x="44" y="10" width="26" height="14" rx="5" className="fill-none stroke-primary" strokeWidth="3" />
      <rect x="14" y="22" width="86" height="56" rx="9" className="fill-primary" />
      <path d="M14 44h86" className="stroke-primary-foreground/30" strokeWidth="2.5" />
      <rect x="50" y="36" width="14" height="14" rx="3.5" className="fill-primary-foreground" />
      <g className="fill-primary-foreground/80">
        <rect x="26" y="56" width="7" height="12" rx="2" />
        <rect x="38" y="50" width="7" height="18" rx="2" />
        <rect x="50" y="60" width="7" height="8" rx="2" />
      </g>
      <path d="M66 66l9-9 6 6 12-14" className="fill-none stroke-primary-foreground" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="93" cy="49" r="3.5" className="fill-primary-foreground" />
    </svg>
  );
}

const options: Option[] = [
  { to: "/pyq", label: "PYQ", title: "Previous year questions", text: "Past exam papers sorted by course and semester.", number: "01", art: <PyqArt /> },
  { to: "/notes", label: "Notes", title: "Study notes", text: "Clear, shareable notes for every subject.", number: "02", art: <NotesArt /> },
  { to: "/placement", label: "Placement", title: "Interview experiences", text: "Real stories from students who cracked the interview.", number: "03", wide: true, art: <PlacementArt /> },
];

const team = ["Mansi", "Shavni", "Pallavi", "Nidhi"];

function Card({ option }: { option: Option }) {
  const { to, label, title, text, number, wide, art } = option;
  return (
    <Link
      to={to}
      className={`group flex flex-col rounded-3xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-7 ${
        wide ? "md:flex-row md:items-center md:gap-10 md:col-span-2" : ""
      }`}
    >
      <div
        className={`grid place-items-center rounded-2xl bg-secondary/60 p-4 transition-colors group-hover:bg-accent ${
          wide ? "h-36 w-full md:h-48 md:w-72 md:shrink-0" : "h-36 w-full"
        }`}
      >
        <div className="h-full w-full max-w-56">{art}</div>
      </div>
      <div className={wide ? "mt-6 flex-1 md:mt-0" : "mt-auto pt-6"}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-display text-sm font-semibold text-muted-foreground">{number}</span>
            <h2 className="mt-1 font-display text-4xl font-bold tracking-tight md:text-5xl">{label}</h2>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <p className={`mt-3 font-medium ${wide ? "md:max-w-md" : ""}`}>{title}</p>
        <p className={`mt-1 text-sm leading-6 text-muted-foreground ${wide ? "md:max-w-md" : ""}`}>{text}</p>
      </div>
    </Link>
  );
}

function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-14 lg:px-8">
        <h1 className="text-center font-display text-5xl font-bold tracking-tight md:text-7xl">Student Sphere</h1>
        <p className="mx-auto mt-4 max-w-xl text-center font-display text-base italic leading-7 text-muted-foreground md:text-lg">
          “Success is the sum of small efforts, repeated day in and day out.”
        </p>
        <p className="mt-1.5 text-center text-xs font-medium tracking-wide text-muted-foreground/80">— Robert Collier</p>
        <p className="mt-8 text-center text-xs font-semibold tracking-[0.2em] text-primary">CHOOSE WHERE TO START</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {options.map((option) => (
            <Card key={option.to} option={option} />
          ))}
        </div>
      </div>

      <footer className="border-t border-border/70 bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 py-6 text-center lg:px-8">
          <p className="text-sm text-muted-foreground">
            Built by{" "}
            {team.map((name, index) => (
              <span key={name}>
                <span className="font-medium text-foreground">{name}</span>
                {index < team.length - 1 && <span className="text-muted-foreground"> · </span>}
              </span>
            ))}
          </p>
          <p className="text-xs text-muted-foreground/80">© 2026 Student Sphere</p>
        </div>
      </footer>
    </main>
  );
}
