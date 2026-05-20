import React from "react";
import { Search, Bell, User, LogOut } from "lucide-react";

import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 border-b border-white/5 bg-navy/50 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 group-focus-within:text-neon-blue transition-colors" />
          <input
            type="text"
            placeholder="Search cases, evidence, or files..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-neon-blue/50 transition-all placeholder:text-gray-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-alert-red rounded-full border-2 border-navy" />
        </button>

        <div className="h-8 w-px bg-white/10" />

        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium">{user?.firstName ? `${user.firstName} ${user.lastName}` : "Investigator"}</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">
              {user?.role?.replace("_", " ") || "Digital Forensics Lead"}
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-graphite border border-white/10 flex items-center justify-center group-hover:border-neon-blue transition-all overflow-hidden">
            <User
              className="text-gray-400 group-hover:text-neon-blue transition-colors"
              size={24}
            />
          </div>
          <button onClick={() => logout()} className="text-gray-400 hover:text-alert-red transition-colors ml-2">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
