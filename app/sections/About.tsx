"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const values = [
  { icon: "◎", title: "有感設計", desc: "每個細節都應該讓人有所感受，從視覺到聲音，從動線到互動。" },
  { icon: "⟳", title: "擴散思維", desc: "活動的影響力不止於現場，我們設計能在社群、媒體持續發酵的體驗。" },
  { icon: "◈", title: "精準執行", desc: "創意不落地等於零。我們用超強執行力把最瘋狂的想法變成現實。" },
  { icon: "◐", title: "品牌共鳴", desc: "每場活動都是品牌與消費者之間的一次深度對話。" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-32 px-6 relative overflow-hidden" style={{ background: "#1A1A2E" }}>
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: "radial-gradient(circle at 80% 50%, #FF6B35, transparent 60%)" }}
        aria-hidden="true"
      />
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            {/* Fix #14: <p> for label, not <span> used as heading */}
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "#FF6B35" }}
            >
              About Us
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-4 text-4xl md:text-5xl font-bold leading-tight"
              style={{ color: "#E8E8E8" }}
            >
              活動不只是<br />
              <span style={{ background: "linear-gradient(135deg,#FF6B35,#FFB347)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>辦完</span>，是難忘。
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-8 space-y-4 text-base leading-relaxed"
              style={{ color: "rgba(232,232,232,0.6)" }}
            >
              <p>有些活動你去了、忘了；有些活動，你離開之後還在震盪。</p>
              <p>暖流行銷，做的是後者。</p>
              <p>我們相信，真正的活動應該像一道暖流，從你踏入現場的那一刻開始，滲進你的感官、你的情緒、你對這個品牌的記憶。</p>
              <p>成立以來，我們深耕台灣活動市場，橫跨音樂節、品牌活化、校園嘉年華、快閃概念店等多元類型，服務超過百個品牌。每一個專案，我們從策略開始思考，用創意定義形式，以執行力保障落地。</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {values.map((v, i) => (
              <motion.article
                key={v.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.1 }}
                // Fix #2: hover via Tailwind
                className="p-6 rounded-2xl group hover:scale-[1.02] transition-transform duration-300 cursor-default"
                style={{ background: "rgba(255,107,53,0.05)", border: "1px solid rgba(255,107,53,0.12)" }}
              >
                <div className="text-2xl mb-3" style={{ color: "#FF6B35" }} aria-hidden="true">{v.icon}</div>
                {/* Fix #14: h3 for value titles */}
                <h3 className="text-sm font-bold mb-2" style={{ color: "#E8E8E8" }}>{v.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(232,232,232,0.5)" }}>{v.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
