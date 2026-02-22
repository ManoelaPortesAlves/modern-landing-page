import { ProjectCardSkeleton } from "@/components/projects/ProjectCardSkeleton";
import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Container>

      <div className="py-32">

        <div className="grid md:grid-cols-2 gap-8">

          <ProjectCardSkeleton />

          <ProjectCardSkeleton />

        </div>

      </div>

    </Container>
  );
}