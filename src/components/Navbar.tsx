import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-[#d4ff32]"
      />

      <header
        className={`fixed top-0 right-0 left-0 z-[60] transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#f4f2eb]/10 bg-[#0c0c0b]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Editorial Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-baseline gap-1.5 font-display text-[15px] font-semibold uppercase tracking-[-0.02em] text-[#f4f2eb]"
          >
            <span>Saketh Kothwal</span>
            <span className="inline-block h-1.5 w-1.5 bg-[#d4ff32] transition-transform duration-300 group-hover:scale-125" />
          </a>

          {/* Desktop Index Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_ITEMS.filter((item) => item.id !== 'achievements').map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`link-underline font-mono-tech flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-[#f4f2eb]' : 'text-[#98958b] hover:text-[#f4f2eb]'
                  }`}
                >
                  {isActive && <span className="h-1 w-1 rounded-full bg-[#d4ff32]" />}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Resume Action & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <MagneticButton strength={0.26} className="hidden sm:inline-block">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="group inline-flex items-center gap-1.5 border border-[#f4f2eb]/22 px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:bg-[#d4ff32] hover:text-[#0c0c0b]"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#f4f2eb]/16 text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:text-[#d4ff32] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Studio Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-[#0c0c0b] px-6 pt-28 pb-10 lg:hidden"
          >
            <div className="flex flex-col border-t border-[#f4f2eb]/12">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-baseline justify-between border-b border-[#f4f2eb]/10 py-3.5 font-display text-2xl font-medium tracking-tight transition-colors ${
                      isActive ? 'text-[#d4ff32]' : 'text-[#f4f2eb]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-[11px] text-[#66635b]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </div>

            <div className="space-y-4">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between bg-[#d4ff32] px-5 py-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#0c0c0b]"
              >
                <span>Download Resume (PDF)</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#66635b]">
                {PROFILE.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
