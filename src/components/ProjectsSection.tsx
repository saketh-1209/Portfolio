import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import orbitHeroImg from '../assets/orbit-hero.jpg';
import { FEATURED_PROJECT } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const [openFeatureId, setOpenFeatureId] = useState<string>(FEATURED_PROJECT.features[0].id);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="projects" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Orbit Plan AI"
          accentText="— Case Study."
          description="One flagship build, documented thoroughly instead of padding the grid with fabricated projects."
        />

        {/* Magazine Flagship Visual Spread */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Large Parallax Artwork Frame */}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            data-cursor="view"
            data-cursor-label="CASE STUDY"
            aria-label="Open full Orbit Plan AI case study"
            className="group relative block w-full overflow-hidden border border-[#f4f2eb]/12 bg-[#141412] text-left lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={orbitHeroImg}
                alt="Editorial concept visual of Orbit Plan AI orbital travel planner"
                className="orbit-editorial-img parallax-img h-[116%] w-full -translate-y-[8%] object-cover object-center group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c0b]/80 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#d4ff32]">
                    Concept Visual · 01
                  </span>
                  <p className="mt-1 font-display text-2xl font-medium tracking-tight text-[#f4f2eb] sm:text-3xl">
                    {FEATURED_PROJECT.subtitle}
                  </p>
                </div>
                <span className="hidden border border-[#f4f2eb]/30 bg-[#0c0c0b]/70 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#f4f2eb] transition-colors group-hover:border-[#d4ff32] group-hover:bg-[#d4ff32] group-hover:text-[#0c0c0b] sm:inline-block">
                  Open Brief
                </span>
              </div>
            </div>
          </button>

          {/* Editorial Right Brief */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:pl-4">
            <div>
              <div className="flex items-center justify-between border-b border-[#f4f2eb]/12 pb-4 font-mono-tech text-[11px] uppercase tracking-[0.18em]">
                <span className="text-[#d4ff32]">01 / Featured Build</span>
                <span className="text-[#66635b]">Web Platform</span>
              </div>

              <p className="mt-6 text-[15.5px] leading-relaxed text-[#f4f2eb]/90">
                {FEATURED_PROJECT.overview}
              </p>

              {/* Metadata Ledger */}
              <dl className="mt-8 border-t border-[#f4f2eb]/12">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#f4f2eb]/10 py-3.5 text-sm">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#66635b]">
                    Role
                  </dt>
                  <dd className="text-right text-[#f4f2eb]">Solo Developer</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#f4f2eb]/10 py-3.5 text-sm">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#66635b]">
                    Stack
                  </dt>
                  <dd className="text-right font-mono-tech text-xs text-[#f4f2eb]">
                    {FEATURED_PROJECT.technologies.join(' · ')}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#f4f2eb]/10 py-3.5 text-sm">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#66635b]">
                    Live Demo
                  </dt>
                  <dd className="text-right font-mono-tech text-xs text-[#66635b]">
                    Pending deployment
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton strength={0.28}>
                <a
                  href={FEATURED_PROJECT.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="external"
                  className="group inline-flex items-center gap-2.5 bg-[#d4ff32] px-5 py-3.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0c0c0b] transition-colors hover:bg-[#e3ff6b]"
                >
                  <FaGithub className="h-4 w-4" />
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 border border-[#f4f2eb]/22 px-5 py-3.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#f4f2eb] transition-colors hover:border-[#f4f2eb]"
                >
                  <span>Full Case Study</span>
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Problem vs Solution Editorial Split */}
        <div className="mt-16 grid gap-10 border-t border-[#f4f2eb]/12 pt-10 md:grid-cols-2 lg:gap-16">
          <div className="reveal-item">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d4ff32]">
              The Problem
            </span>
            <p className="mt-4 text-[15px] leading-relaxed text-[#98958b]">
              {FEATURED_PROJECT.problemStatement}
            </p>
          </div>
          <div className="reveal-item md:border-l md:border-[#f4f2eb]/10 md:pl-10 lg:pl-16">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d4ff32]">
              The Solution
            </span>
            <p className="mt-4 text-[15px] leading-relaxed text-[#98958b]">
              {FEATURED_PROJECT.solution}
            </p>
          </div>
        </div>

        {/* Interactive Numbered Feature Accordion */}
        <div className="mt-16">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#98958b]">
              Core Product Pillars — Click to inspect
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#66635b]">
              Derived from resume scope
            </span>
          </div>

          <div className="border-t border-[#f4f2eb]/14">
            {FEATURED_PROJECT.features.map((feature, idx) => {
              const isOpen = openFeatureId === feature.id;
              return (
                <div key={feature.id} className="border-b border-[#f4f2eb]/12">
                  <button
                    type="button"
                    onClick={() => setOpenFeatureId(isOpen ? '' : feature.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span className="font-mono-tech text-xs text-[#d4ff32]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-xl font-medium tracking-[-0.02em] transition-colors sm:text-2xl ${
                          isOpen
                            ? 'text-[#f4f2eb]'
                            : 'text-[#98958b] group-hover:text-[#f4f2eb]'
                        }`}
                      >
                        {feature.title}
                      </span>
                    </div>

                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#f4f2eb]/16 text-[#f4f2eb] transition-colors group-hover:border-[#d4ff32] group-hover:text-[#d4ff32]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 pb-8 pl-0 sm:pl-14 lg:grid-cols-12">
                          <p className="text-[14.5px] leading-relaxed text-[#98958b] lg:col-span-6">
                            {feature.description}
                          </p>
                          <ul className="space-y-2 lg:col-span-6">
                            {feature.previewPoints.map((pt) => (
                              <li
                                key={pt}
                                className="flex items-start gap-3 text-[13.5px] text-[#f4f2eb]/85"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 bg-[#d4ff32]" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Honest Upcoming Note */}
        <div className="mt-10 flex flex-col justify-between gap-4 border border-dashed border-[#f4f2eb]/16 bg-[#11110f] px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-sm text-[#98958b]">
            <span className="font-medium text-[#f4f2eb]">Next up:</span> More computer
            vision (CNNs, image classification) and software builds will be added here as
            I ship them during my B.Tech program.
          </p>
          <a
            href="https://github.com/saketh-1209"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="external"
            className="link-underline shrink-0 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#d4ff32]"
          >
            Follow GitHub ↗
          </a>
        </div>
      </div>

      {/* Editorial Case Study Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="orbit-case-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-[#f4f2eb]/16 bg-[#11110f]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#f4f2eb]/12 bg-[#11110f] px-6 py-5 sm:px-8">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#d4ff32]">
                    Case Study Dossier · 01
                  </span>
                  <h3
                    id="orbit-case-title"
                    className="mt-1 font-display text-2xl font-semibold text-[#f4f2eb]"
                  >
                    {FEATURED_PROJECT.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close case study"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#f4f2eb]/18 text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:text-[#d4ff32]"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="space-y-8 p-6 sm:p-8">
                <div className="overflow-hidden border border-[#f4f2eb]/12">
                  <img
                    src={orbitHeroImg}
                    alt="Orbit Plan AI visual concept"
                    className="h-48 w-full object-cover grayscale-[55%] contrast-[1.1] sm:h-60"
                  />
                </div>

                <div>
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d4ff32]">
                    Contributions (Exact Resume Scope)
                  </h4>
                  <ul className="mt-4 space-y-3 border-t border-[#f4f2eb]/10 pt-4">
                    {FEATURED_PROJECT.resumeHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#f4f2eb]/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#d4ff32]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d4ff32]">
                    Architecture &amp; Status Notes
                  </h4>
                  <ul className="mt-4 space-y-2.5 border-t border-[#f4f2eb]/10 pt-4 text-sm text-[#98958b]">
                    {FEATURED_PROJECT.architectureNotes.map((note) => (
                      <li key={note} className="leading-relaxed">
                        — {note}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f4f2eb]/12 pt-6">
                  <div className="flex flex-wrap gap-3 font-mono-tech text-[11px] text-[#98958b]">
                    {FEATURED_PROJECT.technologies.map((tech) => (
                      <span key={tech} className="border border-[#f4f2eb]/14 px-2.5 py-1 text-[#f4f2eb]">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={FEATURED_PROJECT.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="external"
                    className="inline-flex items-center gap-2 bg-[#d4ff32] px-5 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0c0c0b] transition-colors hover:bg-[#e3ff6b]"
                  >
                    <FaGithub className="h-4 w-4" />
                    <span>Open Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
