import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/config";

const stats = [
  { value: "50+", label: "Companies trained" },
  { value: "HRDC", label: "Claimable in Malaysia" },
  { value: "500+", label: "Professionals upskilled" },
  { value: "100%", label: "In-house at your office" },
];

function ArrowDown() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 5v14m0 0 6-6m-6 6-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="bg-white px-5 pb-5 pt-5">
      <div className="grid overflow-hidden rounded-hero bg-teal-bg lg:min-h-[calc(100svh-112px)] lg:grid-cols-[1fr_480px]">
        {/* Left content */}
        <div className="flex flex-col justify-center gap-6 px-6 py-12 md:px-12 lg:px-[66px] lg:py-16">
          <div className="flex items-center gap-3">
            <Image
              src="/hero/hrdc-logo.png"
              alt="HRDC claimable badge"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span className="text-[20px] text-n900 md:text-[24px]">
              HRDC claimable · In-house training
            </span>
          </div>

          <h1 className="text-[40px] font-bold leading-tight text-n900 md:text-[56px] lg:text-[68px]">
            Microsoft Excel Training Courses
          </h1>

          <p className="max-w-[728px] text-[18px] text-n900 md:text-[24px]">
            Our instructors don&apos;t just teach Excel — they use it daily for
            real actuarial, financial, and analytical work. So when your team
            asks a tough question, they already know the answer.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#why-actomate"
              className="flex items-center gap-2 rounded-pill bg-n900 px-5 py-2.5 text-[20px] font-semibold text-white transition-opacity hover:opacity-90 md:text-[24px]"
            >
              See our services
              <ArrowDown />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-pill border border-n900 bg-transparent px-5 py-2.5 text-[20px] font-semibold text-n900 transition-colors hover:bg-n900 hover:text-white md:text-[24px]"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        {/* Right panel */}
        <div className="flex flex-col">
          {/* Photo area */}
          <div className="relative min-h-[300px] flex-1 overflow-hidden">
            <Image
              src="/hero/hero-photo.png"
              alt="Instructor leading an in-house Excel training session"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
          </div>

          {/* Stats panel */}
          <div className="grid grid-cols-2 bg-n900 lg:h-[300px]">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col justify-center gap-1 px-8 py-8 ${
                  i % 2 === 0 ? "border-r border-white/20" : ""
                } ${i < 2 ? "border-b border-white/20" : ""}`}
              >
                <span className="font-heading text-[36px] font-bold text-white md:text-[48px]">
                  {stat.value}
                </span>
                <span className="text-[15px] text-orange md:text-[17px]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
