import React from 'react';
import { languages } from '../services/translationService';
import { Globe } from 'lucide-react';

const LanguageSwitcher = ({ currentLang, onLangChange }) => {
  return (
    <div className="flex items-center space-x-3 bg-slate-900 p-2 rounded-2xl border border-slate-800">
      <Globe size={18} className="text-slate-500 ml-2" />
      <select 
        value={currentLang}
        onChange={(e) => onLangChange(e.target.value)}
        className="bg-transparent text-sm font-medium outline-none pr-4"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code} className="bg-slate-900">
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSwitcher;
