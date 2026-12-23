import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { HiOutlineMail } from 'react-icons/hi';
import { FEATURED_PROJECT, PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between px-5 pt-28 pb-10 sm:px-8 lg:px-12 lg:pt-32 lg:pb-12"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
        {/* Top Metadata Strip */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 border-b border-[#f4f2eb]/12 pb-5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#98958b]">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d4ff32]" />
            <span className="text-[#f4f2eb]">B.Tech CSE · AI &amp; ML</span>
            <span className="hidden text-[#66635b] sm:inline">/ 2025 — 2029</span>
          </div>
          <div className="flex items-center gap-6">
            <span>{PROFILE.university}</span>
            <span className="hidden sm:inline text-[#66635b]">Hyderabad, IN</span>
          </div>
        </div>

        {/* Monumental Asymmetric Typography */}
        <div className="my-auto py-12 lg:py-16">
          <div className="overflow-hidden">
            <h1 className="hero-line font-display text-[clamp(3.6rem,13.5vw,11.5rem)] leading-[0.86] font-semibold uppercase tracking-[-0.052em] text-[#f4f2eb]">
              Saketh
            </h1>
          </div>

          <div className="mt-2 grid items-end gap-8 lg:mt-1 lg:grid-cols-12">
            {/* Left Intro Column */}
            <div className="hero-stagger order-2 lg:order-1 lg:col-span-4 lg:pb-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d4ff32]">
                Software Developer &amp; AI/ML Student
              </p>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#98958b]">
                Building clean, practical web software like{' '}
                <span className="text-[#f4f2eb]">{FEATURED_PROJECT.title}</span> while
                strengthening foundations in Python, computer vision, C, Java, and algorithms.
              </p>

              {/* Magnetic CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton strength={0.28}>
                  <button
                    type="button"
                    onClick={scrollToProjects}
                    className="group inline-flex items-center gap-2.5 bg-[#d4ff32] px-6 py-3.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0c0c0b] transition-colors hover:bg-[#e3ff6b]"
                  >
                    <span>Explore Projects</span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </button>
                </MagneticButton>

                <MagneticButton strength={0.22}>
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFilename}
                    className="group inline-flex items-center gap-2 border border-[#f4f2eb]/22 px-5 py-3.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#f4f2eb] transition-colors hover:border-[#f4f2eb]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#d4ff32]" />
                    <span>Resume PDF</span>
                  </a>
                </MagneticButton>
              </div>
            </div>

            {/* Right Shifted Surname */}
            <div className="order-1 overflow-hidden lg:order-2 lg:col-span-8 lg:text-right">
              <div className="hero-line font-display text-[clamp(3.3rem,12.2vw,10.6rem)] leading-[0.86] font-semibold uppercase tracking-[-0.052em] text-[#f4f2eb]">
                Kothwal<span className="text-[#d4ff32]">.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Rail */}
        <div className="hero-stagger grid gap-6 border-t border-[#f4f2eb]/12 pt-5 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
          {/* Social Icon Links */}
          <div className="flex items-center gap-5 lg:col-span-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="external"
              aria-label="GitHub profile"
              className="group inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#98958b] transition-colors hover:text-[#d4ff32]"
            >
              <FaGithub className="h-4 w-4 text-[#f4f2eb] transition-colors group-hover:text-[#d4ff32]" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="external"
              aria-label="LinkedIn profile"
              className="group inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#98958b] transition-colors hover:text-[#d4ff32]"
            >
              <FaLinkedinIn className="h-4 w-4 text-[#f4f2eb] transition-colors group-hover:text-[#d4ff32]" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Saketh Kothwal"
              className="group inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#98958b] transition-colors hover:text-[#d4ff32]"
            >
              <HiOutlineMail className="h-[18px] w-[18px] text-[#f4f2eb] transition-colors group-hover:text-[#d4ff32]" />
              <span className="hidden md:inline">{PROFILE.email}</span>
            </a>
          </div>

          {/* Grounded Academic Snapshot */}
          <div className="hidden items-center justify-center gap-6 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#66635b] lg:col-span-4 lg:flex">
            <span>Intermediate · <strong className="font-medium text-[#f4f2eb]">97.4%</strong></span>
            <span>Schooling · <strong className="font-medium text-[#f4f2eb]">87%</strong></span>
          </div>

          {/* Featured jump link */}
          <div className="flex items-center justify-start sm:justify-end lg:col-span-3">
            <button
              type="button"
              onClick={scrollToProjects}
              data-cursor="view"
              data-cursor-label="CASE"
              className="group inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#f4f2eb] transition-colors hover:text-[#d4ff32]"
            >
              <span>Latest: {FEATURED_PROJECT.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
