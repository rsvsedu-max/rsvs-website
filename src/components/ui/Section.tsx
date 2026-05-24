import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  alt?: boolean;
  action?: React.ReactNode;
}

export function Section({
  id,
  title,
  subtitle,
  children,
  className,
  alt = false,
  action,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-12 sm:py-16", alt && "bg-surface-alt", className)}
    >
      <Container>
        {(title || subtitle || action) && (
          <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              {title && (
                <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-2 max-w-2xl text-muted">{subtitle}</p>
              )}
            </div>
            {action}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
