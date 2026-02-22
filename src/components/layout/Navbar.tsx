"use client";

import { Container } from "@/components/ui/Container";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      animate={{
        backgroundColor: scrolled
          ? "rgba(0,0,0,0.8)"
          : "rgba(0,0,0,0.3)",
        backdropFilter: scrolled
          ? "blur(12px)"
          : "blur(0px)",
      }}
      transition={{ duration: 0.3 }}
      className="
        fixed
        top-0
        w-full
        z-50
        border-b border-white/10
      "
    >
      <Container>

        <div className="flex justify-between items-center py-4 text-white">

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-semibold"
          >
            Manoela Portes
          </motion.span>

          <div className="flex gap-6">

            <NavItem label="Home" />

            <NavItem label="Projects" />

          </div>

        </div>

      </Container>
    </motion.header>
  );
}

function NavItem({ label }: { label: string }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      className="opacity-80 hover:opacity-100 transition"
    >
      {label}
    </motion.button>
  );
}