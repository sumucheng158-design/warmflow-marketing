"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Logo from "../components/Logo";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async () => {
    setFormState("loading");
    // Simulate async submission — replace with real API call
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("success");
  };

  return (
    <section id="contact" ref={ref} className="py-32 px-6 relative overflow-hidden" style={{ background: "#1A1A2E" }}>
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "radial-gradient(circle at 50% 0%, #FF6B35, transparent 60%)" }}
        aria-hidden="true"
      />
      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          {/* Fix #14: <p> for label */}
          <p className="text-xs tracking-[0.3em] uppercase" style={{ color: "#FF6B35" }}>Contact</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold" style={{ color: "#E8E8E8" }}>
            讓我們來點燃<br />
            <span style={{ background: "linear-gradient(135deg,#FF6B35,#FFB347)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
              你的下一場活動
            </span>
          </h2>
          <p className="mt-4" style={{ color: "rgba(232,232,232,0.5)" }}>免費諮詢・快速回覆・專業提案</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <address className="not-italic space-y-6 mb-10">
              {[
                { icon: <Mail size={18} />, label: "Email", val: "warmflow2021@gmail.tw" },
                { icon: <Phone size={18} />, label: "Phone", val: "+886 2932 6852" },
                { icon: <MapPin size={18} />, label: "Address", val: "臺北市大安區延吉街177號" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(255,107,53,0.1)", color: "#FF6B35" }} aria-hidden="true">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-xs tracking-wider mb-1" style={{ color: "rgba(232,232,232,0.35)" }}>{c.label}</p>
                    <p className="text-sm" style={{ color: "#E8E8E8" }}>{c.val}</p>
                  </div>
                </div>
              ))}
            </address>
            <blockquote className="p-6 rounded-2xl" style={{ background: "rgba(255,107,53,0.06)", border: "1px solid rgba(255,107,53,0.15)" }}>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(232,232,232,0.7)" }}>
                「活動不只是辦完，是讓人忘不掉。」<br /><br />
                無論你是品牌主、校方單位還是個人創作者，只要你有一個想法，我們有辦法讓它發生。
              </p>
            </blockquote>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Fix #12: reduced padding on mobile p-5 md:p-10 */}
            <div className="p-5 md:p-10 rounded-3xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
              {formState === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: "#E8E8E8" }}>收到你的諮詢了！</h3>
                  <p className="text-sm" style={{ color: "rgba(232,232,232,0.5)" }}>我們會在 24 小時內與你聯繫。</p>
                </motion.div>
              ) : (
                <div className="space-y-5">
                  {[
                    { id: "name", label: "您的姓名", type: "text", placeholder: "王小明" },
                    { id: "company", label: "公司 / 單位", type: "text", placeholder: "暖流品牌有限公司" },
                    { id: "email", label: "Email", type: "email", placeholder: "hello@example.com" },
                  ].map((f) => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="block text-xs tracking-wider mb-2" style={{ color: "rgba(232,232,232,0.45)" }}>
                        {f.label}
                      </label>
                      {/* Fix #2: focus ring via Tailwind, not inline JS */}
                      <input
                        id={f.id}
                        type={f.type}
                        placeholder={f.placeholder}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all
                          focus:border-[rgba(255,107,53,0.5)] focus:ring-1 focus:ring-[rgba(255,107,53,0.3)]"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#E8E8E8" }}
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="message" className="block text-xs tracking-wider mb-2" style={{ color: "rgba(232,232,232,0.45)" }}>
                      告訴我們你的想法
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="我想辦一場音樂節，預算大約..."
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none transition-all
                        focus:border-[rgba(255,107,53,0.5)] focus:ring-1 focus:ring-[rgba(255,107,53,0.3)]"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#E8E8E8" }}
                    />
                  </div>
                  {/* Fix #4: loading + success state on submit button */}
                  <button
                    onClick={handleSubmit}
                    disabled={formState === "loading"}
                    className="w-full py-4 rounded-xl font-bold text-base tracking-wider flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                    style={{ background: "linear-gradient(135deg,#FF6B35,#FF9A5C)", color: "#fff", boxShadow: "0 8px 30px rgba(255,107,53,0.3)" }}
                  >
                    {formState === "loading" ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        送出中...
                      </>
                    ) : (
                      <>送出諮詢 <ArrowRight size={18} /></>
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-24 pt-10 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <Logo size={30} />
          <p className="text-xs text-center" style={{ color: "rgba(232,232,232,0.25)" }}>
            © 2021 暖流行銷 Warm Flow Marketing. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
