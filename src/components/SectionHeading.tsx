interface SectionHeadingProps {
  kicker: string;
  heading: string;
  headingLightSuffix?: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeading({
  kicker,
  heading,
  headingLightSuffix,
  description,
  align = 'left',
  dark = false,
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  return (
    <div className={isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      <p
        className={`mb-3 text-xs sm:text-sm font-medium uppercase tracking-[0.06em] ${
          dark ? 'text-[var(--brand-accent-light)]' : 'text-[#2F3033] dark:text-[#D1D5DB]'
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] tracking-[-0.025em] leading-[1.12] ${
          dark ? 'text-white' : 'text-[#0B0B0F] dark:text-white'
        }`}
      >
        <span className="font-bold">{heading}</span>
        {headingLightSuffix && (
          <>
            {' '}
            <span className="font-light">{headingLightSuffix}</span>
          </>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-white/95' : 'text-[#2F3033] dark:text-[#D1D5DB]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
