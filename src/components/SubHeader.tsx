"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SubHeader() {
  const pathname = usePathname();

  const links = [
    { name: "About", href: "/about" },
    { name: "Work", href: "/work" },
    { name: "Process", href: "/process" },
    { name: "Experiments", href: "/experiments" },
  ];

  return (
    <header className="w-full flex items-center justify-between px-[max(1.5rem,5.6vw)] pt-[max(2.5rem,env(safe-area-inset-top))] pb-8 relative z-50">
      <Link href="/" className="font-bold font-[family-name:var(--font-albert)] text-xl text-gray-900 tracking-tight">
        Venugopal
      </Link>

      <nav className="hidden md:flex gap-8 text-sm font-semibold font-[family-name:var(--font-albert)] tracking-wider">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors ${
                isActive ? "text-black underline underline-offset-8 font-bold" : "text-gray-600 hover:text-black"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>

      <a
        href="https://topmate.io/venugopal_shetty"
        target="_blank"
        rel="noreferrer"
        className="px-6 py-2.5 bg-white text-gray-900 border border-gray-200 rounded-full text-sm font-semibold hover:bg-gray-900 hover:text-white transition-colors shadow-sm"
      >
        Let&apos;s talk
      </a>
    </header>
  );
}