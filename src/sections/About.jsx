import { Code2, Brain, Terminal, ShieldCheck } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Web Systems",
    description:
      "Production web apps with React, NestJS, TypeScript, Prisma ORM, and PostgreSQL. Experienced in financial engines, RBAC, and analytics dashboards.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Open-Source",
    description:
      "Post-quantum cryptography (liboqs), QUIC/TLS, fuzzing and web app hardening. Fixes merged in Mandiant FLOSS, and a QUIC bug I reported fixed by Meta.",
  },
  {
    icon: Brain,
    title: "AI & Medical Deep Learning",
    description:
      "PyTorch, MONAI, and CNN architectures for brain tumor segmentation and neuropathy classification. First-author paper submitted, and a top 4.7% finish in Kaggle Playground.",
  },
  {
    icon: Terminal,
    title: "Systems & Low-Level C/Rust",
    description:
      "Linux TCP socket programming, HTTP servers built from scratch in C, x86 Assembly fundamentals, and Rust for memory-safe systems and onion-service infrastructure.",
  },
];

export const About = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Narrative grounded in CV */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2
              id="about-heading"
              className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground"
            >
              Engineering systems,
              <span className="font-serif italic font-normal text-white">
                {" "}
                from low-level sockets to deep learning.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200 leading-relaxed text-sm sm:text-base">
              <p>
                I build web apps end to end with React, NestJS, TypeScript and PostgreSQL. At <strong className="text-foreground font-semibold">MednMind</strong> I
                shipped financial reporting, patient workflows and access control for medical records. On <strong className="text-foreground font-semibold">Bader</strong>,
                an AI job-matching platform, I coordinated 7 developers from first commit to release in 13 days.
              </p>

              <p>
                Security is the other half of my work. I reported a QUIC handshake bug that <strong className="text-foreground font-semibold">Meta</strong> fixed, had a
                fix merged into <strong className="text-foreground font-semibold">Mandiant FLOSS</strong>, and contribute to post-quantum cryptography in <strong className="text-foreground font-semibold">liboqs</strong>.
              </p>

              <p>
                I also research medical AI. At the <strong className="text-foreground font-semibold">SIMPACT Lab</strong> of the Lebanese American University I mapped where
                a brain tumor segmentation model fails, and I am first author of the paper we submitted in December
                2026. I am completing a Bachelor of Business Computer at the Lebanese University.
              </p>

              <div className="pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group"
                >
                  <span className="underline underline-offset-4 group-hover:text-primary">
                    See featured engineering projects &amp; benchmarks below
                  </span>
                  <span className="group-hover:translate-y-0.5 transition-transform">&darr;</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: 4 CV Pillars */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 flex flex-col justify-between animate-fade-in group"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
