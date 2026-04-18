import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Moon, Bell, Shield, Languages, Info, LogOut } from 'lucide-react';
import LanguageSwitcher from '../components/LanguageSwitcher';

const Settings = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10">
      <header className="flex items-center space-x-4 mb-10">
        <Link to="/" className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold">Settings</h1>
      </header>
      
      <main className="max-w-xl mx-auto space-y-8">
        <section className="space-y-4">
          <h2 className="text-slate-500 font-bold uppercase text-xs tracking-widest ml-4">Preferences</h2>
          <div className="glass-morphism rounded-3xl overflow-hidden border border-slate-800">
            <div className="flex items-center justify-between p-6 border-b border-slate-800">
              <div className="flex items-center space-x-4">
                <Languages className="text-blue-400" />
                <span className="font-medium">Language</span>
              </div>
              <LanguageSwitcher />
            </div>
            <div className="flex items-center justify-between p-6 border-b border-slate-800">
              <div className="flex items-center space-x-4">
                <Moon className="text-purple-400" />
                <span className="font-medium">Dark Mode</span>
              </div>
              <div className="w-12 h-6 bg-blue-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-md" />
              </div>
            </div>
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center space-x-4">
                <Bell className="text-orange-400" />
                <span className="font-medium">Notifications</span>
              </div>
              <div className="w-12 h-6 bg-blue-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-md" />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-slate-500 font-bold uppercase text-xs tracking-widest ml-4">Safety & Privacy</h2>
          <div className="glass-morphism rounded-3xl overflow-hidden border border-slate-800">
            <div className="flex items-center justify-between p-6 border-b border-slate-800">
              <div className="flex items-center space-x-4">
                <Shield className="text-red-400" />
                <span className="font-medium">Emergency Protocols</span>
              </div>
              <button className="text-slate-400">Manage</button>
            </div>
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center space-x-4">
                <Info className="text-slate-400" />
                <span className="font-medium">About SafeAlert</span>
              </div>
              <button className="text-slate-400">v1.0.0</button>
            </div>
          </div>
        </section>

        <button className="w-full py-4 glass-morphism text-red-400 font-bold rounded-2xl flex items-center justify-center space-x-3 hover:bg-red-500/10 transition-colors border border-red-500/20">
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </main>
    </div>
  );
};

export default Settings;
