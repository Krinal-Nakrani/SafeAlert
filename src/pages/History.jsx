import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AlertHistory from '../components/AlertHistory';

const History = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10">
      <header className="flex items-center space-x-4 mb-10">
        <Link to="/" className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold">Safety History</h1>
      </header>
      
      <main className="max-w-3xl mx-auto">
        <AlertHistory />
      </main>
    </div>
  );
};

export default History;
