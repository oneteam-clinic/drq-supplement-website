interface Props {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  /** when true, eyebrow uses gold accent (premium section) */
  gold?: boolean;
}

export default function Option7SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  gold = false,
}: Props) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div
        className={[
          "inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.08em]",
          gold ? "text-[#0E7C9A]" : "text-[#4A78A8]",
          align === "center" ? "justify-center" : "",
        ].join(" ")}
      >
        <span
          className={
            "inline-block h-[2px] w-7 " + (gold ? "bg-[#0E7C9A]" : "bg-[#4A78A8]")
          }
        />
        {eyebrow}
      </div>
      <h2
        className={[
          "mt-4 text-[30px] font-bold leading-[1.04] tracking-[-0.02em] text-[#0C1B33] sm:text-[36px] md:text-[46px]",
          align === "center" ? "mx-auto max-w-[24ch]" : "max-w-[28ch]",
        ].join(" ")}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={[
            "mt-5 text-[15px] font-medium leading-[1.65] text-[#4A5567] md:text-[16px]",
            align === "center" ? "mx-auto max-w-[60ch]" : "max-w-[58ch]",
          ].join(" ")}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
