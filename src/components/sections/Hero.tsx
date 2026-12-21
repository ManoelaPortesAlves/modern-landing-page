"use client";

import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <Image
        src="/images/city-2.png"
        alt=""
        fill
        sizes="100vw"
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Frontend Engineer
        </h1>

        <p className="text-xl opacity-80 max-w-xl mx-auto">
          Building modern, scalable and performant web applications
        </p>
      </div>
    </section>
  );
}
