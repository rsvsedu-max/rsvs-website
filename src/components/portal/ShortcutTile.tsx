import Link from "next/link";
import { Card } from "@/components/ui/Card";

interface ShortcutTileProps {
  href: string;
  title: string;
  description: string;
  icon: string;
}

export function ShortcutTile({ href, title, description, icon }: ShortcutTileProps) {
  return (
    <Link href={href}>
      <Card className="h-full p-4 transition-transform hover:-translate-y-0.5 sm:p-5">
        <span className="text-2xl" aria-hidden>{icon}</span>
        <h3 className="mt-3 font-display font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </Card>
    </Link>
  );
}
