import SubHeader from "@/components/SubHeader";

const projects = [
  {
    title: "Liquid Glass Reveal Hero",
    category: "Next.js / WebKit Masks / Motion",
    year: "2026",
    description: "An interactive portfolio experience using dual pixel-aligned canvas portraits, radial WebKit masking, and requestAnimationFrame interpolation.",
    link: "#",
  },
  {
    title: "SaaS Analytics Dashboard",
    category: "React / TypeScript / Recharts",
    year: "2026",
    description: "Real-time analytics portal built with strict type safety, responsive dark/light themes, and fast chart rendering.",
    link: "#",
  },
  {
    title: "E-Commerce Design System",
    category: "Tailwind CSS / UI Architecture",
    year: "2025",
    description: "Modular component library featuring custom form controls, subtle grid overlays, and accessibility-first keyboard navigation.",
    link: "#",
  },
];

export default function WorkPage() {
  return (
    <main 
      className="min-h-screen bg-[#f4f7f9] text-gray-900 relative"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px)`,
        backgroundSize: `80px 80px`,
      }}
    >
      <SubHeader />

      <div className="max-w-5xl mx-auto px-[max(2rem,5.6vw)] pt-16 pb-32">
        <span className="text-xs font-[family-name:var(--font-fragment)] uppercase tracking-[0.2em] text-gray-500 block mb-4">
          Archive
        </span>
        <h1 className="font-[family-name:var(--font-albert)] font-bold text-5xl md:text-6xl tracking-tight mb-16">
          Selected Engineering Projects
        </h1>

        <div className="space-y-8">
          {projects.map((item, idx) => (
            <div 
              key={idx}
              className="bg-white/70 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-gray-200/80 hover:border-gray-900 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
            >
              <div>
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-xs font-[family-name:var(--font-fragment)] text-gray-400 uppercase tracking-widest">
                    {item.category}
                  </span>
                  <span className="text-xs font-[family-name:var(--font-fragment)] text-gray-300">
                    • {item.year}
                  </span>
                </div>
                <h2 className="font-[family-name:var(--font-albert)] font-bold text-2xl text-gray-900 mb-3">
                  {item.title}
                </h2>
                <p className="font-[family-name:var(--font-albert)] text-gray-600 text-sm max-w-2xl leading-relaxed">
                  {item.description}
                </p>
              </div>

              <a 
                href={item.link}
                className="px-6 py-2.5 bg-gray-900 text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors whitespace-nowrap"
              >
                Inspect
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}