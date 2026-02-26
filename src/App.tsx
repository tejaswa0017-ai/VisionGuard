import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './AppContext';
import { Dashboard } from './components/Dashboard';
import { Monitoring } from './components/Monitoring';
import { SOS } from './components/SOS';
import { Settings } from './components/Settings';
import { Contacts } from './components/Contacts';
import { EmergencyOverlay } from './components/EmergencyOverlay';
import { cn } from './lib/utils';
import { Home, Activity, ShieldAlert, Users, Settings as SettingsIcon, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const VisionGuardApp = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'monitor' | 'sos' | 'contacts' | 'settings'>('home');
  const { isObstacleDetected, settings } = useApp();

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'monitor', label: 'Monitor', icon: Activity },
    { id: 'sos', label: 'SOS', icon: ShieldAlert },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300",
      settings.theme === 'high-contrast' ? "bg-black text-white" : "bg-[#FFF8DC] text-slate-900",
      settings.largeText ? "text-xl" : "text-base"
    )}>
      {/* Top Banner for Critical Alerts */}
      <EmergencyOverlay />
      <AnimatePresence>
        {isObstacleDetected && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-red-600 text-white py-3 px-6 flex items-center justify-center gap-3 font-black sticky top-0 z-50 shadow-lg"
          >
            <AlertCircle className="animate-pulse" />
            ⚠️ OBSTACLE DETECTED
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="max-w-md mx-auto px-6 pt-8 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'home' && <Dashboard />}
            {activeTab === 'monitor' && <Monitoring />}
            {activeTab === 'sos' && <SOS />}
            {activeTab === 'contacts' && <Contacts />}
            {activeTab === 'settings' && <Settings />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className={cn(
        "fixed bottom-0 left-0 right-0 border-t backdrop-blur-lg z-40",
        settings.theme === 'high-contrast' 
          ? "bg-black border-white/20" 
          : "bg-white/80 border-slate-200"
      )}>
        <div className="max-w-md mx-auto flex justify-around items-center py-4 px-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex flex-col items-center gap-1 transition-all relative",
                  isActive 
                    ? "text-teal-600 scale-110" 
                    : "text-slate-400 hover:text-slate-600"
                )}
              >
                {isActive && (
                  <motion.div 
                    layoutId="nav-pill"
                    className="absolute -top-2 w-8 h-1 bg-teal-600 rounded-full"
                  />
                )}
                <Icon size={isActive ? 28 : 24} />
                <span className={cn(
                  "text-[10px] font-black uppercase tracking-widest",
                  isActive ? "opacity-100" : "opacity-60"
                )}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <VisionGuardApp />
    </AppProvider>
  );
}
