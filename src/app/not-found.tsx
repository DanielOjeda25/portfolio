import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">This address does not exist or has moved.</p>
      <Button asChild className="w-fit">
        <Link href="/">Go to the home page</Link>
      </Button>
    </main>
  );
}
