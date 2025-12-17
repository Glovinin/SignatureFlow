import React, { useState } from 'react';
import HelpModal from './HelpModal';

interface HeaderProps {
  onShowCode: () => void;
}

const Header: React.FC<HeaderProps> = ({ onShowCode }) => {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <header className="h-14 bg-white/80 apple-blur border-b border-gray-200/50 flex items-center justify-between px-8 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-[#1d1d1f] rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-sm">
            S
          </div>
          <h1 className="text-[15px] font-semibold tracking-tight text-[#1d1d1f]">
            SignatureFlow
          </h1>
          <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded uppercase tracking-tighter">Pro</span>
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-gray-500">
            <button
              onClick={() => setShowHelp(true)}
              className="hover:text-black transition-colors"
            >
              Ajuda
            </button>
          </nav>
          <button
            onClick={onShowCode}
            className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-4 py-1.5 rounded-full text-[13px] font-medium transition-all shadow-[0_1px_2px_rgba(0,0,0,0.1)] active:scale-[0.98]"
          >
            Exportar
          </button>
        </div>
      </header>

      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
    </>
  );
};

export default Header;
