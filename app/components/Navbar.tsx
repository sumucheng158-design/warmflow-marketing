"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const navItems = [
  { label: "關於我們", href: "#about" },
  { label: "服務項目", href: "#services" },
  { label: "活動案例", href: "#portfolio" },
  { label: "點子生成器", href: "#generator" },
  { label: "聯絡我們", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fix #11: close menu on any nav link click (including desktop anchor scrolls)
  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-brand-dark/90 backdrop-blur-xl border-b border-brand-orange/10 py-3" : "bg-transparent py-5"
      }`}
      role="navigation"
      aria-label="主要導覽"
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" aria-label="回到頂部 — 暖流行銷">
          <Logo size={36} />
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-sm text-brand-light/70 hover:text-brand-orange transition-colors duration-300 tracking-wider"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="px-5 py-2 text-sm border border-brand-orange text-brand-orange rounded-full hover:bg-brand-orange hover:text-white transition-all duration-300"
              onClick={closeMenu}
            >
              免費諮詢
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-brand-light"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "關閉選單" : "開啟選單"}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-brand-dark/95 backdrop-blur-xl border-t border-brand-orange/10 overflow-hidden"
          >
            <ul className="px-6 py-6 flex flex-col gap-5" role="list">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-brand-light/80 hover:text-brand-orange transition-colors"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
