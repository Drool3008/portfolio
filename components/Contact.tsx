"use client";

import { Linkedin, Github, Code2, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal, STAGGER } from "@/lib/motion";
import { Monogram } from "@/components/TopBar";

const footerLinks = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Resume", href: site.resume, external: true },
];

const socials = [
  { label: "Email", href: `mailto:${site.email}`, icon: Mail },
  { label: "GitHub", href: site.socials.github, icon: Github },
  { label: "LinkedIn", href: site.socials.linkedin, icon: Linkedin },
  { label: "LeetCode", href: site.socials.leetcode, icon: Code2 },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-16">
        <Reveal variant="tilt" className="panel px-6 py-16 md:py-24 text-center flex flex-col items-center">
          <Monogram size={72} />
          <h2 className="display-2 mt-8 text-[var(--foreground)]">
            Let&apos;s build something{" "}
            <span className="serif-accent text-[1.12em] text-[var(--muted-foreground)]">together.</span>
          </h2>
          <p className="mt-4 text-[18px] md:text-[22px] text-[var(--muted-foreground)] tracking-[-0.01em]">
            Open to software and product roles and internships.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-primary">
              <Mail className="w-4 h-4" />
              Get in touch
            </a>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-quiet"
            >
              Resume
              <span className="btn-chip">PDF</span>
            </a>
          </div>
          <p className="mt-4 text-[13px] text-[var(--muted-foreground)]">{site.email}</p>
        </Reveal>
      </section>

      <footer className="relative max-w-6xl mx-auto px-4 md:px-10 pt-16 overflow-hidden">
        <Reveal delay={STAGGER}>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-2">
            {footerLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="pill"
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex justify-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="pill !p-0 w-9 h-9 justify-center"
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <p className="mt-5 text-center text-[12.5px] text-[var(--muted-foreground)]">
            © 2026 {site.name} · {site.location}
          </p>
        </Reveal>

        {/* Faded wordmark */}
        <p
          aria-hidden
          className="mt-8 -mb-[0.22em] text-center font-bold leading-none tracking-[-0.06em] select-none text-[var(--foreground)] opacity-[0.07] text-[clamp(88px,22vw,300px)] [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]"
        >
          Dhawal
        </p>
      </footer>
    </>
  );
}
