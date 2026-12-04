import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-col items-start justify-center gap-6 px-6 py-20 md:px-10">
      <p className="text-sm tracking-[0.18em] text-black/55 uppercase">404</p>
      <h1 className="font-serif text-5xl tracking-tight md:text-7xl">That page is not part of this portfolio.</h1>
      <p className="max-w-2xl text-base leading-8 text-black/72">
        The Framer migration currently covers the public routes carried over into this Next.js build. Try heading back to the homepage or the archive.
      </p>
      <div className="flex gap-3">
        <Link href="/" className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white">Go home</Link>
        <Link href="/archive" className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium">Open archive</Link>
      </div>
    </div>
  );
}
