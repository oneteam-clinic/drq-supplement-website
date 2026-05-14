import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blog";

interface Props {
  post: BlogPost;
  variant?: "default" | "compact";
}

const categoryColor: Record<BlogPost["category"], string> = {
  Research: "bg-[#E8EFF8] text-[#1F4677]",
  "Mechanism Note": "bg-[#E8F0EC] text-[#2E5A3F]",
  "Product Update": "bg-[#F0EAF4] text-[#4A3A6B]",
  "Studio Note": "bg-[#F5F1E8] text-[#6B5938]",
};

export default function Option5BlogCard({ post, variant = "default" }: Props) {
  const formatted = new Date(post.date).toLocaleDateString("th-TH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  if (variant === "compact") {
    return (
      <Link
        to={`/option5/blog/${post.slug}`}
        className="group flex items-start gap-4 rounded-2xl border border-[#0F1B30]/10 bg-white p-5 transition hover:border-[#3A6EA5]/40"
      >
        <div className="flex-1">
          <span
            className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${categoryColor[post.category]}`}
          >
            {post.category}
          </span>
          <div className="mt-2 text-[15px] font-semibold leading-snug text-[#0F1B30] transition group-hover:text-[#3A6EA5]">
            {post.title}
          </div>
          <div className="mt-1.5 flex items-center gap-3 text-[11px] text-[#5A6478]">
            <span>{formatted}</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={11} />
              {post.readingMinutes} min
            </span>
          </div>
        </div>
        <ArrowUpRight
          size={18}
          className="mt-2 shrink-0 text-[#5A6478] transition group-hover:text-[#3A6EA5]"
        />
      </Link>
    );
  }

  return (
    <Link
      to={`/option5/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#0F1B30]/10 bg-white shadow-[0_1px_2px_rgba(15,27,48,0.03),0_8px_24px_rgba(15,27,48,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(15,27,48,0.06),0_16px_36px_rgba(15,27,48,0.10)]"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#E8EFF8] via-[#F5F8FB] to-white">
        <div className="absolute inset-0 grain opacity-40" />
        <div className="absolute left-5 top-5">
          <span
            className={`inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${categoryColor[post.category]}`}
          >
            {post.category}
          </span>
        </div>
        <div className="absolute bottom-5 left-5 text-[11px] font-semibold uppercase tracking-wider text-[#0F1B30]/55">
          Dr.Q · Research
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center gap-3 text-[11px] text-[#5A6478]">
          <span>{formatted}</span>
          <span className="text-[#0F1B30]/20">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={11} />
            {post.readingMinutes} min read
          </span>
        </div>
        <h3 className="mt-3 text-[20px] font-semibold leading-tight tracking-tight text-[#0F1B30] transition group-hover:text-[#3A6EA5]">
          {post.title}
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-[#5A6478]">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center gap-1 pt-6 text-[12px] font-medium text-[#3A6EA5] transition group-hover:gap-2">
          อ่านบทความ <ArrowUpRight size={14} />
        </div>
      </div>
    </Link>
  );
}
