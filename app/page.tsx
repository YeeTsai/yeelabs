"use client";

import { motion } from "framer-motion";
import TypingEffect from "@/components/TypingEffect";
import CyberCard from "@/components/CyberCard";
import EngineCard from "@/components/EngineCard";
import LogoMark from "@/components/LogoMark";
import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const experiments = [
  {
    title: "YEE Labs AI",
    description: {
      en: "The AI arm of YEE Labs: AI-native products where intelligence, capital markets, and learning meet.",
      zh: "YEE Labs 的 AI 分支：打造 AI 原生产品，聚焦智能、交易市场与学习的交叉地带。",
    },
    link: "https://yeelabs.ai",
    tags: ["AI Native", "Products", "Lab"],
    borderColor: "cyan" as const
  },
  {
    title: "YES Lab",
    description: {
      en: "YES Lab is positioned as a next-generation, AI-native quantitative engineering workbench.",
      zh: "AI 原生的量化工程工作台，面向量化研究与交易的新一代工作台。",
    },
    link: "https://yeslab.app",
    tags: ["AI Native", "Quant", "Trading", "Crypto", "Research"],
    borderColor: "blue" as const
  },
  {
    title: "ERC-8527",
    description: {
      en: "Serial-Numbered ERC-20 Tokens. Gives every token unit an identity for precise transfers and full traceability.",
      zh: "带冠字号的 ERC-20：为每个代币单位赋予独立身份，实现精确转移与全程追溯。",
    },
    link: "https://eips.ethereum.org/EIPS/eip-8527",
    tags: ["Standard", "ERC-20", "Ethereum"],
    borderColor: "green" as const
  },
  {
    title: "ERC-3525",
    description: {
      en: "Redefining Digital Assets with Semi-Fungible Tokens. Adopted in Finance, Gaming, and RWA sectors.",
      zh: "以半同质化代币重新定义数字资产，已应用于金融、游戏和 RWA 领域。",
    },
    link: "https://eips.ethereum.org/EIPS/eip-3525",
    tags: ["Standard", "Research", "Ethereum"],
    borderColor: "green" as const
  },
  {
    title: "Solv Protocol",
    description: {
      en: "Building the Bitcoin Economy. Bitcoin-native DeFi ecosystem ($1B+ TVL).",
      zh: "构建比特币经济。比特币原生的 DeFi 生态（TVL 超 10 亿美元）。",
    },
    link: "https://solv.finance",
    tags: ["DeFi", "Bitcoin", "Smart Contracts"],
    borderColor: "cyan" as const
  },
  {
    title: "DictateChinese",
    description: {
      en: "Chinese dictation practice for families raising kids abroad, with spaced review of missed words.",
      zh: "面向海外华裔家庭的中文听写工具，写错的词按遗忘曲线重新排进听写。",
    },
    link: "https://tingxie.yeelabs.ai",
    tags: ["Chinese", "Handwriting", "Family", "Beta"],
    borderColor: "green" as const
  },
  {
    title: "Spelling Assistant",
    description: {
      en: "English spelling dictation and vocabulary practice, with word lists for any topic.",
      zh: "英语听写与单词助手：任何主题都能出词表，按你要考的那套拼写来练。",
    },
    link: "https://spelling.yeelabs.ai",
    tags: ["English", "Spelling", "Exam Prep", "Invite Only"],
    borderColor: "blue" as const
  }
/*
  {
    title: "Open Source Tools",
    description: "Small utilities born from curiosity. A collection of scripts and tools for the ecosystem.",
    // link: "https://github.com/...", // Placeholder or link to github profile
    link: "https://github.com/YeeTsai",
    tags: ["Tools", "Open Source", "Scripts"],
    borderColor: "cyan" as const
  }
  */
];

