import { useState } from "react";
import SectionHeading from "@/components/option5/SectionHeading";
import BlogCard from "@/components/option5/BlogCard";
import { blogPosts, blogCategories, type BlogCategory } from "@/data/blog";

export default function Option5BlogPage() {
  const [filter, setFilter] = useState<BlogCategory | "all">("all");
  const filtered =
    filter === "all" ? blogPosts : blogPosts.filter((p) => p.category === filter);

  return (
    <div className="bg-[#FAFAF7] text-[#0F1B30]">
      <section className="relative overflow-hidden border-b border-[#0F1B30]/8">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-[#3A6EA5]/15 to-transparent blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1240px] px-6 py-20">
          <SectionHeading
            eyebrow="Research & Notes"
            title={
              <>
                บันทึกจากสตูดิโอ
                <br />
                <span className="text-[#3A6EA5]">งานวิจัย, mechanism, และอัปเดต</span>
              </>
            }
            subtitle="เปิดให้อ่านงานวิจัยที่ใช้ตัดสินใจในสูตร — เพื่อให้คุณเลือกได้บนฐานข้อมูล ไม่ใช่บนภาพโฆษณา"
          />

          <div className="mt-10 flex flex-wrap gap-2">
            <button
              onClick={() => setFilter("all")}
              className={[
                "rounded-full border px-5 py-2.5 text-[13px] font-medium transition",
                filter === "all"
                  ? "border-[#0F1B30] bg-[#0F1B30] text-white"
                  : "border-[#0F1B30]/15 bg-white text-[#0F1B30] hover:border-[#0F1B30]/30",
              ].join(" ")}
            >
              ทั้งหมด
            </button>
            {blogCategories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={[
                  "rounded-full border px-5 py-2.5 text-[13px] font-medium transition",
                  filter === c
                    ? "border-[#0F1B30] bg-[#0F1B30] text-white"
                    : "border-[#0F1B30]/15 bg-white text-[#0F1B30] hover:border-[#0F1B30]/30",
                ].join(" ")}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="mt-12 text-center text-[14px] text-[#5A6478]">
              ยังไม่มีบทความในหมวดนี้
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
