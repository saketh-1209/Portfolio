import type { ComponentType } from 'react';
import {
  SiC,
  SiCss,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { LuBrainCircuit, LuCpu, LuFileSpreadsheet, LuFileText, LuPresentation, LuScanEye } from 'react-icons/lu';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const skillIconMap: Record<string, ComponentType<{ className?: string }>> = {
  Python: SiPython,
  C: SiC,
  Java: FaJava,
  JavaScript: SiJavascript,
  React: SiReact,
  HTML: SiHtml5,
  CSS: SiCss,
  GitHub: SiGithub,
  'Image Classification': LuScanEye,
  'Convolutional Neural Networks': LuBrainCircuit,
  'MS Word': LuFileText,
  'MS Excel': LuFileSpreadsheet,
  'MS PowerPoint': LuPresentation,
};

export function SkillsSection() {
  return (
    <section id="skills" className="bg-[#11110f] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="02"
          eyebrow="Technical Index"
          title="Skills &amp; verified"
          accentText="coursework."
          description="Only technologies, domains, and CS foundations supported by my resume, projects, and completed certificates — no fake progress bars."
        />

        {/* Editorial Ruled Index Table */}
        <div className="mt-14 border-t border-[#f4f2eb]/14">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="reveal-item group grid gap-6 border-b border-[#f4f2eb]/12 py-9 lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              {/* Left Index & Category */}
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-tech text-[11px] text-[#d4ff32]">
                    {category.index}
                  </span>
                  <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-[#f4f2eb]">
                    {category.title}
                  </h3>
                </div>
                <p className="mt-2 pl-7 text-[13.5px] leading-relaxed text-[#66635b]">
                  {category.subtitle}
                </p>
              </div>

              {/* Right Icon + Label Ledger */}
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                {category.items.map((item) => {
                  const Icon = skillIconMap[item.name] ?? LuCpu;
                  return (
                    <div
                      key={item.name}
                      className="group/item flex items-center gap-3.5 border border-[#f4f2eb]/10 bg-[#0c0c0b]/60 px-4 py-3.5 transition-colors duration-200 hover:border-[#d4ff32]/65 hover:bg-[#171714]"
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0 text-[#98958b] transition-colors duration-200 group-hover/item:text-[#d4ff32]" />
                      <div className="min-w-0">
                        <span className="block truncate text-[13.5px] font-medium text-[#f4f2eb]">
                          {item.name}
                        </span>
                        {item.context && (
                          <span className="block font-mono-tech text-[10px] text-[#66635b]">
                            {item.context}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
