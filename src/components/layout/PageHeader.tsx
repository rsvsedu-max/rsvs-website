import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="border-b border-border bg-gradient-to-br from-primary to-primary-dark text-white">
      <Container className="py-10 sm:py-14">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">{title}</h1>
        {description && (
          <p className="mt-3 max-w-2xl text-base text-white/85 sm:text-lg">{description}</p>
        )}
      </Container>
    </div>
  );
}
