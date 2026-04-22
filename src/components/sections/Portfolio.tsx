"use client";

import { animated } from "@react-spring/web";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  {
    number: "01",
    title: "RIVERSIDE APARTMENT",
    category: "Residential Interior",
    location: "Kew, London",
    area: "120 m²",
    duration: "3 months",
    description:
      "A serene apartment transformation featuring bespoke joinery, layered warm textures, and a restrained palette of stone, linen, and aged brass.",
    mainBg: "linear-gradient(145deg, #d4cdc6 0%, #bfb5aa 100%)",
    galleryBgs: [
      "linear-gradient(145deg, #ccc5be 0%, #b8b0a6 100%)",
      "linear-gradient(145deg, #c8c2bb 0%, #b4ada4 100%)",
      "linear-gradient(145deg, #d0c9c2 0%, #bbb4ac 100%)",
    ],
  },
  {
    number: "02",
    title: "THE GROVE HOUSE",
    category: "Residential Interior",
    location: "Richmond, Surrey",
    area: "280 m²",
    duration: "6 months",
    description:
      "A family home redesign that weaves contemporary finishes with organic materials — open-plan living spaces that invite both calm and connection.",
    mainBg: "linear-gradient(145deg, #c8c2bc 0%, #b0a89e 100%)",
    galleryBgs: [
      "linear-gradient(145deg, #c4beb8 0%, #aca6a0 100%)",
      "linear-gradient(145deg, #ccc6c0 0%, #b4ada8 100%)",
      "linear-gradient(145deg, #c0bab4 0%, #a8a29c 100%)",
    ],
  },
  {
    number: "03",
    title: "MAYFAIR PENTHOUSE",
    category: "Luxury Residential",
    location: "Mayfair, London",
    area: "350 m²",
    duration: "8 months",
    description:
      "A premium penthouse defined by bespoke millwork, statement lighting, and curated art — a considered expression of refined contemporary luxury.",
    mainBg: "linear-gradient(145deg, #dcd4cc 0%, #c4b8ac 100%)",
    galleryBgs: [
      "linear-gradient(145deg, #d4ccc4 0%, #bcb4ac 100%)",
      "linear-gradient(145deg, #d8d0c8 0%, #c0b8b0 100%)",
      "linear-gradient(145deg, #d0c8c0 0%, #b8b0a8 100%)",
    ],
  },
];

function ProjectRow({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { ref, springs } = useScrollReveal({ delay: 60 });

  return (
    <animated.div
      ref={ref}
      style={springs}
      className="border-t border-divider pt-12 pb-16"
    >
      {/* Project header row */}
      <div className="flex items-start justify-between mb-10 gap-4">
        <div className="flex items-start gap-5">
          <span
            className="font-display font-black text-stroke-light leading-none shrink-0 mt-1"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            aria-hidden="true"
          >
            {project.number}
          </span>
          <div>
            <p className="font-sans text-[10px] tracking-[0.22em] text-warm-gray uppercase mb-2">
              {project.category}
            </p>
            <h3
              className="font-display font-black text-charcoal uppercase leading-[0.9]"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
            >
              {project.title}
            </h3>
          </div>
        </div>

        {/* Meta */}
        <div className="hidden md:grid grid-cols-3 gap-8 text-right shrink-0">
          {[
            { label: "Location", value: project.location },
            { label: "Area", value: project.area },
            { label: "Duration", value: project.duration },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-sans text-[10px] tracking-[0.18em] text-warm-gray/70 uppercase mb-1">
                {item.label}
              </p>
              <p className="font-sans text-[12px] font-semibold text-charcoal tracking-wide">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Main image + description row */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-10 mb-5">
        {/* Feature image */}
        <div
          className={`md:col-span-3 relative ${index % 2 !== 0 ? "md:order-2" : ""}`}
        >
          <div
            className="absolute border border-divider pointer-events-none"
            style={{
              top: "-8px",
              left: index % 2 === 0 ? "-8px" : "8px",
              right: index % 2 === 0 ? "8px" : "-8px",
              bottom: "8px",
            }}
          />
          {/* Placeholder — replace with actual project photography */}
          <div
            className="w-full aspect-[16/10] flex items-center justify-center relative"
            style={{ background: project.mainBg }}
          >
            <span className="font-sans text-[10px] tracking-[0.22em] text-white/50 uppercase">
              Feature Image
            </span>
          </div>
        </div>

        {/* Description */}
        <div
          className={`md:col-span-2 flex flex-col justify-end ${index % 2 !== 0 ? "md:order-1" : ""}`}
        >
          <div className="w-8 h-px bg-gold mb-5" />
          <p className="font-sans text-warm-gray text-sm leading-relaxed mb-8">
            {project.description}
          </p>
          {/* Mobile meta */}
          <div className="grid grid-cols-3 gap-4 md:hidden mb-6">
            {[
              { label: "Location", value: project.location },
              { label: "Area", value: project.area },
              { label: "Duration", value: project.duration },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-sans text-[9px] tracking-[0.15em] text-warm-gray/60 uppercase mb-0.5">
                  {item.label}
                </p>
                <p className="font-sans text-[11px] font-semibold text-charcoal">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.18em] text-charcoal hover:text-gold transition-colors uppercase w-fit group"
          >
            VIEW PROJECT
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>

      {/* Gallery row */}
      <div className="grid grid-cols-3 gap-3 md:gap-4">
        {project.galleryBgs.map((bg, i) => (
          <div
            key={i}
            className="aspect-[4/3] flex items-center justify-center"
            style={{ background: bg }}
          >
            <span className="font-sans text-[9px] tracking-[0.2em] text-white/40 uppercase">
              Detail {i + 1}
            </span>
          </div>
        ))}
      </div>
    </animated.div>
  );
}

export default function Portfolio() {
  const { ref: headingRef, springs: headingSprings } = useScrollReveal();

  return (
    <section id="portfolio" className="bg-white py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section heading */}
        <animated.div ref={headingRef} style={headingSprings} className="mb-10">
          <h2 className="font-display font-black uppercase leading-[0.85]">
            <span
              className="block text-charcoal"
              style={{ fontSize: "clamp(3rem, 7vw, 7rem)" }}
            >
              OUR
            </span>
            <span
              className="block text-warm-brown"
              style={{
                fontSize: "clamp(3rem, 7vw, 7rem)",
                marginLeft: "clamp(1.5rem, 4vw, 4rem)",
              }}
            >
              PORTFOLIO
            </span>
          </h2>
        </animated.div>

        {/* Projects */}
        {projects.map((project, i) => (
          <ProjectRow key={project.number} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
