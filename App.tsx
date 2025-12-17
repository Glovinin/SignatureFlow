
import React, { useState, useCallback } from 'react';
import { SignatureData, SignatureTemplate, CanvasElement } from './types';
import Sidebar from './components/Sidebar';
import PreviewCanvas from './components/PreviewCanvas';
import CanvasEditor from './components/CanvasEditor';
import Header from './components/Header';
import CodeModal from './components/CodeModal';

const DEFAULT_DATA: SignatureData = {
  name: 'Pedro de Almeida',
  role: 'Full-Stack Software Engineer',
  company: 'ESG Veritas',
  phone: '+351 964 372 795',
  email: 'pedro@greencheck.pt',
  website: 'greencheck.pt',
  websiteSecondary: 'esgveritas.eu',
  address: 'Portugal',
  logoUrl: 'https://esgveritas.eu/assinatura/logoassinatura.png',
  primaryColor: '#0071e3',
  textColor: '#1d1d1f',
  backgroundColor: '#ffffff',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/company/esgveritas/',
    instagram: 'https://www.instagram.com/esgveritas/',
    youtube: 'https://www.youtube.com/@esgveritas'
  }
};

const App: React.FC = () => {
  const [data, setData] = useState<SignatureData>(DEFAULT_DATA);
  const [template, setTemplate] = useState<SignatureTemplate>('professional_card');
  const [canvasElements, setCanvasElements] = useState<CanvasElement[]>([]);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);

  const handleUpdateData = useCallback((newData: Partial<SignatureData>) => {
    setData(prev => ({ ...prev, ...newData }));
  }, []);

  const handleUpdateSocial = (platform: keyof SignatureData['socialLinks'], value: string) => {
    setData(prev => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [platform]: value }
    }));
  };

  const handleImageUpload = (base64: string) => {
    setData(prev => ({ ...prev, logoUrl: base64 }));
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#f5f5f7]">
      <Header onShowCode={() => setIsCodeModalOpen(true)} />

      <main className="flex flex-1 overflow-hidden">
        <Sidebar
          data={data}
          template={template}
          onUpdateData={handleUpdateData}
          onUpdateTemplate={setTemplate}
          onUpdateSocial={handleUpdateSocial}
          onImageUpload={handleImageUpload}
        />

        <div className="flex-1 p-12 flex items-center justify-center overflow-auto canvas-dot-grid relative">
          <div className="w-full max-w-3xl flex flex-col items-center">

            <div className="w-full flex justify-between items-end mb-8 px-4">
              <div>
                <h2 className="text-[24px] font-bold text-[#1d1d1f] tracking-tight">Preview</h2>
                <p className="text-[13px] text-gray-500 font-medium">{template === 'canva_custom' ? 'Modo de Edição Livre' : 'Renderização em tempo real'}</p>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
            </div>

            {template === 'canva_custom' ? (
              <CanvasEditor
                data={data}
                elements={canvasElements}
                onUpdateElements={setCanvasElements}
              />
            ) : (
              <div
                className="rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-12 border border-gray-100 flex justify-center items-center transition-all duration-500 hover:shadow-[0_40px_80px_rgba(0,0,0,0.12)] bg-white"
              >
                <PreviewCanvas data={data} template={template} />
              </div>
            )}

            <div className="mt-12 flex items-center gap-6 px-8 py-4 bg-white/50 apple-blur rounded-2xl border border-white/40 shadow-sm max-w-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <p className="text-[12px] text-gray-600 leading-snug font-medium">
                Dica: Escolha cores que mantenham o contraste alto para melhor legibilidade em qualquer tela.
              </p>
            </div>
          </div>
        </div>
      </main>

      {isCodeModalOpen && (
        <CodeModal
          data={data}
          template={template}
          canvasElements={canvasElements}
          onClose={() => setIsCodeModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
