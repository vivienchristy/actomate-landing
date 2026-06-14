import Image from "next/image";
import Card from "@/components/Card";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";

const industries = [
  { icon: "/industries/accounting-finance.png", label: "Accounting & finance" },
  { icon: "/industries/human-resources.png", label: "Human resources" },
  { icon: "/industries/operations-logistics.png", label: "Operations & logistics" },
  { icon: "/industries/sales-marketing.png", label: "Sales & marketing" },
  { icon: "/industries/healthcare-insurance.png", label: "Healthcare, insurance" },
  { icon: "/industries/engineering.png", label: "Engineering" },
  { icon: "/industries/property-construction.png", label: "Property, construction" },
  { icon: "/industries/education.png", label: "Education" },
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="flex min-h-screen flex-col justify-center gap-[60px] overflow-hidden bg-white px-6 py-[100px] md:px-12 lg:px-20"
    >
      <Reveal className="flex flex-col gap-3">
        <p className="text-[20px] text-orange md:text-[24px]">Industry coverage</p>
        <h2 className="max-w-[1169px] text-[40px] font-bold text-n900 md:text-[60px]">
          Works for every team, in every industry
        </h2>
        <p className="max-w-[1265px] text-[18px] text-n900 md:text-[24px]">
          Whether you manage payroll or model cash flows, we adapt our training
          to the data challenges your team actually faces.
        </p>
      </Reveal>

      <Marquee speed={45} className="-mx-6 md:-mx-12 lg:-mx-20">
        {industries.map((industry) => (
          <Card
            key={industry.label}
            className="flex w-[280px] shrink-0 flex-col items-center justify-center gap-8 bg-surface p-8"
          >
            <Image
              src={industry.icon}
              alt=""
              width={120}
              height={120}
              className="h-[120px] w-[120px] object-contain"
            />
            <span className="w-full text-center text-[18px] text-n900 md:text-[20px]">
              {industry.label}
            </span>
          </Card>
        ))}
      </Marquee>
    </section>
  );
}
