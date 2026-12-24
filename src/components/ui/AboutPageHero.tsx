"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { RefreshCw } from "lucide-react"

import { motion } from "framer-motion"
import AboutBG1 from "@/assets/about-hero-graphic.png"
import AboutBG2 from "@/assets/about-bg-2.png"
import AboutBG3 from "@/assets/abou-bg-3.png"

function InteractiveTerminal() {
  const [activeTab, setActiveTab] = useState<"status" | "logic" | "clients">("status");
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [diagnosticProgress, setDiagnosticProgress] = useState(0);
  const [diagnosticResult, setDiagnosticResult] = useState<string | null>(null);

  // Weave variables
  const [weaveSpeed, setWeaveSpeed] = useState(100);
  const [engineState, setEngineState] = useState("OPTIMIZED");

  // Clients
  const [selectedClient, setSelectedClient] = useState<string>("Sobha");

  const clientsData: Record<string, { desc: string; status: string; metric: string }> = {
    Sobha: {
      desc: "Community management system, connecting lives.",
      status: "ONLINE",
      metric: "98% satisfaction rating",
    },
    MDJ: {
      desc: "Inventory management made simpler and employees at fingertips.",
      status: "STABLE",
      metric: "3.5x efficiency gains",
    },
    TSF: {
      desc: "Enterprise CRM built and managed with operational ease.",
      status: "ONLINE",
      metric: "2x onboarding speeds",
    },
    "Matrix Realty": {
      desc: "Multi-dimensional Web portfolio Infrastructures.",
      status: "SECURED",
      metric: "99.9% network uptime",
    },
  };

  const startDiagnostic = () => {
    setIsDiagnosticRunning(true);
    setDiagnosticProgress(0);
    setDiagnosticResult(null);
  };

  useEffect(() => {
    if (!isDiagnosticRunning) return;
    const interval = setInterval(() => {
      setDiagnosticProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDiagnosticRunning(false);
          setDiagnosticResult("ALL SYSTEMS NOMINAL. DIAGNOSTIC COMPLETE.");
          return 100;
        }
        return prev + 10;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [isDiagnosticRunning]);

  return (
    <div className="w-full min-h-[380px] md:min-h-[460px] bg-zinc-950 border-2 border-zinc-900 dark:border-white rounded-3xl p-4 md:p-6 shadow-[6px_6px_0px_0px] shadow-zinc-900 dark:shadow-white flex flex-col justify-between overflow-hidden font-mono text-zinc-300">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-rose-500" />
          <div className="w-3 h-3 rounded-full bg-amber-500" />
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
        </div>
        <div className="text-xs text-zinc-500 font-semibold select-none flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
          quadraloom-terminal.sh
        </div>
        <div className="text-xs text-zinc-500">v1.2.0</div>
      </div>

      {/* Tabs Row */}
      <div className="flex gap-2 border-b border-zinc-800 pb-2 mb-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab("status")}
          className={cn(
            "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center gap-2 border",
            activeTab === "status"
              ? "bg-zinc-800 text-amber-400 border-zinc-700"
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          )}
        >
          <span className="text-[10px]">●</span> status.sh
        </button>
        <button
          onClick={() => setActiveTab("logic")}
          className={cn(
            "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center gap-2 border",
            activeTab === "logic"
              ? "bg-zinc-800 text-amber-400 border-zinc-700"
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          )}
        >
          <span className="text-[10px]">●</span> weave_logic.js
        </button>
        <button
          onClick={() => setActiveTab("clients")}
          className={cn(
            "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center gap-2 border",
            activeTab === "clients"
              ? "bg-zinc-800 text-amber-400 border-zinc-700"
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          )}
        >
          <span className="text-[10px]">●</span> client_logs.json
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-grow flex flex-col justify-start min-h-[220px]">
        {activeTab === "status" && (
          <div className="space-y-4 animate-fade-in-up">
            {/* ASCII Header */}
            <pre className="text-amber-500/80 font-bold text-[8px] sm:text-xs leading-none overflow-x-auto select-none">
{`   ___                 _           _                     
  / _ \\ _   _  __ _  __| |_ __ ___| | ___   ___  _ __ ___  
 | | | | | | |/ _\` |/ _\` | '__/ _ \\ |/ _ \\ / _ \\| '_ \` _ \\ 
 | |_| | |_| | (_| | (_| | | |  __/ | (_) | (_) | | | | | |
  \\__\\_\\\\__,_|\\__,_|\\__,_|_|  \\___|_|\\___/ \\___/|_| |_| |_|`}
            </pre>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mt-2">
              <div className="space-y-2">
                <p><span className="text-zinc-500">SYSTEM STATE:</span> <span className="text-emerald-500 font-semibold">ACTIVE</span></p>
                <p><span className="text-zinc-500">AUTOMATIONS:</span> <span className="text-emerald-500">ONLINE</span></p>
                <p><span className="text-zinc-500">WEAVE THREADS:</span> <span className="text-amber-400">{weaveSpeed} Gb/s</span></p>
              </div>
              <div className="space-y-3">
                <button
                  onClick={startDiagnostic}
                  disabled={isDiagnosticRunning}
                  className={cn(
                    "px-4 py-2 border-2 border-zinc-850 bg-zinc-900 rounded-xl hover:bg-zinc-800 transition-all duration-300 font-semibold flex items-center gap-2 text-white"
                  )}
                >
                  <RefreshCw className={cn("w-3.5 h-3.5", isDiagnosticRunning && "animate-spin")} />
                  {isDiagnosticRunning ? "Diagnosing..." : "Run Diagnostic"}
                </button>
                {isDiagnosticRunning && (
                  <div className="space-y-1 w-full max-w-xs">
                    <div className="w-full bg-zinc-850 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-400 h-full transition-all duration-150" style={{ width: `${diagnosticProgress}%` }} />
                    </div>
                    <div className="text-[10px] text-zinc-500">{diagnosticProgress}% diagnostic scans active</div>
                  </div>
                )}
                {diagnosticResult && (
                  <p className="text-[11px] text-emerald-400 font-semibold animate-pulse">{diagnosticResult}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "logic" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start animate-fade-in-up">
            <pre className="p-4 bg-zinc-900/60 rounded-xl border border-zinc-850 text-[11px] text-zinc-400 overflow-x-auto leading-relaxed">
{`const quadraloom = {
  mission: "Weaving solutions for real pain points",
  weaveSpeed: "${weaveSpeed} Gb/s",
  optimize: () => "${engineState}",
  clients: ["Sobha", "MDJ", "TSF", "Matrix"],
  deploy: function() {
    return this.optimize() === "OPTIMIZED" 
      ? "Smooth Operations" 
      : "Standard Delivery";
  }
};`}
            </pre>
            <div className="space-y-4 text-xs">
              <h4 className="text-white font-semibold">Tweak System Parameters</h4>
              <div className="space-y-2">
                <label className="block text-zinc-500">Weave Speed: <span className="text-amber-400 font-semibold">{weaveSpeed} Gb/s</span></label>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="50"
                  value={weaveSpeed}
                  onChange={(e) => setWeaveSpeed(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-zinc-500">Optimization Mode</label>
                <div className="flex gap-2">
                  {["OPTIMIZED", "MAXIMUM", "BALANCED"].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setEngineState(mode)}
                      className={cn(
                        "px-2.5 py-1.5 border border-zinc-800 rounded-lg text-[10px] font-semibold transition-all duration-350",
                        engineState === mode ? "bg-amber-400 text-zinc-950 font-bold border-transparent" : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800"
                      )}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "clients" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start animate-fade-in-up">
            <div className="lg:col-span-1 flex flex-col gap-2">
              {Object.keys(clientsData).map((client) => (
                <button
                  key={client}
                  onClick={() => setSelectedClient(client)}
                  className={cn(
                    "text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-300 border",
                    selectedClient === client
                      ? "bg-zinc-850 text-amber-400 border-zinc-700 shadow-sm"
                      : "bg-transparent text-zinc-500 border-transparent hover:text-zinc-300"
                  )}
                >
                  &gt; {client}
                </button>
              ))}
            </div>
            <div className="lg:col-span-2 p-4 bg-zinc-900/60 rounded-xl border border-zinc-850 text-xs space-y-4">
              <div>
                <h4 className="text-white font-bold text-sm mb-1">{selectedClient} Log</h4>
                <p className="text-zinc-400 text-[11px] leading-relaxed">{clientsData[selectedClient].desc}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-[11px] border-t border-zinc-850 pt-3">
                <div>
                  <span className="text-zinc-500 block">STATUS</span>
                  <span className="text-emerald-400 font-semibold">{clientsData[selectedClient].status}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">DELIVERABLE</span>
                  <span className="text-amber-400 font-semibold">{clientsData[selectedClient].metric}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="py-16 md:py-28">
        <div className="mx-auto max-w-6xl space-y-8 px-6">
          <InteractiveTerminal />

          <div className="relative bg-white dark:bg-zinc-900 rounded-3xl max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row justify-between items-center gap-6 border-2 border-zinc-900 dark:border-white shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white">
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <h1 className="text-3xl md:text-4xl font-semibold text-zinc-900 dark:text-white leading-snug">
                The birth of <span className="text-primary">QuadraLoom</span>{" "}
                <span className="text-gray-500 dark:text-gray-400">
                  and our story.
                </span>
              </h1>
              <div className="space-y-6 text-muted-foreground dark:text-zinc-400">
                <p>
                  QuadraLoom was founded with a clear mission: to build software solutions that solve real-world pain points. Rooted in rigorous market research and continuous innovation, we develop digital products that streamline operations, bridge community gaps, and optimize user journeys. In addition to our own product suites, we partner with enterprises and startups to deliver high-performance consulting and custom software development.
                </p>
                <Button
                  asChild
                  className={cn(
                    "h-12 font-handwritten text-lg relative",
                    "border-2 border-zinc-900 dark:border-white",
                    "transition-all duration-300",
                    "shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                    "hover:shadow-[6px_6px_0px_0px]",
                    "hover:-translate-x-[2px] hover:-translate-y-[2px]",
                    "bg-amber-400 text-zinc-900",
                    "hover:bg-amber-300",
                    "active:bg-amber-400",
                    "dark:hover:bg-amber-300",
                    "dark:active:bg-amber-400",
                    "px-6"
                  )}
                >
                  <Link href="#story-content">
                    <span>Learn More</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- ABOUT SECTION ---------------- */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl space-y-16 px-6">

          {/* Header */}
          <div className="grid gap-6 text-center md:grid-cols-2 md:gap-12 md:text-left">
            <h1 className="text-4xl md:text-5xl font-semibold text-white">
              Future is NOW
            </h1>
            <p className="text-white">
              QuadraLoom is a passionate team dedicated to creating innovative solutions
              that empower businesses to thrive in the digital age.
            </p>
          </div>

          {/* ---------------- LAST THREE CARDS (NEW LAYOUT) ---------------- */}
          <div className="flex flex-col md:flex-row gap-6 mt-16">

            {/* LEFT BIG IMAGE */}
            <div className="md:flex-1">
              <Image
                src={AboutBG2}
                alt="Left big image"
                className="rounded-xl object-cover w-full h-[300px] sm:h-[360px] md:h-[100%]"
                width={800}
                height={550}
              />
            </div>

            {/* RIGHT TWO CARDS */}
            <div className="flex flex-col gap-6 md:flex-1">
              {/* FIRST CARD */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="relative overflow-hidden rounded-xl bg-black text-white shadow-lg"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-60 sm:h-64 md:h-48 w-full overflow-hidden"
                >
                  <Image
                    src={AboutBG3}
                    alt="Card Image"
                    className="h-full w-full object-cover"
                    width={600}
                    height={400}
                  />
                  <div className="absolute bottom-0 h-32 w-full bg-gradient-to-t from-black via-black/70 to-transparent" />
                </motion.div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">Accelerate Growth</h3>
                  <p className="mt-2 text-sm text-gray-300">
                    Our solutions drive innovation, efficiency, and measurable impact for businesses.
                  </p>
                  <Button
                    asChild
                    className={cn(
                      "w-full h-12 font-handwritten text-lg relative",
                      "border-2 border-zinc-900 dark:border-white",
                      "transition-all duration-300",
                      "shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                      "hover:shadow-[6px_6px_0px_0px]",
                      "hover:translate-x-[-2px] hover:translate-y-[-2px]",
                      "bg-amber-400 text-zinc-900",
                      "hover:bg-amber-300",
                      "active:bg-amber-400",
                      "dark:hover:bg-amber-300",
                      "dark:active:bg-amber-400"
                    )}
                  >
                    <Link href="/services">Learn More</Link>
                  </Button>
                </div>
              </motion.div>

              {/* SECOND CARD */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="relative overflow-hidden rounded-xl bg-muted shadow-lg"
              >
                <Image
                  src={AboutBG1}
                  alt="Secondary card"
                  className="h-full w-full object-cover min-h-[220px] sm:min-h-[240px] md:min-h-[220px]"
                  width={600}
                  height={400}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent text-white">
                  <h3 className="text-xl font-bold">Future-Ready Design</h3>
                  <p className="mt-2 text-sm text-gray-200">
                    Intuitive, scalable designs for modern businesses combining aesthetics and functionality.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}