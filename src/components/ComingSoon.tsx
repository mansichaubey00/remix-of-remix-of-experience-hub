import { Link } from "@tanstack/react-router";
import { ArrowLeft, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ComingSoon({ label, text, icon: Icon }: { label: string; text: string; icon: LucideIcon }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-foreground">
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-accent text-primary">
          <Icon className="size-7" />
        </span>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight">{label}</h1>
        <p className="mt-3 text-muted-foreground">{text}</p>
        <Button asChild variant="outline" className="mt-8 rounded-full">
          <Link to="/"><ArrowLeft /> Back to home</Link>
        </Button>
      </div>
    </main>
  );
}
