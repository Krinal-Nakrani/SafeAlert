import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGeolocation } from '../hooks/useGeolocation';
import SOSButton from '../components/SOSButton';
import LiveMap from '../components/LiveMap';
import AIAnalysisCard from '../components/AIAnalysisCard';
import { analyzeSituation } from '../services/groqService';
import { auth, db, storage } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes } from 'firebase/storage';
import { User, ShieldAlert, History, Users, Settings as SettingsIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { location } = useGeolocation();
  const [isAlertActive, setIsAlertActive] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSOS = async () => {
    setIsAlertActive(true);
    setLoading(true);
    
    // 1. Capture Data
    const alertData = {
      userId: auth.currentUser?.uid,
      userName: auth.currentUser?.displayName,
      timestamp: serverTimestamp(),
      location: location ? {
        lat: location.latitude,
        lng: location.longitude
      } : null,
      status: 'active'
    };

    try {
      // 2. Save to Firestore
      const docRef = await addDoc(collection(db, "alerts"), alertData);

      // 3. AI Analysis
      const aiResponse = await analyzeSituation({
        location: alertData.location,
        time: new Date().toLocaleTimeString(),
        battery: (await navigator.getBattery?.())?.level || 0.8
      });
      setAnalysis(aiResponse);

      // 4. Start 30s Audio Recording (Simplified)
      startRecording(docRef.id);

    } catch (err) {
      console.error("SOS Trigger Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const startRecording = async (alertId) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks = [];

      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const storageRef = ref(storage, `evidence/${alertId}.webm`);
        await uploadBytes(storageRef, blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setTimeout(() => mediaRecorder.stop(), 30000); // 30s limit
    } catch (err) {
      console.error("Recording error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      {/* Header */}
      <header className="flex items-center justify-between mb-10">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
            {auth.currentUser?.photoURL ? (
              <img src={auth.currentUser.photoURL} alt="User" />
            ) : (
              <User size={24} className="text-slate-400" />
            )}
          </div>
          <div>
            <h2 className="text-sm text-slate-400">Welcome back,</h2>
            <p className="font-bold text-lg">{auth.currentUser?.displayName || 'User'}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Link to="/settings" className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">
            <SettingsIcon size={20} />
          </Link>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: SOS & Map */}
        <div className="lg:col-span-8 space-y-8">
          <section className="glass-morphism rounded-[2.5rem] p-8 flex flex-col items-center">
            <SOSButton onTrigger={handleSOS} />
            {isAlertActive && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 w-full"
              >
                <div className="bg-red-500/20 border border-red-500/50 p-4 rounded-2xl flex items-center justify-center space-x-3 text-red-400">
                  <ShieldAlert className="animate-pulse" />
                  <span className="font-bold uppercase tracking-wider">Alert Active - Help is on the way</span>
                </div>
              </motion.div>
            )}
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Live Tracking</h3>
              <button className="text-sm text-blue-400 font-medium">Share Link</button>
            </div>
            <LiveMap location={location} />
          </section>
        </div>

        {/* Right Column: AI & Quick Access */}
        <div className="lg:col-span-4 space-y-8">
          <section>
            <h3 className="text-xl font-bold mb-4">Situational Intelligence</h3>
            <AIAnalysisCard analysis={analysis} loading={loading} />
          </section>

          <section className="grid grid-cols-2 gap-4">
            <Link to="/contacts" className="glass-morphism p-6 rounded-3xl flex flex-col items-center justify-center space-y-3 hover:bg-white/5 transition-all">
              <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
                <Users size={24} />
              </div>
              <span className="font-medium">Contacts</span>
            </Link>
            <Link to="/history" className="glass-morphism p-6 rounded-3xl flex flex-col items-center justify-center space-y-3 hover:bg-white/5 transition-all">
              <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400">
                <History size={24} />
              </div>
              <span className="font-medium">History</span>
            </Link>
          </section>

          <div className="glass-morphism p-6 rounded-3xl border-dashed border-slate-700">
             <p className="text-slate-400 text-sm text-center italic">
               "Triple-tap anywhere on your screen to trigger a discreet alert."
             </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
