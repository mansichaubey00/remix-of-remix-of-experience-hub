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

function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 py-14 lg:px-8">
        <p className="text-center text-xs font-semibold tracking-[0.2em] text-primary">CHOOSE WHERE TO START</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {options.map(({ to, label, title, text, icon: Icon, number }) => (
            <Link
              key={to}
              to={to}
              className="group relative flex min-h-64 flex-col rounded-3xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-80 md:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <span className="font-display text-sm font-semibold text-muted-foreground">{number}</span>
              </div>
              <div className="mt-auto pt-10">
                <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{label}</h2>
                <p className="mt-3 font-medium">{title}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
              <span className="absolute bottom-6 right-6 grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:bottom-7 md:right-7">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
