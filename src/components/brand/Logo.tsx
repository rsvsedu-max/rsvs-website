import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const LOGO_PATH = "/images/rsvs-logo.png";

type LogoVariant = "header" | "login" | "sidebar";

const sizes: Record<LogoVariant, { width: number; height: number }> = {
  header: { width: 200, height: 50 },
  login: { width: 300, height: 80 },
  sidebar: { width: 180, height: 50 },
};

interface LogoProps {
  variant?: LogoVariant;
  href?: string;
  className?: string;
  priority?: boolean;
}

export function Logo({
  variant = "header",
  href = "/",
  className = "",
  priority = false,
}: LogoProps) {
  const { width, height } = sizes[variant];

  const image = (
    <Image
      src={LOGO_PATH}
      alt={siteConfig.name}
      width={width}
      height={height}
      priority={priority}
      className={`bg-transparent object-contain object-left ${className}`}
      style={{ width, height, maxWidth: width, maxHeight: height }}
    />
  );

  if (!href) {
    return (
      <span
        className="inline-flex shrink-0 items-center bg-transparent"
        style={{ width, height }}
      >
        {image}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
      style={{ width, height }}
    >
      {image}
    </Link>
  );
}
