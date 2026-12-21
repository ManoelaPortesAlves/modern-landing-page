import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "parallax",
    title: "Parallax Landing Page",
    description:
      "Modern landing page with parallax animations using Next.js and Framer Motion.",
    image: "/images/city-1.png",
    tech: ["Next.js", "TypeScript", "Framer Motion", "Tailwind"],
    github: "https://github.com/ManoelaPortesAlves/modern-landing-page",
  },
  {
    id: "dashboard",
    title: "SaaS Dashboard",
    github: "https://github.com/ManoelaPortesAlves/saas-finance-dashboard",
    description:
      "Dashboard interface with reusable components and scalable architecture.",
    image: "/images/city-2.png",
    tech: ["Next.js", "TypeScript", "Tailwind"],
  },
];
