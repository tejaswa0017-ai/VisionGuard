import React from 'react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Eye, 
  Volume2, 
  Vibrate, 
  Moon, 
  Sun,
  ChevronRight,
  UserPlus,
  AlertCircle,
  MapPin
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { settings, updateSettings, contacts, removeContact } = useApp();

  const SettingRow = ({ icon: Icon, label, children, description }: any) => (
    <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
      <div className="flex items-center gap-4">
        <div className="p-2 bg-teal-50 dark:bg-teal-900/20 text-teal-600 rounded-xl">
          <Icon size={20} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white">{label}</h4>
          {description && <p className="text-xs text-slate-500">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  );

  return (
    <div className="space-y-8 pb-24">
      <div className="text-center">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Settings</h2>
        <p className="text-slate-500 dark:text-slate-400">Configure your VisionGuard experience</p>
      </div>

      {/* Emergency Contacts Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Emergency Contacts</h3>
          <button className="flex items-center gap-1 text-teal-600 font-bold text-sm">
            <UserPlus size={16} />
            Add New
          </button>
        </div>
        <div className="space-y-3">
          {contacts.map(contact => (
            <div key={contact.id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600">
                  {contact.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{contact.name}</h4>
                  <p className="text-xs text-slate-500">{contact.relationship} • P{contact.priority}</p>
                </div>
              </div>
              <button 
                onClick={() => removeContact(contact.id)}
                className="text-red-500 text-xs font-bold"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Detection Settings */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Detection & Alerts</h3>
        <div className="space-y-3">
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <label className="font-bold text-slate-900 dark:text-white">Obstacle Threshold</label>
              <span className="text-teal-600 font-black">{settings.detectionThresholdCm}cm</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="100" 
              value={settings.detectionThresholdCm}
              onChange={(e) => updateSettings({ detectionThresholdCm: parseInt(e.target.value) })}
              className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
            <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>Sensitive</span>
              <span>Standard</span>
              <span>Distant</span>
            </div>
          </div>

          <SettingRow icon={Bell} label="Sound Alerts">
            <input 
              type="checkbox" 
              checked={settings.soundEnabled}
              onChange={(e) => updateSettings({ soundEnabled: e.target.checked })}
              className="size-6 rounded-lg text-teal-600 focus:ring-teal-500 border-slate-200 dark:border-slate-700 bg-transparent"
            />
          </SettingRow>

          <SettingRow icon={Vibrate} label="Vibration Feedback">
            <input 
              type="checkbox" 
              checked={settings.vibrationEnabled}
              onChange={(e) => updateSettings({ vibrationEnabled: e.target.checked })}
              className="size-6 rounded-lg text-teal-600 focus:ring-teal-500 border-slate-200 dark:border-slate-700 bg-transparent"
            />
          </SettingRow>

          <SettingRow icon={Volume2} label="Voice Announcements" description="Read alerts aloud">
            <input 
              type="checkbox" 
              checked={settings.voiceFeedback}
              onChange={(e) => updateSettings({ voiceFeedback: e.target.checked })}
              className="size-6 rounded-lg text-teal-600 focus:ring-teal-500 border-slate-200 dark:border-slate-700 bg-transparent"
            />
          </SettingRow>
        </div>
      </section>

      {/* Automatic SOS Settings */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Automatic SOS</h3>
        <div className="space-y-3">
          <SettingRow icon={Shield} label="Master Toggle" description="Enable all auto-SOS features">
            <input 
              type="checkbox" 
              checked={settings.autoSosEnabled}
              onChange={(e) => updateSettings({ autoSosEnabled: e.target.checked })}
              className="size-6 rounded-lg text-teal-600 focus:ring-teal-500 border-slate-200 dark:border-slate-700 bg-transparent"
            />
          </SettingRow>

          <SettingRow icon={AlertCircle} label="Fall Detection">
            <input 
              type="checkbox" 
              checked={settings.fallDetectionEnabled}
              onChange={(e) => updateSettings({ fallDetectionEnabled: e.target.checked })}
              className="size-6 rounded-lg text-teal-600 focus:ring-teal-500 border-slate-200 dark:border-slate-700 bg-transparent"
            />
          </SettingRow>
        </div>
      </section>

      {/* Safe Zones Section */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Safe Zones</h3>
        <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-500 mb-4">Automatic SOS is disabled in these locations.</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-teal-600" />
                <span className="font-bold text-sm text-slate-900 dark:text-white">Home</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400">200m Radius</span>
            </div>
            <button className="w-full py-3 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:border-teal-300 hover:text-teal-600 transition-colors">
              + Add Safe Zone
            </button>
          </div>
        </div>
      </section>

      {/* Accessibility Section */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Accessibility</h3>
        <div className="space-y-3">
          <SettingRow icon={Eye} label="High Contrast Mode">
            <button 
              onClick={() => updateSettings({ theme: settings.theme === 'standard' ? 'high-contrast' : 'standard' })}
              className={cn(
                "p-2 rounded-xl border transition-colors",
                settings.theme === 'high-contrast' ? "bg-teal-600 border-teal-500 text-white" : "bg-slate-100 border-slate-200 text-slate-600"
              )}
            >
              {settings.theme === 'high-contrast' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </SettingRow>

          <SettingRow icon={SettingsIcon} label="Large Text Mode">
            <input 
              type="checkbox" 
              checked={settings.largeText}
              onChange={(e) => updateSettings({ largeText: e.target.checked })}
              className="size-6 rounded-lg text-teal-600 focus:ring-teal-500 border-slate-200 dark:border-slate-700 bg-transparent"
            />
          </SettingRow>
        </div>
      </section>
    </div>
  );
};
