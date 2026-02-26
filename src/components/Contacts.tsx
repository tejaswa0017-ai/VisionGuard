import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { 
  UserPlus, 
  Phone, 
  Mail, 
  Trash2, 
  GripVertical,
  Star,
  ShieldCheck,
  ShieldAlert,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Contacts: React.FC = () => {
  const { contacts, addContact, removeContact } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newContact, setNewContact] = useState({
    name: '',
    phone: '',
    relationship: 'Family' as any,
    priority: 1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addContact({
      ...newContact,
      receiveManualAlerts: true,
      receiveAutoAlerts: true,
      receiveCancellations: true,
      priority: contacts.length + 1
    });
    setShowAddForm(false);
    setNewContact({ name: '', phone: '', relationship: 'Family', priority: 1 });
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Emergency Contacts</h2>
          <p className="text-slate-500 dark:text-slate-400">Who to notify in an emergency</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="p-4 bg-teal-600 text-white rounded-2xl shadow-lg shadow-teal-600/20 active:scale-95"
        >
          <UserPlus size={24} />
        </button>
      </div>

      {/* Add Contact Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="p-6 bg-white dark:bg-slate-900 rounded-3xl border-2 border-teal-200 dark:border-teal-900 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">New Contact</h3>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                <input 
                  required
                  value={newContact.name}
                  onChange={e => setNewContact({...newContact, name: e.target.value})}
                  className="w-full mt-1 p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-teal-500"
                  placeholder="e.g. John Doe"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Phone Number</label>
                <input 
                  required
                  type="tel"
                  value={newContact.phone}
                  onChange={e => setNewContact({...newContact, phone: e.target.value})}
                  className="w-full mt-1 p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-teal-500"
                  placeholder="555-0199"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Relationship</label>
                <select 
                  value={newContact.relationship}
                  onChange={e => setNewContact({...newContact, relationship: e.target.value as any})}
                  className="w-full mt-1 p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-teal-500"
                >
                  <option>Family</option>
                  <option>Friend</option>
                  <option>Caregiver</option>
                  <option>Medical</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 font-bold rounded-2xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-teal-600 text-white font-bold rounded-2xl shadow-lg shadow-teal-600/20"
                >
                  Save Contact
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contacts List */}
      <div className="space-y-4">
        {contacts.sort((a, b) => a.priority - b.priority).map((contact, index) => (
          <motion.div
            layout
            key={contact.id}
            className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm group"
          >
            <div className="flex items-center gap-4">
              <div className="size-14 rounded-full bg-teal-50 dark:bg-teal-900/20 flex items-center justify-center text-teal-600 font-black text-xl">
                {contact.name[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-black text-lg text-slate-900 dark:text-white">{contact.name}</h4>
                  {index === 0 && <Star size={14} className="fill-orange-400 text-orange-400" />}
                  <span className="text-[10px] font-black bg-teal-100 dark:bg-teal-900/40 text-teal-600 px-2 py-0.5 rounded-full">P{contact.priority}</span>
                </div>
                <p className="text-sm text-slate-500 font-medium">{contact.relationship}</p>
              </div>
              <div className="flex items-center gap-2">
                <a href={`tel:${contact.phone}`} className="p-3 bg-teal-50 dark:bg-teal-900/20 text-teal-600 rounded-xl active:scale-90 transition-transform">
                  <Phone size={20} />
                </a>
                <button 
                  onClick={() => removeContact(contact.id)}
                  className="p-3 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-xl active:scale-90 transition-transform"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-50 dark:border-slate-800 flex justify-between">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "flex items-center gap-1 text-[10px] font-black uppercase tracking-widest",
                  contact.receiveManualAlerts ? "text-teal-600" : "text-slate-300"
                )}>
                  <ShieldAlert size={12} />
                  Manual
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-[10px] font-black uppercase tracking-widest",
                  contact.receiveAutoAlerts ? "text-teal-600" : "text-slate-300"
                )}>
                  <ShieldCheck size={12} />
                  Auto
                </div>
              </div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                {contact.phone}
              </div>
            </div>
          </motion.div>
        ))}
        
        {contacts.length === 0 && (
          <div className="text-center py-12 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
            <Users size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500 font-bold">No emergency contacts added</p>
            <p className="text-xs text-slate-400 mt-1">Add at least one contact for SOS features</p>
          </div>
        )}
      </div>
    </div>
  );
};
