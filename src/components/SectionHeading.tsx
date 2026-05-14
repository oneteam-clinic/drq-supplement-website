interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
}: SectionHeadingProps) {
  const aligned =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex max-w-prose2 flex-col gap-4 ${aligned}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-balance text-3xl font-semibold leading-tight text-ink-900 sm:text-4xl">
        {title}
      </h2>
      {body && (
        <p className="text-base leading-relaxed text-silver-500">{body}</p>
      )}
    </div>
  );
}
