import Link from "next/link";
import { SearchX } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-lg content-center px-4">
      <EmptyState icon={SearchX} title="Page not found" description="This page does not exist in the demonstration.">
        <Button asChild><Link href="/">Back to home</Link></Button>
      </EmptyState>
    </main>
  );
}
