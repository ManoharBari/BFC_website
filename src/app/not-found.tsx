import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 pt-20">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl font-black text-foreground">404</h1>
        <h2 className="mt-4 font-display text-3xl font-black uppercase text-foreground">Page not found</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="subscribe-cut inline-flex items-center justify-center bg-primary px-7 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary-strong"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
