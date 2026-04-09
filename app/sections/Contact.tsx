"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Logo from "../components/Logo";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="py-32 px-6 relative overflow-hidden" style={{ background: "#1A1A2E" }}>
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "radial-gradient(circle at 50% 0%, #FF6B35, transparent 60%)" }} />
      <div className="max-w-5xl mx-auto relative">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }} className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#FF6B35" }}>Contact</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold" style={{ color: "#E8E8E8" }}>
            讓我們來點燃<br />
            <span style={{ background: "linear-gradient(135deg,#FF6B35,#FFB347)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>你的下一場活動</span>
          </h2>
          <p className="mt-4" style={{ color: "rgba(232,232,232,0.5)" }}>免費諮詢・快速回覆・專業提案</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}>
            <div className="space-y-6 mb-10">
              {[
                { icon: <Mail size={18} />, label: "Email", val: "hello@warmflow.tw" },
                { icon: <Phone size={18} />, label: "Phone", val: "+886 2 1234 5678" },
                { icon: <MapPin size={18} />, label: "Address", val: "台北市大安區光復南路XX號" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(255,107,53,0.1)", color: "#FF6B35" }}>{c.icon}</div>
                  <div>
                    <div className="text-xs tracking-wider mb-1" style={{ color: "rgba(232,232,232,0.35)" }}>{c.label}</div>
                    <div className="text-sm" style={{ color: "#E8E8E8" }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 rounded-2xl" style={{ background: "rgba(255,107,53,0.06)", border: "1px solid rgba(255,107,53,0.15)" }}>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(232,232,232,0.7)" }}>
                「活動不只是辦完，是讓人忘不掉。」<br /><br />
                無論你是品牌主、校方單位還是個人創作者，只要你有一個想法，我們有辦法讓它發生。
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="p-8 rounded-3xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="space-y-5">
                {[
                  { id: "name", label: "您的姓名", type: "text", placeholder: "王小明" },
                  { id: "company", label: "公司 / 單位", type: "text", placeholder: "暖流品牌有限公司" },
                  { id: "email", label: "Email", type: "email", placeholder: "hello@example.com" },
                ].map((f) => (
                  <div key={f.id}>
                    <label className="block text-xs tracking-wider mb-2" style={{ color: "rgba(232,232,232,0.45)" }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#E8E8E8" }}
                      onFocus={(e) => { e.target.style.borderColor = "rgba(255,107,53,0.5)"; }}
                      onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }} />
                  </div>
                ))}
                <div>
                  <label className="block text-xs tracking-wider mb-2" style={{ color: "rgba(232,232,232,0.45)" }}>告訴我們你的想法</label>
                  <textarea rows={4} placeholder="我想辦一場音樂節，預算大約..." className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none transition-all"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#E8E8E8" }}
                    onFocus={(e) => { e.target.style.borderColor = "rgba(255,107,53,0.5)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }} />
                </div>
                <button className="w-full py-4 rounded-xl font-bold text-base tracking-wider flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                  style={{ background: "linear-gradient(135deg,#FF6B35,#FF9A5C)", color: "#fff", boxShadow: "0 8px 30px rgba(255,107,53,0.3)" }}>
                  送出諮詢 <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}
          className="mt-24 pt-10 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <Logo size={30} />
          <p className="text-xs text-center" style={{ color: "rgba(232,232,232,0.25)" }}>
            © 2024 暖流行銷 Warm Flow Marketing. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs" style={{ color: "rgba(232,232,232,0.35)" }}>
            <a href="#" className="hover:text-orange-400 transition-colors">Instagram</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Facebook</a>
            <a href="#" className="hover:text-orange-400 transition-colors">LinkedIn</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
