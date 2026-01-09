import Link from "next/link";
import { Header } from "@/components/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-8 text-muted-foreground">
          The video you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-block rounded-lg bg-foreground px-6 py-3 text-background transition-colors hover:bg-foreground/90"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}



