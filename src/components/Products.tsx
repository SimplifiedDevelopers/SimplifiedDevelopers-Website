import type { ReactNode } from 'react';
import { CCTV_SITE_URL, CRM_SITE_URL, SSM_SITE_URL, SUPPORT_EMAIL, VOIP_SITE_URL } from '../constants';
import cctvShot from '../assets/screenshots/cctv-dashboard.jpg';
import ssmShot from '../assets/screenshots/ssm-dispatch.png';
import crmShot from '../assets/screenshots/crm-pipeline.jpg';
import voipShot from '../assets/screenshots/voip-site.png';
import ipToolIcon from '../assets/icons/ip-tool.png';
import screenRecorderIcon from '../assets/icons/screen-recorder.png';
import videoExtractorIcon from '../assets/icons/video-extractor.png';

type Product = {
  name: string;
  tag: string;
  description: string;
  bullets: string[];
  href: string;
  image: string;
  alt: string;
};

const PRODUCTS: Product[] = [
  {
    name: 'CCTV Health Monitor',
    tag: 'Cloud app',
    description:
      'Real-time monitoring software for security systems. Keep track of all your devices, cameras, and health status in one dashboard.',
    bullets: ['Multi-vendor DVR, NVR, and camera support', 'Alerts when a device or camera goes offline', 'Site-by-site status for your whole fleet'],
    href: CCTV_SITE_URL,
    image: cctvShot,
    alt: 'CCTV Health Monitor dashboard',
  },
  {
    name: 'Simplified Service Manager',
    tag: 'Cloud app',
    description:
      'Dispatch technicians, schedule appointments, and follow every work order from open to close-out — with photos, signatures, and time tracking captured from the field.',
    bullets: ['Dispatch board and calendar scheduling', 'Technician mobile workflow with GPS', 'Work order history, notes, and time logs'],
    href: SSM_SITE_URL,
    image: ssmShot,
    alt: 'Simplified Service Manager dispatch board',
  },
  {
    name: 'Simplified CRM',
    tag: 'Cloud app',
    description:
      'The CRM built for insurance agencies: leads, quotes, deals, and follow-ups in one place — with a built-in dialer when your team works the phones.',
    bullets: [
      'Insurance lead profiles, deal pipeline, calendar, and reminders',
      'Click-to-call from any lead, with calling-hours rules by state',
      'Work queues, Caller Shield, and live call coaching',
    ],
    href: CRM_SITE_URL,
    image: crmShot,
    alt: 'Simplified CRM Dialer deal pipeline',
  },
  {
    name: 'Simplified VoIP',
    tag: 'Phone service',
    description:
      'Business phone service priced per seat. Desk phones, a phone app, and a browser phone on your numbers, with every call going exactly where you decide.',
    bullets: [
      'Auto attendant, ring groups, call queues, and voicemail',
      'Business texting from your business number',
      'Calling built into Simplified CRM',
    ],
    href: VOIP_SITE_URL,
    image: voipShot,
    alt: 'Simplified VoIP website showing an example office call flow',
  },
];

type DesktopApp = {
  name: string;
  /** Real app icon, or null to draw a tile in the same style. */
  icon: string | null;
  description: string;
  bullets: string[];
  /** Shown as a pill on the card: "Free", or the price. */
  price: string;
  free: boolean;
  /** Text of the email link, when it isn't "Request by email". */
  linkText?: string;
};

const DESKTOP_APPS: DesktopApp[] = [
  {
    name: 'Simplified VMS',
    icon: null,
    description:
      'One lightweight desktop client for viewing live video and playback across Uniview, TVT, Dahua, and Hikvision recorders — instead of juggling four vendor apps.',
    bullets: ['Live view grid and timeline playback', 'One device list for every brand', 'Clip export'],
    price: 'Free',
    free: true,
  },
  {
    name: 'Simplified IP Tool',
    icon: ipToolIcon,
    description:
      'A network scanner that finds DVRs, NVRs, and IP cameras on a site and identifies them by brand, so installs and service calls start with a clear picture.',
    bullets: ['Finds recorders and cameras across brands', 'Filter by device type; group by brand, model, IP, or MAC', "Open any device's web page from the results"],
    price: 'Free',
    free: true,
  },
  {
    name: 'Simplified Screen Recorder',
    icon: screenRecorderIcon,
    description:
      'Turns a Windows PC into an ONVIF camera whose picture is the computer screen, so the recorder you already have records the desktop like any other channel.',
    bullets: [
      'Up to 3 monitors on one PC, each as its own camera',
      'Works with ONVIF recorders such as Uniview, TVT, Dahua, and Hikvision',
      'Runs as a Windows service that starts with the PC',
    ],
    price: '$120 / year per PC',
    free: false,
  },
  {
    name: 'Simplified Video Extractor',
    icon: videoExtractorIcon,
    description:
      "Pulls recorded footage from Hikvision, Dahua, Uniview, TVT, Hanwha, and Raysharp recorders without opening each vendor's own software. Pick the device, the time, and the channels, and get standard MP4 files.",
    bullets: [
      'One saved device list for every customer site',
      'Reads Hikvision, Uniview, and TVT hard drives directly',
      'History of every extraction, with a retry for cameras that failed',
    ],
    price: 'Coming soon',
    free: false,
    linkText: 'Ask us about it',
  },
];

