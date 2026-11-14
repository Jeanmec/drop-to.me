import Link from "next/link";
import { env } from "@/env";

export default function TermsHeader() {
  return (
    <header className="mx-auto flex max-w-270 items-center justify-between gap-6 pt-6">
      <Link
        href="/"
        className="font-display hover:text-accent text-2xl font-bold tracking-tight"
      >
        {env.NEXT_PUBLIC_WEBSITE_NAME}
      </Link>
      <Link
        href="/"
        className="text-muted decoration-accent/45 hover:text-ink inline-flex min-h-11 items-center text-sm underline underline-offset-4"
      >
        Back to the app
      </Link>
    </header>
  );
}
