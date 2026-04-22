"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { animated } from "@react-spring/web";
import { Turnstile } from "@marsidev/react-turnstile";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { leadSchema, type LeadFormData } from "@/lib/validations";

const projectTypes = [
  { value: "residential", label: "Residential Interior" },
  { value: "commercial", label: "Commercial Interior" },
  { value: "renovation", label: "Full Renovation" },
  { value: "consultancy", label: "Design Consultancy" },
  { value: "other", label: "Other / Not Sure Yet" },
];

const budgetRanges = [
  { value: "under-20k", label: "Under £20,000" },
  { value: "20k-50k", label: "£20,000 – £50,000" },
  { value: "50k-100k", label: "£50,000 – £100,000" },
  { value: "100k-250k", label: "£100,000 – £250,000" },
  { value: "over-250k", label: "Over £250,000" },
  { value: "tbd", label: "TBD / Flexible" },
];

function EnquiryForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: { turnstileToken: "" },
  });

  const onSubmit = async (data: LeadFormData) => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok) {
        setErrorMessage(json.error ?? "Something went wrong.");
        setStatus("error");
        return;
      }
      setStatus("success");
      reset();
    } catch {
      setErrorMessage("Network error. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6 text-center">
        <div className="w-16 h-px bg-gold" />
        <h3
          className="font-display font-black text-charcoal uppercase"
          style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}
        >
          THANK YOU
        </h3>
        <p className="font-sans text-warm-gray text-sm max-w-sm leading-relaxed">
          We&apos;ve received your enquiry and will be in touch within one
          working day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="font-sans text-[11px] font-semibold tracking-[0.18em] text-gold hover:text-charcoal transition-colors uppercase mt-2"
        >
          SEND ANOTHER ENQUIRY
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
      {/* Row 1: Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label
            htmlFor="name"
            className="font-sans text-[10px] tracking-[0.2em] text-warm-gray uppercase"
          >
            Full Name <span className="text-gold">*</span>
          </Label>
          <Input
            id="name"
            placeholder="Jane Smith"
            {...register("name")}
            className="rounded-none border-divider focus-visible:ring-gold h-11"
          />
          {errors.name && (
            <p className="font-sans text-[11px] text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="font-sans text-[10px] tracking-[0.2em] text-warm-gray uppercase"
          >
            Email Address <span className="text-gold">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="jane@example.com"
            {...register("email")}
            className="rounded-none border-divider focus-visible:ring-gold h-11"
          />
          {errors.email && (
            <p className="font-sans text-[11px] text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Phone + Project Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label
            htmlFor="phone"
            className="font-sans text-[10px] tracking-[0.2em] text-warm-gray uppercase"
          >
            Phone Number
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+44 20 1234 5678"
            {...register("phone")}
            className="rounded-none border-divider focus-visible:ring-gold h-11"
          />
        </div>
        <div className="space-y-2">
          <Label className="font-sans text-[10px] tracking-[0.2em] text-warm-gray uppercase block">
            Project Type
          </Label>
          <Controller
            name="projectType"
            control={control}
            render={({ field }) => (
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger className="rounded-none border-divider focus-visible:ring-gold h-11 w-full">
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>

      {/* Row 3: Budget */}
      <div className="space-y-2">
        <Label className="font-sans text-[10px] tracking-[0.2em] text-warm-gray uppercase block">
          Approximate Budget
        </Label>
        <Controller
          name="budget"
          control={control}
          render={({ field }) => (
            <Select value={field.value ?? ""} onValueChange={field.onChange}>
              <SelectTrigger className="rounded-none border-divider focus-visible:ring-gold h-11 w-full sm:w-1/2">
                <SelectValue placeholder="Select a range" />
              </SelectTrigger>
              <SelectContent>
                {budgetRanges.map((range) => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      {/* Row 4: Message */}
      <div className="space-y-2">
        <Label
          htmlFor="message"
          className="font-sans text-[10px] tracking-[0.2em] text-warm-gray uppercase"
        >
          Tell Us About Your Project
        </Label>
        <Textarea
          id="message"
          placeholder="Describe your space, vision, and any specific requirements…"
          rows={5}
          {...register("message")}
          className="rounded-none border-divider focus-visible:ring-gold resize-none"
        />
      </div>

      {/* Turnstile */}
      <div>
        <Turnstile
          siteKey={
            process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ??
            "1x00000000000000000000AA"
          }
          onSuccess={(token) => setValue("turnstileToken", token)}
          onError={() => setValue("turnstileToken", "")}
          onExpire={() => setValue("turnstileToken", "")}
        />
        {errors.turnstileToken && (
          <p className="font-sans text-[11px] text-red-500 mt-1">
            {errors.turnstileToken.message}
          </p>
        )}
      </div>

      {/* Error banner */}
      {status === "error" && errorMessage && (
        <p className="font-sans text-[12px] text-red-500 bg-red-50 border border-red-100 px-4 py-3">
          {errorMessage}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-3 bg-gold text-white font-display font-bold text-sm tracking-[0.14em] uppercase px-10 py-4 hover:bg-gold/85 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "SENDING…" : "SEND ENQUIRY"}
        {status !== "loading" && (
          <span className="text-base leading-none">→</span>
        )}
      </button>
    </form>
  );
}

export default function ContactCTA() {
  const { ref: ctaRef, springs: ctaSprings } = useScrollReveal({ fromY: 40 });
  const { ref: formRef, springs: formSprings } = useScrollReveal({
    delay: 100,
    fromY: 32,
  });

  return (
    <section id="contact">
      {/* ── Top: Visual CTA block ── */}
      <div
        className="relative overflow-hidden"
        style={{ backgroundColor: "#a49080" }}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Photo + vertical label */}
            <div className="flex gap-6 items-stretch">
              {/* Vertical text */}
              <div className="hidden sm:flex flex-col items-center justify-center shrink-0">
                <span
                  className="writing-vertical font-sans text-[10px] tracking-[0.28em] text-white/40 uppercase"
                  style={{ letterSpacing: "0.28em" }}
                >
                  CONTACT US TO DISCUSS YOUR PROJECT
                </span>
              </div>
              {/* Styled room image placeholder */}
              <div className="flex-1 relative">
                <div
                  className="absolute border border-white/20 pointer-events-none"
                  style={{
                    top: "-8px",
                    left: "8px",
                    right: "-8px",
                    bottom: "8px",
                  }}
                />
                <div
                  className="w-full flex items-center justify-center"
                  style={{
                    aspectRatio: "3/4",
                    background:
                      "linear-gradient(160deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  {/* Placeholder — replace with styled interior vase/plant photo */}
                  <span className="font-sans text-[10px] tracking-[0.2em] text-white/30 uppercase">
                    Styled Interior
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Heading + CTA */}
            <animated.div
              ref={ctaRef}
              style={ctaSprings}
              className="flex flex-col justify-center"
            >
              <h2
                className="font-display font-black text-white uppercase leading-[0.86] mb-8"
                style={{ fontSize: "clamp(3rem, 6.5vw, 7rem)" }}
              >
                CREATING
                <br />
                <span className="ml-[8%]">A COZY</span>
                <br />
                INTERIOR
              </h2>
              <p className="font-sans text-white/50 text-sm tracking-wider mb-3">
                Available for new projects
              </p>
              <a
                href="tel:+442012345678"
                className="font-display font-bold text-white text-2xl tracking-wide mb-10 hover:text-white/80 transition-colors block"
              >
                +44 20 1234 5678
              </a>
              <a
                href="#contact-form"
                className="inline-flex items-center gap-3 bg-gold text-white font-display font-bold text-sm tracking-[0.14em] uppercase px-8 py-4 hover:bg-gold/85 transition-colors w-fit"
              >
                CONTACT US
                <span className="text-base leading-none">→</span>
              </a>
            </animated.div>
          </div>
        </div>
      </div>

      {/* ── Bottom: Enquiry Form ── */}
      <div id="contact-form" className="bg-white py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <animated.div ref={formRef} style={formSprings}>
            <div className="max-w-3xl">
              <p className="font-sans text-[10px] tracking-[0.25em] text-warm-gray uppercase mb-5">
                Send an Enquiry
              </p>
              <h2
                className="font-display font-black text-charcoal uppercase leading-[0.88] mb-3"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4.5rem)" }}
              >
                START YOUR
                <br />
                <span
                  className="text-warm-brown"
                  style={{ marginLeft: "clamp(1rem, 3vw, 2.5rem)" }}
                >
                  PROJECT
                </span>
              </h2>
              <div className="w-10 h-px bg-gold mb-12" />
              <EnquiryForm />
            </div>
          </animated.div>
        </div>
      </div>
    </section>
  );
}
