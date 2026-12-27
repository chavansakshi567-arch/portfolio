"use client";

import { motion } from "motion/react";
import {
  areasOfInterest,
  education,
  languages,
  profile,
  stats,
} from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="relative overflow-hidden border-t border-line bg-paper py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 size-[26rem] rounded-full bg-[#c4b0b0]/45 blur-3xl dark:bg-[#4a3540]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-10 size-[24rem] rounded-full bg-[#d0b59c]/40 blur-3xl dark:bg-[#a4552c]/15"
      />

      <div className="relative mx-auto max-w-[88rem] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, ease }}
              className="label"
            >
              02 — My story
            </motion.p>

            <motion.h2
              id="story-title"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.05, ease }}
              className="mt-4 text-3xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-4xl lg:text-5xl"
            >
              Curious by nature.
              <br />
              <span className="text-muted">Developer by training.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.12, ease }}
              className="mt-6 space-y-4 text-[15px] leading-7 text-muted"
            >
              <p>
                I&apos;m Sakshi — a Bachelor of Computer Science graduate from
                Dr. Babasaheb Ambedkar Marathwada University. I enjoy building
                software that solves an everyday problem, whether that&apos;s a
                hospital emergency register or an online store for a local
                pickle business.
              </p>
              <p>
                I&apos;m looking for an entry-level opportunity in the IT
                industry to apply my technical knowledge, sharpen my skills and
                grow professionally. I like learning new technologies and
                turning them into something people can actually use.
              </p>
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.2, ease }}
              className="mt-8 border-l border-terracotta/50 pl-5 text-lg font-medium leading-8 tracking-tight"
            >
              &ldquo;Good software doesn&apos;t just run. It makes the work
              easier for the person using it.&rdquo;
            </motion.blockquote>

            <motion.dl
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-7 sm:grid-cols-4"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="label mt-1.5 text-[9px]">{stat.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform duration-300 hover:-translate-y-0.5"
              >
                Read my résumé
                <span aria-hidden="true" className="text-paper/60">
                  ↓
                </span>
              </a>
              <a
                href="#skills"
                className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                See the toolkit
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-6 lg:pl-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease }}
              className="relative rounded-[2rem] border border-line bg-panel/80 p-6 shadow-[0_30px_60px_-40px_rgba(26,24,24,0.5)] backdrop-blur sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
                <h3 className="text-sm font-semibold tracking-tight">
                  The paper trail
                </h3>
                <span className="label text-[9px]">2023 — 2026</span>
              </div>

              <ol className="mt-6 space-y-7">
                {education.map((item) => (
                  <li key={item.title} className="relative pl-8">
                    <span className="absolute left-0 top-1 size-2.5 rounded-full border border-terracotta/60 bg-paper" />
                    <span className="label text-[9px]">{item.period}</span>
                    <h4 className="mt-1.5 text-base font-semibold tracking-tight">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      {item.place}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-faint">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <p className="label text-[9px]">Languages</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {languages.map((language) => (
                      <li
                        key={language}
                        className="rounded-full border border-line bg-paper/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted"
                      >
                        {language}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="label text-[9px]">Areas of interest</p>
                  <ul className="mt-3 space-y-1 text-xs leading-5 text-muted">
                    {areasOfInterest.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper/60 px-4 py-3">
                <span className="label text-[9px]">Completed</span>
                <span className="text-xs font-medium text-muted">
                  Bachelor of Computer Science (BCS) · BAMU
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.18, ease }}
              className="mt-4 rounded-[2rem] bg-ink p-6 text-paper sm:p-8"
            >
              <p className="label text-[9px] text-paper/50">A note to self</p>
              <p className="mt-3 text-lg font-medium leading-8 tracking-tight">
                Clean code. Reliable data. Interfaces that make sense.
                Everything else is decoration.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
