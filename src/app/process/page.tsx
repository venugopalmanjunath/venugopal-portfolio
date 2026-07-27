import SubHeader from "@/components/SubHeader";

const steps = [
  {
    phase: "01",
    title: "Discovery & Architectural Scaffolding",
    description: "Analyzing user flows, defining strict TypeScript interfaces, setting up Next.js App Router structures, and ensuring optimal asset pipeline strategies.",
  },
  {
    phase: "02",
    title: "Design System & Layout Craft",
    description: "Constructing layout systems, establishing typographic hierarchy (Albert Sans + Fragment Mono), and enforcing semantic HTML standards.",
  },
  {
    phase: "03",
    title: "Interaction & Performance Tuning",
    description: "Integrating hardware-accelerated CSS properties, requestAnimationFrame loops, and WebKit masks while eliminating hydration mismatches.",
  },
];

export default function ProcessPage() {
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
          Methodology
        </span>
        <h1 className="font-[family-name:var(--font-albert)] font-bold text-5xl md:text-6xl tracking-tight mb-16">
          How I Build Products
        </h1>

        <div className="space-y-12">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col md:flex-row gap-8 items-start border-b border-gray-200/80 pb-12">
              <span className="font-[family-name:var(--font-fragment)] text-3xl font-bold text-gray-300">
                {step.phase}
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-albert)] font-bold text-2xl text-gray-900 mb-3">
                  {step.title}
                </h2>
                <p className="font-[family-name:var(--font-albert)] text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}