import React from 'react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { Bluetooth, BluetoothOff, Battery, Clock, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Dashboard: React.FC = () => {
  const { isConnected, distance, battery, lastConnected, isObstacleDetected, toggleConnection, simulationMode, setSimulationMode } = useApp();

  return (
    <div className="space-y-6">
      {/* Connection Status Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "p-6 rounded-3xl border-2 transition-all duration-500",
          isConnected ? "bg-teal-50 border-teal-200 dark:bg-teal-950/20 dark:border-teal-800" : "bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800"
        )}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={cn(
              "p-3 rounded-2xl",
              isConnected ? "bg-teal-500 text-white" : "bg-red-500 text-white"
            )}>
              {isConnected ? <Bluetooth size={24} /> : <BluetoothOff size={24} />}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isConnected ? "Device Connected" : "Device Disconnected"}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">HC-05 Bluetooth Module</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Battery className={cn(battery < 15 ? "text-red-500 animate-pulse" : "text-teal-500")} size={20} />
            <span className="font-bold text-slate-700 dark:text-slate-200">{Math.round(battery)}%</span>
          </div>
        </div>

        <button
          onClick={toggleConnection}
          className={cn(
            "w-full py-4 rounded-2xl font-bold text-lg transition-all active:scale-95",
            isConnected 
              ? "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200" 
              : "bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-600/20"
          )}
        >
          {isConnected ? "Disconnect Device" : "Connect Device"}
        </button>

        {lastConnected && (
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Clock size={14} />
            <span>Last connected: {new Date(lastConnected).toLocaleTimeString()}</span>
          </div>
        )}
      </motion.div>

      {/* Real-time Distance Display */}
      <AnimatePresence>
        {isConnected && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={cn(
              "p-8 rounded-3xl text-center border-4 transition-colors duration-300",
              isObstacleDetected 
                ? "bg-red-600 border-red-400 text-white animate-pulse" 
                : "bg-white border-teal-100 dark:bg-slate-900 dark:border-teal-900"
            )}
          >
            <h3 className={cn(
              "text-sm font-bold uppercase tracking-widest mb-2",
              isObstacleDetected ? "text-red-100" : "text-teal-600 dark:text-teal-400"
            )}>
              Obstacle Distance
            </h3>
            <div className="text-7xl font-black tabular-nums">
              {Math.round(distance)}
              <span className="text-2xl ml-2 opacity-60">cm</span>
            </div>
            
            {isObstacleDetected && (
              <motion.div 
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mt-4 flex items-center justify-center gap-2 font-black text-xl"
              >
                <AlertTriangle size={24} />
                ⚠️ OBSTACLE DETECTED
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulation Controls (Demo Mode Only) */}
      <div className="p-6 rounded-3xl bg-orange-50 border-2 border-orange-200 dark:bg-orange-950/20 dark:border-orange-900">
        <div className="flex items-center gap-2 mb-4 text-orange-700 dark:text-orange-400">
          <span className="font-black text-xs uppercase tracking-tighter bg-orange-200 dark:bg-orange-800 px-2 py-1 rounded">Demo Mode</span>
          <h3 className="font-bold">Simulation Scenarios</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'normal', label: 'Normal Walk' },
            { id: 'obstacle', label: 'Obstacle' },
            { id: 'inactivity', label: 'Inactivity' },
            { id: 'fall', label: 'Fall Detection' },
            { id: 'disconnect', label: 'Disconnect' }
          ].map(mode => (
            <button
              key={mode.id}
              onClick={() => setSimulationMode(mode.id as any)}
              className={cn(
                "py-3 px-4 rounded-xl text-sm font-bold transition-all",
                simulationMode === mode.id 
                  ? "bg-orange-600 text-white" 
                  : "bg-white text-orange-700 border border-orange-200 hover:bg-orange-100 dark:bg-slate-900 dark:text-orange-400 dark:border-orange-800"
              )}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
