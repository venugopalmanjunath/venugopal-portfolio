"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function GlassHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const reveal = revealRef.current;

    if (!section || !reveal) return;

    const updateMask = (clientX: number, clientY: number) => {
      const rect = section.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const isMobileOrTablet = window.innerWidth <= 1024;
      const revealRadius = isMobileOrTablet ? 150 : 220;

      const maskStyle = `radial-gradient(circle ${revealRadius}px at ${x}px ${y}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 75%)`;

      reveal.style.webkitMaskImage = maskStyle;
      reveal.style.maskImage = maskStyle;
    };

    const handleMouseMove = (e: MouseEvent) => {
      updateMask(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updateMask(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleMouseLeave = () => {
      const hiddenMask = `radial-gradient(circle 0px at -100px -100px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)`;
      reveal.style.webkitMaskImage = hiddenMask;
      reveal.style.maskImage = hiddenMask;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[100dvh] overflow-hidden bg-[#f4f7f9] cursor-crosshair select-none"
    >
      {/* LAYER 1: Base Portrait */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <picture className="w-full h-full block">
          <source media="(max-width: 1024px)" srcSet="/images/Base_image_mobile.png" />
          <img
            src="/images/Base_image_desktop.png"
            alt="Base Portrait"
            className="w-full h-full object-cover object-[92%_center] lg:object-right"
          />
        </picture>
      </div>

      {/* LAYER 2: Liquid Glass Reveal Portrait */}
      <div
        ref={revealRef}
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          WebkitMaskImage: "radial-gradient(circle 0px at -100px -100px, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
          maskImage: "radial-gradient(circle 0px at -100px -100px, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          willChange: "mask-image, -webkit-mask-image",
          transform: "translateZ(0)",
        }}
      >
        <picture className="w-full h-full block">
          <source media="(max-width: 1024px)" srcSet="/images/Reveal_image_mobile.png" />
          <img
            src="/images/Reveal_image_desktop.png"
            alt="Reveal Glass Portrait"
            className="w-full h-full object-cover object-[92%_center] lg:object-right"
          />
        </picture>
      </div>

      {/* LAYER 3: Technical Grid Overlay */}
      <div
        className="absolute inset-0 z-20 pointer-events-none opacity-40"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.08) 1px, transparent 1px)`,
          backgroundSize: `80px 80px`,
        }}
      />

      {/* LAYER 4: Navigation */}
      <header className="absolute top-0 left-0 w-full lg:w-[55%] z-50 flex items-center justify-between px-6 sm:pl-[max(2rem,5.6vw)] sm:pr-8 pt-[max(1.5rem,env(safe-area-inset-top))] md:pt-[max(2.5rem,env(safe-area-inset-top))] pointer-events-auto">
        <Link href="/" className="font-bold font-[family-name:var(--font-albert)] text-lg sm:text-xl text-gray-900 tracking-tight">
          Venugopal
        </Link>

        <nav className="hidden lg:flex gap-8 text-sm font-semibold font-[family-name:var(--font-albert)] tracking-wider text-gray-700">
          <Link href="/about" className="hover:text-black transition-colors">About</Link>
          <Link href="/work" className="hover:text-black transition-colors">Work</Link>
          <Link href="/process" className="hover:text-black transition-colors">Process</Link>
          <Link href="/experiments" className="hover:text-black transition-colors">Experiments</Link>
        </nav>

        <a
          href="https://topmate.io/venugopal_shetty"
          target="_blank"
          rel="noreferrer"
          className="flex px-5 sm:px-6 py-2 sm:py-2.5 bg-white text-gray-900 border border-gray-200/90 rounded-full text-xs sm:text-sm font-semibold hover:bg-gray-900 hover:text-white transition-colors shadow-sm items-center justify-center"
        >
          Let&apos;s talk
        </a>
      </header>

      {/* LAYER 5: Typography */}
      <div className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between px-6 sm:px-[max(2rem,5.6vw)] pb-8 sm:pb-12">
        <div className="pt-[20vh] lg:pt-[30vh]">
          <h1 className="font-[family-name:var(--font-albert)] font-bold tracking-[-0.085em] text-gray-900 leading-[0.93] text-[clamp(2.5rem,7vw,6.8rem)]">
            Building<br />Beyond<br />Possible.
          </h1>
        </div>

        <div className="flex justify-between items-end w-full pointer-events-auto">
          <div className="max-w-[340px] sm:max-w-[400px] bg-white/85 backdrop-blur-md border border-white/60 p-5 sm:p-6 rounded-3xl shadow-sm lg:bg-transparent lg:border-none lg:p-0 lg:shadow-none lg:backdrop-blur-none">
            <p className="text-sm sm:text-base text-gray-900 leading-relaxed mb-4 sm:mb-6 font-medium font-[family-name:var(--font-albert)]">
              I am a Frontend Developer building useful products, experimenting with emerging technology, and turning the process into stories worth sharing.
            </p>
            <Link
              href="/work"
              className="inline-flex px-7 sm:px-8 py-3 sm:py-3.5 bg-gray-900 text-white lg:bg-white lg:text-gray-900 border border-gray-200/90 rounded-full text-xs sm:text-sm font-semibold hover:bg-gray-800 lg:hover:border-gray-900 lg:hover:text-white transition-colors shadow-sm items-center justify-center"
            >
              Explore my work
            </Link>
          </div>

          <div className="hidden lg:block text-[10px] font-[family-name:var(--font-fragment)] uppercase tracking-[0.2em] text-gray-800 text-right leading-relaxed whitespace-pre">
            BUILDING THE{"\n"}NEXT VERSION{"\n"}IN PUBLIC
          </div>
        </div>
      </div>
    </section>
  );
}