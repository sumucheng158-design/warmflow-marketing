"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const cases = [
  { id: 1, title: "浪潮音樂節 2023", category: "音樂節", year: "2023", desc: "3天・8個舞台・12萬人次。從音效設計到燈光秀，打造全台最具沉浸感的戶外音樂體驗。", tags: ["音樂", "沉浸", "大型"], color: "#FF6B35", image: "/images/case1.png", alt: "2023年浪潮音樂節現場，三天八舞台戶外活動實景" },
  { id: 2, title: "Nike Air 快閃體驗店", category: "品牌活動", year: "2023", desc: "72小時快閃限定。互動裝置、限量聯名、社群引爆——開店首日線上聲量達230萬次。", tags: ["品牌", "快閃", "社群"], color: "#FF9A5C", image: "/images/case2.jpg", alt: "Nike Air 快閃體驗店現場互動裝置實景" },
  { id: 3, title: "台大嘉年華 × 暖流", category: "校園活動", year: "2023", desc: "結合音樂表演與沉浸藝術裝置，讓台大校慶創下史上最高參與人次紀錄。", tags: ["校園", "藝術", "跨界"], color: "#FFB347", image: "/images/case3.png", alt: "台大嘉年華現場音樂表演與藝術裝置" },
  { id: 4, title: "Maison 品牌年會", category: "品牌活動", year: "2022", desc: "為國際精品打造的沉浸式年會，400位貴賓・6小時奢華體驗・零失誤執行。", tags: ["奢華", "企業", "精品"], color: "#FF6B35", image: "/images/case4.png", alt: "Maison 精品品牌沉浸式年會現場佈置" },
  { id: 5, title: "夏日電音祭", category: "音樂節", year: "2022", desc: "結合光雕投影、舞台機械臂與頂尖DJ陣容，刷新台灣電音節的視覺標準。", tags: ["電音", "科技", "視覺"], color: "#FF9A5C", image: "/images/case5.jpg", alt: "夏日電音祭光雕投影與舞台機械臂視覺效果" },
  { id: 6, title: "政大巡迴演唱會", category: "校園活動", year: "2022", desc: "校際串聯巡演，5所大學・9場演出・累積觀眾逾3萬人，建立校園娛樂新典範。", tags: ["校園", "巡演", "串聯"], color: "#FFB347", image: "/images/case6.jpeg", alt: "政大校際巡迴演唱會現場演出實景" },
  { id: 7, title: "科技感知展 × Meta", category: "品牌活動", year: "2022", desc: "XR體驗裝置融入元宇宙概念，為Meta在台最重要的品牌體驗活動之一。", tags: ["科技", "XR", "品牌"], color: "#FF6B35", image: "/images/case7.webp", alt: "Meta科技感知展XR體驗裝置互動現場" },
  { id: 8, title: "原野音樂季", category: "音樂節", year: "2021", desc: "結合生態友善理念，在台東打造一場與自然對話的音樂體驗，媒體報導達520篇。", tags: ["生態", "地方", "音樂"], color: "#FF9A5C", image: "/images/case8.png", alt: "台東原野音樂季戶外自然環境演出實景" },
];

const filters = ["全部", "音樂節", "品牌活動", "校園活動"];

// Fix #3: Fallback placeholder component for broken images
function CaseImage({ src, alt, color }: { src: string; alt: string; color: string }) {
  return (
    <div className="h-36 sm:h-44 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${color}18, rgba(26,26,46,0.9))` }}>
      {/* Fix #6: next/image for lazy loading, WebP conversion, size optimization */}
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover opacity-70"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        onError={(e) => {
          // Fix #3: fallback on image load error
          const target = e.currentTarget as HTMLImageElement;
          target.style.display = "none";
        }}
      />
    </div>
  );
}

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState("全部");

  const filtered = active === "全部" ? cases : cases.filter((c) => c.category === active);

  return (
    <section id="portfolio" ref={ref} className="py-32 px-6 relative" style={{ background: "#1A1A2E" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          {/* Fix #14: <p> for label, <h2> for title */}
          <p className="text-xs tracking-[0.3em] uppercase" style={{ color: "#FF6B35" }}>Portfolio</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold" style={{ color: "#E8E8E8" }}>活動案例精選</h2>
          <p className="mt-4 text-base" style={{ color: "rgba(232,232,232,0.5)" }}>每一個案例背後，都是一個讓人難忘的夜晚</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-3 mb-12 flex-wrap"
          role="group"
          aria-label="案例篩選"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className="px-5 py-2 rounded-full text-sm tracking-wider transition-all duration-300"
              style={{
                background: active === f ? "#FF6B35" : "transparent",
                border: `1px solid ${active === f ? "#FF6B35" : "rgba(255,255,255,0.15)"}`,
                color: active === f ? "#fff" : "rgba(232,232,232,0.6)",
              }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((c, i) => (
            <motion.article
              key={c.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              // Fix #2: hover via Tailwind, no JS inline mutation
              className="rounded-2xl overflow-hidden group cursor-pointer relative
                border transition-all duration-400 hover:-translate-y-1.5
                bg-white/[0.03] border-white/[0.07]"
              style={{ "--hover-border": c.color + "55" } as React.CSSProperties}
            >
              <div className="h-1" style={{ background: `linear-gradient(90deg, ${c.color}, transparent)` }} aria-hidden="true" />
              {/* Fix #3 + #6: next/image with descriptive alt text, fallback on error */}
              <CaseImage src={c.image} alt={c.alt} color={c.color} />
              <div className="p-5">
                <p className="text-xs tracking-widest mb-1" style={{ color: c.color }}>{c.category}</p>
                {/* Fix #14: h3 for card titles */}
                <h3 className="text-base font-bold mb-2" style={{ color: "#E8E8E8" }}>{c.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(232,232,232,0.45)" }}>{c.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1">
                  {c.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ background: c.color + "18", color: c.color }}>#{t}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
