"use client";

import { motion } from "framer-motion";
import { Code, Cpu, Globe, Database, Terminal } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

const techStack = [
  { category: { en: "Blockchains", zh: "区块链" }, items: ["Ethereum", "Bitcoin", "Solana", "EOS", "Fabric"], icon: Globe },
  { category: { en: "Languages", zh: "编程语言" }, items: ["Solidity", "C/C++", "Java", "Python", "Rust", "Go"], icon: Code },
  { category: { en: "Domains", zh: "业务领域" }, items: ["DeFi", "Quant Trading", "Banking Core", "GameFi"], icon: Database },
  { category: { en: "Core Tech", zh: "核心技术" }, items: ["Smart Contracts", "Distributed Systems", "Cryptography", "AI Agents"], icon: Cpu },
];

export default function AboutPage() {
  const { language } = useLanguage();
  const zh = language === "zh";

  return (
    <div className="container mx-auto px-6 pt-24 pb-12 md:pt-28">
       <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
             <h1 className="text-3xl md:text-5xl font-orbitron font-bold text-white">
               <span className="text-neon-cyan">&gt;</span> SYSTEM.PROFILE
             </h1>
             <p className="text-lg md:text-xl text-gray-400 font-light border-l-2 border-neon-cyan pl-4">
               {zh ? "完整规格与运行参数。" : "Full specifications and runtime parameters."}
             </p>
          </motion.div>

          {/* Bio / History */}
          <section className="space-y-6 text-gray-300 leading-relaxed text-lg">
             <h2 className="text-2xl font-bold text-white flex items-center gap-2">
               <Terminal className="w-5 h-5 text-neon-green" /> {zh ? "内核日志" : "Kernel Logs"}
             </h2>
             {zh ? (
               <>
                 <p>
                    痴迷于将<strong className="text-white">计算机科学</strong>与<strong className="text-white">金融</strong>相结合。拥有<span className="text-neon-cyan">二十余年经验</span>，历经银行核心系统、互联网金融，并深度投身加密 / DeFi 浪潮。
                 </p>
                 <p>
                    我积极参与区块链生态建设：作为 <strong className="text-white">ERC-8527</strong> 的作者，为每个 ERC-20 代币单位赋予带冠字号的独立身份；作为 <strong className="text-white">ERC-3525</strong> 标准的联合作者，将半同质化代币引入以太坊。目前正在探索 <span className="text-neon-green">AI Agent</span> 与加密协议的交叉领域。
                 </p>
               </>
             ) : (
               <>
             <p>
                Obsessed with combining <strong className="text-white">Computer Science</strong> and <strong className="text-white">Finance</strong>.
                With over <span className="text-neon-cyan">20+ years of experience</span>, I have navigated through Banking Core Systems,
                Internet Finance, and deeply into the Crypto/DeFi revolution.
             </p>
             <p>
                I actively contribute to the blockchain ecosystem, most notably as the author of <strong className="text-white">ERC-8527</strong>,
                which gives every ERC-20 token unit a serial-numbered identity, and a co-author of the <strong className="text-white">ERC-3525</strong> standard,
                which introduced Semi-Fungible Tokens to Ethereum. Currently exploring the intersection of <span className="text-neon-green">AI Agents</span> and Crypto protocols.
             </p>
               </>
             )}
             <div className="grid md:grid-cols-2 gap-6 pt-4">
                <div className="p-4 bg-white/5 rounded border border-white/10">
                  <h4 className="text-white font-bold mb-1">{zh ? "金融学硕士" : "M.S. Finance"}</h4>
                  <p className="text-sm text-gray-500">{zh ? "中国人民大学" : "Renmin University of China"}</p>
                </div>
                <div className="p-4 bg-white/5 rounded border border-white/10">
                  <h4 className="text-white font-bold mb-1">{zh ? "计算机科学学士" : "B.S. Computer Science"}</h4>
                  <p className="text-sm text-gray-500">{zh ? "昆明理工大学" : "Kunming University of Sci-Tech"}</p>
                </div>
              </div>
          </section>

          {/* Tech Stack Matrix */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
               <Cpu className="w-5 h-5 text-neon-blue" /> {zh ? "模块配置" : "Module Configuration"}
             </h2>
            
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {techStack.map((stack, idx) => (
                <motion.div 
                  key={stack.category.en}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/5 p-5 md:p-6 rounded-xl border border-white/10 hover:border-neon-cyan/50 transition-colors"
                >
                  <h4 className="flex items-center gap-2 text-white font-bold mb-4">
                    <stack.icon className="w-4 h-4 text-neon-cyan" /> {stack.category[language]}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {stack.items.map(item => (
                      <span key={item} className="text-sm px-3 py-1 rounded bg-black/50 text-gray-300 border border-white/10 hover:text-neon-cyan hover:border-neon-cyan transition-colors cursor-default">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

       </div>
    </div>
  );
}
