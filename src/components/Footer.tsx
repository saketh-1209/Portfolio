import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { HiOutlineMail } from 'react-icons/hi';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export function Footer() {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('Hyderabad, IN');
      }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#f4f2eb]/12 bg-[#0a0a09] px-5 pt-16 pb-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#66635b]">
              Hyderabad, India {istTime ? `· ${istTime}` : ''}
            </p>
            <p className="mt-3 font-display text-[clamp(2.2rem,5.5vw,4.4rem)] leading-[0.92] font-semibold uppercase tracking-[-0.045em] text-[#f4f2eb]">
              Saketh Kothwal<span className="text-[#d4ff32]">.</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2.5 lg:col-span-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="link-underline font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#98958b] transition-colors hover:text-[#f4f2eb]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-start gap-3 lg:col-span-2 lg:justify-end">
            <MagneticButton strength={0.28}>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex h-12 w-12 items-center justify-center border border-[#f4f2eb]/22 text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:bg-[#d4ff32] hover:text-[#0c0c0b]"
              >
                <ArrowUp className="h-4.5 w-4.5" />
              </button>
            </MagneticButton>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#f4f2eb]/10 pt-6 font-mono-tech text-[11px] text-[#66635b] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Crafted with React, TypeScript, GSAP &amp; Framer Motion.</p>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="external"
              aria-label="GitHub"
              className="text-[#98958b] transition-colors hover:text-[#d4ff32]"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="external"
              aria-label="LinkedIn"
              className="text-[#98958b] transition-colors hover:text-[#d4ff32]"
            >
              <FaLinkedinIn className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="text-[#98958b] transition-colors hover:text-[#d4ff32]"
            >
              <HiOutlineMail className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
