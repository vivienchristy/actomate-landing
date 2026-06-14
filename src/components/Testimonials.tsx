import Image from "next/image";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

const columnOne: Testimonial[] = [
  {
    name: "Steven Tan",
    role: "Finance Manager, XYZ Sdn Bhd",
    quote:
      "Our HR team was intimidated by Excel before this. After two days, they were confidently building PivotTable reports on their own. The pace was perfect.",
    avatar: "/testimonials/steven-tan.png",
  },
  {
    name: "Raymond Goh",
    role: "Head of HR, ABC Holdings",
    quote: "The trainer saved us hours of manual work within the first week.",
    avatar: "/testimonials/raymond-goh.png",
  },
  {
    name: "Xu Li Ai",
    role: "Operations Lead, DEF Group",
    quote:
      "Every question answered instantly with real examples — clearly taught by someone who uses these tools daily.",
    avatar: "/testimonials/xu-li-ai.png",
  },
];

const columnTwo: Testimonial[] = [
  {
    name: "Ahmad Farid",
    role: "Head of HR, ABC Holdings",
    quote:
      "Our HR team was intimidated by Excel before this. After two days, they were confidently building PivotTable reports on their own. The pace was perfect.",
    avatar: "/testimonials/ahmad-farid.png",
  },
  {
    name: "Priya Nair",
    role: "Operations Lead, DEF Group",
    quote:
      "Every question answered instantly with real examples — clearly taught by someone who uses these tools daily.",
    avatar: "/testimonials/priya-nair.png",
  },
  {
    name: "Sarah Lim",
    role: "Finance Manager, XYZ Sdn Bhd",
    quote: "The trainer saved us hours of manual work within the first week.",
    avatar: "/testimonials/sarah-lim.png",
  },
];

function TestimonialCard({ name, role, quote, avatar }: Testimonial) {
  return (
    <figure className="flex flex-col gap-5 rounded-[12px] bg-white p-6 shadow-[0px_2px_6px_rgba(112,112,112,0.04)]">
      <div className="flex items-end gap-4">
        <Image
          src={avatar}
          alt={name}
          width={53}
          height={53}
          className="h-[53px] w-[53px] rounded-full object-cover"
        />
        <figcaption className="flex flex-col">
          <span className="text-[22px] font-bold text-[#303135]">{name}</span>
          <span className="text-[16px] text-n600">{role}</span>
        </figcaption>
      </div>
      <div className="h-px w-full bg-border" />
      <blockquote className="line-clamp-3 text-[18px] font-medium text-[#71747d]">
        {quote}
      </blockquote>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="flex min-h-screen flex-col justify-center gap-[60px] bg-surface px-6 py-[100px] md:px-12 lg:flex-row lg:items-center lg:gap-20 lg:px-20"
    >
      <Reveal className="lg:w-[331px] lg:shrink-0">
        <p className="text-[20px] text-orange md:text-[24px]">Testimonials</p>
        <h2 className="text-[40px] font-bold text-n900 md:text-[60px]">
          What our clients say
        </h2>
      </Reveal>

      <div className="relative h-[520px] flex-1 md:h-[640px] lg:h-[700px]">
        <div className="grid h-full gap-5 md:grid-cols-2">
          <Marquee direction="vertical" gap={20} speed={32}>
            {columnOne.map((t) => (
              <div key={t.name} className="w-full">
                <TestimonialCard {...t} />
              </div>
            ))}
          </Marquee>
          <Marquee direction="vertical" reverse gap={20} speed={32}>
            {columnTwo.map((t) => (
              <div key={t.name} className="w-full">
                <TestimonialCard {...t} />
              </div>
            ))}
          </Marquee>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface to-transparent" />
      </div>
    </section>
  );
}
