import { Container } from "@/components/ui/Container";

export function Features() {
  return (
    <section className="py-32 bg-neutral-950 text-white">

      <Container>

        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">
            Features
          </h2>

          <p className="opacity-60 mt-4">
            Built with modern frontend architecture
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">

          <Feature
            title="Modern Stack"
            description="Next.js, TypeScript, Framer Motion and Tailwind"
          />

          <Feature
            title="High Performance"
            description="Optimized rendering and smooth animations"
          />

          <Feature
            title="Scalable Architecture"
            description="Professional and maintainable structure"
          />

        </div>

      </Container>

    </section>
  );
}

function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 rounded-xl bg-neutral-900 border border-neutral-800">

      <h3 className="text-xl font-semibold mb-3">
        {title}
      </h3>

      <p className="opacity-70">
        {description}
      </p>

    </div>
  );
}