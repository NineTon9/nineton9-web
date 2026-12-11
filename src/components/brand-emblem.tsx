import Image from "next/image";

/** Present the emblem portion while preserving the original artwork file. */
export function BrandEmblem({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return <span className={`brand-emblem ${className}`} aria-hidden="true"><Image src="/brand/ninetan9-original.jpg" alt="" width={460} height={460} priority={priority} unoptimized /></span>;
}
