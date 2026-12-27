"use client";

import { motion } from "motion/react";
import { FlipWord } from "./FlipWord";
import { LocalTime } from "./LocalTime";
import { profile } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

const stack = ["Python", "PHP", "MySQL", "HTML", "CSS", "JavaScript"];

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate overflow-hidden"
      style={{
        background:
          "radial-gradient(125% 95% at 68% 16%, var(--hero-from) 0%, var(--hero-mid) 48%, var(--hero-to) 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[88rem] flex-col px-5 sm:min-h-[calc(100svh-4.5rem)] sm:px-8">
        <div className="grid flex-1 items-center gap-12 pb-8 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-6 lg:pb-16 lg:pt-20">
          <div className="relative z-20 max-w-[36rem] lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="label flex items-center gap-2.5 text-ink"
            >
              <span className="size-1.5 rounded-full bg-terracotta" />
              Software Developer · BCS 2026
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.06, ease }}
              className="mt-6 text-[clamp(2.65rem,7vw,5.2rem)] font-semibold leading-[0.97] tracking-[-0.035em]"
            >
              <span className="sr-only">
                Hi, I&apos;m Sakshi Chavan. I&apos;m a software developer
                building web applications, desktop tools and database-backed
                solutions.
              </span>
              <span aria-hidden="true" className="block">
                Hi, I&apos;m Sakshi.
              </span>
              <span
                aria-hidden="true"
                className="mt-2 block font-light text-muted"
              >
                I build
              </span>
              <span aria-hidden="true" className="mt-6 block">
                <FlipWord />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease }}
              className="mt-7 max-w-[34rem] text-[15px] leading-7 text-muted sm:text-base sm:leading-8"
            >
              A motivated Bachelor of Computer Science graduate seeking an
              entry-level opportunity in the IT industry. I build practical web
              and desktop software backed by clean databases — from emergency
              patient records to online storefronts.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-transform duration-300 hover:-translate-y-0.5"
              >
                Explore my work
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-6 py-3.5 text-sm font-medium text-ink backdrop-blur transition-colors hover:bg-panel"
              >
                Download résumé
                <span aria-hidden="true" className="text-faint">
                  ↓
                </span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-7 flex items-center gap-2 text-xs text-muted"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-sage opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-sage" />
              </span>
              Open to entry-level software &amp; IT roles
            </motion.p>
          </div>

          <div aria-hidden="true" className="hidden lg:col-span-5 lg:block" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
          className="relative mx-auto -mt-4 w-full max-w-[20rem] sm:max-w-[23rem] lg:absolute lg:bottom-[4.5rem] lg:right-6 lg:mt-0 lg:w-[min(40vw,32rem)] lg:max-w-none xl:right-10"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-10 left-1/2 h-[72%] w-[92%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(196,176,176,0.55),rgba(196,176,176,0)_68%)] blur-2xl dark:bg-[radial-gradient(circle_at_center,rgba(107,92,92,0.4),rgba(107,92,92,0)_68%)]"
          />
          <div className="arch relative overflow-hidden border border-black/10 bg-[#22304A] px-7 pb-8 pt-10 text-[#F3EEEC] shadow-[0_34px_60px_rgba(58,38,30,0.24)] dark:border-white/10 dark:shadow-[0_34px_60px_rgba(0,0,0,0.65)]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(155deg,rgba(164,85,44,0.35),rgba(34,48,74,0)_55%)]"
            />
            <div
              aria-hidden="true"
              className="arch absolute inset-2.5 border border-white/15"
            />
            <div className="relative">
              <span className="label flex items-center gap-2 text-[9px] text-[#C4B0B0]">
                <span className="size-1.5 rounded-full bg-[#A4552C]" />
                Profile
              </span>
              <div className="mt-10 flex size-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-3xl font-semibold tracking-tight text-[#F3EEEC]">
                SC
              </div>
              <p className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
                {profile.fullName}
              </p>
              <p className="mt-1 text-sm text-[#C4B0B0]">{profile.role}</p>
              <p className="mt-5 font-mono text-[9px] uppercase leading-5 tracking-[0.18em] text-[#C4B0B0]/80">
                {stack.join(" · ")}
              </p>
              <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/15 pt-4">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#F3EEEC] transition-colors hover:text-[#C4B0B0]"
                >
                  GitHub ↗
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#F3EEEC] transition-colors hover:text-[#C4B0B0]"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
          <div className="absolute -left-4 top-[16%] hidden items-center gap-2 rounded-full border border-line bg-panel/95 px-3.5 py-2 text-[11px] font-medium text-ink shadow-lg shadow-black/5 backdrop-blur lg:inline-flex">
            <span className="size-1.5 rounded-full bg-terracotta" />
            BCS · BAMU
          </div>
        </motion.div>

        <div className="relative z-20 mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-4">
          <span className="label flex items-center gap-2 text-[9px] text-ink">
            Scroll to explore
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </span>
          <span className="label hidden text-[9px] sm:inline-flex">
            {profile.location}
          </span>
          <span className="label hidden text-[9px] lg:inline-flex">
            Python · PHP · MySQL · JavaScript
          </span>
          <span className="label flex items-center gap-2 text-[9px]">
            <span className="size-1.5 rounded-full bg-sage" />
            IST <LocalTime />
          </span>
        </div>
      </div>
    </section>
  );
}
