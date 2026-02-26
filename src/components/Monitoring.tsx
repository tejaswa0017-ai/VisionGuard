import React from 'react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { 
  Activity, 
  MapPin, 
  Battery, 
  Zap, 
  Shield, 
  AlertTriangle,
  History
} from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

export const Monitoring: React.FC = () => {
  const { distance, battery, isConnected, isObstacleDetected, events } = useApp();

  // Mock data for the activity graph
  const chartData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    movement: Math.floor(Math.random() * 100),
    obstacles: Math.floor(Math.random() * 5)
  }));

  const getStatusColor = () => {
    if (!isConnected) return "text-slate-400";
    if (isObstacleDetected) return "text-red-500";
    if (distance < 50) return "text-orange-500";
    return "text-green-500";
  };

  const getStatusText = () => {
    if (!isConnected) return "Disconnected";
    if (isObstacleDetected) return "DANGER";
    if (distance < 50) return "CAUTION";
    return "SAFE";
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-2 gap-4">
        {/* Live Distance Card */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
            <Zap size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Distance</span>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">
            {Math.round(distance)}<span className="text-sm ml-1 opacity-50">cm</span>
          </div>
        </div>

        {/* Status Card */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
            <Shield size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Status</span>
          </div>
          <div className={cn("text-xl font-black uppercase tracking-tighter", getStatusColor())}>
            {getStatusText()}
          </div>
        </div>

        {/* Battery Card */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
            <Battery size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Battery</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {Math.round(battery)}%
          </div>
        </div>

        {/* GPS Card */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
            <MapPin size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">GPS</span>
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
            40.7580° N<br />73.9855° W
          </div>
        </div>
      </div>

      {/* Proximity Indicator */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
        <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">Proximity Visualizer</h3>
        <div className="relative h-12 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex items-center px-2">
          <motion.div 
            animate={{ 
              width: `${Math.min(100, (distance / 200) * 100)}%`,
              backgroundColor: isObstacleDetected ? '#ef4444' : (distance < 50 ? '#f97316' : '#10b981')
            }}
            className="h-8 rounded-full shadow-lg"
          />
          <div className="absolute inset-0 flex justify-between items-center px-6 pointer-events-none">
            <span className="text-[10px] font-black text-slate-400">0cm</span>
            <span className="text-[10px] font-black text-slate-400">100cm</span>
            <span className="text-[10px] font-black text-slate-400">200cm</span>
          </div>
        </div>
      </div>

      {/* Activity Graph */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">24h Activity Pattern</h3>
          <History size={16} className="text-slate-400" />
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="time" hide />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                itemStyle={{ color: '#2dd4bf' }}
              />
              <Line 
                type="monotone" 
                dataKey="movement" 
                stroke="#2dd4bf" 
                strokeWidth={3} 
                dot={false}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity Log */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Recent Events</h3>
        <div className="space-y-3">
          {events.slice(0, 5).map(event => (
            <div key={event.id} className="flex items-start gap-4 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className={cn(
                "p-2 rounded-xl",
                event.severity === 'critical' ? "bg-red-100 text-red-600" : "bg-teal-100 text-teal-600"
              )}>
                {event.type === 'sos' ? <AlertTriangle size={20} /> : <Activity size={20} />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 dark:text-white">{event.details}</h4>
                  <span className="text-[10px] font-bold text-slate-400">{new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Status: {event.severity.toUpperCase()}</p>
              </div>
            </div>
          ))}
          {events.length === 0 && (
            <div className="text-center py-8 text-slate-400 italic text-sm">
              No recent events logged
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
