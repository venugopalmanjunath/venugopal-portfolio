import GlassHero from "@/components/glass-hero";
import Link from "next/link";

const featuredProjects = [
  {
    title: "Liquid Glass Reveal Portfolio",
    category: "Interactive Next.js & Motion",
    description: "High-performance web experience utilizing WebKit radial mask interpolation, custom requestAnimationFrame loops, and editorial typography.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    link: "/work",
  },
  {
    title: "Real-Time SaaS Analytics Dashboard",
    category: "Fullstack Web Application",
    description: "A dark-mode analytics platform designed for high throughput data visualization, responsive layouts, and sub-100ms render speeds.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Recharts"],
    link: "/work",
  },
  {
    title: "Design System & Component Library",
    category: "UI/UX Architecture",
    description: "Accessible, themeable design system built from scratch with focus state management, micro-interactions, and tight typography scale.",
    tags: ["TypeScript", "Tailwind CSS", "Radix UI", "Storybook"],
    link: "/work",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Frontend Architecture",
    detail: "Building scalable, type-safe Next.js and React applications prioritizing bundle size, clean directory structures, and long-term maintainability.",
  },
  {
    number: "02",
    title: "Micro-Interactions & Motion",
    detail: "Crafting fluid CSS/JS animations, radial cursor masks, and hardware-accelerated transitions that feel smooth across desktop and mobile devices.",
  },
  {
    number: "03",
    title: "Design System Craftsmanship",
    detail: "Translating complex Figma mockups into pixel-perfect, accessible HTML/CSS components with tight tracking, proper contrast, and responsive grid layouts.",
  },
];

