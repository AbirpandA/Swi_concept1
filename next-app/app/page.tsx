import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center py-12">
      <Image src="/next.svg" alt="Next.js" width={120} height={28} priority />

      <h1 className="mt-6 text-3xl font-bold">Rendering Modes - Concept 1</h1>
      <p className="mt-2 text-zinc-600">Explore SSG, SSR and ISR examples built with the App Router.</p>

      <div className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        <Link href="/static-page" className="rounded-lg border p-6 text-center hover:shadow-lg">
          <h2 className="text-lg font-semibold">Static (SSG)</h2>
          <p className="mt-2 text-sm text-zinc-600">Pre-rendered at build time — fast and cacheable.</p>
        </Link>

        <Link href="/dynamic-page" className="rounded-lg border p-6 text-center hover:shadow-lg">
          <h2 className="text-lg font-semibold">Dynamic (SSR)</h2>
          <p className="mt-2 text-sm text-zinc-600">Rendered on every request — fresh data for each user.</p>
        </Link>

        <Link href="/hybrid-page" className="rounded-lg border p-6 text-center hover:shadow-lg">
          <h2 className="text-lg font-semibold">Hybrid (ISR)</h2>
          <p className="mt-2 text-sm text-zinc-600">Static with periodic revalidation (revalidate = 60s).</p>
        </Link>
      </div>

      <div className="mt-8 text-sm text-zinc-500">Use the header nav to jump between pages anytime.</div>
    </div>
  );
}
