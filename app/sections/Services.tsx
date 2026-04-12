"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  { icon: "🎵", title: "音樂節企劃", tag: "MUSIC FESTIVAL", desc: "從概念、卡司到現場，我們打造讓人熱血的音樂盛典——舞台、燈光、動線，每一個細節都是記憶點。" },
  { icon: "⚡", title: "品牌活動執行", tag: "BRAND ACTIVATION", desc: "讓你的品牌從廣告板上跳下來，與消費者發生真實的化學反應。快閃店、體驗展、上市發表，交給我們。" },
  { icon: "🎓", title: "校園嘉年華", tag: "CAMPUS EVENT", desc: "懂年輕人的語言，才能抓住年輕人的心。從社團博覽會到校慶演唱會，我們讓校園活動不無聊。" },
  { icon: "✦", title: "整合行銷策略", tag: "INTEGRATED MARKETING", desc: "活動前期造勢、活動中的話題製造、活動後的口碑延伸——我們讓每場活動的效益最大化。" },
  { icon: "◎", title: "體驗裝置設計", tag: "EXPERIENCE DESIGN", desc: "打卡不只是手段，是讓品牌訊息自動傳播的武器。我們設計讓人「非拍不可」的沉浸裝置。" },
  { icon: "◈", title: "直播與內容製作", tag: "CONTENT & LIVE", desc: "現場的感動，值得被更多人看見。線上線下同步放大，讓你的活動突破物理空間。" },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="py-32 px-6 relative" style={{ background: "#16213E" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          {/* Fix #14: semantic heading hierarchy */}
          <p className="text-xs tracking-[0.3em] uppercase" style={{ color: "#FF6B35" }}>Services</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold" style={{ color: "#E8E8E8" }}>
            我們能為你做什麼
          </h2>
          <p className="mt-4 text-base" style={{ color: "rgba(232,232,232,0.5)" }}>六大核心服務，從策略到落地，一手包辦</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              // Fix #2: hover via Tailwind group classes, no JS inline style mutation
              className="p-8 rounded-2xl group relative overflow-hidden cursor-default
                border transition-all duration-400
                border-white/[0.07] bg-white/[0.02]
                hover:border-[rgba(255,107,53,0.35)] hover:bg-[rgba(255,107,53,0.06)]"
            >
              <div className="text-3xl mb-4" aria-hidden="true">{s.icon}</div>
              <p className="text-xs tracking-widest mb-2" style={{ color: "rgba(255,107,53,0.7)" }}>{s.tag}</p>
              {/* Fix #14: h3 for service titles */}
              <h3 className="text-xl font-bold mb-3" style={{ color: "#E8E8E8" }}>{s.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(232,232,232,0.5)" }}>{s.desc}</p>
              <div
                className="mt-6 text-xs tracking-wider group-hover:translate-x-1 transition-transform"
                style={{ color: "#FF6B35" }}
              >
                了解更多 →
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
