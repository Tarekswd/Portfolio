const experiences = [
  {
    period: "2026 — Present",
    role: "Open-Source Contributor",
    company: "Meta mvfst · Mandiant FLOSS · lancelot · liboqs · pandas",
    points: [
      { text: "Meta mvfst (QUIC): reported a handshake bug where one lost packet cost about a second. Meta fixed it, and I validated the fix: recovery fell from 1000 ms to 117 ms.", href: "https://github.com/meta/mvfst/issues/490", link: "Issue #490", writeup: "quic-lost-clienthello-packet" },
      { text: "Mandiant FLOSS (malware analysis): fixed wrong offsets reported for Go strings and added two regression tests. Merged.", href: "https://github.com/mandiant/flare-floss/pull/1552", link: "PR #1552" },
      { text: "lancelot (Rust binary analysis): found that a one-byte file change triggered a 19 GB allocation and a crash. The maintainer added the bounds check I proposed the same day.", href: "https://github.com/williballenthin/lancelot/issues/290", link: "Issue #290", writeup: "one-byte-19gb-allocation-pe-parser" },
      { text: "QUIC interoperability: built a testbed that reorders and drops packets, and ran it against 16 server implementations.", href: "https://github.com/ptrd/kwik/issues/107", link: "kwik #107" },
      { text: "liboqs (post-quantum cryptography): reported unsafe casts in the HQC code and wrote a fuzzer for KEM encapsulation, now under review.", href: "https://github.com/open-quantum-safe/liboqs/pull/2710", link: "PR #2710" },
      { text: "pandas: showed by version testing that a Windows ranking bug came from PyArrow 21.0.0. A core maintainer closed it on that evidence.", href: "https://github.com/pandas-dev/pandas/issues/61896", link: "Issue #61896", writeup: "pandas-groupby-rank-wrong-pyarrow-21" },
    ],
    technologies: ["Rust", "C", "C++", "Python", "QUIC/TLS", "Post-Quantum Cryptography", "Fuzzing", "Memory Safety"],
    current: true,
  },
  {
    period: "Dec 2026",
    role: "Project Coordinator",
    company: "Bader — AI Job-Matching Platform for Lebanese Talent (AIT)",
    points: [
      { text: "Coordinated 7 developers across frontend, backend and AI, from first commit to merged release in 13 days." },
      { text: "Led the frontend security hardening: sign-in tokens in secure cookies, a Content Security Policy, real account deletion and crash reports without personal data." },
      { text: "Strengthened sign-in with rate limits, lockouts, signing-key rotation and an audit record of every admin action." },
      { text: "Planned and delivered the move of the whole frontend from JavaScript to strict TypeScript with no feature loss, plus full Arabic support." },
    ],
    technologies: ["TypeScript", "Web App Security", "Content Security Policy", "Release Management", "Code Review"],
  },
  {
    period: "Nov 2026 — Dec 2026",
    role: "Undergraduate Research Assistant",
    company: "SIMPACT Lab — Lebanese American University",
    points: [
      { text: "Stress-tested a brain tumor segmentation model with a Python framework that simulates realistic MRI degradations, across about 29,000 experiments." },
      { text: "Compared five search methods. A Gaussian-process search found where the model fails with 25 tests instead of 225 (F1 0.99)." },
      { text: "First author, with M. Yazbeck, of a paper submitted to Computer Methods and Programs in Biomedicine (December 2026). Code and results are public.", href: "https://doi.org/10.5281/zenodo.25101858", link: "Zenodo" },
    ],
    technologies: ["Python", "MONAI", "Gaussian Processes", "BraTS 2021", "BraTS-Africa"],
  },
  {
    period: "Jul 2026 — Oct 2026",
    role: "Full Stack Web Development Intern",
    company: "MednMind",
    points: [
      { text: "Built financial features: commission and salary settlements, running balances, income and expense tracking, and cash-flow reports." },
      { text: "Developed patient management workflows and diagnosis autocomplete with medicine and dosage suggestions." },
      { text: "Added role-based access control to restrict access to sensitive medical history." },
      { text: "Built patient groups, custom messaging and WhatsApp usage tracking, and fixed reminder bugs." },
    ],
    technologies: ["React", "NestJS", "TypeScript", "PostgreSQL", "Prisma ORM", "RBAC", "Reporting"],
  },
  {
    period: "Jun 2026 — Sep 2026",
    role: "ML & Deep Learning Engineer and Researcher",
    company: "TogetherforChehim",
    points: [
      { text: "Classified diabetic neuropathy from plantar pressure data, as binary and 4-class tasks, comparing five classical models." },
      { text: "Designed a custom CNN with stratified 5-fold cross-validation and adapted ResNet-18 to multi-channel pressure maps." },
      { text: "Explained the predictions with SHAP, Grad-CAM, Grad-CAM++ and occlusion sensitivity." },
    ],
    technologies: ["Python", "CNN", "ResNet-18", "CatBoost", "XGBoost", "SHAP", "Grad-CAM"],
  },
  {
    period: "Apr 2026 — Jul 2026",
    role: "Full Stack Web Development Intern",
    company: "MednMind",
    points: [
      { text: "Delivered the admin dashboard and its APIs: user management, patient statistics and trial periods." },
      { text: "Built the report page with revenue, staff and insurance reports, from database queries to frontend." },
    ],
    technologies: ["React", "NestJS", "TypeScript", "PostgreSQL", "Admin Dashboard", "Backend APIs"],
  },
  {
    period: "2025 — Present",
    role: "Game Developer",
    company: "Freelance",
    points: [
      { text: "Designed, built and released indie games in Godot: Dereled (2D platformer), Runeblade (survival adventure) and Golfyio (action-RPG golf).", href: "https://tatawek.itch.io/", link: "Play on itch.io" },
    ],
    technologies: ["Godot", "GDScript", "Game Design", "Level Design", "2D Physics"],
    current: true,
  },
];

export const Experience = () => {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>
          <h2
            id="experience-heading"
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-secondary-foreground"
          >
            Experience that{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              speaks volumes.
            </span>
          </h2>

          <p
            className="text-muted-foreground
           animate-fade-in animation-delay-200"
          >
            Full-stack products, open-source security fixes and medical machine
            learning research, with links to the public work.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${idx % 2 === 0
                    ? "md:pr-16"
                    : "md:col-start-2 md:pl-16"
                    }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <ul className="list-disc pl-4 space-y-2 mt-4 text-sm text-muted-foreground marker:text-primary">
                      {exp.points.map((point) => (
                        <li key={point.text}>
                          {point.text}
                          {point.href && (
                            <>
                              {" "}
                              <a
                                href={point.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary underline underline-offset-4 hover:text-primary/80"
                              >
                                {point.link}
                              </a>
                            </>
                          )}
                          {point.writeup && (
                            <>
                              {" · "}
                              <a
                                href={`${import.meta.env.BASE_URL}writing/${point.writeup}.html`}
                                aria-label={`Write-up: ${point.link}`}
                                className="text-primary underline underline-offset-4 hover:text-primary/80"
                              >
                                Write-up
                              </a>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                    <div
                      className="flex flex-wrap gap-2 mt-4"
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
