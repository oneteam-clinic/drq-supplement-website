interface Props {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}

export default function Option6SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: Props) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div
        className={[
          "inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widerish text-[#3A6EA5]",
          align === "center" ? "justify-center" : "",
        ].join(" ")}
      >
        <span className="inline-block h-px w-6 bg-[#3A6EA5]" />
        {eyebrow}
      </div>
      <h2
        className={[
          "mt-4 font-display text-[32px] font-semibold leading-[1.08] tracking-tightish text-balance text-[#0F1B30] md:text-[44px]",
          align === "center" ? "mx-auto max-w-[24ch]" : "max-w-[28ch]",
        ].join(" ")}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={[
            "mt-5 text-[15px] leading-relaxed text-[#5C5147] md:text-[16px]",
            align === "center" ? "mx-auto max-w-[60ch]" : "max-w-[60ch]",
          ].join(" ")}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
