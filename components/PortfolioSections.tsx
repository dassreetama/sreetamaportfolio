import { ParticleField } from "./ParticleField";
import Image from "next/image";

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-slate-400">{description}</p>
    </div>
  );
}

function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/8 p-6 shadow-[0_0_80px_rgba(8,15,48,0.55)] backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 py-28 sm:px-8 lg:px-12 lg:py-36"
    >
      <ParticleField />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.18),_transparent_35%)]" />

      <div className="absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

        {/* Left Side */}
        <div className="max-w-3xl">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.15)]">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
            Sreetama Das • Incoming PhD Scholar
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold leading-[0.95] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
            Exploring the intersection of{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-violet-300 bg-clip-text text-transparent">
              Artificial Intelligence
            </span>
            ,{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-violet-300 bg-clip-text text-transparent">
              Machine Learning
            </span>
            , and{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-violet-300 bg-clip-text text-transparent">
              Computational Materials Science
            </span>{" "}
            for next-generation scientific discovery.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400 sm:text-xl">
            Incoming PhD Scholar at the Indian Institute of Technology Hyderabad,
            joining in July 2026.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#research"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
            >
              View Research
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["July 2026", "Joining"],
              ["IIT Hyderabad", "Institute"],
              ["AI + Materials", "Focus"],
            ].map(([value, label]) => (
              <GlassCard key={label} className="text-center">
                <p className="text-2xl font-semibold text-white">{value}</p>
                <p className="mt-1 text-sm text-slate-400">{label}</p>
              </GlassCard>
            ))}
          </div>

        </div>

        {/* Right Side */}
        <GlassCard className="relative overflow-hidden p-8">

          <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(34,211,238,0.16),_transparent_55%)]" />

          <div className="relative flex flex-col items-center">

            <div className="relative h-80 w-80 overflow-hidden rounded-3xl border-4 border-cyan-400/30 shadow-2xl">

              <Image
                src="/images/profile.jpeg"
                alt="Sreetama Das"
                fill
                priority
                className="object-cover"
              />

            </div>

            <h2 className="mt-6 text-3xl font-bold text-white">
              Sreetama Das
            </h2>

            <p className="mt-2 text-center text-slate-300">
              Incoming PhD Scholar
              <br />
              IIT Hyderabad
            </p>

            <div className="mt-8 w-full space-y-4">

              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">

                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">
                  Research Interest
                </p>

                <p className="mt-2 text-slate-300">
                  Artificial Intelligence, Machine Learning,
                  Computational Materials Science,
                  Drug Discovery and Scientific Computing.
                </p>

              </div>

            </div>

          </div>

        </GlassCard>

      </div>
    </section>
  );
}
export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="A multidisciplinary researcher at the intersection of computation and science."
          description="I am driven by interdisciplinary problems that connect scientific knowledge with modern computational methods."
        />
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <GlassCard className="min-h-full">
            <p className="text-lg leading-8 text-slate-300">
              I am Sreetama Das, an Incoming PhD Scholar at the Indian Institute of Technology Hyderabad, joining in July 2026.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              I completed my Integrated M.Sc. in Chemistry from the National Institute of Technology Durgapur.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Before beginning my PhD, I worked as an Associate System Engineer at Tata Consultancy Services, where I gained experience with Microsoft Azure, Azure DevOps, Linux, and cloud infrastructure.
            </p>
          </GlassCard>
          <GlassCard>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Current Interests", "Artificial Intelligence, Machine Learning, Computational Materials Science, Scientific Computing, and Generative AI for scientific discovery."],
                ["Research Approach", "Solving interdisciplinary research problems by combining computational methods with scientific knowledge."],
                ["Academic Foundation", "Integrated M.Sc. in Chemistry from the National Institute of Technology Durgapur."],
                ["Professional Experience", "Associate System Engineer at Tata Consultancy Services with experience in Azure, Azure DevOps, Linux, and cloud infrastructure."],
              ].map(([title, body]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{body}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export function ResearchSection() {
  const research = [
    {
      title: "Artificial Intelligence",
      text: "Exploring how intelligent systems can support scientific discovery and thoughtful problem-solving.",
    },
    {
      title: "Machine Learning",
      text: "Interested in the role of data-driven methods in understanding complex systems.",
    },
    {
      title: "Computational Materials Science",
      text: "Following the intersection of computation and materials-oriented scientific inquiry.",
    },
    {
      title: "Computational Chemistry",
      text: "Applying computational thinking to chemistry and chemical systems.",
    },
    {
      title: "Scientific Computing",
      text: "Working at the interface of rigorous computation and scientific problem-solving.",
    },
    {
      title: "Generative AI for Scientific Research",
      text: "Exploring how generative approaches may support research workflows and scientific exploration.",
    },
  ];

  return (
    <section id="research" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Research"
          title="Research interests shaped by computation and scientific curiosity."
          description="My interests lie at the intersection of AI, scientific computing, and the study of complex systems."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {research.map((item) => (
            <GlassCard key={item.title} className="h-full">
              <div className="mb-4 h-10 w-10 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500" />
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-400">{item.text}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  const items = [
    {
      title: "Integrated M.Sc. Chemistry",
      place: "National Institute of Technology Durgapur",
      period: "Academic foundation",
      details: [],
    },
    {
      title: "Associate System Engineer",
      place: "Tata Consultancy Services",
      period: "Professional experience",
      details: [
        "Microsoft Azure",
        "Azure DevOps",
        "Linux",
        "Cloud Infrastructure",
        "Automation",
      ],
    },
    {
      title: "Incoming PhD Scholar",
      place: "Indian Institute of Technology Hyderabad",
      period: "Joining July 2026",
      details: [],
    },
  ];

  return (
    <section className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Experience"
          title="A timeline of academic grounding, professional practice, and future research."
          description="The path reflects a blend of scientific education, technical experience, and a clear move toward doctoral study."
        />
        <div className="relative ml-2 space-y-6 before:absolute before:left-[1.1rem] before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-cyan-400/40 before:via-violet-400/20 before:to-transparent md:ml-0">
          {items.map((item, index) => (
            <div key={item.title} className="relative pl-10 md:pl-16">
              <div className="absolute left-0 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-slate-950/80 text-sm font-semibold text-cyan-200 shadow-[0_0_25px_rgba(34,211,238,0.15)] md:left-4">
                {index + 1}
              </div>
              <GlassCard className="group transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_0_70px_rgba(34,211,238,0.18)]">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-slate-400">{item.place}</p>
                  </div>
                  <div className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">
                    {item.period}
                  </div>
                </div>
                {item.details.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.details.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300 transition group-hover:border-cyan-400/20 group-hover:bg-cyan-500/10"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                )}
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  const projects = [
    {
      title: "Cloud infrastructure and automation",
      text: "Drawing on experience with Microsoft Azure, Azure DevOps, Linux, and hands-on automation workflows.",
    },
    {
      title: "Computational science and research",
      text: "Exploring the use of computation to support scientific thinking across chemistry and related disciplines.",
    },
    {
      title: "AI for scientific exploration",
      text: "Interested in how AI and machine learning can support research-oriented problem-solving.",
    },
  ];

  return (
    <section id="projects" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Projects"
          title="Current directions and future work."
          description="The portfolio will continue to grow as new research interests and technical directions develop."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <GlassCard key={project.title} className="h-full">
              <div className="mb-4 h-12 w-12 rounded-2xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30" />
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-400">{project.text}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const skillGroups = [
    {
      title: "Programming",
      items: ["Python", "SQL", "Git"],
      progress: 88,
    },
    {
      title: "Artificial Intelligence",
      items: ["Machine Learning", "Generative AI"],
      progress: 84,
    },
    {
      title: "Scientific Computing",
      items: ["Computational Chemistry", "Computational Materials Science", "Scientific Computing"],
      progress: 82,
    },
    {
      title: "Cloud",
      items: ["Microsoft Azure", "Azure DevOps", "Linux"],
      progress: 80,
    },
    {
      title: "Soft Skills",
      items: ["Research", "Analytical Thinking", "Problem Solving"],
      progress: 86,
    },
  ];

  return (
    <section className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="A focused toolkit for research, computation, and technical problem-solving."
          description="The skills below reflect the areas most central to the current academic and professional profile."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group, index) => (
            <GlassCard key={group.title} className="group transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_0_70px_rgba(34,211,238,0.14)]">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                <span className="text-sm font-medium text-cyan-200">{group.progress}%</span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800/70">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-700"
                  style={{ width: `${group.progress}%` }}
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300 transition duration-300 group-hover:border-cyan-400/20 group-hover:bg-cyan-500/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const items = [
    { title: "Computational chemistry", caption: "Exploring scientific questions through computation and careful analysis." },
    { title: "Cloud systems", caption: "Working across Azure, DevOps, Linux, and automation-driven environments." },
    { title: "Research curiosity", caption: "Connecting AI, computation, and scientific inquiry with a thoughtful approach." },
  ];

  return (
    <section className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Gallery"
          title="A glimpse into a world shaped by curiosity and craft."
          description="The visual language reflects a blend of scientific rigor, computation, and calm focus."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <GlassCard key={item.title} className="overflow-hidden p-0">
              <div className="h-40 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.28),_transparent_45%),linear-gradient(135deg,_rgba(15,23,42,1),_rgba(88,28,135,0.9))]" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">{item.caption}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s connect around ideas, research, and thoughtful technology."
          description="Professional inquiries are welcome. Contact details can be shared directly upon request."
        />
        <GlassCard className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-lg text-slate-300">Professional inquiries</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              Contact details available on request
            </p>
          </div>
          <div className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100">
            Available for thoughtful conversations
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
