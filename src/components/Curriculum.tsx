import Image from "next/image";
import Card from "@/components/Card";
import Reveal from "@/components/Reveal";

const topics = [
  { label: "VLOOKUP & XLOOKUP", featured: true },
  { label: "PivotTables", featured: true },
  { label: "PivotCharts", featured: true },
  { label: "Macros & VBA", featured: true },
  { label: "Power Query", featured: true },
  { label: "Data visualization", featured: false },
  { label: "Conditional formatting", featured: false },
  { label: "Logical functions (IF, AND, OR)", featured: false },
  { label: "What-if analysis", featured: false },
  { label: "Database functions", featured: false },
  { label: "Interactive dashboards", featured: false },
  { label: "3D references", featured: false },
  { label: "Workbook linking", featured: false },
  { label: "Data cleaning", featured: false },
  { label: "Basic formulas & navigation", featured: false },
];

const levels = [
  {
    label: "Level 01",
    icon: "/curriculum/level-01.png",
    title: "Beginner",
    items: [
      "Excel Interface Navigation",
      "Basic Data Formatting",
      "Introductory Formulas",
      "Sorting and Filtering Data",
      "VLOOKUP",
    ],
  },
  {
    label: "Level 02",
    icon: "/curriculum/level-02.png",
    title: "Intermediate",
    items: [
      "PivotTables",
      "PivotCharts",
      "Data Visualizations",
      "Conditional and logical functions",
      "3D references",
      "Workbook Linking",
      "VLOOKUP",
    ],
  },
  {
    label: "Level 03",
    icon: "/curriculum/level-03.png",
    title: "Advanced",
    items: [
      "VLOOKUP",
      "What-if Analysis",
      "Macros and VBA Programming",
      "Power Query",
      "Database Functions",
      "Dashboards for Interactive Analysis",
    ],
  },
];

export default function Curriculum() {
  return (
    <section
      id="curriculum"
      className="flex min-h-screen flex-col justify-center gap-[60px] bg-surface px-6 py-[100px] md:px-12 lg:px-20"
    >
      <Reveal className="flex flex-col gap-3">
        <p className="text-[20px] text-orange md:text-[24px]">What we train</p>
        <h2 className="max-w-[1280px] text-[40px] font-bold text-n900 md:text-[60px]">
          One package, fully tailored to your team
        </h2>
        <p className="max-w-[1280px] text-[18px] text-n900 md:text-[24px]">
          Tell us what your team needs — we build the curriculum around it. From
          basics to dashboards, you decide the scope.
        </p>
      </Reveal>

      {/* Topics */}
      <Reveal className="flex flex-col gap-[18px]">
        <p className="text-[20px] text-n900 md:text-[24px]">Topics we can cover</p>
        <ul className="flex flex-wrap gap-2">
          {topics.map((topic) => (
            <li
              key={topic.label}
              className={`rounded-pill border border-border px-5 py-2 text-[18px] md:text-[20px] ${
                topic.featured
                  ? "bg-teal font-bold text-white"
                  : "bg-white font-normal text-n900"
              }`}
            >
              {topic.label}
            </li>
          ))}
        </ul>
        <p className="text-[18px] text-n600 md:text-[20px]">
          *Dark chips = most commonly requested
        </p>
      </Reveal>

      {/* Level cards */}
      <div className="flex flex-col gap-5">
        <div className="grid gap-8 lg:grid-cols-3">
          {levels.map((level, i) => (
            <Reveal key={level.label} delay={i * 0.1}>
              <Card className="flex h-full flex-col gap-8 p-8">
                <span className="text-[16px] text-n900">{level.label}</span>
                <Image
                  src={level.icon}
                  alt=""
                  width={120}
                  height={120}
                  className="h-[120px] w-[120px] object-contain"
                />
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading text-[28px] text-n900 md:text-[32px]">
                    {level.title}
                  </h3>
                  <ul className="ms-[30px] list-disc text-[18px] leading-[30px] text-n600 md:text-[20px]">
                    {level.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Note bar */}
        <Reveal>
          <div className="flex w-full flex-wrap items-center justify-center gap-3 rounded-pill bg-white px-5 py-2">
            <Image
              src="/curriculum/note-icon.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 object-contain"
            />
            <p className="text-[18px] text-n900 md:text-[20px]">
              Not sure what to pick? We&apos;ll assess your team&apos;s skill
              level and recommend a learning path!
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
