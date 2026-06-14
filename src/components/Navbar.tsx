import Image from "next/image";

const navLinks = [
  { label: "About", href: "https://www.actomate.ai/", active: false, external: true },
  { label: "Solutions", href: "#curriculum", active: true, external: false },
  {
    label: "Our Team",
    href: "https://www.actomate.ai/our-team",
    active: false,
    external: true,
  },
  { label: "Blog", href: "https://www.actomate.ai/blog", active: false, external: true },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-6"
      >
        <a href="#top" className="shrink-0" aria-label="Actomate home">
          <Image
            src="/hero/actomate-logo.jpeg"
            alt="Actomate"
            width={600}
            height={71}
            priority
            className="h-8 w-auto"
          />
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link, i) => (
            <li key={`${link.label}-${i}`}>
              <a
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`text-[24px] transition-colors hover:text-n900 ${
                  link.active ? "font-bold text-n900" : "font-normal text-n600"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="shrink-0 rounded-pill bg-n900 px-5 py-2.5 text-[24px] font-bold text-white transition-opacity hover:opacity-90"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
