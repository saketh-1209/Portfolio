import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CREDENTIALS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

type Filter = 'all' | 'certification' | 'event';

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'certification', label: 'Certifications' },
  { id: 'event', label: 'Workshops & Events' },
];

export function AchievementsSection() {
  const [filter, setFilter] = useState<Filter>('all');

  const visibleItems =
    filter === 'all'
      ? CREDENTIALS
      : CREDENTIALS.filter((item) => item.category === filter);

  return (
    <section id="achievements" className="bg-[#11110f] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="06"
          eyebrow="Credentials & Participation"
          title="Certifications &"
          accentText="events."
        />

        {/* Minimal Underline Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center gap-6 border-b border-[#f4f2eb]/12 pb-3">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative pb-3 -mb-[13px] font-mono-tech text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  active ? 'text-[#f4f2eb]' : 'text-[#66635b] hover:text-[#f4f2eb]'
                }`}
              >
                {f.label}
                {active && (
                  <motion.span
                    layoutId="cred-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#d4ff32]"
                  />
                )}
              </button>
            );
          })}
          <span className="ml-auto font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#66635b]">
            Showing {visibleItems.length} entries
          </span>
        </div>

        {/* Crisp Editorial Ledger */}
        <motion.div layout className="divide-y divide-[#f4f2eb]/10">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="group grid gap-4 py-6 transition-colors hover:bg-[#161613]/60 sm:px-3 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#d4ff32]">
                    {item.issuer}
                  </span>
                  {item.date && (
                    <span className="ml-3 font-mono-tech text-[11px] text-[#66635b]">
                      {item.date}
                    </span>
                  )}
                </div>

                <div className="lg:col-span-7">
                  <h3 className="font-display text-lg font-medium text-[#f4f2eb] sm:text-xl">
                    {item.title}
                  </h3>
                  {item.topics && item.topics.length > 0 && (
                    <p className="mt-2 font-mono-tech text-[11px] leading-relaxed text-[#98958b]">
                      {item.topics.join(' · ')}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#66635b]">
                    {item.type}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
