"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { animated, useSpring } from "@react-spring/web";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const stats = [
  { value: 45, suffix: "+", label: "Design Projects" },
  { value: 8, suffix: "", label: "Years Experience" },
  { value: 20, suffix: "+", label: "Team Members" },
  { value: 100, suffix: "%", label: "Client Satisfaction" },
];

function StatCounter({
  value,
  suffix,
  label,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  delay: number;
}) {
  const hasAnimated = useRef(false);
  const [{ count }, api] = useSpring(() => ({
    count: 0,
    config: { tension: 55, friction: 28 },
  }));

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          setTimeout(() => api.start({ count: value }), delay);
          observer.unobserve(el);
        }
      },
      { rootMargin: "-10% 0%" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [api, value, delay]);

  return (
    <div
      ref={containerRef}
      className="py-5 border-b border-divider last:border-0"
    >
      <div className="flex items-baseline gap-1 mb-1">
        <animated.span
          className="font-display font-black text-charcoal"
          style={{
            fontSize: "clamp(2.2rem, 4vw, 3.4rem)",
            lineHeight: 1,
          }}
        >
          {count.to((n) => Math.round(n))}
        </animated.span>
        <span
          className="font-display font-black text-gold"
          style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
        >
          {suffix}
        </span>
      </div>
      <p className="font-sans text-[11px] tracking-[0.2em] text-warm-gray uppercase">
        {label}
      </p>
    </div>
  );
}

export default function About() {
  const { ref: headingRef, springs: headingSprings } = useScrollReveal();
  const { ref: textRef, springs: textSprings } = useScrollReveal({
    delay: 120,
  });
  const { ref: imgRef, springs: imgSprings } = useScrollReveal({ fromY: 30 });

  return (
    <section
      id="about"
      className="bg-white py-20 md:py-28 relative overflow-hidden"
    >
      {/* K.D watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="font-display font-black"
          style={{
            fontSize: "38vw",
            color: "transparent",
            WebkitTextStroke: "1px rgba(200,188,174,0.13)",
            lineHeight: 1,
            letterSpacing: "-0.02em",
          }}
        >
          K.D
        </span>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative">
        {/* Section heading */}
        <animated.div ref={headingRef} style={headingSprings} className="mb-16">
          <h2 className="font-display font-black uppercase leading-[0.85]">
            <span
              className="block text-charcoal"
              style={{ fontSize: "clamp(3rem, 7vw, 7rem)" }}
            >
              ABOUT
            </span>
            <span
              className="block text-warm-brown"
              style={{
                fontSize: "clamp(3rem, 7vw, 7rem)",
                marginLeft: "clamp(1.5rem, 4vw, 4rem)",
              }}
            >
              COMPANY
            </span>
          </h2>
        </animated.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Stacked photos */}
          <animated.div
            ref={imgRef}
            style={imgSprings}
            className="flex gap-4 lg:gap-6"
          >
            {/* Tall primary photo */}
            <div className="flex-1 relative">
              <div
                className="absolute border border-divider pointer-events-none"
                style={{
                  top: "-8px",
                  left: "-8px",
                  right: "8px",
                  bottom: "8px",
                }}
              />
              {/* Studio photo — Unsplash: Michael Brown */}
              <div className="w-full relative" style={{ aspectRatio: "3/4" }}>
                <Image
                  src="https://images.unsplash.com/photo-1757524522335-02f88c0b09c8?auto=format&fit=crop&w=800&q=80"
                  alt="Modern living room with warm wood accents"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>

            {/* Secondary photo — offset lower */}
            <div className="flex-1 mt-12 relative self-start">
              <div
                className="absolute border border-divider pointer-events-none"
                style={{
                  top: "-8px",
                  left: "8px",
                  right: "-8px",
                  bottom: "8px",
                }}
              />
              {/* Project detail — Unsplash: Alex Tyson */}
              <div className="w-full relative" style={{ aspectRatio: "3/4" }}>
                <Image
                  src="https://images.unsplash.com/photo-1722606487934-5a667d80023e?auto=format&fit=crop&w=800&q=80"
                  alt="Curated living room with art and dining table"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </animated.div>

          {/* Right: Text + stats */}
          <animated.div
            ref={textRef}
            style={textSprings}
            className="flex flex-col justify-center"
          >
            <p className="font-sans text-[11px] tracking-[0.22em] text-warm-gray uppercase mb-6">
              Est. 2018 — London
            </p>
            <h3
              className="font-display font-black text-charcoal uppercase leading-[0.9] mb-6"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
            >
              CRAFTING SPACES THAT REFLECT WHO YOU ARE
            </h3>
            <div className="w-10 h-px bg-gold mb-6" />
            <p className="font-sans text-warm-gray text-sm leading-relaxed mb-12 max-w-md">
              Kew Design is a London-based interior design studio dedicated to
              creating spaces that balance beauty, function, and individual
              character. From concept sketches to final installation, we guide
              every project with precision and a deep respect for how people
              actually live.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-x-8">
              {stats.map((stat, i) => (
                <StatCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  delay={i * 150}
                />
              ))}
            </div>
          </animated.div>
        </div>
      </div>
    </section>
  );
}
