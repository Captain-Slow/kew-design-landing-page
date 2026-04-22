"use client";

import { animated } from "@react-spring/web";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    number: "01",
    title: "INTERIOR DESIGN",
    subtitle: "Residential & Commercial",
    description:
      "Complete interior design solutions tailored to your lifestyle and aesthetic vision — from initial concept and spatial planning through to final styling and delivery.",
    imageBg: "linear-gradient(155deg, #ddd5cc 0%, #c8bfb6 100%)",
  },
  {
    number: "02",
    title: "TURNKEY RENOVATION",
    subtitle: "Full Project Management",
    description:
      "End-to-end renovation services with meticulous attention to detail. We manage every contractor, material, and milestone so you don't have to.",
    imageBg: "linear-gradient(155deg, #d4ccc4 0%, #bfb5a8 100%)",
  },
  {
    number: "03",
    title: "DESIGN CONSULTATION",
    subtitle: "Expert Advisory",
    description:
      "Focused design consultations that equip you with a clear creative direction — material palettes, spatial strategies, and expert guidance at every stage.",
    imageBg: "linear-gradient(155deg, #dbd3ca 0%, #c4b8aa 100%)",
  },
];

function ServiceRow({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const isEven = index % 2 === 0;
  const { ref, springs } = useScrollReveal({ delay: index * 80 });

  return (
    <animated.div
      ref={ref}
      style={springs}
      className="grid grid-cols-1 md:grid-cols-2 border-t border-divider py-14 md:py-18 gap-10 md:gap-0 relative"
    >
      {/* Watermark number */}
      <div
        className="absolute top-6 right-4 font-display font-black leading-none select-none pointer-events-none text-stroke-light opacity-70"
        style={{ fontSize: "clamp(5rem, 12vw, 10rem)" }}
        aria-hidden="true"
      >
        {service.number}
      </div>

      {/* Image column */}
      <div className={`${isEven ? "md:order-1" : "md:order-2"} px-4 md:px-10`}>
        <div className="relative">
          {/* Decorative offset frame */}
          <div
            className="absolute border border-divider pointer-events-none"
            style={{
              top: "-10px",
              left: isEven ? "-10px" : "10px",
              right: isEven ? "10px" : "-10px",
              bottom: "10px",
            }}
          />
          {/* Placeholder image — replace with <Image> when photography is ready */}
          <div
            className="aspect-[4/3] w-full flex items-center justify-center relative"
            style={{ background: service.imageBg }}
          >
            <span className="font-sans text-[10px] tracking-[0.25em] text-white/50 uppercase">
              Project Image
            </span>
          </div>
        </div>
      </div>

      {/* Text column */}
      <div
        className={`${isEven ? "md:order-2" : "md:order-1"} flex flex-col justify-center px-4 md:px-14 lg:px-16`}
      >
        <p className="font-sans text-[10px] tracking-[0.25em] text-warm-gray uppercase mb-4">
          {service.subtitle}
        </p>
        <h3
          className="font-display font-black text-charcoal uppercase leading-[0.88] mb-6"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
        >
          {service.title}
        </h3>
        <div className="w-10 h-px bg-gold mb-6" />
        <p className="font-sans text-warm-gray text-sm leading-relaxed mb-8 max-w-sm">
          {service.description}
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.18em] text-charcoal hover:text-gold transition-colors uppercase w-fit group"
        >
          ENQUIRE NOW
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </animated.div>
  );
}

export default function Services() {
  const { ref: headingRef, springs: headingSprings } = useScrollReveal();

  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section heading */}
        <animated.div ref={headingRef} style={headingSprings} className="mb-6">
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
              SERVICES
            </span>
          </h2>
        </animated.div>

        {/* Service rows */}
        <div>
          {services.map((service, i) => (
            <ServiceRow key={service.number} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
