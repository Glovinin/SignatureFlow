import React from 'react';

interface HelpModalProps {
  onClose: () => void;
}

const HelpModal: React.FC<HelpModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl flex flex-col shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-xl font-black text-[#1d1d1f]">Como funciona</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-8 space-y-6">
          <p className="text-[#1d1d1f] leading-relaxed">
            O <strong>SignatureFlow</strong> ajuda você a criar assinaturas de e-mail profissionais em segundos. Siga estes passos simples:
          </p>
          
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-[#0071e3] flex items-center justify-center font-bold text-sm shrink-0">1</div>
              <div>
                <h4 className="font-bold text-[#1d1d1f] mb-1">Preencha seus dados</h4>
                <p className="text-sm text-gray-600 leading-relaxed">Utilize o painel lateral para adicionar seu nome, cargo, empresa e informações de contato.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-[#0071e3] flex items-center justify-center font-bold text-sm shrink-0">2</div>
              <div>
                <h4 className="font-bold text-[#1d1d1f] mb-1">Escolha um estilo</h4>
                <p className="text-sm text-gray-600 leading-relaxed">Navegue pelas abas "Templates", "Cores" e "Imagens" para personalizar o visual da sua assinatura.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-[#0071e3] flex items-center justify-center font-bold text-sm shrink-0">3</div>
              <div>
                <h4 className="font-bold text-[#1d1d1f] mb-1">Exporte e use</h4>
                <p className="text-sm text-gray-600 leading-relaxed">Clique em "Exportar" no topo da página. Você pode copiar o visual (para Gmail/Outlook) ou o código HTML.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 bg-gray-50 text-center border-t border-gray-100">
          <button 
            onClick={onClose}
            className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-8 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm active:scale-95"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;
