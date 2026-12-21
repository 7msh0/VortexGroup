'use client';

import { useEffect, useRef, useState } from 'react';
import { Activity, Check, ChevronRight, Circle, Minus, Plus, Wifi } from 'lucide-react';
import { useApp } from './Providers';

type ShowcaseTab = 'frontend' | 'backend' | 'metrics';
const ltrStyle = { direction: 'ltr', unicodeBidi: 'isolate' } as const;

const codeSamples: Record<Exclude<ShowcaseTab, 'metrics'>, string[]> = {
  frontend: [
    'export default async function Studio() {',
    '  const projects = await getProjects()',
    '',
    '  return <Experience data={projects} />',
    '}',
  ],
  backend: [
    'router.get("/projects", async (req, res) => {',
    '  const result = await db.query(',
    '    "SELECT id, name FROM projects LIMIT 5"',
    '',
    '  return res.json(result.rows)',
    '})',
  ],
};

const telemetry = ['0x7F  ·  200 OK', '0xA2  ·  edge ready', '0x09  ·  query cached', '0xBC  ·  sync complete'];
const metrics = [
  { value: '99', unit: '', label: 'Lighthouse score', width: '99%' },
  { value: '<40', unit: 'ms', label: 'API response', width: '92%' },
  { value: '99.9', unit: '%', label: 'Service uptime', width: '99.9%' },
];

const tabs: { id: ShowcaseTab; label: string }[] = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'metrics', label: 'Live Metrics' },
];

function CodeCube() {
  const cubeRef = useRef<HTMLDivElement>(null);

  const updateTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!cubeRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const tiltX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -18;
    const tiltY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 22;
    cubeRef.current.style.setProperty('--tilt-x', `${tiltX}deg`);
    cubeRef.current.style.setProperty('--tilt-y', `${tiltY}deg`);
  };

  const resetTilt = () => {
    cubeRef.current?.style.setProperty('--tilt-x', '0deg');
    cubeRef.current?.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div
      className="code-cube-stage"
      onPointerMove={updateTilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      dir="ltr"
      style={ltrStyle}
      aria-hidden="true"
    >
      <div className="code-cube-rotator" dir="ltr" style={ltrStyle}>
        <div ref={cubeRef} className="code-cube" dir="ltr" style={ltrStyle}>
          <div className="cube-face cube-front" dir="ltr" style={ltrStyle}>&lt;/&gt;<span dir="ltr" style={ltrStyle}>0x01 · 101</span></div>
          <div className="cube-face cube-back" dir="ltr" style={ltrStyle}>{'{ }'}<span dir="ltr" style={ltrStyle}>0x02 · 110</span></div>
          <div className="cube-face cube-right" dir="ltr" style={ltrStyle}>API<span dir="ltr" style={ltrStyle}>200 · OK</span></div>
          <div className="cube-face cube-left" dir="ltr" style={ltrStyle}>DB<span dir="ltr" style={ltrStyle}>0x04 · 011</span></div>
          <div className="cube-face cube-top" dir="ltr" style={ltrStyle}>01<span dir="ltr" style={ltrStyle}>0101 · 10</span></div>
          <div className="cube-face cube-bottom" dir="ltr" style={ltrStyle}>SQL<span dir="ltr" style={ltrStyle}>0x06 · 001</span></div>
        </div>
      </div>
    </div>
  );
}

