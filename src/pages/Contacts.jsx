import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, UserPlus, Phone, Mail, Trash2 } from 'lucide-react';

const Contacts = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: "Mom", phone: "+91 98765 43210", email: "mom@family.com" },
    { id: 2, name: "Brother", phone: "+91 98765 43211", email: "bro@family.com" }
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10">
      <header className="flex items-center justify-between mb-10">
        <div className="flex items-center space-x-4">
          <Link to="/" className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl font-bold">Emergency Contacts</h1>
        </div>
        <button className="p-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <UserPlus size={20} />
          <span className="hidden md:inline font-medium">Add Contact</span>
        </button>
      </header>
      
      <main className="max-w-3xl mx-auto space-y-4">
        {contacts.map((contact) => (
          <div key={contact.id} className="glass-morphism p-6 rounded-3xl flex items-center justify-between border border-slate-800">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 font-bold text-xl">
                {contact.name[0]}
              </div>
              <div>
                <h3 className="font-bold text-lg">{contact.name}</h3>
                <div className="flex items-center space-x-4 mt-1 text-slate-400 text-sm">
                  <span className="flex items-center space-x-1">
                    <Phone size={14} />
                    <span>{contact.phone}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Mail size={14} />
                    <span>{contact.email}</span>
                  </span>
                </div>
              </div>
            </div>
            <button className="p-3 text-slate-500 hover:text-red-400 transition-colors">
              <Trash2 size={20} />
            </button>
          </div>
        ))}

        <div className="bg-blue-500/5 border border-dashed border-blue-500/20 p-8 rounded-3xl text-center">
          <p className="text-slate-400 text-sm italic">
            Contacts will receive instant SMS, Email, and Push notifications when you trigger an SOS.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Contacts;
