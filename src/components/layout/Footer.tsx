import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

interface FooterProps {
  instituteName?: string;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
}

export function Footer({
  instituteName = siteConfig.name,
  address,
  phone,
  email,
}: FooterProps) {
  return (
    <footer className="mt-auto border-t border-border bg-primary text-white">
      <Container className="py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <p className="font-display text-xl font-bold">{instituteName}</p>
            <p className="mt-3 max-w-md text-sm text-white/80">
              {siteConfig.description}
            </p>
          </div>
          <div>
            <p className="font-semibold">Quick Links</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-accent-light">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {address && <li>{address}</li>}
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-accent-light">
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="hover:text-accent-light">
                    {email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 text-sm text-white/70 sm:flex-row">
          <p>© {new Date().getFullYear()} {instituteName}. All rights reserved.</p>
          <div className="flex gap-4">
            <a href={siteConfig.social.facebook} className="hover:text-accent-light" target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <a href={siteConfig.social.instagram} className="hover:text-accent-light" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={siteConfig.social.youtube} className="hover:text-accent-light" target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
