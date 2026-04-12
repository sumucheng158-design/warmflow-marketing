"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

// Fix #8: Extracted data to separate constant outside component to reduce bundle parse time
// (In a real project, move to data/ideas.ts)
const ideas: Record<string, Record<string, Record<string, { name: string; concept: string; highlight: string }>>> = {
  brand: {
    low: {
      exposure: { name: "品牌快閃街頭秀", concept: "在人流最密集的街角打造15分鐘的即興快閃表演，結合品牌視覺，讓路人自然成為主角。", highlight: "路人隨機參與互動、自發拍照上傳，引爆社群自然流量" },
      checkin: { name: "打卡牆特快車", concept: "設計一面極具視覺張力的品牌打卡裝置，放置在高流量地點，配合限時贈品驅動打卡行為。", highlight: "Instagram濾鏡客製化 + 打卡送品牌限定小物" },
      sales: { name: "體驗即購買", concept: "在門市外設立小型品牌體驗攤，讓路人先體驗再購買，轉化率比一般廣告高5倍。", highlight: "現場即時優惠碼 + 掃碼購買無縫體驗" },
    },
    mid: {
      exposure: { name: "城市快閃概念店", concept: "為期3天的限定概念快閃空間，完整重現品牌美學，打造讓媒體與KOL主動來訪的話題聖地。", highlight: "媒體預覽夜 + KOL邀請制 + 日常開放排隊機制" },
      checkin: { name: "沉浸感官展", concept: "五感體驗裝置展——用氣味、聲音、觸覺重新詮釋品牌故事，每個空間都是一個「必拍」場景。", highlight: "AR互動疊圖 + 360環拍區 + 即時輸出明信片" },
      sales: { name: "限量倒數體驗", concept: "結合快閃店與限量商品發售，製造飢渴感，讓消費者為「搶到」這件事本身感到驕傲。", highlight: "抽籤入場制 + 限量序號 + 現場直播開箱" },
    },
    high: {
      exposure: { name: "品牌週年沉浸式展演", concept: "結合光雕投影、裝置藝術、現場演出，打造一場讓媒體爭相報導的品牌週年慶典。", highlight: "藝術家跨界合作 + 全媒體聯播 + 限制人數的稀缺感" },
      checkin: { name: "奇觀體驗樂園", concept: "在廢棄廠房或特殊場地打造品牌主題樂園，讓每個角落都是Viral傳播素材。", highlight: "機械裝置互動 + 隱藏彩蛋任務 + 短影音大賽" },
      sales: { name: "年度品牌節慶", concept: "品牌自辦年度節慶活動，音樂、藝術、購物三合一，讓消費者把「逛品牌節」排進年度行程。", highlight: "獨家聯名商品 + 節慶限定體驗 + 會員早鳥機制" },
    },
  },
  campus: {
    low: {
      exposure: { name: "社群病毒挑戰賽", concept: "設計一個簡單到任何人都能參與的校園挑戰，配合Hashtag讓挑戰在校際間自然擴散。", highlight: "校際PK排行榜 + 最高分班級得到神秘獎勵" },
      checkin: { name: "校園藝術裝置節", concept: "邀請設計系學生打造校園快閃藝術裝置，每個裝置都是一個打卡點，讓校園本身成為話題。", highlight: "學生投票最佳裝置獎 + IG精選頁曝光機會" },
      sales: { name: "地攤嘉年華", concept: "重現復古地攤文化，讓學生擺攤創業，結合美食、二手、手作，製造「每週五必去」的校園儀式感。", highlight: "最高銷售額獎學金 + 媒體採訪創業故事" },
    },
    mid: {
      exposure: { name: "校際音樂馬拉松", concept: "48小時不間斷音樂接力，各系輪流上台，讓整個校園都變成一個巨大的音樂慶典。", highlight: "線上直播讓校友一起看 + 畢業生Guest Star返校演出" },
      checkin: { name: "沉浸式學長姐故事展", concept: "將傑出校友的成就做成沉浸式展覽，搭配AR互動，讓學弟妹在「體驗」中得到啟發。", highlight: "真人訪談影片 + AR疊加校友故事 + 分享有機會和校友吃飯" },
      sales: { name: "校園創業實境秀", concept: "讓學生在48小時內從零打造一個品牌並在校園市集銷售，過程全程直播，最終由觀眾投票決勝。", highlight: "業師評審直播 + 最高投資意向獎 + 成果登上媒體" },
    },
    high: {
      exposure: { name: "跨校嘉年華音樂節", concept: "聯合10所大學舉辦校際音樂嘉年華，卡司涵蓋獨立音樂人與熱門學生樂團，打造校園版Coachella。", highlight: "跨校票務系統 + 頂尖音響燈光設備 + 後台全程紀錄片" },
      checkin: { name: "校園奇觀藝術祭", concept: "邀請國際藝術家進駐校園，結合互動裝置、表演藝術、沉浸電影，讓校園成為期間限定美術館。", highlight: "夜間限時開放 + 全台媒體報導 + 學生導覽志工培訓" },
      sales: { name: "創業暨嘉年華雙軌節", concept: "白天是創業博覽會，晚上是音樂演唱會，讓校園活動成為橫跨商業與娛樂的年度盛典。", highlight: "校友創投對接機會 + 演唱會整合票房 + 年度返校傳統" },
    },
  },
  music: {
    low: {
      exposure: { name: "巷弄音樂游擊隊", concept: "在台北巷弄祕境辦限定場次的秘密音樂會，地點不透露只憑邀請，製造稀缺感與口耳相傳的魔力。", highlight: "神秘座標任務 + 現場限定EP / 黑膠 + 自然媒體報導" },
      checkin: { name: "市集 × 音樂 Mashup", concept: "結合文創市集與現場演出，讓手作職人與音樂人相互加持，打造「邊逛邊聽」的輕鬆氛圍。", highlight: "藝術家限量聯名商品 + 現場錄音紀念CD" },
      sales: { name: "Vinyl & Live 黑膠夜市", concept: "復古黑膠文化與現場演出的結合，現場可購買藝人親簽黑膠，讓音樂愛好者找到歸屬感。", highlight: "黑膠現場即壓製服務 + 藝人見面簽售 + 復古場景打卡" },
    },
    mid: {
      exposure: { name: "城市跳島音樂節", concept: "一張票，五個場地，同一天在城市不同角落舉辦同步演出，用城市做舞台。", highlight: "互動App追蹤各場演出 + 集章換限量周邊 + 城市導覽地圖" },
      checkin: { name: "光影音樂沉浸展", concept: "結合光雕投影與現場演奏，在廢棄空間打造沉浸式音樂視覺體驗，每場限定50人。", highlight: "360度環繞音響 + 限定版藝術NFT + 媒體評論邀約" },
      sales: { name: "台灣獨立音樂博覽", concept: "台灣獨立音樂界最全面的年度展覽，唱片行、樂器、周邊、演出，讓音樂文化成為消費節日。", highlight: "獨家聯名商品 + 藝人現場演出 + 樂迷媒合配對活動" },
    },
    high: {
      exposure: { name: "暖浪音樂節 WARM WAVE", concept: "台灣年度最大戶外音樂節，主舞台 + 藝術裝置村 + 美食市集，三天兩夜完全沉浸體驗。", highlight: "國際藝術家跨界 + 媒體聯播 + 官方紀錄片製作" },
      checkin: { name: "光之音樂宇宙", concept: "頂尖光雕技術打造的音樂宇宙，觀眾穿越「光之隧道」進場，每個角落都是視覺奇景。", highlight: "無人機燈光秀 + 全景拍攝熱點設計 + 限定周邊快搶" },
      sales: { name: "跨年音樂嘉年華", concept: "台灣最熱鬧的跨年音樂盛典，整合演出、美食、品牌贊助與煙火，讓跨年成為品牌文化節點。", highlight: "跨年限定VIP體驗 + 跨品牌聯名 + 跨年倒數直播" },
    },
  },
};

