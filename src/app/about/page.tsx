import SubHeader from "@/components/SubHeader";

export default function AboutPage() {
  return (
    <main 
      className="min-h-screen bg-[#f4f7f9] text-gray-900 relative"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px)`,
        backgroundSize: `80px 80px`,
      }}
    >
      <SubHeader />

      <div className="max-w-4xl mx-auto px-[max(2rem,5.6vw)] pt-16 pb-32">
        <span className="text-xs font-[family-name:var(--font-fragment)] uppercase tracking-[0.2em] text-gray-500 block mb-4">
          Biography
        </span>
        
        <h1 className="font-[family-name:var(--font-albert)] font-bold text-5xl md:text-6xl tracking-tight mb-12">
          Engineering with design intentionality.
        </h1>

        <div className="space-y-8 font-[family-name:var(--font-albert)] text-lg text-gray-700 leading-relaxed">
          <p>
            I am a Frontend Developer focused on creating refined, high-performance web applications. My work exists at the intersection of engineered clarity and visual craft.
          </p>
          <p>
            I specialize in React, Next.js App Router, TypeScript, and Tailwind CSS—building interfaces where typography, physics-based motion, and tight responsive layout systems come together seamlessly.
          </p>
          <p>
            Beyond write-only code, I treat every digital interaction as a story worth telling: ensuring fast initial load times, hardware-accelerated animations, and robust accessible markup.
          </p>
        </div>

        {/* Technical Competencies Matrix */}
        <div className="mt-20 pt-12 border-t border-gray-200/80">
          <h2 className="font-[family-name:var(--font-albert)] font-bold text-2xl mb-8">
            Technical Tooling
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm font-[family-name:var(--font-fragment)]">
            <div className="bg-white/70 p-6 rounded-2xl border border-gray-200/80">
              <span className="text-xs uppercase text-gray-400 block mb-2">Core Languages &amp; Frameworks</span>
              <p className="text-gray-900 font-medium">TypeScript, JavaScript (ES6+), React 18/19, Next.js (App Router), HTML5, CSS3</p>
            </div>
            <div className="bg-white/70 p-6 rounded-2xl border border-gray-200/80">
              <span className="text-xs uppercase text-gray-400 block mb-2">Styling &amp; Animation</span>
              <p className="text-gray-900 font-medium">Tailwind CSS, Framer Motion, CSS WebKit Masking, Responsive Layout Systems</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}