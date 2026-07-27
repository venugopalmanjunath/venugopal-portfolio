import SubHeader from "@/components/SubHeader";

const labs = [
  {
    title: "Radial WebKit Lens Masking",
    tag: "CSS & WebGL Alternative",
    desc: "Achieving complex interactive X-ray reveals without heavy WebGL shaders or bundle overhead.",
  },
  {
    title: "Hydration Mismatch Shields",
    tag: "Next.js SSR Strategy",
    desc: "Patterns to insulate client-side DOM listeners from Chrome extensions and dynamic scripts.",
  },
  {
    title: "Micro-Pill Navigation Systems",
    tag: "UI Micro-Interactions",
    desc: "Translucent backdrop-blur navigation elements designed for high-density editorial themes.",
  },
];

export default function ExperimentsPage() {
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
          Lab
        </span>
        <h1 className="font-[family-name:var(--font-albert)] font-bold text-5xl md:text-6xl tracking-tight mb-16">
          R&amp;D &amp; Prototypes
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {labs.map((item, idx) => (
            <div key={idx} className="bg-white/70 p-8 rounded-3xl border border-gray-200/80 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-[family-name:var(--font-fragment)] uppercase tracking-widest text-gray-400 block mb-3">
                  {item.tag}
                </span>
                <h2 className="font-[family-name:var(--font-albert)] font-bold text-xl text-gray-900 mb-3">
                  {item.title}
                </h2>
                <p className="font-[family-name:var(--font-albert)] text-gray-600 text-sm leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>
              <span className="text-xs font-[family-name:var(--font-fragment)] text-gray-400 uppercase tracking-wider">
                Active Prototype
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}