import { Link } from "react-router-dom";

interface LogoProps {
  variant?: "dark" | "light";
}

export default function Logo({ variant = "dark" }: LogoProps) {
  const ink = variant === "dark" ? "text-ink-900" : "text-bone-50";
  const accent = variant === "dark" ? "text-clinic-500" : "text-clinic-300";
  return (
    <Link to="/" className="group inline-flex items-baseline gap-1.5">
      <span className={`font-display text-[22px] font-semibold tracking-tightish ${ink}`}>
        Dr.<span className={accent}>Q</span>
      </span>
      <span className="text-[10px] uppercase tracking-widerish text-silver-400">
        Supplement
      </span>
    </Link>
  );
}
