import React from "react";
import { Clock, FileText, Camera, AlertCircle, Zap } from "lucide-react";
import { TimelineEvent } from "../types";

export default function Timeline() {
  const events: TimelineEvent[] = [
    {
      id: "1",
      time: "09:12 AM",
      type: "CCTV Captured",
      description: "Suspect vehicle identified on Baker Street",
      markerType: "evidence",
    },
    {
      id: "2",
      time: "10:45 AM",
      type: "AI Pattern Match",
      description: "Cross-reference found same plates in Lake City",
      markerType: "ai",
    },
    {
      id: "3",
      time: "01:22 PM",
      type: "Mobile Ping",
      description: "Target device activated near industrial zone",
      markerType: "evidence",
    },
    {
      id: "4",
      time: "02:05 PM",
      type: "Anomaly Alert",
      description: "Unexpected encryption shield detected",
      markerType: "anomaly",
    },
  ];

  const getMarkerColor = (type: string) => {
    switch (type) {
      case "ai":
        return "bg-neon-blue border-neon-blue/50";
      case "anomaly":
        return "bg-alert-red border-alert-red/50";
      default:
        return "bg-white border-white/50";
    }
  };

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case "ai":
        return <Zap size={10} className="text-navy" />;
      case "anomaly":
        return <AlertCircle size={10} className="text-navy" />;
      default:
        return null;
    }
  };

  return (
    <div className="glass-card">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="text-neon-blue w-5 h-5" />
        <h3 className="font-bold text-lg">Case Progression Timeline</h3>
      </div>

      <div className="relative pl-6 pb-2">
        {/* Timeline main line */}
        <div className="absolute left-[31px] top-0 bottom-0 w-px bg-white/5" />

        <div className="space-y-8">
          {events.map((event) => (
            <div key={event.id} className="relative group">
              {/* Event indicator */}
              <div
                className={`absolute -left-[30px] top-1.5 w-2 h-2 rounded-full z-10 shadow-[0_0_8px_rgba(255,255,255,0.2)] transition-transform group-hover:scale-150 ${getMarkerColor(event.markerType)}`}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  {getMarkerIcon(event.markerType)}
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-[10px] font-mono text-gray-500 w-16 pt-0.5">
                  {event.time}
                </span>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold mb-0.5 text-gray-200">
                    {event.type}
                  </h4>
                  <p className="text-xs text-gray-500 leading-tight">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex justify-between">
        <button className="text-[11px] font-bold uppercase tracking-wider text-neon-blue hover:text-neon-blue-light transition-colors">
          Expand Full History
        </button>
        <span className="text-[10px] text-gray-600">Total Events: 142</span>
      </div>
    </div>
  );
}
