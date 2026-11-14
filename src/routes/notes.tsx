import { createFileRoute } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";

import { ComingSoon } from "@/components/ComingSoon";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Study Notes — Student Sphere" },
      { name: "description", content: "Subject-wise study notes shared by students, coming soon to Student Sphere." },
      { property: "og:title", content: "Study Notes — Student Sphere" },
      { property: "og:description", content: "Clear, shareable notes for every subject." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingSoon label="Notes" text="Study notes are coming soon." icon={BookOpen} />,
});
