import Image from "next/image";
import Card from "@/components/Card";
import Reveal from "@/components/Reveal";

const cards = [
  {
    index: "[01]",
    icon: "/why-actomate/icon-01.png",
    title: "Real practitioners as instructors",
    body: "When you ask a tricky question, they don't look it up — they already know it from daily professional use.",
    glow: "bg-teal/30",
  },
  {
    index: "[02]",
    icon: "/why-actomate/icon-02.png",
    title: "In-house at your office",
    body: "We come to you. Training at your premises saves travel time and keeps your team in a familiar setting.",
    glow: "bg-[#a4ded7]/40",
  },
  {
    index: "[03]",
    icon: "/why-actomate/icon-03.png",
    title: "HRDC claimable training",
    body: "Our programs are HRD Corp claimable in Malaysia, following international curriculum design standards.",
    glow: "bg-orange/30",
  },
];

export default function WhyActomate() {
  return (
    <section
      id="why-actomate"
      className="flex min-h-screen flex-col justify-center gap-[60px] bg-white px-6 py-[100px] md:px-12 lg:px-20"
    >
      <Reveal className="flex flex-col gap-3">
        <p className="text-[20px] text-orange md:text-[24px]">Why actomate</p>
        <h2 className="max-w-[1265px] text-[40px] font-bold text-n900 md:text-[60px]">
          Taught by doers, not just teachers
        </h2>
        <p className="max-w-[1265px] text-[18px] text-n900 md:text-[24px]">
          Most Excel trainers teach from slides. Our instructors build financial
          models and actuarial reports in Excel every single day.
        </p>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-3">
        {cards.map((card, i) => (
          <Reveal key={card.index} delay={i * 0.1}>
            <Card className="group relative flex h-full min-h-[480px] flex-col justify-between p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_32px_-12px_rgba(12,12,13,0.12)]">
              <div
                className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-70 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${card.glow}`}
                aria-hidden="true"
              />
              <span className="relative text-[16px] text-n900">
                {card.index}
              </span>
              <div className="relative flex flex-col gap-2">
                <Image
                  src={card.icon}
                  alt=""
                  width={116}
                  height={116}
                  className="h-[116px] w-[116px] object-contain"
                />
                <h3 className="font-heading text-[28px] text-n900 md:text-[32px]">
                  {card.title}
                </h3>
                <p className="min-h-[72px] text-[18px] text-n600 md:text-[20px]">
                  {card.body}
                </p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
