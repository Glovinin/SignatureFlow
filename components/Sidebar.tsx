
import React, { useState } from 'react';
import { SignatureData, SignatureTemplate } from '../types';

interface SidebarProps {
  data: SignatureData;
  template: SignatureTemplate;
  onUpdateData: (newData: Partial<SignatureData>) => void;
  onUpdateTemplate: (t: SignatureTemplate) => void;
  onUpdateSocial: (platform: keyof SignatureData['socialLinks'], value: string) => void;
  onImageUpload: (base64: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ data, template, onUpdateData, onUpdateTemplate, onUpdateSocial, onImageUpload }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'design'>('content');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => onImageUpload(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const templatesList: { id: SignatureTemplate; name: string; desc: string }[] = [
    { id: 'professional_card', name: 'Minimalist Card', desc: 'Design Apple original.' },
    { id: 'executive_horizontal', name: 'Executive Horizontal', desc: 'Layout clássico executivo.' },
    { id: 'creative_vertical', name: 'Creative Vertical', desc: 'Logo centralizada no topo.' },
    { id: 'modern_edge', name: 'Modern Edge', desc: 'Destaque lateral moderno.' },
    { id: 'classic_corporate', name: 'Classic Corporate', desc: 'Padrão corporativo direto.' },
    { id: 'canva_custom', name: 'Canva Like Mode', desc: 'Crie seu design estilo Figma.' }
  ];

  const ColorInput = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
    <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
      <label className="text-[12px] font-bold text-gray-700">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-16 text-[11px] font-mono text-center uppercase focus:outline-none"
        />
        <div className="relative w-6 h-6 rounded-full overflow-hidden border border-gray-200">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-[-4px] w-[140%] h-[140%] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );

  return (
    <aside className="w-[340px] h-full bg-[#f5f5f7] border-r border-gray-200/60 flex flex-col">
      <div className="p-4">
        <div className="bg-gray-200/50 p-1 rounded-xl flex">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-1.5 text-[12px] font-semibold rounded-lg transition-all ${activeTab === 'content' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Dados
          </button>
          <button
            onClick={() => setActiveTab('design')}
            className={`flex-1 py-1.5 text-[12px] font-semibold rounded-lg transition-all ${activeTab === 'design' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Estilo
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-10 space-y-8">
        {activeTab === 'content' ? (
          <>
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Identidade Visual</h3>
                <span className="text-[9px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full font-bold">RECOMENDADO</span>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative group cursor-pointer" onClick={() => document.getElementById('logo-upload')?.click()}>
                    <div className="w-16 h-16 rounded-2xl border bg-gray-50 border-gray-100 flex items-center justify-center overflow-hidden transition-transform group-hover:scale-95">
                      <img src={data.logoUrl} className="w-full h-full object-contain p-1" alt="Preview Logo" onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/200x200?text=Logo'; }} />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/5 rounded-2xl transition-opacity">
                      <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                    </div>
                    <input id="logo-upload" type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleFileUpload} />
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px] font-bold text-[#1d1d1f]">Logo da Empresa</div>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">Clique para upload ou cole a URL abaixo.</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-50">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1.5">URL Pública da Logo (Principal)</label>
                  <input
                    type="text"
                    placeholder="https://sua-logo.com/imagem.png"
                    value={data.logoUrl.startsWith('data:') ? '' : data.logoUrl}
                    onChange={e => onUpdateData({ logoUrl: e.target.value })}
                    className="w-full text-[12px] bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Informações Pessoais</h3>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
                <div className="p-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Nome Completo</label>
                  <input type="text" value={data.name} onChange={e => onUpdateData({ name: e.target.value })} className="w-full text-[14px] bg-transparent focus:outline-none font-medium" />
                </div>
                <div className="p-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Cargo / Função</label>
                  <input type="text" value={data.role} onChange={e => onUpdateData({ role: e.target.value })} className="w-full text-[14px] bg-transparent focus:outline-none font-medium" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Contato e Links</h3>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
                <div className="p-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">E-mail Profissional</label>
                  <input type="email" value={data.email} onChange={e => onUpdateData({ email: e.target.value })} className="w-full text-[14px] bg-transparent focus:outline-none" />
                </div>
                <div className="p-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Telefone / WhatsApp</label>
                  <input type="text" value={data.phone} onChange={e => onUpdateData({ phone: e.target.value })} className="w-full text-[14px] bg-transparent focus:outline-none" />
                </div>
                <div className="p-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Website Principal</label>
                  <input type="text" value={data.website} onChange={e => onUpdateData({ website: e.target.value })} className="w-full text-[14px] bg-transparent focus:outline-none" />
                </div>
                <div className="p-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Website Secundário</label>
                  <input type="text" placeholder="Ex: esgveritas.eu" value={data.websiteSecondary || ''} onChange={e => onUpdateData({ websiteSecondary: e.target.value })} className="w-full text-[14px] bg-transparent focus:outline-none" />
                </div>
              </div>
            </div>

            <div className="space-y-4 pb-4">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Redes Sociais</h3>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
                <div className="p-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">LinkedIn</label>
                  <input
                    type="text"
                    placeholder="URL do perfil"
                    value={data.socialLinks.linkedin || ''}
                    onChange={e => onUpdateSocial('linkedin', e.target.value)}
                    className="w-full text-[14px] bg-transparent focus:outline-none"
                  />
                </div>
                <div className="p-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Instagram</label>
                  <input
                    type="text"
                    placeholder="URL do perfil"
                    value={data.socialLinks.instagram || ''}
                    onChange={e => onUpdateSocial('instagram', e.target.value)}
                    className="w-full text-[14px] bg-transparent focus:outline-none"
                  />
                </div>
                <div className="p-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">YouTube</label>
                  <input
                    type="text"
                    placeholder="URL do canal"
                    value={data.socialLinks.youtube || ''}
                    onChange={e => onUpdateSocial('youtube', e.target.value)}
                    className="w-full text-[14px] bg-transparent focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-8 pb-8">
            <div className="space-y-4">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Paleta de Cores</h3>
              <div className="space-y-2">
                <ColorInput label="Fundo da Assinatura" value={data.backgroundColor} onChange={(v) => onUpdateData({ backgroundColor: v })} />
                <ColorInput label="Cor do Texto" value={data.textColor} onChange={(v) => onUpdateData({ textColor: v })} />
                <ColorInput label="Cor de Destaque" value={data.primaryColor} onChange={(v) => onUpdateData({ primaryColor: v })} />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Modelos Disponíveis</h3>
              <div className="grid grid-cols-1 gap-3">
                {templatesList.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => onUpdateTemplate(t.id)}
                    className={`w-full p-4 text-left border rounded-[20px] transition-all group ${template === t.id ? 'border-[#0071e3] bg-white ring-4 ring-blue-50 shadow-sm' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-bold text-[14px] text-[#1d1d1f]">{t.name}</div>
                      {template === t.id && (
                        <div className="bg-blue-500 rounded-full p-1">
                          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
                        </div>
                      )}
                    </div>
                    <div className="text-[11px] text-gray-500 leading-tight">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
