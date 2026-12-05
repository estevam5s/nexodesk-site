import { ImageResponse } from 'next/og';

export const alt = 'NexoDesk - Acesso remoto gratuito para Windows e macOS';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#10243f', padding: 72, color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: '#0f8a6c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, fontWeight: 800 }}>N</div>
          <div style={{ fontSize: 44, fontWeight: 800 }}>NexoDesk</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Acesso remoto entre Windows e Mac</div>
          <div style={{ fontSize: 32, color: '#b9cbe2' }}>Gratuito, cifrado de ponta a ponta e com código aberto.</div>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ background: '#0987ff', borderRadius: 12, padding: '16px 28px', fontSize: 28, fontWeight: 700 }}>Baixar grátis</div>
          <div style={{ border: '2px solid rgba(255,255,255,.3)', borderRadius: 12, padding: '14px 26px', fontSize: 28 }}>Licença MIT</div>
        </div>
      </div>
    ),
    size,
  );
}