function requestHref(appName: string) {
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Request: ${appName}`)}`;
}

export function Products() {
  return (
    <section id="products" className="section section-alt">
      <div className="container">
        <span className="eyebrow">What we build</span>
        <h2 className="section-heading">Practical solutions for real-world problems</h2>
        <p className="section-sub">
          Products we run in production every day — built for security integrators, field-service companies,
          and sales teams, and available to yours.
        </p>

        <div className="products-grid" style={{ display: 'grid', gap: '1.5rem', marginTop: '2.75rem' }}>
          {PRODUCTS.map((p) => (
            <article key={p.name} className="card card-hover" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div className="brand-tile" style={{ padding: '1.5rem 1.5rem 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ borderRadius: '10px 10px 0 0', overflow: 'hidden', boxShadow: '0 -8px 30px rgba(0,0,0,0.3)' }}>
                  <img src={p.image} alt={p.alt} loading="lazy" style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: 'top' }} />
                </div>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.875rem', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{p.name}</h3>
                  <span className="pill pill-navy" style={{ whiteSpace: 'nowrap' }}>{p.tag}</span>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: 1.6 }}>{p.description}</p>
                <BulletList items={p.bullets} />
                <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <a href={p.href} target="_blank" rel="noopener" className="btn btn-primary" style={{ fontSize: '14px', padding: '0.6rem 1.2rem' }}>
                    Visit {p.name}
                    <Arrow />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div id="desktop-apps" style={{ marginTop: '3.5rem', scrollMarginTop: '110px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--navy)' }}>Desktop apps for installers</h3>
            <span className="pill pill-gold">Windows</span>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: 1.6, maxWidth: '640px', marginBottom: '1.5rem' }}>
            The tools our own technicians use on site and in the office, most of them free to use. Simplified
            Screen Recorder is $120 per year per PC, and Simplified Video Extractor is coming soon. Email us and we'll
            send you the one you need.
          </p>
          <div className="tools-grid" style={{ display: 'grid', gap: '1.25rem' }}>
            {DESKTOP_APPS.map((t) => (
              <article key={t.name} className="card card-hover" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                  <AppIcon src={t.icon} />
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem 0.75rem', flex: 1 }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{t.name}</h4>
                    <span className={`pill ${t.free ? 'pill-navy' : 'pill-gold'}`} style={{ whiteSpace: 'nowrap' }}>{t.price}</span>
                  </div>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '14.5px', lineHeight: 1.6 }}>{t.description}</p>
                <BulletList items={t.bullets} />
                <div style={{ marginTop: 'auto', paddingTop: '0.25rem' }}>
                  <a
                    href={requestHref(t.name)}
                    style={{ fontSize: '14px', fontWeight: 600, color: 'var(--brand)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    <MailIcon />
                    {t.linkText ?? 'Request by email'}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '14px', color: 'var(--text)' }}>
      {items.map((b) => (
        <li key={b} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
          <span style={{ color: 'var(--accent)', fontWeight: 800, lineHeight: 1.4 }}>•</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

/** App icon at a fixed size; apps without an icon asset get a tile drawn in the same style. */
function AppIcon({ src }: { src: string | null }): ReactNode {
  const size = 52;
  if (src) {
    return <img src={src} alt="" width={size} height={size} loading="lazy" style={{ flexShrink: 0, borderRadius: '12px' }} />;
  }
  return (
    <span
      className="brand-tile"
      aria-hidden="true"
      style={{
        position: 'relative',
        flexShrink: 0,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '12px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
      }}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="12" height="10" rx="2" />
        <path d="M15 11l6-3v8l-6-3z" />
      </svg>
      <span style={{ position: 'absolute', top: '7px', right: '7px', width: '9px', height: '9px', borderRadius: '50%', background: 'var(--accent)' }} />
    </span>
  );
}

function Arrow() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
