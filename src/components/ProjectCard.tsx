"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ShoppingBag, 
  BarChart3, 
  Bot, 
  ArrowUpRight, 
  ChevronDown, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Check, 
  Percent, 
  ShieldCheck, 
  FolderTree, 
  Sparkles,
  ExternalLink,
  Code2
} from "lucide-react"
import type { Project } from "@/data/projects"

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  // Interactive mini-mockup state for Ecommerce
  const [selectedSize, setSelectedSize] = useState("L")
  const [couponApplied, setCouponApplied] = useState(true)

  // Interactive mini-mockup state for KPI Dashboard
  const [activeRole, setActiveRole] = useState<"Admin" | "Manager">("Admin")
  const [selectedDept, setSelectedDept] = useState("Engineering (Global)")

  // Card theme gradients based on project ID
  const isEcommerce = project.id === "zid-ecommerce"
  const isKpi = project.id === "kpi-dashboard"
  const isAi = project.id === "ai-search"

  const gradientClasses = isEcommerce
    ? "from-sky-500/30 via-indigo-600/15 to-blue-500/20"
    : isKpi
    ? "from-purple-500/30 via-violet-600/15 to-pink-500/20"
    : "from-emerald-500/30 via-teal-600/15 to-sky-500/20"

  const iconComponent = isEcommerce ? (
    <ShoppingBag className="size-4 text-sky-400" />
  ) : isKpi ? (
    <BarChart3 className="size-4 text-purple-400" />
  ) : (
    <Bot className="size-4 text-emerald-400" />
  )

  return (
    <div className="group relative rounded-[1.75rem] sm:rounded-[2rem] bg-[#111317] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-500 overflow-hidden shadow-2xl shadow-black/60">
      {/* Top Visual Stage: Live Interactive Mockup */}
      <div className={`relative h-64 sm:h-80 w-full overflow-hidden bg-gradient-to-br ${gradientClasses} flex items-center justify-center p-4 sm:p-8`}>
        {/* Subtle background grid pattern on mockup */}
        <div className="portfolio-grid absolute inset-0 opacity-40 pointer-events-none" />
        <div className="absolute -top-24 -left-24 size-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 size-64 rounded-full bg-black/40 blur-3xl pointer-events-none" />

        {/* --- 1. E-COMMERCE MOCKUP --- */}
        {isEcommerce && (
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/15 bg-[#090a0c]/85 backdrop-blur-xl p-4 sm:p-5 shadow-2xl shadow-black/80 space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-sky-400 animate-pulse" />
                <span className="text-xs font-semibold text-white">Interactive SKU & Checkout Engine</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.05] px-2 py-0.5 rounded border border-white/[0.07]">
                Redux Toolkit
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">Variant Attributes:</span>
              <div className="flex gap-1.5">
                {["S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`size-6 rounded-lg text-[10px] font-semibold transition-all ${
                      selectedSize === size
                        ? "bg-sky-500 text-white shadow-md shadow-sky-500/30"
                        : "bg-white/[0.05] text-zinc-400 hover:bg-white/[0.1]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Percent className="size-3.5 text-emerald-400" />
                <span>Coupon &apos;NEOXERO25&apos;</span>
              </div>
              <button
                onClick={() => setCouponApplied(!couponApplied)}
                className={`text-[10px] font-medium px-2 py-0.5 rounded transition-colors ${
                  couponApplied ? "bg-emerald-500/20 text-emerald-300" : "bg-zinc-800 text-zinc-400"
                }`}
              >
                {couponApplied ? "Applied (-25%)" : "Apply"}
              </button>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-zinc-400">Calculated Total:</span>
              <span className="text-sm font-bold text-white">
                {couponApplied ? "$74.25" : "$99.00"}
              </span>
            </div>
          </div>
        )}

        {/* --- 2. KPI DASHBOARD MOCKUP --- */}
        {isKpi && (
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/15 bg-[#090a0c]/85 backdrop-blur-xl p-4 sm:p-5 shadow-2xl shadow-black/80 space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-3.5 text-purple-400" />
                <span className="text-xs font-semibold text-white">RBAC Hierarchy & Metrics</span>
              </div>
              <div className="flex gap-1">
                {(["Admin", "Manager"] as const).map((role) => (
                  <button
                    key={role}
                    onClick={() => setActiveRole(role)}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium transition-all ${
                      activeRole === role
                        ? "bg-purple-500 text-white shadow-md shadow-purple-500/30"
                        : "bg-white/[0.05] text-zinc-400"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <FolderTree className="size-3.5 text-purple-400" />
                  <span className="text-[11px]">{selectedDept}</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">98.4% Target</span>
              </div>

              {/* Simulated Progress bars */}
              <div className="w-full bg-white/[0.06] rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full w-[84%]" />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <div className="text-zinc-500 text-[9px] uppercase">Permission Flags</div>
                  <div className="font-semibold text-zinc-200 mt-0.5">
                    {activeRole === "Admin" ? "Full Access (20+)" : "Scoped (8 Flags)"}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <div className="text-zinc-500 text-[9px] uppercase">Export Mode</div>
                  <div className="font-semibold text-zinc-200 mt-0.5">CSV / PDF Ready</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- 3. AI SEARCH MOCKUP --- */}
        {isAi && (
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/15 bg-[#090a0c]/85 backdrop-blur-xl p-4 sm:p-5 shadow-2xl shadow-black/80 space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="size-3.5 text-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-white">AI Assistant & SSE Streaming</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Connected
              </span>
            </div>

            <div className="space-y-2">
              <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-2.5 text-xs text-zinc-300 flex items-start gap-2">
                <span className="size-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <span>&quot;Show quarterly sales anomalies across regional vendors&quot;</span>
              </div>

              <div className="rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20 p-2.5 text-[11px] text-zinc-300 font-mono space-y-1">
                <div className="text-emerald-400 text-[10px] flex items-center gap-1 font-semibold">
                  <Check className="size-3" /> 3 Anomalies Detected:
                </div>
                <div className="text-zinc-400">⚡ Stream parsed: 142 tokens &bull; Latency: 42ms</div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom subtle shadow gradient */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111317] to-transparent pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-zinc-300">
                {iconComponent}
                {project.system}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-sky-300 transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
              {project.subtitle}
            </p>
          </div>

          {/* Quick toggle action button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 self-start sm:self-center px-4 py-2 rounded-full border border-white/[0.1] bg-white/[0.04] text-xs font-semibold text-white hover:bg-white/[0.09] hover:border-white/[0.2] transition-all group-hover:scale-105"
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? "Hide Architecture" : "View Architecture"}</span>
            <ChevronDown className={`size-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
          </button>
        </div>

        {/* Key Metrics row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="p-3 rounded-2xl bg-white/[0.025] border border-white/[0.05]">
              <div className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs font-medium text-zinc-400 mt-0.5">{metric.label}</div>
              <div className="text-[10px] text-zinc-500 mt-0.5 leading-tight">{metric.description}</div>
            </div>
          ))}
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-white/[0.04] border border-white/[0.06] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Expandable Technical Deep-Dive */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden border-t border-white/[0.08] pt-6 space-y-6"
            >
              {/* Overview */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-sky-400" />
                  System Overview
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Engineering Contributions */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Key Contributions
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {project.contributions.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="size-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Challenges & Solutions */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-amber-400" />
                  Engineering Challenges & Solutions
                </h4>
                <div className="space-y-2.5">
                  {project.challenges.map((c) => (
                    <div
                      key={c.title}
                      className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-1"
                    >
                      <div className="text-xs font-semibold text-white flex items-center gap-2">
                        <Cpu className="size-3.5 text-amber-400" />
                        {c.title}
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {c.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Blueprint */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-purple-400" />
                  Architecture & Patterns
                </h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {project.architecture.map((arch) => (
                    <div
                      key={arch}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs text-zinc-300 font-mono"
                    >
                      <Layers className="size-3.5 text-purple-400 shrink-0" />
                      <span>{arch}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
