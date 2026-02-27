
import React, { useState } from 'react';
import { getLegalInsight } from '../services/gemini';

export const LegalAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    setResponse('');
    const insight = await getLegalInsight(query);
    setResponse(insight);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {isOpen ? (
        <div className="bg-white dark:bg-slate-800 w-80 md:w-96 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-primary p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <i className="material-icons">smart_toy</i>
              <span className="font-bold">Hukuk Asistanı</span>
            </div>
            <button onClick={() => setIsOpen(false)}><i className="material-icons">close</i></button>
          </div>
          <div className="p-4 max-h-[400px] overflow-y-auto">
            {response ? (
              <div className="mb-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border border-primary/20">
                {response}
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400 italic mb-4">
                Merhaba! Size genel hukuki konularda bilgi verebilirim. Unutmayın, bu tavsiye yerine geçmez.
              </p>
            )}
            
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Bir soru sorun..."
                className="flex-1 text-sm rounded-lg border-slate-300 dark:border-slate-600 dark:bg-slate-700 focus:ring-primary focus:border-primary"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="bg-primary text-white p-2 rounded-lg hover:bg-amber-600 transition-colors disabled:opacity-50"
              >
                <i className="material-icons text-sm">{loading ? 'sync' : 'send'}</i>
              </button>
            </form>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-primary text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group"
        >
          <i className="material-icons text-3xl group-hover:rotate-12 transition-transform">smart_toy</i>
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500"></span>
          </span>
        </button>
      )}
    </div>
  );
};
