import Image from "next/image";
import type { ReactNode } from "react";

export function PageBanner({
  title,
  subtitle,
  image,
  children,
}: {
  title: string;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative w-full min-h-[220px] md:min-h-[280px] bg-intel-midnight overflow-hidden">
      {image && (
        <>
          <Image src={image} alt="" fill className="object-cover opacity-40" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-intel-midnight via-intel-midnight/90 to-intel-midnight/60" />
        </>
      )}
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-16 py-14 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-white">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-lg text-white/80">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
