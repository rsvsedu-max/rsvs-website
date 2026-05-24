import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

interface HeroProps {
  title: string;
  tagline?: string | null;
}

export function Hero({ title, tagline }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-dark text-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
      <Container className="relative py-16 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Welcome to
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {tagline && (
            <p className="mt-5 text-lg text-white/90 sm:text-xl">{tagline}</p>
          )}
          <p className="mt-4 text-base text-white/80">
            School foundations, professional courses, and career guidance — learn online or on campus with expert faculty.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/courses" variant="secondary" size="lg">
              Explore Courses
            </Button>
            <Button
              href="/admission"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              Register Now
            </Button>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:mt-16">
          {[
            { value: "15+", label: "Years of excellence" },
            { value: "5000+", label: "Alumni" },
            { value: "20+", label: "Courses" },
            { value: "50+", label: "Expert faculty" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-4 text-center backdrop-blur sm:px-5"
            >
              <p className="font-display text-2xl font-bold text-accent-light sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
