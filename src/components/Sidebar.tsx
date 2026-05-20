import React from "react";
import {
  Home,
  Briefcase,
  Upload,
  Cpu,
  Clock,
  FileText,
  BarChart3,
  Settings,
  Shield,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "cases", label: "Cases", icon: Briefcase },
    { id: "upload", label: "Upload Evidence", icon: Upload },
    { id: "copilot", label: "AI Copilot", icon: Cpu },
    { id: "timeline", label: "Timeline", icon: Clock },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-white/5 bg-navy flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-neon-blue/20 p-2 rounded-lg">
          <Shield className="w-6 h-6 text-neon-blue" />
        </div>
        <span className="font-bold text-xl tracking-tight">AIVENTRA</span>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              System Status
            </span>
          </div>
          <p className="text-sm text-gray-300">All modules operational</p>
        </div>
      </div>
    </aside>
  );
}
