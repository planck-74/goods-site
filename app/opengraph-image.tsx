import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'GOODS — B2B Wholesale Marketplace in Egypt';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1a0604 0%, #2d0a07 35%, #0d0d0d 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
          padding: '64px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '28px',
          }}
        >
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '9999px',
              background: '#76D92D',
            }}
          />
          <span
            style={{
              fontSize: '28px',
              fontWeight: 700,
              color: '#e5483d',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            B2B Wholesale Marketplace · Egypt
          </span>
        </div>

        <div
          style={{
            fontSize: '88px',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'baseline',
          }}
        >
          <span>GOODS</span>
          <span style={{ color: '#76D92D', marginLeft: '6px' }}>.</span>
        </div>

        <div
          style={{
            fontSize: '32px',
            color: 'rgba(255,255,255,0.78)',
            textAlign: 'center',
            maxWidth: '880px',
            lineHeight: 1.4,
          }}
        >
          Connecting Suppliers with Retailers, Supermarkets, Cafés &amp; Restaurants
        </div>

        <div
          style={{
            marginTop: '44px',
            fontSize: '22px',
            color: 'rgba(255,255,255,0.45)',
          }}
        >
          www.goodseg.com · iOS &amp; Android
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
