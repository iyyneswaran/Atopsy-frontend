import React from "react";
import {
  Sparkles,
  AlertTriangle,
  Fingerprint,
  Info,
  BrainCircuit,
} from "lucide-react";
import { Insight } from "../types";

export default function AIInsights() {
  const insights: Insight[] = [
    {
      id: "1",
      type: "anomaly",
      title: "GPS Dissonance Detected",
      description:
        "The suspect's mobile pings contradict witness statement #42 during the 3:00 - 3:15 PM window.",
      timestamp: "2 mins ago",
      severity: "high",
    },
    {
      id: "2",
      type: "alert",
      title: "Toxicology Match",
      description:
        "Found trace amounts of Class B substances matching Batch ID: NX-902 identified in previous related incidents.",
      timestamp: "1 hour ago",
      severity: "medium",
    },
    {
      id: "3",
      type: "summary",
      title: "Evidence Correlation Map",
      description:
        "AI detected a 87% correlation between CCTV footage and the metallic dust found at the primary entry point.",
      timestamp: "3 hours ago",
      severity: "low",
    },
  ];

  return (
    <div className="glass-card h-full">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="text-neon-blue w-5 h-5" />
        <h3 className="font-bold text-lg">AI Forensic Insights</h3>
        <div className="ml-auto flex items-center gap-1.5 px-2 py-0.5 bg-neon-blue/10 rounded text-[10px] text-neon-blue font-bold uppercase tracking-wider animate-pulse">
          Live Analysis
        </div>
      </div>

      <div className="space-y-4">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="group relative p-3 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition-all cursor-pointer overflow-hidden"
          >
            <div
              className={`absolute top-0 left-0 w-1 h-full ${
                insight.severity === "high"
                  ? "bg-alert-red"
                  : insight.severity === "medium"
                    ? "bg-alert-orange"
                    : "bg-neon-blue"
              }`}
            />

            <div className="flex justify-between items-start mb-1 pl-1">
              <h4 className="font-semibold text-sm group-hover:text-neon-blue transition-colors">
                {insight.title}
              </h4>
              <span className="text-[10px] text-gray-500 font-mono italic">
                {insight.timestamp}
              </span>
            </div>
            <p className="text-xs text-gray-400 pl-1 leading-relaxed">
              {insight.description}
            </p>

            <div className="flex items-center gap-3 mt-3 pl-1 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1 px-1.5 py-0.5 bg-white/5 rounded text-[10px] text-gray-500 truncate whitespace-nowrap">
                <BrainCircuit size={10} />
                <span>Deep Scan v2.4</span>
              </div>
              <div className="flex items-center gap-1 px-1.5 py-0.5 bg-white/5 rounded text-[10px] text-gray-500 truncate whitespace-nowrap">
                <Fingerprint size={10} />
                <span>Identity Match</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-semibold text-gray-400 hover:text-white transition-all uppercase tracking-widest">
        Generate Full Investigation Report
      </button>
    </div>
  );
}
