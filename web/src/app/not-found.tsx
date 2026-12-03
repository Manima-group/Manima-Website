import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="py-24">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">Error 404</p>
          <h1 className="display mt-3 text-[2.6rem] text-ink sm:text-5xl">This page could not be found.</h1>
          <p className="mt-5 text-lg text-body">The link may be out of date. These pages may help:</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">Home</Link>
            <Link href="/services" className="btn btn-secondary">Services</Link>
            <Link href="/contact" className="btn btn-secondary">Contact</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
