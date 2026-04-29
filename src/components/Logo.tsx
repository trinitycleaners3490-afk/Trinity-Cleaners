import logoMark from "@/assets/logo-mark.png";
import logoMarkLight from "@/assets/logo-mark-light.png";

type LogoVariant = "horizontal" | "horizontal-light" | "mark" | "mark-light";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  /** Tailwind text size for the wordmark (e.g. "text-3xl"). */
  wordmarkSize?: string;
  /** Tailwind size class pair for the mark (e.g. "h-10 w-10"). */
  markSize?: string;
}

export function Logo({
  variant = "horizontal",
  className,
  wordmarkSize = "text-3xl md:text-4xl",
  markSize = "h-10 w-10 md:h-11 md:w-11",
}: LogoProps) {
  if (variant === "mark") {
    return (
      <img
        src={logoMark}
        alt="Trinity Cleaners"
        className={className}
        loading="lazy"
        decoding="async"
      />
    );
  }

  if (variant === "mark-light") {
    return (
      <img
        src={logoMarkLight}
        alt="Trinity Cleaners"
        className={className}
        loading="lazy"
        decoding="async"
      />
    );
  }

  const isLight = variant === "horizontal-light";
  const trinityColor = isLight ? "text-thursday-cream" : "text-thursday-red";
  const cleanersColor = isLight ? "text-primary-foreground/80" : "text-ink/80";
  const markSrc = isLight ? logoMarkLight : logoMark;

  return (
    <span className={`flex items-center gap-3 ${className ?? ""}`}>
      <img
        src={markSrc}
        alt=""
        aria-hidden
        className={`${markSize} shrink-0 object-contain`}
        loading="lazy"
        decoding="async"
      />
      <span className="flex flex-col leading-[0.85]">
        <span
          className={`font-display ${wordmarkSize} ${trinityColor} tracking-tight`}
        >
          Trinity
        </span>
        <span
          className={`font-sans text-[0.65em] font-medium uppercase tracking-[0.32em] ${cleanersColor} mt-1`}
        >
          Cleaners
        </span>
      </span>
    </span>
  );
}
