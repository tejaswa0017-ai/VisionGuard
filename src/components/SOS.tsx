import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { AlertCircle, MapPin, CheckCircle2, XCircle, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SOS: React.FC = () => {
  const { triggerSOS, cancelSOS, alerts, contacts, currentLocation } = useApp();
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const activeAlert = alerts.find(a => a.status === 'sent');

  useEffect(() => {
    let interval: any;
    if (isHolding) {
      interval = setInterval(() => {
        setHoldProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            triggerSOS('manual');
            setShowConfirmation(true);
            return 100;
          }
          return prev + 5;
        });
      }, 100);
    } else {
      setHoldProgress(0);
    }
    return () => clearInterval(interval);
  }, [isHolding, triggerSOS]);

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Emergency Hub</h2>
        <p className="text-slate-500 dark:text-slate-400">Help is just a long-press away</p>
      </div>

      {/* SOS Button Section */}
      <div className="flex flex-col items-center justify-center py-12">
        <div className="relative">
          {/* Ripple Effects */}
          <AnimatePresence>
            {isHolding && (
              <motion.div 
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="absolute inset-0 bg-red-500 rounded-full"
              />
            )}
          </AnimatePresence>
          
          <button
            onMouseDown={() => setIsHolding(true)}
            onMouseUp={() => setIsHolding(false)}
            onMouseLeave={() => setIsHolding(false)}
            onTouchStart={() => setIsHolding(true)}
            onTouchEnd={() => setIsHolding(false)}
            className={cn(
              "relative z-10 size-56 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-2xl active:scale-95",
              isHolding ? "bg-red-700 scale-105" : "bg-red-600 hover:bg-red-500",
              "shadow-red-600/40"
            )}
          >
            <div className="absolute inset-0 rounded-full border-8 border-white/20" />
            <motion.div 
              className="absolute inset-0 rounded-full border-8 border-white origin-center"
              style={{ clipPath: `inset(0 0 0 ${100 - holdProgress}%)` }}
            />
            
            <AlertCircle size={64} className="text-white mb-2" />
            <span className="text-4xl font-black text-white tracking-tighter">SOS</span>
          </button>
        </div>
        <p className="mt-8 text-lg font-bold text-slate-600 dark:text-slate-300">
          {isHolding ? "HOLDING..." : "PRESS AND HOLD FOR 3s"}
        </p>
      </div>

      {/* Active Alert Status */}
      <AnimatePresence>
        {activeAlert && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="p-6 rounded-3xl bg-red-600 text-white shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold">SOS SENT ✓</h3>
              </div>
              <span className="text-sm font-medium opacity-80">
                {new Date(activeAlert.timestamp).toLocaleTimeString()}
              </span>
            </div>
            
            <p className="text-red-50 mb-6 font-medium">
              Emergency contacts have been notified with your live location.
            </p>

            <div className="space-y-3 mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest opacity-70">Notified Contacts</h4>
              <div className="flex flex-wrap gap-2">
                {contacts.map(c => (
                  <div key={c.id} className="px-3 py-1 bg-white/10 rounded-full text-sm font-bold">
                    {c.name}
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => cancelSOS(activeAlert.id, "User cancelled manually")}
              className="w-full py-4 bg-white text-red-600 rounded-2xl font-black text-lg hover:bg-red-50 transition-colors"
            >
              FALSE ALARM?
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map Preview */}
      <div className="rounded-3xl overflow-hidden border-4 border-slate-100 dark:border-slate-800 bg-slate-200 dark:bg-slate-900 aspect-video relative">
        <img 
          src={`https://picsum.photos/seed/map/800/450`} 
          alt="Map" 
          className="w-full h-full object-cover opacity-60 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <MapPin size={48} className="text-red-600 drop-shadow-lg animate-bounce" />
            <div className="mt-2 px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-bold uppercase tracking-widest">
              Your Current Location
            </div>
          </div>
        </div>
      </div>

      {/* Quick Contacts */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Priority Contacts</h3>
        <div className="grid gap-3">
          {contacts.map(contact => (
            <div key={contact.id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 font-black">
                  {contact.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{contact.name}</h4>
                  <p className="text-sm text-slate-500">{contact.relationship}</p>
                </div>
              </div>
              <a href={`tel:${contact.phone}`} className="p-3 bg-teal-50 dark:bg-teal-900/20 text-teal-600 rounded-xl">
                <Phone size={20} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
