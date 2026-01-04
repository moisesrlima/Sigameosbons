import React, { ReactNode } from 'react';
import { Heart } from 'lucide-react';

interface Props {
  children: ReactNode;
  title?: string;
}

export const ChapolinTheme: React.FC<Props> = ({ children, title }) => {
  return (
    <div className="min-h-screen bg-red-600 flex flex-col font-sans text-white overflow-hidden">
      {/* Header */}
      <header className="bg-yellow-400 text-red-600 p-4 shadow-lg flex items-center justify-between z-20 border-b-4 border-red-700">
        <div className="flex items-center gap-2">
           <div className="bg-red-600 rounded-full p-2 border-2 border-red-700">
             <span className="font-black text-yellow-400 text-xl leading-none">CH</span>
           </div>
           <h1 className="font-bold text-xl md:text-2xl uppercase tracking-tighter">
             {title || "Siga-me os Bons!"}
           </h1>
        </div>
        <Heart className="w-8 h-8 fill-red-600 text-red-600 animate-pulse" />
      </header>

      {/* Main Content */}
      <main className="flex-1 relative flex flex-col">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ 
               backgroundImage: 'radial-gradient(#fbbf24 2px, transparent 2px)', 
               backgroundSize: '20px 20px' 
             }}>
        </div>
        
        <div className="relative z-10 flex-1 flex flex-col w-full max-w-5xl mx-auto md:p-4">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-red-700 text-red-200 text-xs text-center p-2">
        <p>Criado com astúcia • 2025</p>
      </footer>
    </div>
  );
};
