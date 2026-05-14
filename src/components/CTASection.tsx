import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  body?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
  variant?: "dark" | "light";
}

export default function CTASection({
  eyebrow = "Next step",
  title,
  body,
  primary,
  secondary,
  variant = "dark",
}: CTASectionProps) {
  const isDark = variant === "dark";
  return (
    <section className={isDark ? "bg-ink-900 text-bone-50" : "bg-bone-100 text-ink-900"}>
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-prose2">
            <p
              className={`text-[11px] uppercase tracking-widerish ${
                isDark ? "text-clinic-300" : "text-clinic-600"
              }`}
            >
              {eyebrow}
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight sm:text-4xl">
              {title}
            </h2>
            {body && (
              <p
                className={`mt-4 max-w-prose2 text-base leading-relaxed ${
                  isDark ? "text-clinic-200" : "text-silver-500"
                }`}
              >
                {body}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {primary && (
              <Link
                to={primary.to}
                className={
                  isDark
                    ? "inline-flex items-center gap-2 rounded-full bg-bone-50 px-6 py-3 text-sm font-medium text-ink-900 transition hover:bg-white"
                    : "btn-primary"
                }
              >
                {primary.label}
                <ArrowRight size={16} />
              </Link>
            )}
            {secondary && (
              <Link
                to={secondary.to}
                className={
                  isDark
                    ? "inline-flex items-center gap-2 rounded-full border border-bone-50/30 px-6 py-3 text-sm text-bone-50 transition hover:bg-white/5"
                    : "btn-ghost"
                }
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
