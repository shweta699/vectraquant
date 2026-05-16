/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Zap, 
  Cpu, 
  Code2, 
  Activity, 
  Layers, 
  Terminal, 
  Github, 
  ShieldCheck,
  TrendingUp,
  FlaskConical,
  BarChart3
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#E2E8F0] font-sans p-4 md:p-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-[1280px] h-auto lg:h-[800px] flex flex-col">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 bg-cyan-500 rounded flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                <span className="text-[#0A0C10] font-black text-2xl">Σ</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-white uppercase">
                VectraQuant<span className="text-cyan-500 font-normal">++</span>
              </h1>
            </div>
            <p className="text-slate-500 text-sm tracking-widest font-mono">
              HIGH-PERFORMANCE C++ QUANTITATIVE ANALYTICS CORE
            </p>
          </div>
          <nav className="flex gap-6 text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
            <a href="#" className="hover:text-cyan-400 transition-colors">Benchmarks</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Docs</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">API Reference</a>
            <span className="text-white border border-slate-700 px-2 py-0.5 rounded bg-slate-900/50">v2.4.0-stable</span>
          </nav>
        </header>

        {/* Bento Grid Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 flex-grow overflow-hidden">
          
          {/* Primary Code Showcase (Hero Card) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-7 md:row-span-4 bg-[#111418] rounded-2xl border border-slate-800 p-6 flex flex-col relative overflow-hidden group"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-500" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-cyan-500 bg-cyan-500/10 px-2 py-1 rounded">
                  Modern C++20 / AVX-512
                </span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-900/50 border border-red-500/30"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-900/50 border border-amber-500/30"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-900/50 border border-green-500/30"></div>
              </div>
            </div>
            
            <div className="font-mono text-[13px] leading-relaxed overflow-x-auto scrollbar-hide flex-grow">
              <p className="text-slate-500 mb-2">// Black-Scholes Greeks with SIMD Intrinsics</p>
              <p><span className="text-pink-500">template</span>&lt;<span className="text-blue-400">typename</span> T&gt;</p>
              <p><span className="text-blue-400">auto</span> <span className="text-yellow-400">calculate_delta</span>(<span className="text-blue-400">const</span> batch&lt;T&gt;&amp; S, <span className="text-blue-400">const</span> batch&lt;T&gt;&amp; K) {'{'}</p>
              <p className="pl-4 text-slate-400"> <span className="text-blue-400">const auto</span> d1 = (log(S / K) + (r + sigma * sigma * <span className="text-orange-400">0.5</span>) * T) / (sigma * sqrt(T));</p>
              <p className="pl-4"><span className="text-pink-500">return</span> normal_cdf(d1);</p>
              <p>{'}'}</p>
              
              <div className="mt-8 p-4 bg-slate-900/80 rounded-xl border border-slate-800/50 backdrop-blur-sm">
                <p className="text-[11px] text-slate-500 mb-3 font-sans italic flex items-center gap-2">
                  <Cpu className="w-3 h-3" /> Runtime Execution (Vectorized):
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex-grow h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '88%' }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.3)]"
                    ></motion.div>
                  </div>
                  <span className="text-cyan-400 text-xs font-bold font-mono tracking-tighter">0.042μs / call</span>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 -bottom-8 opacity-5 transform rotate-12 text-white">
               <svg width="256" height="256" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
            </div>
          </motion.div>

          {/* Performance Benchmark Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-5 md:row-span-2 bg-[#111418] rounded-2xl border border-slate-800 p-6 flex flex-col"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-slate-500" />
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Vectorization Speedup</h3>
            </div>
            <div className="flex-grow flex flex-col justify-center">
              <div className="flex justify-between items-end mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-light text-white">8.4</span>
                  <span className="text-xl text-cyan-500 font-bold">x</span>
                </div>
                <span className="text-[10px] text-green-400 uppercase font-bold tracking-tighter bg-green-400/10 px-2 py-0.5 rounded">
                  vs Std Scalar
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2 items-end h-20">
                {[0.25, 0.33, 0.5, 0.66, 0.85, 1].map((height, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                    className={`rounded-sm transition-all duration-500 ${
                      i < 3 ? 'bg-slate-800' : 
                      i === 3 ? 'bg-cyan-900/40' :
                      i === 4 ? 'bg-cyan-600/60' : 'bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                    }`}
                  ></motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Feature Primitives Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-5 md:row-span-2 bg-[#111418] rounded-2xl border border-slate-800 p-6 flex flex-col justify-between"
          >
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-4 h-4 text-slate-500" />
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Primitive Coverage</h3>
            </div>
            <div className="grid grid-cols-2 gap-y-4 gap-x-2">
              <div className="flex items-center gap-2 group cursor-default">
                <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform shadow-[0_0_5px_rgba(34,211,238,0.5)]"></div>
                <span className="text-xs font-medium group-hover:text-cyan-400 transition-colors">MC European Path</span>
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform shadow-[0_0_5px_rgba(34,211,238,0.5)]"></div>
                <span className="text-xs font-medium group-hover:text-cyan-400 transition-colors">Implied Vol Solver</span>
              </div>
              <div className="flex items-center gap-2 group cursor-default opacity-50 hover:opacity-100 transition-opacity">
                <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                <span className="text-xs font-medium">Bonds / Fixed Inc.</span>
              </div>
              <div className="flex items-center gap-2 group cursor-default opacity-50 hover:opacity-100 transition-opacity">
                <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                <span className="text-xs font-medium">Streaming VaR</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-800/80 flex justify-between items-center">
              <span className="text-[10px] font-mono text-slate-500">Greeks: Δ Γ Θ Vega Rho</span>
              <span className="text-[10px] text-cyan-500 font-bold uppercase tracking-widest bg-cyan-500/5 px-2 py-0.5 rounded">Fully Vectorized</span>
            </div>
          </motion.div>

          {/* Python Integration Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-3 md:row-span-2 bg-[#111418] rounded-2xl border border-slate-800 p-6 flex flex-col group overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-4 h-4 text-slate-500" />
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Bindings</h3>
            </div>
            <div className="space-y-1 font-mono text-xs mb-4">
              <p className="text-blue-300">import <span className="text-white">vectraquant</span> as <span className="text-white">vq</span></p>
              <p className="text-slate-500 italic mt-1 pb-1 text-[10px]"># Zero-copy NDArray ops</p>
              <p><span className="text-cyan-500">vq.</span>price_fast(S, K, T)</p>
            </div>
            <div className="mt-auto flex items-center justify-center p-3 border border-dashed border-slate-700 rounded-xl bg-slate-900/30 group-hover:border-cyan-500/50 transition-colors">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.2em] group-hover:text-cyan-400 transition-colors">PYBIND11 INTEGRATED</span>
            </div>
          </motion.div>

          {/* Real-time Stats Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-9 md:row-span-2 bg-gradient-to-br from-[#1A1F26] to-[#111418] rounded-2xl border border-slate-800 p-6 flex flex-col justify-center relative overflow-hidden"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 z-10">
              <StatItem label="Throttled throughput" value="14M" unit="p/s" highlight="cyan-500" />
              <StatItem label="Core Precision" value="f64" unit="/avx" highlight="slate-600" />
              <StatItem label="MC Parallel Paths" value="250k" unit="batch" highlight="slate-600" />
              <StatItem label="Risk Analysis Latency" value="0.1" unit="ms" highlight="green-500" />
            </div>
            {/* Background scanning line effect */}
            <motion.div 
              animate={{ translateX: ['-100%', '200%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent h-full transform skew-x-12"
            />
          </motion.div>
        </div>

        {/* Footer Bar */}
        <footer className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 tracking-widest font-bold uppercase py-4">
          <div className="flex gap-6 items-center">
            <span className="hover:text-slate-400 cursor-default transition-colors">MIT OPEN SOURCE LICENSE</span>
            <a href="#" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Github className="w-3.5 h-3.5" /> GITHUB REPOSITORY
            </a>
            <span className="hover:text-slate-400 cursor-default transition-colors text-[9px]">ENGINEERING TEAM</span>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800 group cursor-default">
            <div className="relative border-none">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="absolute inset-0 w-2 h-2 bg-green-500 rounded-full animate-ping opacity-75"></div>
            </div>
            <span className="text-slate-400 uppercase flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
              All Production Benchmarks Passing
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function StatItem({ label, value, unit, highlight }: { label: string, value: string, unit: string, highlight: string }) {
  return (
    <div className="flex flex-col group">
      <span className="text-[9px] text-slate-500 uppercase mb-2 font-bold tracking-widest group-hover:text-slate-400 transition-colors">
        {label}
      </span>
      <div className="flex items-baseline">
        <span className="text-3xl md:text-4xl font-light text-white font-mono tracking-tighter">
          {value}
        </span>
        <span className={`text-xs ml-1.5 font-bold text-${highlight} opacity-80 uppercase`}>
          {unit}
        </span>
      </div>
    </div>
  );
}
