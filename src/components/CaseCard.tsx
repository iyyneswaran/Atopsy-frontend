import React from "react";
import {
  ExternalLink,
  Clock,
  MapPin,
  AlertTriangle,
  ShieldAlert,
  Trash2,
  MoreVertical,
} from "lucide-react";
import { Case } from "../types";

interface CaseCardProps {
  caseData: Case;
  onDelete?: (id: string) => void;
}

export default function CaseCard({ caseData, onDelete }: CaseCardProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case "Critical":
        return "bg-alert-red/20 text-alert-red border-alert-red/30";
      case "High":
        return "bg-alert-orange/20 text-alert-orange border-alert-orange/30";
      case "Medium":
        return "bg-yellow-500/20 text-yellow-500 border-yellow-500/30";
      default:
        return "bg-green-500/20 text-green-500 border-green-500/30";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-neon-blue";
      case "Closed":
        return "bg-gray-500";
      case "Paused":
        return "bg-yellow-500";
      default:
        return "bg-cyan-500";
    }
  };

  return (
    <div className="glass-card hover:border-white/20 transition-all group relative overflow-hidden">
      {/* Decorative pulse for active cases */}
      {caseData.status === "Active" && (
        <div className="absolute top-0 right-0 p-3">
          <div className="w-2 h-2 rounded-full bg-neon-blue animate-ping" />
        </div>
      )}

      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
            {caseData.id}
          </span>
          <h4 className="text-lg font-bold group-hover:text-neon-blue transition-colors mt-1 leading-tight">
            {caseData.title}
          </h4>
        </div>
        <button onClick={(e) => { e.stopPropagation(); onDelete && onDelete(caseData.id); }} className="p-1 hover:bg-alert-red/20 rounded-lg transition-colors text-gray-500 hover:text-alert-red">
          <Trash2 size={18} />
        </button>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <MapPin size={14} className="text-neon-blue mt-0.5" />
          <span>{caseData.department}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Clock size={14} className="text-neon-blue mt-0.5" />
          <span>Modified {caseData.lastUpdated}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
        <div className="flex gap-2 items-center flex-wrap">
          <div
            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getRiskColor(caseData.riskLevel)}`}
          >
            {caseData.riskLevel}
          </div>
          <button className="flex items-center gap-1 px-1.5 py-0.5 bg-neon-blue/10 hover:bg-neon-blue/20 rounded text-[10px] font-bold text-neon-blue transition-colors border border-neon-blue/20 uppercase tracking-tighter">
            <ShieldAlert size={10} />
            SCAN
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-white/5 rounded text-[10px] font-medium text-gray-300">
            <div
              className={`w-1.5 h-1.5 rounded-full ${getStatusIcon(caseData.status)}`}
            />
            {caseData.status}
          </div>
        </div>
      </div>
    </div>
  );
}
