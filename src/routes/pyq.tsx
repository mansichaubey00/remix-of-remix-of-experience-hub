import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { isPyqCourseSlug, pyqCourses, pyqCourseDestination, type PyqCourseSlug } from "@/lib/pyq-navigation";

type PyqSearch = { view: "home" | "course"; course?: PyqCourseSlug };

export const Route = createFileRoute("/pyq")({
  validateSearch: (search: Record<string, unknown>): PyqSearch => {
    if (search["view"] === "course" && isPyqCourseSlug(search["course"])) {
      return { view: "course", course: search["course"] };
    }
    return { view: "home" };
  },
  head: () => ({
    meta: [
      { title: "GEU PYQ Vault — Student Sphere" },
      { name: "description", content: "Search Graphic Era courses and browse previous year question papers by course and semester." },
      { property: "og:title", content: "GEU PYQ Vault — Student Sphere" },
      { property: "og:description", content: "Browse the original Graphic Era previous year paper archive without leaving Student Sphere." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,800&family=IBM+Plex+Mono:wght@400&family=IBM+Plex+Sans:wght@400;600&display=swap",
      },
    ],
  }),
  component: PyqPage,
});

function CourseArchive({ slug }: { slug: PyqCourseSlug }) {
  const course = pyqCourses.find((item) => item.slug === slug) ?? pyqCourses[0];
  return (
    <section aria-label={`${course.name} question papers`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-3">
        <Button asChild variant="ghost" size="sm">
          <Link to="/pyq" search={{ view: "home" }}><ChevronLeft />All courses</Link>
        </Button>
        <Button asChild variant="link" size="sm">
          <a href={pyqCourseDestination(slug)} target="_self" referrerPolicy="no-referrer">Open directly <ExternalLink /></a>
        </Button>
      </div>
      <iframe
        key={slug}
        src={pyqCourseDestination(slug)}
        title={`${course.name} previous year question papers`}
        referrerPolicy="no-referrer"
        className="block h-[calc(100dvh-116px)] min-h-[500px] w-full border-0 bg-background"
      />
    </section>
  );
}

function CourseDirectory() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredCourses = pyqCourses.filter((course) =>
    `${course.name} ${course.description}`.toLowerCase().includes(normalizedQuery),
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <input
        aria-label="Search a course"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search a course... (e.g. BCA)"
        className="geu-paper-card w-full max-w-xl px-4 py-3 outline-none placeholder:text-muted-foreground/70 focus:shadow-[4px_4px_0_var(--accent)]"
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <Link
            key={course.slug}
            to="/pyq"
            search={{ view: "course", course: course.slug }}
            className="geu-paper-card geu-paper-card-hover flex h-full flex-col p-5"
          >
            <span className="font-mono text-xs text-muted-foreground">{course.number} / {course.semesters} semesters</span>
            <span className="mt-2 font-display text-3xl font-extrabold">{course.name}</span>
            <span className="mt-1 text-sm text-muted-foreground">{course.description}</span>
            <span className="mt-4 text-sm font-semibold text-accent">Open papers →</span>
          </Link>
        ))}
      </div>
      <footer className="mt-16 border-t border-border pt-6 text-sm text-muted-foreground">
        Student-run archive. Papers are uploaded by the community.
      </footer>
    </div>
  );
}

function PyqPage() {
  const search = Route.useSearch();
  return (
    <main className="geu-pyq min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex min-h-[60px] max-w-6xl items-center gap-3 px-5">
          <Button asChild variant="ghost" size="icon" className="shrink-0" title="Back to Student Sphere">
            <Link to="/" aria-label="Back to Student Sphere"><ChevronLeft /></Link>
          </Button>
          <Button asChild variant="ghost" className="px-0 font-display text-xl font-extrabold hover:bg-transparent">
            <Link to="/pyq" search={{ view: "home" }}>GEU PYQ Vault</Link>
          </Button>
        </div>
      </header>
      {search.view === "course" && search.course ? <CourseArchive slug={search.course} /> : <CourseDirectory />}
    </main>
  );
}