export default function Home() {
  const { language } = useLanguage();
  const zh = language === "zh";

  return (
    <div className="flex flex-col pb-12 overflow-hidden">

      {/* Hero Section */}
      <section className="relative flex items-center justify-center pt-28 pb-14 lg:pt-36 lg:pb-24">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-neon-blue/10 rounded-full blur-[128px]" />

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center z-10">
          <div className="space-y-6 min-w-0">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-neon-cyan font-mono text-sm tracking-widest mb-2 border-l-2 border-neon-cyan pl-3">
                SYSTEM.INIT_SEQUENCE()
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold font-orbitron leading-tight text-white mb-4">
                YEE <span className="text-neon-cyan">LABS</span>
              </h1>
              <div className="mb-6 space-y-2">
                <p className="text-xl md:text-2xl text-gray-300 font-light">
                  {zh ? (
                    <>
                      规模至 <span className="text-white font-bold">Yotta</span>，迭代于 <span className="text-white font-bold">Epoch</span>，精确到 <span className="text-white font-bold">Epsilon</span>。
                    </>
                  ) : (
                    <>
                   Scale to <span className="text-white font-bold">Yotta</span>.
                   Learn in <span className="text-white font-bold">Epochs</span>.
                   Precise to <span className="text-white font-bold">Epsilon</span>.
                    </>
                  )}
                </p>
                <p className="text-neon-green/80 font-mono text-sm md:text-base tracking-wide">
                  {zh
                    ? "> 一个关于实验、奇思妙想与代码炼金术的数字游乐场。"
                    : "> A digital playground for experiments, whimsical ideas, and code alchemy."}
                </p>
              </div>
            </motion.div>

            <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5, duration: 0.8 }}
               className="flex flex-wrap gap-3 pt-2"
            >
              <a href="#core" className="px-6 py-3 bg-neon-cyan/10 border border-neon-cyan/50 text-neon-cyan rounded hover:bg-neon-cyan hover:text-black transition-all duration-300 font-bold tracking-wide">
                {zh ? "进入实验室" : "ENTER THE LAB"}
              </a>
              <a href="/blog" className="px-6 py-3 border border-white/20 text-white rounded hover:border-white hover:bg-white/5 transition-all duration-300 font-bold tracking-wide flex items-center gap-2">
                {zh ? "阅读日志" : "READ LOGS"} <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start lg:items-center justify-center gap-6 min-w-0"
          >
            {/* Hero Logo: the navbar already carries the mark on small screens */}
            <motion.div
              animate={{
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 3,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="hidden lg:block w-40 aspect-square"
            >
               <LogoMark className="w-full h-full" />
            </motion.div>

            <TypingEffect />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="hidden lg:block absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-neon-cyan to-transparent"></div>
        </motion.div>
      </section>

      {/* Core Section */}
      <section id="core" className="container mx-auto px-6 py-14 md:py-20 scroll-mt-16">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-orbitron font-bold text-white mb-8 md:mb-10 flex items-center gap-3"
        >
          <span className="text-neon-cyan">00.</span> THE_CORE
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-5 min-w-0"
            >
                <div>
                   <h3 className="text-3xl md:text-5xl font-bold font-orbitron text-white mb-2">Y.E.E</h3>
                   <p className="text-neon-cyan font-mono text-xs md:text-sm tracking-widest border-l-2 border-neon-cyan pl-3">
                     Yee’s Enhanced-intelligence Engine
                   </p>
                </div>
                <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-lg">
                  {zh
                    ? "为超级个体打造的增强智能引擎。作为 YEE Labs 的底层智能引擎，它让 AI 成为个人能力与执行力的放大器。"
                    : "Enhanced-intelligence Engine for Super Individuals, the underlying intelligence engine by YEE Labs that turns AI into a force multiplier for individual capability and execution."}
                </p>
            </motion.div>

            {/* Right Column: EngineCard */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="flex justify-start min-w-0"
            >
               <EngineCard />
            </motion.div>
        </div>
      </section>

      {/* Experiments Section */}
      <section id="experiments" className="container mx-auto px-6 py-14 md:py-20 scroll-mt-16">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-orbitron font-bold text-white mb-8 md:mb-10 flex items-center gap-3"
        >
          <span className="text-neon-cyan">01.</span> THE_EXPERIMENTS
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {experiments.map(({ description, ...project }, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="min-w-0"
              >
                <CyberCard {...project} description={description[language]} />
              </motion.div>
            ))}
        </div>
      </section>

      {/* The Alchemist Section */}
      <section id="about" className="container mx-auto px-6 py-14 md:py-20 scroll-mt-16 relative">
         <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/10 rounded-full blur-[100px]" />

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-orbitron font-bold text-white mb-8 md:mb-10 flex items-center gap-3"
            >
              <span className="text-neon-cyan">02.</span> THE_ALCHEMIST
            </motion.h2>

            <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-6 md:p-8 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center gap-6 md:gap-8"
            >
               {/* Avatar */}
               <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-full border-2 border-white/20 bg-black flex items-center justify-center">
                 <LogoMark className="w-12 h-12 md:w-16 md:h-16" />
               </div>

               {/* Content */}
               <div className="flex-1 text-center md:text-left space-y-4">
                  <p className="text-lg md:text-xl text-white font-light">
                    {zh ? (
                      <>资深架构师，<span className="text-neon-green font-bold">ERC-8527</span> 作者，<span className="text-neon-green font-bold">ERC-3525</span> 联合作者。</>
                    ) : (
                      <>Senior Architect, <span className="text-neon-green font-bold">ERC-8527</span> Author & <span className="text-neon-green font-bold">ERC-3525</span> Co-author.</>
                    )}
                  </p>
                  <p className="text-gray-400">
                    {zh ? (
                      <>
                        专注于 <span className="text-white">AI</span>、<span className="text-white">加密</span>与<span className="text-white">金融</span>的交叉领域，探索数字价值与自主系统的边界。
                      </>
                    ) : (
                      <>
                    Obsessed with the intersection of <span className="text-white">AI</span>, <span className="text-white">Crypto</span>, and <span className="text-white">Finance</span>.
                    Exploring the boundaries of digital value and autonomous systems.
                      </>
                    )}
                  </p>
                  
                  <div className="pt-2">
                     <Link href="/about" className="inline-flex items-center gap-2 text-neon-cyan hover:text-neon-green transition-colors font-mono text-sm">
                       <Terminal className="w-4 h-4" />
                       <span>{zh ? "完整档案请见终端。" : "Full specs available in the Terminal."}</span>
                     </Link>
                  </div>
               </div>
            </motion.div>
            </div>
      </section>

    </div>
  );
}
