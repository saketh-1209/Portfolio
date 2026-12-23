import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section id="education" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="05"
          eyebrow="Education"
          title="Academic"
          accentText="timeline."
        />

        <div className="mt-14 border-t border-[#f4f2eb]/14">
          {EDUCATION.map((item) => (
            <article
              key={item.id}
              className="reveal-item group grid gap-6 border-b border-[#f4f2eb]/12 py-9 lg:grid-cols-12 lg:items-start"
            >
              {/* Year Column */}
              <div className="lg:col-span-3">
                <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#98958b]">
                  {item.duration}
                </span>
                {item.current && (
                  <span className="mt-2 inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#d4ff32] sm:block lg:mt-2.5">
                    ● In Progress
                  </span>
                )}
              </div>

              {/* Institution & Degree */}
              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-[#f4f2eb] transition-colors group-hover:text-[#d4ff32] sm:text-[1.75rem]">
                  {item.institution}
                </h3>
                <p className="mt-1.5 text-[15.5px] font-medium text-[#f4f2eb]/85">
                  {item.degree}
                  {item.specialization ? (
                    <span className="text-[#98958b]"> — {item.specialization}</span>
                  ) : null}
                </p>
                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-[#98958b]">
                  {item.details}
                </p>
                <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#66635b]">
                  {item.location}
                </p>
              </div>

              {/* Right Score / Status */}
              <div className="lg:col-span-2 lg:text-right">
                {item.score ? (
                  <div>
                    <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#66635b]">
                      Score
                    </span>
                    <span className="font-display text-2xl font-semibold text-[#f4f2eb]">
                      {item.score}
                    </span>
                  </div>
                ) : (
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#66635b]">
                    Expected '29
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
