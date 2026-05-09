/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Upload, 
  Activity, 
  CirclePlay,
  ArrowRight
} from 'lucide-react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import EvidenceUpload from './components/EvidenceUpload';
import CaseCard from './components/CaseCard';
import AIInsights from './components/AIInsights';
import Timeline from './components/Timeline';
import CorrelationGraph from './components/CorrelationGraph';
import AICopilot from './components/AICopilot';
import { Case } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isNewCaseModalOpen, setIsNewCaseModalOpen] = useState(false);

  const activeCases: Case[] = [
    {
      id: 'CAS-2024-88A',
      title: 'Grand Heist: Central Bank Vault',
      status: 'Active',
      riskLevel: 'Critical',
      lastUpdated: '12 mins ago',
      department: 'Financial Crimes Unit',
      assignedTo: 'Det. Mitchell'
    },
    {
      id: 'CAS-2024-91B',
      title: 'Identity Spoofing: Sector 7',
      status: 'Active',
      riskLevel: 'High',
      lastUpdated: '2 hours ago',
      department: 'Cyber Forensics',
      assignedTo: 'Det. Mitchell'
    },
    {
      id: 'CAS-2024-45F',
      title: 'Missing Person: Sarah Jenkins',
      status: 'Paused',
      riskLevel: 'Medium',
      lastUpdated: '2 days ago',
      department: 'Cold Case Division',
      assignedTo: 'Unassigned'
    }
  ];

  return (
    <div className="flex min-h-screen bg-navy text-white selection:bg-neon-blue selection:text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <div className="flex-1 p-8 space-y-8 overflow-y-auto">
          {/* Section 1: Welcome Panel */}
          <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back, Sarah</h1>
              <p className="text-gray-400">You have <span className="text-neon-blue font-semibold">2 active cases</span> requiring immediate attention today.</p>
            </div>
            <div className="flex gap-3">
              <button className="btn-secondary" onClick={() => setActiveTab('timeline')}>
                <CirclePlay size={18} className="text-neon-blue" />
                Resume Investigation
              </button>
              <button className="btn-primary" onClick={() => setIsNewCaseModalOpen(true)}>
                <Plus size={18} />
                New Case
              </button>
            </div>
          </section>

          {/* New Case Modal Mock */}
          {isNewCaseModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/80 backdrop-blur-sm p-4">
              <div className="glass-card w-full max-w-md border-neon-blue/30 shadow-[0_0_50px_rgba(14,165,233,0.1)]">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Initiate New Case</h3>
                  <button onClick={() => setIsNewCaseModalOpen(false)} className="text-gray-500 hover:text-white">
                    <Plus className="rotate-45" size={24} />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 px-1">Case Title</label>
                    <input type="text" placeholder="e.g., Operation Nightshade" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-neon-blue outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 px-1">Department</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-neon-blue outline-none transition-colors appearance-none">
                      <option>Cyber Forensics</option>
                      <option>Financial Crimes Unit</option>
                      <option>Homicide Division</option>
                      <option>Lab Analysis</option>
                    </select>
                  </div>
                  <div className="pt-4 flex gap-3">
                    <button onClick={() => setIsNewCaseModalOpen(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
                    <button onClick={() => setIsNewCaseModalOpen(false)} className="btn-primary flex-1 justify-center">Create Case File</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'home' ? (
            <>
              {/* Quick Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Unprocessed Evidence', value: '1,204', sub: '+12 since login', icon: Upload, color: 'text-neon-blue' },
                  { label: 'AI Accuracy Rating', value: '98.4%', sub: 'Based on 500+ cases', icon: Activity, color: 'text-green-400' },
                  { label: 'Active Collaborators', value: '14', sub: 'Across 3 departments', icon: Plus, color: 'text-purple-400' },
                  { label: 'Pending Reports', value: '08', sub: 'Due in next 24 hours', icon: ArrowRight, color: 'text-alert-orange' },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="glass-card flex items-center gap-4">
                      <div className={`p-3 rounded-lg bg-white/5 ${stat.color}`}>
                        <Icon size={24} />
                      </div>
                      <div>
                        <h5 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">{stat.label}</h5>
                        <div className="flex items-baseline gap-2">
                           <span className="text-2xl font-bold">{stat.value}</span>
                           <span className="text-[10px] text-gray-500">{stat.sub}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  {/* Section 2: Quick Upload Center */}
                  <section id="upload-section">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-bold flex items-center gap-2">
                        <Upload className="text-neon-blue w-5 h-5" />
                        Evidence Intake Portal
                      </h2>
                      <span className="text-xs text-gray-500 font-mono">SECURE CHANNEL ACTIVE</span>
                    </div>
                    <EvidenceUpload />
                  </section>

                  {/* Section 3: Active Investigations */}
                  <section id="cases-section">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-bold">Priority Investigations</h2>
                      <button className="text-xs text-neon-blue hover:underline font-bold uppercase tracking-widest">View All Cases</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeCases.map((caseItem) => (
                        <CaseCard key={caseItem.id} caseData={caseItem} />
                      ))}
                      <div 
                        onClick={() => setIsNewCaseModalOpen(true)}
                        className="glass-card border-dashed flex flex-col items-center justify-center py-10 opacity-50 hover:opacity-100 transition-opacity cursor-pointer group"
                      >
                        <Plus className="w-8 h-8 text-gray-400 mb-2 group-hover:text-neon-blue transition-colors" />
                        <p className="text-sm font-medium text-gray-400 group-hover:text-white">Initiate New Investigation</p>
                      </div>
                    </div>
                  </section>

                  {/* Bottom Section: Evidence Correlation */}
                  <section id="correlation-section">
                    <CorrelationGraph />
                  </section>
                </div>

                <div className="space-y-8">
                  {/* Section 4: AI Insights Panel */}
                  <section id="insights-section" className="h-fit">
                    <AIInsights />
                  </section>

                  {/* Section 5: Timeline Preview */}
                  <section id="timeline-section">
                    <Timeline />
                  </section>

                  {/* Lab Updates Mock */}
                  <div className="glass-card bg-alert-orange/5 border-alert-orange/20">
                    <div className="flex items-center gap-2 mb-4">
                       <Activity className="text-alert-orange w-5 h-5" />
                       <h3 className="font-bold text-lg text-alert-orange">Lab Sync</h3>
                    </div>
                    <p className="text-sm text-gray-300 italic mb-4">
                      "Toxicology results for CAS-2024-88A are being streamed. Expected completion: 45 minutes."
                    </p>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                       <div className="bg-alert-orange h-full w-2/3" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === 'copilot' ? (
            <AICopilot />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-20">
              <div className="bg-white/5 p-8 rounded-full">
                <Plus className="w-16 h-16 text-gray-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold capitalize">{activeTab.replace('-', ' ')}</h2>
                <p className="text-gray-500 max-w-sm mx-auto">This module is currently initializing. Please return to the Home dashboard for active investigation controls.</p>
              </div>
              <button 
                onClick={() => setActiveTab('home')}
                className="btn-primary"
              >
                Return to Dashboard
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
