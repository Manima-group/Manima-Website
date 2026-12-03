import Image from "next/image";
import Link from "next/link";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3">
      <Image
        src={inverse ? "/images/manima-emblem-white.png" : "/images/manima-emblem.png"}
        alt=""
        width={63}
        height={43}
        priority
        className="h-[42px] w-auto"
      />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.45rem] tracking-[-0.01em] ${inverse ? "text-white" : "text-navy-900"}`}>Manima</span>
        <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${inverse ? "text-white/70" : "text-body"}`}>
          AI-Tech Solutions
        </span>
      </span>
    </Link>
  );
}
