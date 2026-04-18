import React, { useState, useEffect } from 'react';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { db, auth } from '../services/firebase';
import { motion } from 'framer-motion';
import { MapPin, Clock, ShieldAlert, CheckCircle2 } from 'lucide-react';

const AlertHistory = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!auth.currentUser) return;
      
      try {
        const q = query(
          collection(db, "alerts"),
          where("userId", "==", auth.currentUser.uid),
          orderBy("timestamp", "desc")
        );
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setAlerts(data);
      } catch (err) {
        console.error("Fetch History Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return <div className="flex justify-center p-20"><div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      {alerts.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          <p>No safety alerts recorded yet.</p>
        </div>
      ) : (
        alerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-morphism p-6 rounded-3xl border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-3 rounded-2xl ${alert.status === 'active' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                  {alert.status === 'active' ? <ShieldAlert size={20} /> : <CheckCircle2 size={20} />}
                </div>
                <div>
                  <h4 className="font-bold">Emergency Triggered</h4>
                  <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
                    <span className="flex items-center space-x-1">
                      <Clock size={12} />
                      <span>{alert.timestamp?.toDate().toLocaleString() || 'Just now'}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${alert.status === 'active' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                {alert.status}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="flex items-center space-x-2 text-slate-400 text-sm">
                <MapPin size={16} />
                <span className="truncate">{alert.location ? `${alert.location.lat.toFixed(4)}, ${alert.location.lng.toFixed(4)}` : 'Unknown Location'}</span>
              </div>
              <button className="text-blue-400 text-sm font-medium text-right hover:underline">
                View Evidence
              </button>
            </div>
          </motion.div>
        ))
      )}
    </div>
  );
};

export default AlertHistory;