export default function HeroShowcase() {
  const { lang } = useApp();
  const [tab, setTab] = useState<ShowcaseTab>('frontend');
  const [liveValue, setLiveValue] = useState(99);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setLiveValue((value) => (value >= 99 ? 96 : value + 1));
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="showcase-shell">
      <div className="showcase-frame" dir="ltr" style={ltrStyle}>
        <div className="showcase-topbar">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <Circle size={8} className="fill-rose-400 text-rose-400" />
            <Circle size={8} className="fill-amber-300 text-amber-300" />
            <Circle size={8} className="fill-emerald-400 text-emerald-400" />
          </div>
          <span className="showcase-path">vortex / studio.tsx</span>
          <span className="flex items-center gap-1.5 text-[10px] text-emerald-300"><Wifi size={12} /> LIVE</span>
        </div>

        <div
          className="showcase-tabs"
          role="tablist"
          aria-label={lang === 'en' ? 'Code showcase' : 'عرض الكود'}
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
          style={{ direction: lang === 'ar' ? 'rtl' : 'ltr', unicodeBidi: 'isolate' }}
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={`showcase-tab ${tab === item.id ? 'showcase-tab-active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              {lang === 'en' ? item.label : item.id === 'frontend' ? 'الواجهة' : item.id === 'backend' ? 'الخادم' : 'مؤشرات حية'}
            </button>
          ))}
        </div>

        <div className="showcase-content" dir="ltr" style={ltrStyle}>
          <div className="showcase-editor text-left" dir="ltr" style={ltrStyle}>
            <div className="showcase-file"><Plus size={13} /> {tab === 'backend' ? 'routes.ts' : 'page.tsx'} <Minus size={13} className="ms-auto" /></div>
            {tab === 'metrics' ? (
              <div className="metrics-list text-left" role="tabpanel" dir="ltr" style={ltrStyle}>
                {metrics.map((metric, index) => (
                  <div className="metric-row" key={metric.label} dir="ltr" style={ltrStyle}>
                    <div className="flex items-baseline gap-1.5" dir="ltr" style={ltrStyle}>
                      <span className="metric-number" dir="ltr" style={ltrStyle}>{index === 0 ? liveValue : metric.value}</span>
                      <span className="metric-unit" dir="ltr" style={ltrStyle}>{metric.unit}</span>
                    </div>
                    <span className="metric-label" dir="ltr" style={ltrStyle}>{metric.label}</span>
                    <div className="metric-track"><span style={{ width: metric.width }} /></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="code-lines text-left" role="tabpanel" key={tab} dir="ltr" style={ltrStyle}>
                {(codeSamples[tab]).map((line, index) => (
                  <div className="code-line text-left" key={`${tab}-${index}`} style={{ animationDelay: `${index * 100}ms`, ...ltrStyle }} dir="ltr">
                    <span className="line-number" dir="ltr" style={ltrStyle}>{String(index + 1).padStart(2, '0')}</span>
                    <code className="text-left" dir="ltr" style={ltrStyle}>{highlightCode(line)}</code>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="showcase-cube-wrap">
            <CodeCube />
            <span className="cube-caption" dir={lang === 'ar' ? 'rtl' : 'ltr'} style={{ direction: lang === 'ar' ? 'rtl' : 'ltr', unicodeBidi: 'isolate' }}>
              <Activity size={12} /> {lang === 'en' ? 'Systems in motion' : 'أنظمة متحركة'}
            </span>
          </div>
        </div>

        <div className="showcase-footer text-left" dir="ltr" style={ltrStyle}>
          <div className="telemetry-line text-left" dir="ltr" style={ltrStyle}>
            <span className="telemetry-pulse" />
            <div className="telemetry-track text-left" dir="ltr" style={ltrStyle}>
              {[...telemetry, ...telemetry].map((item, index) => <span key={`${item}-${index}`} dir="ltr" style={ltrStyle}>{item}</span>)}
            </div>
          </div>
          <span className="showcase-status" dir="ltr" style={ltrStyle}><Check size={12} /><span dir={lang === 'ar' ? 'rtl' : 'ltr'} style={{ direction: lang === 'ar' ? 'rtl' : 'ltr', unicodeBidi: 'isolate' }}>{lang === 'en' ? 'All systems operational' : 'جميع الأنظمة تعمل'}</span></span>
        </div>
      </div>
      <div className="showcase-caption">
        <span>{lang === 'en' ? 'A thoughtful stack. Measurable impact.' : 'تقنيات مدروسة. أثر ملموس.'}</span>
        <ChevronRight size={14} className="rtl:rotate-180" />
      </div>
    </div>
  );
}

function highlightCode(line: string) {
  const tokens = line.split(/(export|default|async|function|const|await|return|router|post|status|json|Studio|Experience|getProjects|db|create|projects|req|res|201|"[^"]*"|<\/?Experience|\/>|\{[^}]*\})/g);
  return tokens.map((token, index) => {
    let colorClass = '';
    if (/^(export|default|async|function|const|await|return)$/.test(token)) colorClass = 'code-keyword';
    else if (/^(Studio|Experience|getProjects|create|post|status|json)$/.test(token)) colorClass = 'code-function';
    else if (/^("|201)/.test(token)) colorClass = 'code-string';
    else if (/^(req|res|db|router|projects)$/.test(token)) colorClass = 'code-variable';
    return colorClass ? <span className={colorClass} key={index}>{token}</span> : token;
  });
}
