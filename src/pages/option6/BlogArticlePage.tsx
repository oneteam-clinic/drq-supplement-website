import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, BookOpen, ArrowRight } from "lucide-react";
import { getBlogPostBySlug, blogPosts } from "@/data/blog";
import { getProductBySlug } from "@/data/products";
import BlogCard from "@/components/option6/BlogCard";

export default function Option6BlogArticlePage() {
  const { slug } = useParams();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="mx-auto w-full max-w-[1240px] px-6 py-24">
        <p className="text-[#0F1B30]">ไม่พบบทความ</p>
        <Link to="/option6/blog" className="mt-4 inline-block text-[#3A6EA5] underline">
          ← กลับไปหน้า Research
        </Link>
      </div>
    );
  }

  const formatted = new Date(post.date).toLocaleDateString("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const linkedProducts = (post.relatedProducts ?? [])
    .map((s) => getProductBySlug(s))
    .filter(Boolean);

  return (
    <div className="bg-[#FBF9F4]">
      <article>
        <header className="bg-white">
          <div className="mx-auto w-full max-w-[820px] px-6 py-16">
            <Link
              to="/option6/blog"
              className="inline-flex items-center gap-2 text-[12px] font-medium text-[#0F1B30]"
            >
              <ArrowLeft size={14} />
              Research
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#E5EFF8] px-3 py-1 text-[10px] font-medium uppercase tracking-widerish text-[#1F4677]">
                {post.category}
              </span>
              <span className="text-[12px] text-[#5C5147]">{formatted}</span>
              <span className="inline-flex items-center gap-1 text-[12px] text-[#5C5147]">
                <Clock size={12} />
                {post.readingMinutes} min read
              </span>
            </div>

            <h1 className="mt-6 font-display text-[32px] font-semibold leading-tight tracking-tightish text-balance text-[#0F1B30] md:text-[44px]">
              {post.title}
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#5C5147]">
              {post.excerpt}
            </p>
          </div>
        </header>

        <div className="bg-[#FBF9F4]">
          <div className="mx-auto w-full max-w-[760px] px-6 py-16">
            <div className="space-y-6 text-[16px] leading-[1.85] text-[#0F1B30]">
              {post.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {post.citation && (
              <div className="mt-12 rounded-3xl border border-[#0F1B30]/10 bg-white p-6">
                <div className="text-[10px] font-medium uppercase tracking-widerish text-[#3A6EA5]">
                  Citation
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5C5147]">
                  {post.citation}
                </p>
              </div>
            )}

            {linkedProducts.length > 0 && (
              <div className="mt-12">
                <div className="text-[10px] font-medium uppercase tracking-widerish text-[#3A6EA5]">
                  Related products
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {linkedProducts.map((p) => (
                    <Link
                      key={p!.slug}
                      to={`/option6/products/${p!.slug}`}
                      className="group flex items-center justify-between rounded-3xl border border-[#0F1B30]/10 bg-white p-5 transition hover:border-[#3A6EA5]/40"
                    >
                      <div>
                        <div className="font-display text-[15px] font-semibold tracking-tightish text-[#0F1B30] transition group-hover:text-[#3A6EA5]">
                          {p!.name}
                        </div>
                        <div className="mt-1 text-[12px] text-[#5C5147]">
                          {p!.shortPositioning}
                        </div>
                      </div>
                      <ArrowRight
                        size={18}
                        className="shrink-0 text-[#5C5147] transition group-hover:text-[#3A6EA5]"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-widerish text-[#3A6EA5]">
            <BookOpen size={14} />
            Continue reading
          </div>
          <h2 className="mt-3 font-display text-[26px] font-semibold leading-tight tracking-tightish text-[#0F1B30] md:text-[34px]">
            บทความอื่น ที่อาจสนใจ
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
