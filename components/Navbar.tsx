"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { clsx } from "clsx";
import { useState } from "react";
import { Menu, Terminal, X } from "lucide-react";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import LogoMark from "@/components/LogoMark";
import { useLanguage } from "@/app/context/LanguageContext";

const navItems = [
  { name: { en: "Home", zh: "首页" }, path: "/" },
  { name: { en: "Blog", zh: "博客" }, path: "/blog" },
  { name: { en: "Library", zh: "图书馆" }, path: "/library" },
  { name: { en: "About", zh: "关于" }, path: "/#about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-md bg-black/50 border-b border-white/10">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 group">
          <LogoMark className="w-6 h-6" />
          <span className="font-orbitron font-bold text-xl tracking-wider text-white group-hover:text-neon-cyan transition-colors">
            YEE LABS
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            
            return (
              <Link
                key={item.path}
                href={item.path}
                className={clsx(
                  "relative text-sm font-medium tracking-wide transition-colors duration-300",
                  isActive ? "text-neon-cyan" : "text-gray-400 hover:text-white"
                )}
              >
                {item.name[language]}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-neon-cyan"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          
          {/* Terminal Trigger */}
          <Link 
            href="/about" 
            className="ml-4 group flex items-center gap-2 text-gray-400 hover:text-neon-green transition-colors duration-300"
          >
             <span className="hidden group-hover:block font-mono text-sm tracking-tighter text-neon-green animate-in slide-in-from-right-2 duration-300">
               &gt;_ whoami
             </span>
             <Terminal className="w-5 h-5 transition-all duration-300" />
          </Link>

          <LanguageSwitcher />
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="ml-1 p-2 -mr-2 text-gray-300 hover:text-white transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-white/10 bg-background/95 backdrop-blur-md">
          <div className="container mx-auto px-6 py-2 flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                // Close on every tap: "/#about" from "/" does not change the pathname.
                onClick={() => setMenuOpen(false)}
                className={clsx(
                  "py-3 text-base font-medium border-b border-white/5 transition-colors",
                  pathname === item.path ? "text-neon-cyan" : "text-gray-300 hover:text-white"
                )}
              >
                {item.name[language]}
              </Link>
            ))}
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="py-3 flex items-center gap-2 font-mono text-sm text-gray-400 hover:text-neon-green transition-colors"
            >
              <Terminal className="w-4 h-4" /> whoami
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
