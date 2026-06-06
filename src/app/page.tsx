import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  const raw = buttonVariants({ variant: "outline" });
  const merged = cn(buttonVariants({ variant: "outline" }));

  return (
    <main className="flex min-h-screen flex-col gap-8 p-10">
      <section className="space-y-3">
        <h2 className="text-lg font-medium">Button component</h2>

        <div className="flex items-center gap-4">
          <Button variant="outline">Button outline</Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Next.js Link examples</h2>

        <div className="flex items-center gap-4">
          <Link href="#" className={buttonVariants({ variant: "outline" })}>
            Link raw buttonVariants
          </Link>

          <Link href="#" className={cn(buttonVariants({ variant: "outline" }))}>
            Link merged with cn
          </Link>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Plain anchor examples</h2>

        <div className="flex items-center gap-4">
          <a href="/" className={buttonVariants({ variant: "outline" })}>
            Anchor raw buttonVariants
          </a>

          <a href="/" className={cn(buttonVariants({ variant: "outline" }))}>
            Anchor merged with cn
          </a>
        </div>
      </section>

      <section className="space-y-4 text-sm">
        <div>
          <p className="font-medium">Raw buttonVariants output:</p>
          <pre className="whitespace-pre-wrap rounded-md border p-4">{raw}</pre>
        </div>

        <div>
          <p className="font-medium">Merged with cn output:</p>
          <pre className="whitespace-pre-wrap rounded-md border p-4">
            {merged}
          </pre>
        </div>
      </section>
    </main>
  );
}
