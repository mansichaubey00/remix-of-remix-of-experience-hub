import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";

import { ComingSoon } from "@/components/ComingSoon";

export const Route = createFileRoute("/pyq")({
  head: () => ({
    meta: [
      { title: "Previous Year Questions — Student Sphere" },
      { name: "description", content: "Previous year question papers for every course, coming soon to Student Sphere." },
      { property: "og:title", content: "Previous Year Questions — Student Sphere" },
      { property: "og:description", content: "Past exam papers sorted by course and semester." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingSoon label="PYQ" text="Previous year question papers are coming soon." icon={FileText} />,
});
