"use client";

import Image from "next/image";
import Link from "next/link";
import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";

const heroSlides = [
  {
    leftImage:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=80",
    rightImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
    tag: "SPRING SUMMER 2026",
    headline: "MONO",
    subtitle: "Precision tailoring. Quiet luxury. Everyday confidence.",
  },
  {
    leftImage:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
    rightImage:
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1200&q=80",
    tag: "NEW MODERN CLASSICS",
    headline: "ZARA-INSPIRED MINIMAL",
    subtitle: "Refined silhouettes in white, black, and warm beige palettes.",
  },
  {
    leftImage:
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
    rightImage:
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
    tag: "LUXURY STREET EDIT",
    headline: "PREMIUM ESSENTIALS",
    subtitle: "High-end layering pieces designed with strong visual hierarchy.",
  },
];

export function HeroSection() {
  return (
    <section className="hero-section overflow-hidden rounded-3xl border border-black/10 bg-[#f3efe8]">
      <Swiper
        className="hero-swiper"
        modules={[Autoplay, EffectFade]}
        effect="fade"
        loop
        speed={900}
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.headline}>
            <div className="grid gap-4 p-4 md:grid-cols-[1fr_1.2fr_1fr] md:p-8">
              <div className="relative h-80 overflow-hidden rounded-2xl bg-[#e9e2d8] md:h-[520px]">
                <Image
                  src={slide.leftImage}
                  alt="Male fashion model left"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading={index === 0 ? "eager" : "lazy"}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
                <p className="hero-kicker text-xs tracking-[0.35em]">{slide.tag}</p>
                <h1 className="hero-title mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  {slide.headline}
                </h1>
                <p className="hero-subtitle mt-3 max-w-sm text-sm md:text-base">{slide.subtitle}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/products"
                    className="rounded-full border border-black bg-black px-5 py-2.5 text-sm text-white transition hover:bg-[#2c2c2c]"
                  >
                    Shop New Arrivals
                  </Link>
                  <Link
                    href="/auth"
                    className="rounded-full border border-black/20 bg-white px-5 py-2.5 text-sm text-black transition hover:border-black"
                  >
                    Join MONO
                  </Link>
                </div>
              </div>
              <div className="relative h-80 overflow-hidden rounded-2xl bg-[#e9e2d8] md:h-[520px]">
                <Image
                  src={slide.rightImage}
                  alt="Male fashion model right"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading={index === 0 ? "eager" : "lazy"}
                  className="object-cover"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
