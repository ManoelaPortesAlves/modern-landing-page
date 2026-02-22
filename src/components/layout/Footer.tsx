import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <Container>

        <div className="flex justify-between">

          <span>
            © 2026 Manoela Portes Alves
          </span>

          <span>
            Built with Next.js
          </span>

        </div>

      </Container>
    </footer>
  );
}