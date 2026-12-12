import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col items-start justify-center pt-28">
      <p className="eyebrow">Off the map</p>
      <h1 className="h-section mt-5">This page took a wrong turn.</h1>
      <Link href="/#packages" className="btn-dark mt-8">See all packages</Link>
    </section>
  );
}
