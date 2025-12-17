
import React, { useMemo, useState } from 'react';
import { SignatureData, SignatureTemplate, CanvasElement } from '../types';

interface CodeModalProps {
  data: SignatureData;
  template: SignatureTemplate;
  canvasElements?: CanvasElement[];
  onClose: () => void;
}

const CodeModal: React.FC<CodeModalProps> = ({ data, template, canvasElements, onClose }) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedVisual, setCopiedVisual] = useState(false);

  const signatureHtml = useMemo(() => {
    const commonFont = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
    const accent = data.primaryColor;
    const text = data.textColor;
    const bg = data.backgroundColor;
    const gray = "#86868b";

    const socialHtml = `
      <table cellpadding="0" cellspacing="0" border="0" style="margin-top: 12px;">
        <tr>
          ${data.socialLinks.linkedin ? `<td style="padding-right: 12px;"><a href="${data.socialLinks.linkedin}" style="text-decoration: none; font-size: 10px; font-weight: 700; color: ${gray}; text-transform: uppercase; font-family: ${commonFont};">LinkedIn</a></td>` : ''}
          ${data.socialLinks.instagram ? `<td style="padding-right: 12px;"><a href="${data.socialLinks.instagram}" style="text-decoration: none; font-size: 10px; font-weight: 700; color: ${gray}; text-transform: uppercase; font-family: ${commonFont};">Instagram</a></td>` : ''}
          ${data.socialLinks.youtube ? `<td><a href="${data.socialLinks.youtube}" style="text-decoration: none; font-size: 10px; font-weight: 700; color: ${gray}; text-transform: uppercase; font-family: ${commonFont};">YouTube</a></td>` : ''}
        </tr>
      </table>
    `;

    const secondaryWebsiteHtml = data.websiteSecondary ? ` | <a href="https://${data.websiteSecondary}" style="color: ${accent}; text-decoration: none; font-weight: 600; font-family: ${commonFont};">${data.websiteSecondary}</a>` : '';

    switch (template) {
      case 'canva_custom':
        if (!canvasElements || canvasElements.length === 0) return '';
        // Find max dimensions
        let maxX = 0, maxY = 0;
        canvasElements.forEach(el => {
          maxX = Math.max(maxX, el.x + (el.width || 200));
          maxY = Math.max(maxY, el.y + (el.height || 50));
        });

        const elementsHtml = canvasElements.map(el => {
          let contentHtml = '';
          if (el.type === 'image') {
            contentHtml = `<img src="${el.content}" style="width: 100%; height: 100%; object-fit: contain; display: block;" />`;
          } else {
            contentHtml = `<div>${el.content}</div>`;
          }

          // Convert style object to string
          const styleInit = el.style || {};
          const styleString = Object.entries(styleInit).map(([k, v]) => `${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: ${v}`).join('; ');

          return `<div style="position: absolute; left: ${el.x}px; top: ${el.y}px; width: ${el.width ? el.width + 'px' : 'auto'}; height: ${el.height ? el.height + 'px' : 'auto'}; ${styleString}">${contentHtml}</div>`;
        }).join('');

        return `<div style="position: relative; width: ${maxX + 20}px; height: ${maxY + 20}px; background-color: ${bg}; font-family: ${commonFont}; overflow: hidden;">${elementsHtml}</div>`;

      case 'professional_card':
        return `<table cellpadding="0" cellspacing="0" border="0" style="color: ${text}; max-width: 540px; border-collapse: separate; background-color: ${bg}; border-radius: 16px; border: 1px solid #e8e8ed; font-family: ${commonFont};"><tr><td style="padding: 32px;"><table cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: collapse;"><tr><td style="width: 120px; vertical-align: middle; padding-right: 32px; border-right: 1px solid #f2f2f2;"><img src="${data.logoUrl}" alt="Logo" width="120" style="width: 120px; max-width: 120px; height: auto; display: block; border: 0;" /></td><td style="vertical-align: top; padding-left: 32px;"><h1 style="margin: 0; font-size: 22px; font-weight: 800; color: ${text}; letter-spacing: -0.5px; line-height: 1.1; font-family: ${commonFont};">${data.name}</h1><p style="margin: 4px 0 16px 0; font-size: 13px; color: ${gray}; font-weight: 500; font-family: ${commonFont};">${data.role}</p><div style="font-size: 13px; font-family: ${commonFont};"><a href="mailto:${data.email}" style="color: ${text}; text-decoration: none;">${data.email}</a><br/>${data.phone}<br/><a href="https://${data.website}" style="color: ${accent}; text-decoration: none; font-weight: 600;">${data.website}</a>${secondaryWebsiteHtml}</div>${socialHtml}</td></tr></table></td></tr></table>`;

      case 'executive_horizontal':
        return `<table cellpadding="0" cellspacing="0" border="0" style="color: ${text}; width: 500px; font-family: ${commonFont}; background-color: ${bg};"><tr><td style="vertical-align: top; width: 100px; padding-right: 20px;"><img src="${data.logoUrl}" width="100" style="display: block; border: 0;" /></td><td style="border-left: 2px solid ${accent}; padding-left: 20px;"><div style="font-size: 18px; font-weight: 700; font-family: ${commonFont};">${data.name}</div><div style="font-size: 12px; color: ${gray}; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; font-family: ${commonFont};">${data.role}</div><div style="font-size: 13px; line-height: 1.5; font-family: ${commonFont};"><span style="color: ${accent}; font-weight: 800;">T.</span> ${data.phone}<br/><span style="color: ${accent}; font-weight: 800;">E.</span> <a href="mailto:${data.email}" style="color: ${text}; text-decoration: none;">${data.email}</a><br/><span style="color: ${accent}; font-weight: 800;">W.</span> <a href="https://${data.website}" style="color: ${accent}; text-decoration: none;">${data.website}</a>${data.websiteSecondary ? `<br/><span style="display:inline-block; width:17px;"></span><a href="https://${data.websiteSecondary}" style="color: ${accent}; text-decoration: none;">${data.websiteSecondary}</a>` : ''}</div></td></tr></table>`;

      case 'creative_vertical':
        const secWebCreative = data.websiteSecondary ? ` • <a href="https://${data.websiteSecondary}" style="color: ${text}; text-decoration: none; font-weight: 700; font-family: ${commonFont};">${data.websiteSecondary}</a>` : '';
        return `<table cellpadding="0" cellspacing="0" border="0" style="text-align: center; width: 350px; font-family: ${commonFont}; background-color: ${bg}; padding: 20px; border-radius: 12px;"><tr><td style="padding-bottom: 20px;"><img src="${data.logoUrl}" height="80" style="height: 80px; margin: 0 auto; display: block; border: 0;" /></td></tr><tr><td><div style="font-size: 24px; font-weight: 900; letter-spacing: -1px; color: ${text}; font-family: ${commonFont};">${data.name}</div><div style="font-size: 14px; color: ${accent}; font-weight: 600; font-family: ${commonFont};">${data.role}</div><div style="height: 1px; background-color: #e8e8ed; width: 60px; margin: 15px auto;"></div><div style="font-size: 13px; color: ${gray}; font-family: ${commonFont};">${data.email} • ${data.phone}<br/><a href="https://${data.website}" style="color: ${text}; text-decoration: none; font-weight: 700;">${data.website}</a>${secWebCreative}</div>${socialHtml}</td></tr></table>`;

      case 'modern_edge':
        const secWebModern = data.websiteSecondary ? ` | <a href="https://${data.websiteSecondary}" style="text-decoration: none; color: ${text}; font-weight: 700; font-family: ${commonFont};">${data.websiteSecondary}</a>` : '';
        return `<table cellpadding="0" cellspacing="0" border="0" style="width: 460px; border-collapse: collapse; font-family: ${commonFont};"><tr><td style="width: 8px; background-color: ${accent};"></td><td style="padding: 24px 30px; background-color: ${bg}; border: 1px solid #f2f2f2; border-left: none;"><table cellpadding="0" cellspacing="0" border="0" style="width: 100%;"><tr><td style="padding-bottom: 16px;"><div style="font-size: 22px; font-weight: 800; color: ${text}; letter-spacing: -0.5px; font-family: ${commonFont};">${data.name}</div><div style="font-size: 14px; font-weight: 600; color: ${accent}; text-transform: uppercase; letter-spacing: 1px; font-family: ${commonFont};">${data.role}</div></td><td style="text-align: right; vertical-align: top;"><img src="${data.logoUrl}" width="50" style="border: 0;" /></td></tr><tr><td colspan="2" style="border-top: 1px solid #f2f2f2; padding-top: 16px;"><table cellpadding="0" cellspacing="0" border="0" style="width: 100%;"><tr><td style="font-size: 12px; color: #515154; line-height: 1.8; font-family: ${commonFont};"><span style="color: ${accent}; font-weight: 800;">M</span> ${data.phone}<br/><span style="color: ${accent}; font-weight: 800;">E</span> ${data.email}<br/><span style="color: ${accent}; font-weight: 800;">W</span> <a href="https://${data.website}" style="text-decoration: none; color: ${text}; font-weight: 700;">${data.website}</a>${secWebModern}</td></tr></table></td></tr></table></td></tr></table>`;

      case 'classic_corporate':
        return `<table cellpadding="0" cellspacing="0" border="0" style="width: 500px; color: ${text}; font-family: ${commonFont}; background-color: ${bg}; padding: 15px;"><tr><td style="vertical-align: top; width: 120px; padding-right: 30px;"><img src="${data.logoUrl}" width="120" style="display: block; border: 0;" /></td><td style="vertical-align: top;"><div style="font-size: 16px; font-weight: 700; color: ${text}; font-family: ${commonFont};">${data.name}</div><div style="font-size: 13px; color: ${gray}; margin-bottom: 10px; font-family: ${commonFont};">${data.role}</div><div style="font-size: 12px; line-height: 1.4; font-family: ${commonFont};"><strong style="color: ${accent};">Email:</strong> ${data.email}<br/><strong style="color: ${accent};">Tel:</strong> ${data.phone}<br/><strong style="color: ${accent};">Web:</strong> <a href="https://${data.website}" style="color: ${accent}; text-decoration: none;">${data.website}</a>${data.websiteSecondary ? `<br/><strong style="color: ${accent};">Web 2:</strong> <a href="https://${data.websiteSecondary}" style="color: ${accent}; text-decoration: none;">${data.websiteSecondary}</a>` : ''}</div>${socialHtml}</td></tr></table>`;

      default:
        return '';
    }
  }, [data, template, canvasElements]);

  const handleCopyVisual = async () => {
    try {
      const blob = new Blob([signatureHtml], { type: 'text/html' });
      const blobText = new Blob([signatureHtml], { type: 'text/plain' });
      const item = new ClipboardItem({ 'text/html': blob, 'text/plain': blobText });
      await navigator.clipboard.write([item]);
      setCopiedVisual(true);
      setTimeout(() => setCopiedVisual(false), 2000);
    } catch (err) {
      alert('Erro ao copiar visual.');
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(signatureHtml);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-xl font-black">Exportar Assinatura</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-y-auto">
          <div className="bg-green-50 p-6 rounded-2xl border-2 border-green-200 flex flex-col items-center text-center">
            <div className="bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4">1</div>
            <h4 className="text-lg font-bold text-green-900 mb-2">Copiar para Gmail</h4>
            <p className="text-sm text-green-700 mb-6">Recomendado. Copia o visual para colar direto nas configurações de assinatura.</p>
            <button onClick={handleCopyVisual} className={`w-full py-4 rounded-xl font-bold transition-all ${copiedVisual ? 'bg-green-400 text-white' : 'bg-green-600 text-white hover:bg-green-700'}`}>
              {copiedVisual ? '✓ COPIADO!' : 'COPIAR VISUAL'}
            </button>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 flex flex-col items-center text-center">
            <div className="bg-gray-800 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4">2</div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Copiar HTML</h4>
            <p className="text-sm text-gray-500 mb-6">Para desenvolvedores ou plataformas que pedem o código fonte bruto.</p>
            <button onClick={handleCopyCode} className={`w-full py-4 rounded-xl font-bold transition-all ${copiedCode ? 'bg-gray-400 text-white' : 'bg-white border-2 border-gray-300'}`}>
              {copiedCode ? '✓ COPIADO!' : 'COPIAR CÓDIGO HTML'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeModal;
