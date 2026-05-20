import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Dashboard } from './pages/Dashboard';
import { AppLayout } from './components/layout/AppLayout';
import { Cases } from './pages/Cases';
import { EvidenceVault } from './pages/EvidenceVault';
import { AutopsyAnalysis } from './pages/AutopsyAnalysis';
import { TimelineIntelligence } from './pages/TimelineIntelligence';
import { ContradictionCenter } from './pages/ContradictionCenter';
import { AuditLogs } from './pages/AuditLogs';
import { useAuth } from './context/AuthContext';
import { wsService } from './services/websocket.service';

// Placeholder Components for routes we are building
const Reconstruction = () => <div className="p-8 text-cyan-400 font-mono text-xl">Reconstruction Feed...</div>;
const Copilot = () => <div className="p-8 text-cyan-400 font-mono text-xl">AI Copilot Terminal...</div>;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function AppContent() {
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      wsService.connect();
    } else {
      wsService.disconnect();
    }
    return () => {
      wsService.disconnect();
    };
  }, [user]);

  return (
    <Routes>
      <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
      <Route path="/cases" element={<AppLayout><Cases /></AppLayout>} />
      <Route path="/upload" element={<AppLayout><EvidenceVault /></AppLayout>} />
      <Route path="/analysis" element={<AppLayout><AutopsyAnalysis /></AppLayout>} />
      <Route path="/timeline" element={<AppLayout><TimelineIntelligence /></AppLayout>} />
      <Route path="/anomalies" element={<AppLayout><ContradictionCenter /></AppLayout>} />
      <Route path="/logs" element={<AppLayout><AuditLogs /></AppLayout>} />
      <Route path="/reconstruction" element={<AppLayout><Reconstruction /></AppLayout>} />
      <Route path="/copilot" element={<AppLayout><Copilot /></AppLayout>} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