export default function Home() {
  return (
    <main className="bg-[#f4f7f9] text-gray-900 min-h-screen">
      {/* 1. Hero Section */}
      <GlassHero />

      {/* Grid Pattern Background for lower sections */}
      <div 
        className="relative z-20 border-t border-gray-200/80"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px)`,
          backgroundSize: `80px 80px`,
        }}
      >
        {/* 2. Featured Projects Section */}
        <section id="work" className="max-w-7xl mx-auto px-[max(1.5rem,5.6vw)] py-20 md:py-28">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-black"></span>
            <span className="text-xs font-[family-name:var(--font-fragment)] uppercase tracking-[0.2em] text-gray-500">
              Selected Work
            </span>
          </div>

          <h2 className="font-[family-name:var(--font-albert)] font-bold text-3xl md:text-5xl tracking-tight mb-12 md:mb-16">
            Featured Engineering
          </h2>

          <div className="grid grid-cols-1 gap-8 md:gap-12">
            {featuredProjects.map((project, idx) => (
              <div 
                key={idx}
                className="group bg-white/80 backdrop-blur-sm border border-gray-200/80 rounded-3xl p-6 md:p-12 transition-all hover:border-gray-900 hover:shadow-lg flex flex-col md:flex-row justify-between gap-6 md:gap-8"
              >
                <div className="max-w-2xl flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-[family-name:var(--font-fragment)] uppercase tracking-widest text-gray-400 block mb-3">
                      {project.category}
                    </span>
                    <h3 className="font-[family-name:var(--font-albert)] font-bold text-xl md:text-3xl text-gray-900 mb-4 group-hover:text-black">
                      {project.title}
                    </h3>
                    <p className="font-[family-name:var(--font-albert)] text-gray-600 leading-relaxed text-sm md:text-base mb-6 md:mb-8">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="text-[10px] md:text-xs font-[family-name:var(--font-fragment)] px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-end justify-start md:justify-end pt-2 md:pt-0">
                  <Link 
                    href={project.link}
                    className="px-6 py-3 bg-white border border-gray-200 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-900 group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900 transition-colors shadow-sm"
                  >
                    View Project →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Capabilities Section */}
        <section className="max-w-7xl mx-auto px-[max(1.5rem,5.6vw)] py-20 md:py-28 border-t border-gray-200/80">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-black"></span>
            <span className="text-xs font-[family-name:var(--font-fragment)] uppercase tracking-[0.2em] text-gray-500">
              Core Stack
            </span>
          </div>

          <h2 className="font-[family-name:var(--font-albert)] font-bold text-3xl md:text-5xl tracking-tight mb-12 md:mb-16">
            Capabilities &amp; Craft
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {capabilities.map((cap, idx) => (
              <div 
                key={idx} 
                className="bg-white/70 border border-gray-200/80 rounded-3xl p-6 md:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-[family-name:var(--font-fragment)] text-2xl font-bold text-gray-300 block mb-4 md:mb-6">
                    {cap.number}
                  </span>
                  <h3 className="font-[family-name:var(--font-albert)] font-bold text-lg md:text-xl text-gray-900 mb-3">
                    {cap.title}
                  </h3>
                  <p className="font-[family-name:var(--font-albert)] text-gray-600 text-sm leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Completely Re-Aligned Responsive Footer */}
        <footer className="border-t border-gray-200/80 bg-white/40 backdrop-blur-sm py-12 md:py-16 px-[max(1.5rem,5.6vw)]">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            
            {/* Top Row: Brand Info + Split Links Grid */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
              {/* Brand Column */}
              <div className="max-w-xs">
                <span className="font-[family-name:var(--font-albert)] font-bold text-2xl text-gray-900 tracking-tight block mb-2">
                  Venugopal
                </span>
                <p className="text-xs font-[family-name:var(--font-fragment)] text-gray-500 uppercase tracking-widest leading-relaxed">
                  Frontend Developer &amp; Design Craftsperson
                </p>
              </div>

              {/* Links Column Group */}
              <div className="flex flex-wrap sm:flex-nowrap gap-10 sm:gap-16 text-xs font-[family-name:var(--font-fragment)] uppercase tracking-widest w-full md:w-auto">
                {/* Internal Navigation */}
                <div className="flex flex-col gap-3">
                  <span className="text-gray-400 font-bold mb-1">Navigation</span>
                  <Link href="/about" className="text-gray-600 hover:text-black transition-colors">About</Link>
                  <Link href="/work" className="text-gray-600 hover:text-black transition-colors">Work</Link>
                  <Link href="/process" className="text-gray-600 hover:text-black transition-colors">Process</Link>
                  <Link href="/experiments" className="text-gray-600 hover:text-black transition-colors">Experiments</Link>
                </div>

                {/* Social & Contact Integrations */}
                <div className="flex flex-col gap-3">
                  <span className="text-gray-400 font-bold mb-1">Connect</span>
                  <a 
                    href="https://www.linkedin.com/in/venugopalmanjunath" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-gray-600 hover:text-black transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a 
                    href="https://github.com/venugopalmanjunath" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-gray-600 hover:text-black transition-colors"
                  >
                    GitHub
                  </a>
                  <a 
                    href="https://www.instagram.com/man_of_mysuru" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-gray-600 hover:text-black transition-colors"
                  >
                    Instagram
                  </a>
                  <a 
                    href="https://wa.me/919113607233?text=Hi%20Venu%2C%20I%20just%20visited%20your%20website%20and%20am%20impressed%20by%20your%20work.%20I%20would%20like%20to%20discuss%20something%20with%20you." 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-gray-600 hover:text-black transition-colors"
                  >
                    WhatsApp
                  </a>
                  <a 
                    href="https://topmate.io/venugopal_shetty" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-gray-600 hover:text-black transition-colors"
                  >
                    Topmate
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="pt-8 border-t border-gray-200/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-[family-name:var(--font-fragment)] text-gray-500">
              <p>© {new Date().getFullYear()} Venugopal. All rights reserved.</p>
              <p className="uppercase tracking-widest text-[10px]">
                BUILDING THE NEXT VERSION IN PUBLIC
              </p>
            </div>

          </div>
        </footer>
      </div>
    </main>
  );
}