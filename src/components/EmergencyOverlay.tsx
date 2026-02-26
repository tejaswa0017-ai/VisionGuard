import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { AlertCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const EmergencyOverlay: React.FC = () => {
  const { 
    isConnected, 
    distance, 
    settings, 
    triggerSOS, 
    simulationMode,
    setSimulationMode
  } = useApp();

  const [countdown, setCountdown] = useState<number | null>(null);
  const [triggerType, setTriggerType] = useState<'auto_inactivity' | 'auto_fall' | null>(null);
  
  const lastDistance = useRef(distance);
  const lastMovementTime = useRef(Date.now());
  const fallDetected = useRef(false);

  // Inactivity & Fall Detection Logic
  useEffect(() => {
    if (!isConnected || !settings.autoSosEnabled) {
      setCountdown(null);
      return;
    }

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = Math.abs(distance - lastDistance.current);

      // Movement check
      if (diff > settings.movementSensitivityCm) {
        lastMovementTime.current = now;
        lastDistance.current = distance;
        if (countdown && triggerType === 'auto_inactivity') {
          setCountdown(null);
          setTriggerType(null);
        }
      }

      // Fall Detection Simulation
      if (simulationMode === 'fall' && !fallDetected.current) {
        fallDetected.current = true;
        setTriggerType('auto_fall');
        setCountdown(15);
      } else if (simulationMode !== 'fall') {
        fallDetected.current = false;
      }

      // Inactivity Check
      const inactiveMs = now - lastMovementTime.current;
      const timeoutMs = settings.inactivityTimeoutMinutes * 60 * 1000;
      
      if (inactiveMs > timeoutMs && !countdown && !triggerType) {
        setTriggerType('auto_inactivity');
        setCountdown(settings.warningDurationSeconds);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isConnected, distance, settings, countdown, triggerType, simulationMode]);

  // Countdown Timer
  useEffect(() => {
    if (countdown === null) return;

    if (countdown <= 0) {
      if (triggerType) triggerSOS(triggerType);
      setCountdown(null);
      setTriggerType(null);
      return;
    }

    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, triggerType, triggerSOS]);

  const handleCancel = () => {
    setCountdown(null);
    setTriggerType(null);
    lastMovementTime.current = Date.now();
    if (simulationMode === 'fall' || simulationMode === 'inactivity') {
      setSimulationMode('normal');
    }
  };

  return (
    <AnimatePresence>
      {countdown !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-red-600 flex flex-col items-center justify-center p-8 text-white text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="mb-8"
          >
            <AlertCircle size={120} />
          </motion.div>

          <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">
            {triggerType === 'auto_fall' ? 'Fall Detected!' : 'No Movement Detected'}
          </h2>
          
          <p className="text-xl font-bold mb-12 opacity-90">
            {triggerType === 'auto_fall' 
              ? 'Emergency alert sending in...' 
              : 'Are you okay? Emergency alert sending in...'}
          </p>

          <div className="text-9xl font-black mb-16 tabular-nums">
            {countdown}
          </div>

          <button
            onClick={handleCancel}
            className="w-full max-w-sm py-8 bg-white text-red-600 rounded-3xl font-black text-3xl shadow-2xl active:scale-95 transition-transform flex items-center justify-center gap-4"
          >
            <ShieldCheck size={40} />
            I'M OKAY
          </button>
          
          <p className="mt-8 font-bold opacity-60 uppercase tracking-widest text-sm">
            Tap to cancel emergency dispatch
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
