import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './services/firebase';

// Pages
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Contacts from './pages/Contacts';
import Settings from './pages/Settings';

// Components
import FakeCall from './components/FakeCall';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFakeCall, setShowFakeCall] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    // Triple-tap trigger
    let lastTap = 0;
    let tapCount = 0;
    const handleTripleTap = () => {
      const now = Date.now();
      if (now - lastTap < 400) {
        tapCount++;
      } else {
        tapCount = 1;
      }
      lastTap = now;

      if (tapCount === 3) {
        // Trigger SOS logic here or via custom event
        window.dispatchEvent(new CustomEvent('sos-triggered'));
        tapCount = 0;
      }
    };

    window.addEventListener('click', handleTripleTap);
    return () => {
      unsubscribe();
      window.removeEventListener('click', handleTripleTap);
    };
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-emergency border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/history" element={user ? <History /> : <Navigate to="/login" />} />
        <Route path="/contacts" element={user ? <Contacts /> : <Navigate to="/login" />} />
        <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" />} />
        <Route path="/login" element={
          <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8">
            <div className="w-24 h-24 bg-emergency rounded-3xl flex items-center justify-center shadow-2xl sos-glow">
              <span className="text-4xl font-black">SA</span>
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight mb-2">SafeAlert</h1>
              <p className="text-slate-400">Real-Time Emergency Tracking & AI Support</p>
            </div>
            <button 
              onClick={() => {
                // Mock login for demo if firebase isn't configured
                setUser({ displayName: 'Demo User', uid: 'demo-123' });
              }}
              className="w-full max-w-xs py-4 bg-white text-slate-950 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-slate-200 transition-colors"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/pwa/google.svg" className="w-5 h-5" alt="Google" />
              <span>Continue with Google</span>
            </button>
          </div>
        } />
      </Routes>

      <FakeCall 
        isOpen={showFakeCall} 
        onClose={() => setShowFakeCall(false)} 
        callerName="Mom"
      />
      
      {/* Global SOS Trigger for triple-tap */}
      <SOSHandler />
    </div>
  );
}

// Separate component to handle the global SOS event
const SOSHandler = () => {
  useEffect(() => {
    const handleSOS = () => {
      console.log("Global SOS Triggered via Triple Tap!");
      // This would normally call the same logic as the SOS button
    };
    window.addEventListener('sos-triggered', handleSOS);
    return () => window.removeEventListener('sos-triggered', handleSOS);
  }, []);
  return null;
};

export default App;
