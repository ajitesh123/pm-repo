import Link from "next/link";
import { LogoMark } from "@/components/site/Logo";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center">
      <LogoMark className="h-24 w-24" />
      <h1 className="display mt-8 text-5xl font-semibold">This page flew the nest.</h1>
      <p className="mt-4 text-lg text-ink-soft">Let’s structure this: it’s either moved, or it never existed.</p>
      <Link href="/" className="mt-8 rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:bg-accent">
        Back to the homepage
      </Link>
    </div>
  );
}
