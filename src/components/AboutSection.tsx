import { ABOUT_PILLARS, PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="01"
          eyebrow="Profile & Focus"
          title="Engineering fundamentals"
          accentText="first."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-5">
            <p className="reveal-item font-display text-[clamp(1.5rem,2.7vw,2.15rem)] leading-[1.24] font-medium tracking-[-0.025em] text-[#f4f2eb]">
              I&apos;m {PROFILE.name}, a Computer Science undergraduate in Hyderabad
              specializing in Artificial Intelligence &amp; Machine Learning.
            </p>
            <p className="reveal-item mt-6 text-[15px] leading-relaxed text-[#98958b]">
              My focus splits between two complementary tracks: building solid algorithmic
              and systems foundations in C, Java, Python, and Operating Systems, and
              translating ideas into clean, usable web software — most notably{' '}
              <span className="text-[#f4f2eb]">Orbit Plan AI</span>.
            </p>

            {/* Ruled Quick Facts Ledger */}
            <dl className="reveal-item mt-10 border-t border-[#f4f2eb]/12">
              <div className="flex items-baseline justify-between border-b border-[#f4f2eb]/10 py-3.5 text-sm">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#66635b]">
                  University
                </dt>
                <dd className="text-right font-medium text-[#f4f2eb]">{PROFILE.university}</dd>
              </div>
              <div className="flex items-baseline justify-between border-b border-[#f4f2eb]/10 py-3.5 text-sm">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#66635b]">
                  Graduation
                </dt>
                <dd className="text-right font-mono-tech text-xs text-[#f4f2eb]">2029 (Expected)</dd>
              </div>
              <div className="flex items-baseline justify-between border-b border-[#f4f2eb]/10 py-3.5 text-sm">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#66635b]">
                  Location
                </dt>
                <dd className="text-right text-[#f4f2eb]">Hyderabad, Telangana</dd>
              </div>
              <div className="flex items-baseline justify-between border-b border-[#f4f2eb]/10 py-3.5 text-sm">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#66635b]">
                  Languages
                </dt>
                <dd className="text-right text-[#f4f2eb]">
                  {PROFILE.knownLanguages.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Numbered Editorial Index (No Box Spam!) */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border-t border-[#f4f2eb]/12">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="reveal-item group grid gap-3 border-b border-[#f4f2eb]/10 py-7 transition-colors hover:border-[#f4f2eb]/28 sm:grid-cols-12 sm:gap-4"
                >
                  <span className="font-mono-tech text-xs text-[#d4ff32] sm:col-span-2">
                    ({pillar.index})
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#f4f2eb] transition-colors group-hover:text-[#d4ff32]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#98958b]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
