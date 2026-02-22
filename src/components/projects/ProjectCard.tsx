"use client";

import { Project } from "@/types/project";
import Image from "next/image";
import { motion } from "framer-motion";

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="
        bg-neutral-900
        border border-neutral-800
        rounded-xl
        overflow-hidden
      "
    >
      <div className="relative h-60">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6">

        <h3 className="text-xl font-semibold mb-2">
          {project.title}
        </h3>

        <p className="opacity-70 mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="
                text-xs
                bg-neutral-800
                px-2 py-1
                rounded
              "
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );
}