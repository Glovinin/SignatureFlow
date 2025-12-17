
import React from 'react';
import { SignatureData, SignatureTemplate } from '../types';

interface PreviewCanvasProps {
  data: SignatureData;
  template: SignatureTemplate;
}

const PreviewCanvas: React.FC<PreviewCanvasProps> = ({ data, template }) => {
  const commonFont = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  const primaryColor = data.textColor;
  const accentColor = data.primaryColor;
  const bgColor = data.backgroundColor;

  const SocialLinks = () => (
    <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
      {data.socialLinks.linkedin && <a href={data.socialLinks.linkedin} style={{ textDecoration: 'none', fontSize: '10px', fontWeight: 700, color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>LinkedIn</a>}
      {data.socialLinks.instagram && <a href={data.socialLinks.instagram} style={{ textDecoration: 'none', fontSize: '10px', fontWeight: 700, color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Instagram</a>}
      {data.socialLinks.youtube && <a href={data.socialLinks.youtube} style={{ textDecoration: 'none', fontSize: '10px', fontWeight: 700, color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>YouTube</a>}
    </div>
  );

  const renderContent = () => {
    switch (template) {
      case 'professional_card':
        return (
          <table cellPadding="0" cellSpacing="0" border={0} style={{ color: primaryColor, width: '540px', borderCollapse: 'separate', backgroundColor: bgColor, borderRadius: '16px', border: '1px solid #e8e8ed', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
            <tbody>
              <tr>
                <td style={{ padding: '32px' }}>
                  <table cellPadding="0" cellSpacing="0" border={0} style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                      <tr>
                        <td style={{ width: '120px', verticalAlign: 'middle', paddingRight: '32px' }}>
                          <img src={data.logoUrl} alt="Logo" style={{ maxWidth: '120px', maxHeight: '120px', width: 'auto', height: 'auto', display: 'block', objectFit: 'contain' }} />
                        </td>
                        <td style={{ verticalAlign: 'top', paddingLeft: '32px', borderLeft: '1px solid #f2f2f2' }}>
                          <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800, letterSpacing: '-0.5px', color: primaryColor }}>{data.name}</h1>
                          <p style={{ margin: '4px 0 16px 0', fontSize: '13px', color: '#86868b', fontWeight: 500 }}>{data.role}</p>
                          <div style={{ fontSize: '13px', lineHeight: '1.6' }}>
                            <a href={`mailto:${data.email}`} style={{ color: primaryColor, textDecoration: 'none', display: 'block' }}>{data.email}</a>
                            <div style={{ color: primaryColor }}>{data.phone}</div>
                            <div style={{ marginTop: '4px' }}>
                              <a href={`https://${data.website}`} style={{ color: accentColor, textDecoration: 'none', fontWeight: 600 }}>{data.website}</a>
                              {data.websiteSecondary && (
                                <>
                                  <span style={{ margin: '0 8px', color: '#e8e8ed' }}>|</span>
                                  <a href={`https://${data.websiteSecondary}`} style={{ color: accentColor, textDecoration: 'none', fontWeight: 600 }}>{data.websiteSecondary}</a>
                                </>
                              )}
                            </div>
                          </div>
                          <SocialLinks />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        );

      case 'executive_horizontal':
        return (
          <table cellPadding="0" cellSpacing="0" border={0} style={{ color: primaryColor, width: '500px', fontFamily: commonFont, backgroundColor: bgColor, padding: '10px' }}>
            <tbody>
              <tr>
                <td style={{ verticalAlign: 'top', width: '100px', paddingRight: '20px' }}>
                  <img src={data.logoUrl} width="100" style={{ display: 'block', width: '100px', objectFit: 'contain' }} />
                </td>
                <td style={{ borderLeft: `2px solid ${accentColor}`, paddingLeft: '20px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 700, marginBottom: '2px', color: primaryColor }}>{data.name}</div>
                  <div style={{ fontSize: '12px', color: '#86868b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>{data.role}</div>
                  <div style={{ fontSize: '13px', color: primaryColor, lineHeight: '1.5' }}>
                    <span style={{ fontWeight: 600, color: accentColor }}>T.</span> {data.phone}<br />
                    <span style={{ fontWeight: 600, color: accentColor }}>E.</span> <a href={`mailto:${data.email}`} style={{ color: primaryColor, textDecoration: 'none' }}>{data.email}</a><br />
                    <span style={{ fontWeight: 600, color: accentColor }}>W.</span> <a href={`https://${data.website}`} style={{ color: accentColor, textDecoration: 'none' }}>{data.website}</a>
                    {data.websiteSecondary && (
                      <div style={{ paddingLeft: '17px' }}>
                        <a href={`https://${data.websiteSecondary}`} style={{ color: accentColor, textDecoration: 'none' }}>{data.websiteSecondary}</a>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        );

      case 'creative_vertical':
        return (
          <table cellPadding="0" cellSpacing="0" border={0} style={{ textAlign: 'center', width: '350px', fontFamily: commonFont, backgroundColor: bgColor, padding: '20px', borderRadius: '12px' }}>
            <tbody>
              <tr>
                <td style={{ paddingBottom: '20px' }}>
                  <img src={data.logoUrl} height="80" style={{ height: '80px', margin: '0 auto', display: 'block', objectFit: 'contain' }} />
                </td>
              </tr>
              <tr>
                <td>
                  <div style={{ fontSize: '24px', fontWeight: 900, letterSpacing: '-1px', color: primaryColor }}>{data.name}</div>
                  <div style={{ fontSize: '14px', color: accentColor, fontWeight: 600, marginTop: '2px' }}>{data.role}</div>
                  <div style={{ height: '1px', backgroundColor: '#e8e8ed', width: '60px', margin: '15px auto' }}></div>
                  <div style={{ fontSize: '13px', color: '#86868b', lineHeight: '1.6' }}>
                    {data.email} • {data.phone}<br />
                    <a href={`https://${data.website}`} style={{ color: primaryColor, textDecoration: 'none', fontWeight: 700 }}>{data.website}</a>
                    {data.websiteSecondary && (
                      <>
                        <span style={{ margin: '0 6px', color: '#e8e8ed' }}>•</span>
                        <a href={`https://${data.websiteSecondary}`} style={{ color: primaryColor, textDecoration: 'none', fontWeight: 700 }}>{data.websiteSecondary}</a>
                      </>
                    )}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '15px' }}>
                    <SocialLinks />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        );

      case 'modern_edge':
        return (
          <table cellPadding="0" cellSpacing="0" border={0} style={{ width: '460px', borderCollapse: 'collapse', fontFamily: commonFont }}>
            <tbody>
              <tr>
                <td style={{ width: '8px', backgroundColor: accentColor, borderRadius: '4px 0 0 4px' }}></td>
                <td style={{ padding: '24px 30px', backgroundColor: bgColor, border: '1px solid #f2f2f2', borderLeft: 'none', borderRadius: '0 12px 12px 0' }}>
                  <table cellPadding="0" cellSpacing="0" border={0} style={{ width: '100%' }}>
                    <tbody>
                      <tr>
                        <td style={{ paddingBottom: '16px' }}>
                          <div style={{ fontSize: '22px', fontWeight: 800, color: primaryColor, letterSpacing: '-0.5px', marginBottom: '2px' }}>{data.name}</div>
                          <div style={{ fontSize: '14px', fontWeight: 600, color: accentColor, textTransform: 'uppercase', letterSpacing: '1px' }}>{data.role}</div>
                        </td>
                        <td style={{ textAlign: 'right', verticalAlign: 'top', width: '60px' }}>
                          <img src={data.logoUrl} width="50" style={{ objectFit: 'contain' }} />
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={2} style={{ borderTop: '1px solid #f2f2f2', paddingTop: '16px' }}>
                          <table cellPadding="0" cellSpacing="0" border={0} style={{ width: '100%' }}>
                            <tbody>
                              <tr>
                                <td style={{ fontSize: '12px', color: '#515154', lineHeight: '1.8' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ color: accentColor, fontWeight: 800 }}>M</span> {data.phone}
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ color: accentColor, fontWeight: 800 }}>E</span> {data.email}
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ color: accentColor, fontWeight: 800 }}>W</span>
                                    <a href={`https://${data.website}`} style={{ textDecoration: 'none', color: primaryColor, fontWeight: 700 }}>{data.website}</a>
                                    {data.websiteSecondary && (
                                      <>
                                        <span style={{ margin: '0 8px', color: '#e8e8ed' }}>|</span>
                                        <a href={`https://${data.websiteSecondary}`} style={{ textDecoration: 'none', color: primaryColor, fontWeight: 700 }}>{data.websiteSecondary}</a>
                                      </>
                                    )}
                                  </div>
                                </td>
                                <td style={{ textAlign: 'right', verticalAlign: 'bottom' }}>
                                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                                    {data.socialLinks.linkedin && <a href={data.socialLinks.linkedin} style={{ backgroundColor: '#f5f5f7', width: '24px', height: '24px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', textDecoration: 'none', fontSize: '10px', fontWeight: 800, color: primaryColor }}>in</a>}
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        );

      case 'classic_corporate':
        return (
          <table cellPadding="0" cellSpacing="0" border={0} style={{ width: '500px', color: primaryColor, backgroundColor: bgColor, padding: '15px' }}>
            <tbody>
              <tr>
                <td style={{ verticalAlign: 'top', width: '120px', paddingRight: '30px' }}>
                  <img src={data.logoUrl} width="120" style={{ display: 'block', objectFit: 'contain' }} />
                </td>
                <td style={{ verticalAlign: 'top' }}>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: primaryColor }}>{data.name}</div>
                  <div style={{ fontSize: '13px', color: '#555', marginBottom: '10px' }}>{data.role}</div>
                  <div style={{ fontSize: '12px', lineHeight: '1.4', color: primaryColor }}>
                    <strong style={{ color: accentColor }}>Email:</strong> {data.email}<br />
                    <strong style={{ color: accentColor }}>Tel:</strong> {data.phone}<br />
                    <strong style={{ color: accentColor }}>Web:</strong> <a href={`https://${data.website}`} style={{ color: accentColor }}>{data.website}</a>
                    {data.websiteSecondary && (
                      <div style={{ marginTop: '2px' }}>
                        <strong style={{ color: accentColor }}>Web 2:</strong> <a href={`https://${data.websiteSecondary}`} style={{ color: accentColor }}>{data.websiteSecondary}</a>
                      </div>
                    )}
                  </div>
                  <SocialLinks />
                </td>
              </tr>
            </tbody>
          </table>
        );

      default:
        return null;
    }
  };

  return (
    <div dir="ltr" style={{ fontFamily: commonFont }}>
      {renderContent()}
    </div>
  );
};

export default PreviewCanvas;
