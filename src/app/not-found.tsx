import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#080A0D] px-6 py-32">
      <div className="max-w-lg border border-[#C7CDD4]/20 bg-[#11151A] p-8 sm:p-12 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C7CDD4]">
          Error 404 // Route Not Found
        </p>
        <h1 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
          The requested page could not be located.
        </h1>
        <p className="text-sm leading-relaxed text-[#E8EBEF]/80">
          The route may have moved during our platform redesign or does not exist.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-white bg-white px-5 py-2.5 text-sm font-semibold text-[#080A0D] transition-colors hover:bg-[#E8EBEF]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
