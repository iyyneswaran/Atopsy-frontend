import React from "react";
import {
  Share2,
  User,
  MapPin,
  Camera,
  Smartphone,
  ScanFace,
  Database,
} from "lucide-react";
import { motion } from "motion/react";

export default function CorrelationGraph() {
  const nodes = [
    {
      id: "victim",
      icon: User,
      label: "Victim (A. Clark)",
      x: 50,
      y: 50,
      color: "text-white",
    },
    {
      id: "suspect",
      icon: User,
      label: "Suspect (J. Doe)",
      x: 75,
      y: 30,
      color: "text-alert-red",
    },
    {
      id: "gps",
      icon: MapPin,
      label: "GPS Pings",
      x: 25,
      y: 25,
      color: "text-neon-blue",
    },
    {
      id: "cctv",
      icon: Camera,
      label: "CCTV Unit 4",
      x: 20,
      y: 70,
      color: "text-orange-400",
    },
    {
      id: "mobile",
      icon: Smartphone,
      label: "Mobile Logs",
      x: 80,
      y: 75,
      color: "text-green-400",
    },
    {
      id: "face",
      icon: ScanFace,
      label: "Face AI Matches",
      x: 55,
      y: 15,
      color: "text-purple-400",
    },
  ];

  const connections = [
    ["victim", "gps"],
    ["victim", "mobile"],
    ["suspect", "face"],
    ["suspect", "gps"],
    ["gps", "cctv"],
    ["mobile", "suspect"],
  ];

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <Share2 className="text-neon-blue w-5 h-5" />
          <h3 className="font-bold text-lg">Evidence Correlation Network</h3>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-500">
            <div className="w-2 h-2 rounded-full bg-gray-500" />
            Confirmed
          </div>
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-500">
            <div className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
            AI Suspected
          </div>
        </div>
      </div>

      <div className="relative aspect-video w-full max-h-[400px] border border-white/5 rounded-xl bg-navy/80 overflow-hidden group">
        {/* Animated grid background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient
              id="linkGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(14, 165, 233, 0.4)" />
              <stop offset="100%" stopColor="rgba(14, 165, 233, 0)" />
            </linearGradient>
          </defs>
          {connections.map(([fromId, toId], i) => {
            const start = nodes.find((n) => n.id === fromId)!;
            const end = nodes.find((n) => n.id === toId)!;
            return (
              <motion.line
                key={i}
                x1={`${start.x}%`}
                y1={`${start.y}%`}
                x2={`${end.x}%`}
                y2={`${end.y}%`}
                stroke="url(#linkGradient)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: i * 0.2 }}
              />
            );
          })}
        </svg>

        {nodes.map((node) => (
          <motion.div
            key={node.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/node"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <div
              className={`p-3 rounded-xl bg-graphite border border-white/10 group-hover/node:border-neon-blue group-hover/node:shadow-[0_0_15px_rgba(14,165,233,0.3)] transition-all cursor-move z-20`}
            >
              <node.icon className={`w-5 h-5 ${node.color}`} />
            </div>
            <span className="mt-2 text-[10px] font-medium whitespace-nowrap bg-navy/60 px-2 py-0.5 rounded-full border border-white/5 opacity-0 group-hover/node:opacity-100 transition-opacity">
              {node.label}
            </span>
          </motion.div>
        ))}

        <div className="absolute bottom-4 left-4 p-2 bg-navy/60 rounded-lg border border-white/10 flex items-center gap-3">
          <Database size={14} className="text-gray-500" />
          <span className="text-[10px] text-gray-400 capitalize">
            Tracing database: Cross-platform investigation node active
          </span>
        </div>
      </div>
    </div>
  );
}
