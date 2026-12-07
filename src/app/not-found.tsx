import Link from "next/link";
import { GoEditLogo } from "@/components/goedit/GoEditLogo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-go-bg p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-card border border-go-border">
        <div className="flex justify-center mb-5">
          <GoEditLogo size="md" showTagline />
        </div>
        <span className="inline-block rounded-full bg-go-limeSoft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-go-charcoal">
          404 • Page Not Found
        </span>
        <h1 className="mt-3 text-xl font-bold text-go-charcoal">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-1.5 text-sm text-go-muted">
          The design or page you&apos;re looking for may have moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-go-charcoal px-5 py-2.5 text-xs font-semibold text-white hover:bg-black transition"
          >
            Return to Studio
          </Link>
          <Link
            href="/go-admin"
            className="rounded-xl border border-go-border bg-go-bg px-5 py-2.5 text-xs font-semibold text-go-charcoal hover:bg-go-surfaceAlt transition"
          >
            Go to WP-Admin
          </Link>
        </div>
      </div>
    </div>
  );
}
