"use client";

import { useEffect } from "react";
import { useSpring, useTrail, animated } from "@react-spring/web";

const heroLines = [
  { text: "CREATING", indent: "" },
  { text: "INTERIORS", indent: "ml-[6%]" },
  { text: "THAT INSPIRE", indent: "" },
];

const propertyTypes = ["APARTMENTS", "HOUSES", "ESTABLISHMENTS"];

export default function Hero() {
  const [trail, trailApi] = useTrail(heroLines.length, () => ({
    from: { opacity: 0, y: 60 },
    config: { tension: 155, friction: 30 },
  }));

  const [ctaSpring, ctaApi] = useSpring(() => ({
    from: { opacity: 0, y: 24 },
    config: { tension: 200, friction: 35 },
  }));

  const [typesSpring, typesApi] = useSpring(() => ({
    from: { opacity: 0, x: 30 },
    config: { tension: 160, friction: 32 },
  }));

  const [bgSpring, bgApi] = useSpring(() => ({
    bgY: 0,
    config: { tension: 500, friction: 60 },
  }));

  useEffect(() => {
    // Staggered entrance
    setTimeout(() => trailApi.start({ opacity: 1, y: 0 }), 300);
    setTimeout(() => ctaApi.start({ opacity: 1, y: 0 }), 900);
    setTimeout(() => typesApi.start({ opacity: 1, x: 0 }), 600);

    // Parallax scroll
    const handleScroll = () =>
      bgApi.start({ bgY: window.scrollY * 0.32, immediate: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [trailApi, ctaApi, typesApi, bgApi]);

  return (
    <section className="relative h-screen overflow-hidden">
      {/* ── Parallax background ── */}
      <animated.div
        className="absolute w-full pointer-events-none"
        style={{
          height: "130%",
          top: "-15%",
          transform: bgSpring.bgY.to((y) => `translateY(${y}px)`),
        }}
      >
        {/* Placeholder — swap for <Image> with real interior photography */}
        <div
          className="w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse at 72% 32%, rgba(218, 202, 180, 0.75) 0%, transparent 52%),
              radial-gradient(ellipse at 22% 78%, rgba(175, 158, 136, 0.55) 0%, transparent 48%),
              linear-gradient(150deg, #c4b8aa 0%, #a89880 38%, #8e7a66 100%)
            `,
          }}
        />
        {/* Subtle architectural lines suggestion */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(90deg, rgba(0,0,0,0) 55%, rgba(180,162,140,0.25) 100%),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 18%,
                rgba(255,255,255,0.03) 18%,
                rgba(255,255,255,0.03) 18.1%
              )
            `,
          }}
        />
        {/* Left dark overlay for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(16,10,4,0.70) 0%, rgba(16,10,4,0.38) 42%, rgba(16,10,4,0.08) 100%)",
          }}
        />
        {/* Bottom gradient */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: "45%",
            background:
              "linear-gradient(to top, rgba(16,10,4,0.45) 0%, transparent 100%)",
          }}
        />
      </animated.div>

      {/* ── Content ── */}
      <div className="relative z-10 h-full flex flex-col justify-between px-8 md:px-16 max-w-[1440px] mx-auto">
        {/* Navbar spacer */}
        <div className="h-24" />

        {/* Main content row */}
        <div className="flex items-end justify-between pb-16 md:pb-20">
          {/* Left: Heading + CTA */}
          <div className="flex-1 max-w-[65%]">
            {/* Eyebrow */}
            <p className="font-sans text-[10px] tracking-[0.3em] text-white/45 uppercase mb-6">
              Interior Design Studio — London
            </p>

            {/* Large headline */}
            <div className="mb-10">
              {trail.map((springs, i) => (
                <animated.div key={i} style={springs}>
                  <span
                    className={`block font-display font-black text-white uppercase leading-[0.86] ${heroLines[i].indent}`}
                    style={{ fontSize: "clamp(3.2rem, 7.5vw, 8.5rem)" }}
                  >
                    {heroLines[i].text}
                  </span>
                </animated.div>
              ))}
            </div>

            {/* CTA */}
            <animated.div
              style={ctaSpring}
              className="flex flex-col sm:flex-row items-start gap-5"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-gold text-white font-display font-bold text-sm tracking-[0.14em] uppercase px-8 py-4 hover:bg-gold/85 transition-colors"
              >
                GET AN ESTIMATE
                <span className="text-base leading-none">→</span>
              </a>
              <div className="flex flex-col justify-center gap-1 pt-1">
                <span className="font-sans text-[10px] tracking-[0.22em] text-white/40 uppercase">
                  Est. 2018
                </span>
                <span className="font-sans text-[10px] tracking-[0.22em] text-white/40 uppercase">
                  Award-winning studio
                </span>
              </div>
            </animated.div>
          </div>

          {/* Right: Property types + script accent */}
          <animated.div
            style={typesSpring}
            className="hidden lg:flex flex-col items-end gap-3 pb-1"
          >
            {propertyTypes.map((type, i) => (
              <span
                key={type}
                className="font-display font-bold text-[11px] tracking-[0.28em] uppercase"
                style={{ color: `rgba(255,255,255,${0.28 + i * 0.06})` }}
              >
                {type}
              </span>
            ))}
            <div className="w-px h-8 bg-white/15 my-1" />
            <span className="font-script text-[1.6rem] text-white/30 italic leading-none">
              interior design
            </span>
          </animated.div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-8 bg-white" />
        <span className="font-sans text-[9px] tracking-[0.35em] text-white uppercase">
          Scroll
        </span>
      </div>
    </section>
  );
}
