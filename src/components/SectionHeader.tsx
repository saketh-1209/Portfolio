interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  accentText?: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  accentText,
  description,
}: SectionHeaderProps) {
  return (
    <div className="grid gap-6 border-t border-[#f4f2eb]/12 pt-8 lg:grid-cols-12 lg:items-end lg:gap-8">
      <div className="lg:col-span-3">
        <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.2em]">
          <span className="text-[#d4ff32]">{index}</span>
          <span className="h-px w-6 bg-[#f4f2eb]/20" />
          <span className="text-[#98958b]">{eyebrow}</span>
        </div>
      </div>

      <div className="lg:col-span-9">
        <h2 className="reveal-heading font-display text-[clamp(2.1rem,4.8vw,3.9rem)] leading-[1.02] font-semibold tracking-[-0.038em] text-[#f4f2eb]">
          {title}
          {accentText ? (
            <>
              {' '}
              <span className="text-[#98958b]">{accentText}</span>
            </>
          ) : null}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#98958b] sm:text-base">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
