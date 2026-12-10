import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, BriefcaseBusiness, FileText, type LucideIcon } from "lucide-react";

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
  icon: LucideIcon;
  number: string;
};

const options: Option[] = [
  { to: "/pyq", label: "PYQ", title: "Previous year questions", text: "Past exam papers sorted by course and semester.", icon: FileText, number: "01" },
  { to: "/notes", label: "Notes", title: "Study notes", text: "Clear, shareable notes for every subject.", icon: BookOpen, number: "02" },
  { to: "/placement", label: "Placement", title: "Interview experiences", text: "Real stories from students who cracked the interview.", icon: BriefcaseBusiness, number: "03" },
];

const team = ["Mansi", "Shavni", "Pallavi", "Nidhi"];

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
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {options.map(({ to, label, title, text, icon: Icon, number }) => (
            <Link
              key={to}
              to={to}
              className="group flex min-h-64 flex-col rounded-3xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-80 md:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <span className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
              <div className="mt-auto pt-10">
                <span className="font-display text-sm font-semibold text-muted-foreground">{number}</span>
                <h2 className="mt-1 font-display text-4xl font-bold tracking-tight md:text-5xl">{label}</h2>
                <p className="mt-3 font-medium">{title}</p>
                <p className="mt-1 min-h-12 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            </Link>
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
