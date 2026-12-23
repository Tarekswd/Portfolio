import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Gamepad2,
  Download,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
  "React",
  "Rust",
  "TypeScript",
  "NestJS",
  "PostgreSQL",
  "Docker",
  "Tailwind CSS",
  "Prisma",
  "Python",
  "PyTorch",
  "C",
  "C++",
  "Post-Quantum Cryptography",
  "Machine Learning",
  "Deep Learning",
  "X86 Assembly",
  "Tor / Arti",
  "Open Source",
];

const proof = [
  { title: "Bug fixed by Meta", detail: "I reported a QUIC handshake bug where one lost packet cost a second", href: "https://github.com/meta/mvfst/issues/490" },
  { title: "Merged at Mandiant", detail: "My fix is in FLOSS, their malware analysis tool", href: "https://github.com/mandiant/flare-floss/pull/1552" },
  { title: "Released in 13 days", detail: "Coordinated 7 developers on an AI job-matching platform", href: "#experience" },
  { title: "First-author research", detail: "Paper on brain tumor AI submitted, with code and results public", href: "https://doi.org/10.5281/zenodo.25101858" },
];

// Scattered by fixed steps, not Math.random(), so the prerendered HTML matches the browser's render.
const dots = Array.from({ length: 30 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 61) % 100}%`,
  animation: `slow-drift ${15 + ((i * 7) % 20)}s ease-in-out infinite`,
  animationDelay: `${i % 5}s`,
}));

export const Hero = () => {
  return (
    <section id="home" aria-label="Introduction" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src={`${import.meta.env.BASE_URL}hero-bg.webp`}
          width="1920"
          height="1080"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{ backgroundColor: "#20B2A6", ...dot }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Open to freelance work and research
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Secure <span className="text-primary glow-text">web apps.</span>
                <br />
                <span className="font-serif italic font-normal text-white">
                  AI and security research.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I am <strong className="text-foreground font-semibold">Tarek Al Ahmadieh</strong> — a freelance full-stack developer and researcher in Lebanon, working remotely. I build web apps with React, NestJS and PostgreSQL. I am also available for research in machine learning, deep learning and cybersecurity.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">

         
              <Button size="lg" href="#contact">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton
                href={`${import.meta.env.BASE_URL}Tarek-Al-Ahmadieh-CV.pdf`}
                download
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                Download CV
              </AnimatedBorderButton>
              <AnimatedBorderButton href="#projects">
                Check my work
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[


                { icon: Github, href: "https://github.com/Tarekswd", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/tarek-ahmadieh-05b4a3227/", label: "LinkedIn" },
                { icon: Gamepad2, href: "https://tatawek.itch.io/", label: "itch.io" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src={`${import.meta.env.BASE_URL}profile-photo-990.webp`}
                  srcSet={`${import.meta.env.BASE_URL}profile-photo-640.webp 640w, ${import.meta.env.BASE_URL}profile-photo-990.webp 990w`}
                  sizes="(max-width: 512px) 85vw, 432px"
                  alt="Portrait of Tarek Al Ahmadieh, full-stack developer and researcher"
                  width="448"
                  height="560"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-3 sm:-bottom-4 -right-2 sm:-right-4 glass rounded-xl px-3 sm:px-4 py-2 sm:py-3 animate-float shadow-lg">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs sm:text-sm font-medium">
                      Open to work and research
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Proof */}
        <ul aria-label="Highlights" className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {proof.map((item) => (
            <li key={item.title}>
              <a
                href={item.href}
                {...(item.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="block h-full glass rounded-2xl p-5 hover:border-primary/50 transition-colors"
              >
                <span className="flex items-center justify-between gap-2 font-semibold text-primary">
                  {item.title}
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
                <span className="block mt-2 text-sm text-muted-foreground">{item.detail}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-32
             bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-32
             bg-gradient-to-l from-background to-transparent z-10"
            />
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
