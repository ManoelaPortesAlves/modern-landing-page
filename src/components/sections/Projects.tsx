import { Container } from "@/components/ui/Container";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function Projects() {
  return (
    <section className="py-32 bg-black text-white">

      <Container>

        <div className="mb-16 text-center">

          <h2 className="text-4xl md:text-5xl font-bold">
            Projects
          </h2>

          <p className="opacity-60 mt-4">
            Some of my recent work
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}