const typeLabels: Record<string, string> = { brand: "品牌活動", campus: "校園活動", music: "音樂節" };
const budgetLabels: Record<string, string> = { low: "低預算（< 50萬）", mid: "中預算（50-200萬）", high: "高預算（200萬+）" };
const goalLabels: Record<string, string> = { exposure: "提升曝光", checkin: "創造打卡", sales: "驅動銷售" };

export default function Generator() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");
  const [goal, setGoal] = useState("");
  const [result, setResult] = useState<null | { name: string; concept: string; highlight: string }>(null);
  const [loading, setLoading] = useState(false);

  const generate = () => {
    if (!type || !budget || !goal) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(ideas[type][budget][goal]);
      setLoading(false);
    }, 1200);
  };

  // Fix #2: OptionBtn uses Tailwind for hover state, no JS inline style mutation
  const OptionBtn = ({ value, label, selected, onClick }: { value: string; label: string; selected: boolean; onClick: () => void }) => (
    <button
      onClick={onClick}
      aria-pressed={selected}
      className="px-4 py-2 rounded-full text-sm transition-all duration-300"
      style={{
        background: selected ? "#FF6B35" : "transparent",
        border: `1px solid ${selected ? "#FF6B35" : "rgba(255,255,255,0.15)"}`,
        color: selected ? "#fff" : "rgba(232,232,232,0.6)",
      }}
    >
      {label}
    </button>
  );

  return (
    <section id="generator" ref={ref} className="py-32 px-6 relative overflow-hidden" style={{ background: "#16213E" }}>
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "radial-gradient(circle at 30% 70%, #FF6B35, transparent 50%)" }}
        aria-hidden="true"
      />
      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          {/* Fix #14: <p> for label */}
          <p className="text-xs tracking-[0.3em] uppercase" style={{ color: "#FF6B35" }}>Idea Generator</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold" style={{ color: "#E8E8E8" }}>活動點子生成器</h2>
          <p className="mt-4" style={{ color: "rgba(232,232,232,0.5)" }}>告訴我們你的需求，我們給你靈感的起點</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="p-8 md:p-10 rounded-3xl"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          {/* Step 1 */}
          <fieldset className="mb-8 border-0 p-0">
            <legend className="flex items-center gap-3 mb-4">
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "#FF6B35", color: "#fff" }}>1</span>
              <span className="text-sm font-medium" style={{ color: "#E8E8E8" }}>活動類型</span>
            </legend>
            <div className="flex flex-wrap gap-3">
              {Object.entries(typeLabels).map(([v, l]) => (
                <OptionBtn key={v} value={v} label={l} selected={type === v} onClick={() => setType(v)} />
              ))}
            </div>
          </fieldset>

          {/* Step 2 */}
          <fieldset className="mb-8 border-0 p-0">
            <legend className="flex items-center gap-3 mb-4">
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: type ? "#FF6B35" : "rgba(255,255,255,0.15)", color: "#fff" }}>2</span>
              <span className="text-sm font-medium" style={{ color: type ? "#E8E8E8" : "rgba(232,232,232,0.3)" }}>預算規模</span>
            </legend>
            <div className="flex flex-wrap gap-3">
              {Object.entries(budgetLabels).map(([v, l]) => (
                <OptionBtn key={v} value={v} label={l} selected={budget === v} onClick={() => type && setBudget(v)} />
              ))}
            </div>
          </fieldset>

          {/* Step 3 */}
          <fieldset className="mb-10 border-0 p-0">
            <legend className="flex items-center gap-3 mb-4">
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: budget ? "#FF6B35" : "rgba(255,255,255,0.15)", color: "#fff" }}>3</span>
              <span className="text-sm font-medium" style={{ color: budget ? "#E8E8E8" : "rgba(232,232,232,0.3)" }}>活動目標</span>
            </legend>
            <div className="flex flex-wrap gap-3">
              {Object.entries(goalLabels).map(([v, l]) => (
                <OptionBtn key={v} value={v} label={l} selected={goal === v} onClick={() => budget && setGoal(v)} />
              ))}
            </div>
          </fieldset>

          <button
            onClick={generate}
            disabled={!type || !budget || !goal}
            className="w-full py-4 rounded-2xl font-bold text-base tracking-wider transition-all duration-300 disabled:cursor-not-allowed"
            style={{
              background: type && budget && goal ? "linear-gradient(135deg,#FF6B35,#FF9A5C)" : "rgba(255,255,255,0.05)",
              color: type && budget && goal ? "#fff" : "rgba(232,232,232,0.3)",
              boxShadow: type && budget && goal ? "0 8px 30px rgba(255,107,53,0.3)" : "none",
            }}
          >
            {loading ? "生成中..." : "✦ 生成活動點子"}
          </button>
        </motion.div>

        {/* Result */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-8 text-center py-10"
              aria-live="polite"
            >
              <div className="inline-block w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
                style={{ borderColor: "#FF6B35", borderTopColor: "transparent" }} />
              <p className="mt-4 text-sm" style={{ color: "rgba(232,232,232,0.5)" }}>暖流腦細胞全速運轉中...</p>
            </motion.div>
          )}
          {result && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 p-8 rounded-3xl relative overflow-hidden"
              style={{ background: "rgba(255,107,53,0.07)", border: "1px solid rgba(255,107,53,0.3)" }}
              aria-live="polite"
            >
              <div className="absolute top-0 left-0 right-0 h-1"
                style={{ background: "linear-gradient(90deg,#FF6B35,#FFB347)" }} aria-hidden="true" />
              <p className="text-xs tracking-widest mb-2" style={{ color: "#FF9A5C" }}>YOUR IDEA ◎</p>
              <h3 className="text-2xl font-bold mb-4" style={{ color: "#E8E8E8" }}>{result.name}</h3>
              <div className="mb-5 p-4 rounded-xl" style={{ background: "rgba(0,0,0,0.2)" }}>
                <p className="text-xs tracking-widest mb-2" style={{ color: "rgba(232,232,232,0.4)" }}>活動概念</p>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(232,232,232,0.8)" }}>{result.concept}</p>
              </div>
              <div className="p-4 rounded-xl" style={{ background: "rgba(255,107,53,0.1)" }}>
                <p className="text-xs tracking-widest mb-2" style={{ color: "#FF6B35" }}>互動亮點</p>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(232,232,232,0.8)" }}>{result.highlight}</p>
              </div>
              <div className="mt-6 flex gap-3">
                <a href="#contact" className="flex-1 py-3 text-center rounded-xl text-sm font-medium transition-all hover:opacity-90"
                  style={{ background: "#FF6B35", color: "#fff" }}>
                  這個我要！聯絡我們 →
                </a>
                <button
                  onClick={() => { setType(""); setBudget(""); setGoal(""); setResult(null); }}
                  className="px-5 py-3 rounded-xl text-sm transition-all hover:border-white/30"
                  style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(232,232,232,0.5)" }}
                >
                  再試一次
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
