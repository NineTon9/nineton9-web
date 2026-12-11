import Image from "next/image";
import { BrandEmblem } from "./brand-emblem";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  const logo = process.env.NEXT_PUBLIC_BRAND_LOGO;
  return (
    <a
      className="brand"
      href="#home"
      aria-label="NineTan9 home"
      onClick={onNavigate}
    >
      {logo?.startsWith("/") && !logo.startsWith("//") ? (
        <Image
          className="brand-original"
          src={logo}
          width={40}
          height={40}
          alt=""
          unoptimized
        />
      ) : (
        <BrandEmblem />
      )}
      <span>
        NineTan<span className="brand-nine">9</span>
        <small>ENGINEERING COMMUNITY</small>
      </span>
    </a>
  );
}
export function ExternalLink({
  href,
  children,
  className = "text-link",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
export function SectionHeading({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number} /</span> {label}
        </p>
        <h2>{title}</h2>
      </div>
      {children && <div className="section-intro">{children}</div>}
    </div>
  );
}
