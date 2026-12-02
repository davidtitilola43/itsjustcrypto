import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUp, ArrowUpRight, Check, Copy, Instagram, Linkedin, Mail, Menu, X,
} from 'lucide-react';
import {
  EDITION, PERSONAS, SNAPSHOT, LEAD, NUMBERS, CATEGORIES, STORIES, HACKS, DIARY, LINKS, QUIZ,
} from './data.js';

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

const CAT_STYLES = {
  politics: { text: 'text-blue', dot: 'bg-blue' },
  laws: { text: 'text-teal', dot: 'bg-teal' },
  markets: { text: 'text-emerald', dot: 'bg-emerald' },
  hacks: { text: 'text-amber-ink', dot: 'bg-amber' },
  acct: { text: 'text-indigo', dot: 'bg-indigo' },
};

const TONE_TEXT = {
  amber: 'text-amber-ink',
  ink: 'text-ink',
  blue: 'text-blue',
  green: 'text-emerald',
};

function Monogram({ size = 32, className = '' }) {
  const bar = Math.max(2, Math.round(size / 12));
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 flex-col items-start justify-center bg-lime ${className}`}
      style={{ width: size, height: size, borderRadius: Math.min(8, Math.round(size / 5)), padding: Math.round(size * 0.24), gap: Math.round(size * 0.11) }}
    >
      <span className="block bg-ink" style={{ height: bar, width: '100%' }} />
      <span className="block bg-ink" style={{ height: bar, width: '64%' }} />
      <span className="block bg-ink" style={{ height: bar, width: '100%' }} />
    </span>
  );
}

function Wordmark({ className = '' }) {
  return (
    <span className={`font-sans font-semibold tracking-[-0.02em] text-ink ${className}`}>
      Its Just Crypto<span className="text-olive">.</span>
    </span>
  );
}

function Eyebrow({ children, className = '' }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

function SectionHead({ eyebrow, title, intro, id }) {
  return (
    <div className="flex flex-col gap-3">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="display text-[32px] font-medium leading-[1.05] sm:text-[40px]">{title}</h2>
      {intro && <p className="max-w-[46ch] text-[16px] text-slate">{intro}</p>}
    </div>
  );
}

function Sources({ list, dark = false }) {
  return (
    <p className={`text-[13px] ${dark ? 'text-ink-muted' : 'text-muted'}`}>
      <span className="font-mono text-[11px] uppercase tracking-[0.08em]">Sources </span>
      {list.map((s, i) => (
        <React.Fragment key={s.href}>
          {i > 0 && <span aria-hidden="true"> · </span>}
          <a href={s.href} target="_blank" rel="noopener" className={`ulink-on ${dark ? 'hover:text-surface' : 'hover:text-ink'}`}>
            {s.label}
          </a>
        </React.Fragment>
      ))}
    </p>
  );
}

function Takeaway({ children }) {
  return (
    <div className="rounded-md border border-line bg-wash px-4 py-3.5">
      <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-olive">What it means for you</p>
      <p className="text-[15.5px] leading-relaxed text-ink">{children}</p>
    </div>
  );
}

/* Accessible overlay used by the menu drawer, story reader and sign-up modal. */
function Overlay({ open, onClose, labelledBy, variant, children }) {
  const panelRef = useRef(null);
  const lastFocus = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    lastFocus.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => {
      const first = panelRef.current && panelRef.current.querySelector('[data-autofocus], button, a, input');
      if (first) first.focus();
    }, 0);
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); closeRef.current(); return; }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus();
    };
  }, [open]);

  if (!open) return null;

  const position = {
    left: 'inset-y-0 left-0 w-[min(360px,88vw)] border-r',
    right: 'inset-y-0 right-0 w-full sm:w-[min(560px,92vw)] sm:border-l',
    center: 'left-1/2 top-1/2 w-[min(480px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 border rounded-lg max-h-[calc(100dvh-32px)]',
  }[variant];

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="Close" tabIndex={-1} onClick={onClose} className="absolute inset-0 h-full w-full cursor-default bg-ink/40" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`absolute flex flex-col overflow-y-auto border-line bg-surface ${position}`}
        style={variant === 'center' ? undefined : { paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        {children}
      </div>
    </div>
  );
}

function CloseButton({ onClick, label = 'Close' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-ink hover:bg-wash"
    >
      <X size={18} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Nav + menu drawer                                                   */
/* ------------------------------------------------------------------ */

const JUMPS = [
  { href: '#lead', label: 'Lead story' },
  { href: '#numbers', label: 'Numbers' },
  { href: '#stories', label: 'Stories' },
  { href: '#hacks', label: 'Hacks' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#diary', label: 'Diary' },
];

function Nav({ onMenu, onJoin }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
      <div className="gutter mx-auto flex max-w-page items-center justify-between gap-4 py-2.5">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open menu"
          aria-haspopup="dialog"
          className="group -ml-2 flex min-h-[44px] items-center gap-2.5 rounded-md px-2 transition-colors hover:bg-wash"
        >
          <Monogram size={32} />
          <Wordmark className="text-[18px]" />
          <Menu size={16} strokeWidth={2} className="text-muted transition-colors group-hover:text-ink" aria-hidden="true" />
        </button>
        <nav aria-label="Sections" className="hidden items-center gap-6 text-[14px] font-medium text-slate md:flex">
          {JUMPS.slice(1).map((j) => (
            <a key={j.href} href={j.href} className="ulink py-1 hover:text-ink">{j.label}</a>
          ))}
        </nav>
        <button
          type="button"
          onClick={onJoin}
          className="min-h-[40px] rounded-full bg-lime px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-[#A6DD1F]"
        >
          Join free
        </button>
      </div>
    </header>
  );
}

function MenuDrawer({ open, onClose, onJoin }) {
  return (
    <Overlay open={open} onClose={onClose} labelledBy="menu-title" variant="left">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span id="menu-title" className="flex items-center gap-2.5">
          <Monogram size={28} />
          <Wordmark className="text-[17px]" />
        </span>
        <CloseButton onClick={onClose} label="Close menu" />
      </div>
      <nav aria-label="Jump to" className="px-5 py-6">
        <Eyebrow className="mb-3">In this edition</Eyebrow>
        <ul className="border-t border-line">
          {JUMPS.map((j) => (
            <li key={j.href} className="border-b border-line">
              <a
                href={j.href}
                onClick={onClose}
                className="flex min-h-[52px] items-center justify-between font-serif text-[22px] font-medium text-ink transition-colors hover:bg-wash"
              >
                {j.label}
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto flex flex-col gap-4 border-t border-line px-5 py-6">
        <button
          type="button"
          onClick={() => { onClose(); onJoin(); }}
          className="min-h-[46px] rounded-full bg-lime px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-[#A6DD1F]"
        >
          Join free
        </button>
        <div className="flex gap-5 text-[14px] text-slate">
          <a className="ulink-on hover:text-ink" href={LINKS.instagram} target="_blank" rel="noopener">Instagram</a>
          <a className="ulink-on hover:text-ink" href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a className="ulink-on hover:text-ink" href={LINKS.substack} target="_blank" rel="noopener">Newsletter</a>
        </div>
      </div>
    </Overlay>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Sparkline({ series, active, onPick }) {
  const W = 320; const H = 112; const PX = 10; const PY = 14;
  const vals = series.points.map((p) => p.v);
  const min = Math.min(...vals); const max = Math.max(...vals);
  const span = max - min || 1;
  const xy = series.points.map((p, i) => [
    PX + (i * (W - PX * 2)) / (series.points.length - 1),
    PY + ((max - p.v) / span) * (H - PY * 2),
  ]);
  const line = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const area = `${line} L${xy[xy.length - 1][0].toFixed(1)} ${H} L${xy[0][0].toFixed(1)} ${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`${series.name} key prices in November: ${series.points.map((p) => `${p.d} $${p.v.toLocaleString('en-GB')}`).join(', ')}`}>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#2C3238" strokeWidth="1" />
      ))}
      <path d={area} fill="#F59E0B" fillOpacity="0.1" />
      <path d={line} fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {xy.map(([x, y], i) => (
        <g key={series.points[i].d} onMouseEnter={() => onPick(i)} onClick={() => onPick(i)} style={{ cursor: 'pointer' }}>
          <circle cx={x} cy={y} r="14" fill="transparent" />
          {i === active && <line x1={x} x2={x} y1="0" y2={H} stroke="#A3ABB5" strokeWidth="1" strokeDasharray="2 3" />}
          <circle cx={x} cy={y} r={i === active ? 5 : 3} fill={i === active ? '#B4EC2D' : '#F59E0B'} stroke="#14171A" strokeWidth={i === active ? 2 : 0} />
        </g>
      ))}
    </svg>
  );
}

function SnapshotCard() {
  const [key, setKey] = useState('btc');
  const series = SNAPSHOT[key];
  const [active, setActive] = useState(series.points.length - 1);
  useEffect(() => { setActive(SNAPSHOT[key].points.length - 1); }, [key]);
  const pt = series.points[Math.min(active, series.points.length - 1)];

  return (
    <aside aria-label="Market snapshot" className="on-dark rounded-lg bg-ink text-surface">
      <div className="flex items-center justify-between gap-3 border-b border-ink-line px-5 py-4">
        <div className="flex items-center gap-3">
          <Monogram size={40} />
          <div>
            <p className="text-[15px] font-semibold leading-tight">Market snapshot</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">November 2026 · key prices</p>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-4">
        <div role="tablist" aria-label="Choose coin" className="mb-4 inline-flex rounded-md border border-ink-line p-0.5">
          {['btc', 'eth'].map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={key === k}
              onClick={() => setKey(k)}
              className={`min-h-[36px] rounded px-3.5 font-mono text-[12px] font-semibold tracking-[0.06em] transition-colors ${key === k ? 'bg-surface text-ink' : 'text-ink-muted hover:text-surface'}`}
            >
              {SNAPSHOT[k].label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="num font-mono text-[34px] font-semibold leading-none tracking-[-0.02em]">{series.headline}</span>
          <span className="num font-mono text-[13px] font-semibold text-amber-bright">{series.change}</span>
        </div>

        <div className="mt-4">
          <Sparkline series={series} active={active} onPick={setActive} />
        </div>

        <div className="mt-2 flex flex-wrap gap-1" role="group" aria-label="Select a date">
          {series.points.map((p, i) => (
            <button
              key={p.d}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`min-h-[32px] rounded px-2 font-mono text-[11px] transition-colors ${i === active ? 'bg-ink-2 text-surface underline underline-offset-4' : 'text-ink-muted hover:text-surface'}`}
            >
              {p.d}
            </button>
          ))}
        </div>

        <p className="mt-2 min-h-[22px] font-mono text-[12.5px] text-surface" aria-live="polite">
          <span className="num font-semibold">${pt.v.toLocaleString('en-GB')}</span>
          <span className="text-ink-muted"> · {pt.d} · {pt.note}</span>
        </p>
      </div>

      <dl className="grid grid-cols-3 border-t border-ink-line">
        {SNAPSHOT.stats.map((s, i) => (
          <div key={s.k} className={`flex flex-col-reverse gap-1 px-4 py-3.5 ${i ? 'border-l border-ink-line' : ''}`}>
            <dt className="text-[11.5px] leading-snug text-ink-muted">{s.k}</dt>
            <dd className={`num font-mono text-[17px] font-semibold ${s.tone === 'amber' ? 'text-amber-bright' : 'text-surface'}`}>{s.v}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-ink-line px-5 py-2.5 text-[11.5px] text-ink-muted">Reported prices on key dates, not a full daily chart.</p>
    </aside>
  );
}

function Hero() {
  const [persona, setPersona] = useState(null);
  const active = PERSONAS.find((p) => p.id === persona);
  return (
    <section className="gutter mx-auto max-w-page pb-10 pt-8 sm:pt-12 lg:pb-14">
      <div className="grid items-start gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className="flex flex-col gap-5 lg:pt-4">
          <p className="flex items-center gap-2.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            <span className="h-2 w-2 rounded-full bg-lime ring-2 ring-olive/30" aria-hidden="true" />
            {EDITION.weekOf}
          </p>
          <h1 className="display text-[48px] font-medium leading-[0.98] sm:text-[64px] lg:text-[76px]">
            Crypto news, minus the <span className="text-olive">noise.</span>
          </h1>
          <p className="max-w-[40ch] text-[17px] leading-relaxed text-slate sm:text-[18px]">
            Hacks, new laws, politics and the coins everyone is talking about, explained in plain English for students, young professionals and the crypto-curious.
          </p>
          <div>
            <p className="eyebrow mb-2.5">Who it's for</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Who it's for">
              {PERSONAS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={persona === p.id}
                  onClick={() => setPersona(persona === p.id ? null : p.id)}
                  className={`min-h-[40px] rounded-full border px-4 text-[14px] font-medium transition-colors ${persona === p.id ? 'border-ink bg-ink text-surface' : 'border-line bg-surface text-slate hover:border-ink hover:text-ink'}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <p className="mt-3 min-h-[48px] max-w-[52ch] text-[15px] text-slate" aria-live="polite">
              {active ? (
                <><span className="font-semibold text-ink">{active.label}: </span>{active.note}</>
              ) : (
                <span className="text-muted">Tap the one that fits you to see what you'll get.</span>
              )}
            </p>
          </div>
        </div>
        <SnapshotCard />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lead story                                                          */
/* ------------------------------------------------------------------ */

function LeadStory() {
  const [open, setOpen] = useState(false);
  const max = Math.max(...LEAD.bars.map((b) => b.value));
  return (
    <section id="lead" aria-labelledby="lead-title" className="gutter mx-auto max-w-page scroll-mt-20 py-10 lg:py-14">
      <article className="grid overflow-hidden rounded-lg border border-line bg-surface lg:grid-cols-[0.92fr_1.08fr]">
        <div className="on-dark flex flex-col justify-between gap-8 bg-ink p-6 text-surface sm:p-8">
          <p className="flex items-center gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-amber-bright">
            <span className="h-2 w-2 rounded-full bg-amber-bright" aria-hidden="true" />
            {LEAD.eyebrow}
          </p>
          <div>
            <p className="num font-mono text-[64px] font-semibold leading-none tracking-[-0.04em] text-amber-bright sm:text-[88px]">{LEAD.stat}</p>
            <p className="mt-3 max-w-[30ch] font-mono text-[12px] uppercase leading-relaxed tracking-[0.06em] text-ink-muted">{LEAD.statLabel}</p>
          </div>
          <div className="flex flex-col gap-3" aria-label="Bitcoin in November: open, low and close">
            {LEAD.bars.map((b) => (
              <div key={b.label} className="grid grid-cols-[92px_1fr_auto] items-center gap-3 font-mono text-[12px] text-ink-muted">
                <span>{b.label}</span>
                <span className="h-2 rounded-sm bg-ink-line" aria-hidden="true">
                  <span className={`block h-full rounded-sm ${b.tone === 'amber' ? 'bg-amber-bright' : 'bg-ink-muted'}`} style={{ width: `${(b.value / max) * 100}%` }} />
                </span>
                <span className="num text-surface">{b.display}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4 p-6 sm:p-8">
          <p className="flex flex-wrap items-center gap-x-3 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
            {LEAD.meta.map((m, i) => (
              <React.Fragment key={m}>
                {i > 0 && <span aria-hidden="true">•</span>}
                <span>{m}</span>
              </React.Fragment>
            ))}
          </p>
          <h2 id="lead-title" className="display text-[32px] font-semibold leading-[1.05] sm:text-[42px]">{LEAD.title}</h2>
          {LEAD.summary.map((p) => <p key={p.slice(0, 24)} className="text-[16.5px] leading-relaxed">{p}</p>)}
          <div id="lead-more" hidden={!open} className="flex flex-col gap-4">
            {LEAD.more.map((p) => <p key={p.slice(0, 24)} className="text-[16.5px] leading-relaxed">{p}</p>)}
            <Takeaway>{LEAD.takeaway}</Takeaway>
            <Sources list={LEAD.sources} />
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="lead-more"
            onClick={() => setOpen(!open)}
            className="group mt-1 inline-flex min-h-[44px] items-center gap-2 self-start text-[15px] font-semibold text-ink"
          >
            <span className="ulink-on">{open ? 'Show less' : 'Read full analysis'}</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className={`transition-transform ${open ? '-rotate-90' : ''}`} />
          </button>
        </div>
      </article>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Numbers                                                             */
/* ------------------------------------------------------------------ */

function Numbers() {
  return (
    <section id="numbers" aria-labelledby="numbers-title" className="gutter mx-auto max-w-page scroll-mt-20 py-10">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-14">
        <SectionHead eyebrow="November in numbers" title="Four figures to know" id="numbers-title" intro="The month in four data points, each one covered in this edition." />
        <dl className="grid grid-cols-2 overflow-hidden rounded-lg border border-line bg-surface">
          {NUMBERS.map((n, i) => (
            <div
              key={n.v}
              className={`flex flex-col-reverse justify-end gap-2 p-5 sm:p-6 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line' : ''}`}
            >
              <dt className="text-[14px] leading-snug text-slate">{n.l}</dt>
              <dd className={`num font-mono text-[28px] font-semibold leading-none tracking-[-0.02em] sm:text-[36px] ${TONE_TEXT[n.tone]}`}>{n.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stories                                                             */
/* ------------------------------------------------------------------ */

function CatLabel({ story }) {
  const s = CAT_STYLES[story.cat];
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] ${s.text}`}>
      <span className={`h-2 w-2 rounded-sm ${s.dot}`} aria-hidden="true" />
      {story.tag}
    </span>
  );
}

function StoryStats({ stats, size = 'md' }) {
  if (!stats) return null;
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-3">
      {stats.map((s) => (
        <div key={s.k} className="flex flex-col-reverse">
          <dt className="font-mono text-[11.5px] text-muted">{s.k}</dt>
          <dd className={`num font-mono font-semibold text-ink ${size === 'lg' ? 'text-[26px]' : 'text-[21px]'}`}>{s.v}</dd>
        </div>
      ))}
    </dl>
  );
}

function StoryRow({ story, featured, wide, onOpen }) {
  return (
    <li className={featured || wide ? 'sm:col-span-2' : ''}>
      <button
        type="button"
        onClick={() => onOpen(story.id)}
        aria-haspopup="dialog"
        className="group flex h-full w-full flex-col gap-3 border-t border-line px-1 py-6 text-left transition-colors hover:bg-wash sm:px-4"
      >
        <CatLabel story={story} />
        <span className={`display font-medium leading-[1.12] ${featured ? 'text-[28px] sm:text-[36px]' : 'text-[23px]'}`}>
          <span className="ulink">{story.title}</span>
        </span>
        <span className={`text-slate ${featured ? 'max-w-[60ch] text-[16.5px]' : 'text-[15.5px]'}`}>{story.dek}</span>
        {featured && <span className="mt-1"><StoryStats stats={story.stats} size="lg" /></span>}
        <span className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="font-mono text-[12px] text-muted">{story.date} · {story.read}</span>
          <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink">
            Read <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </span>
        </span>
      </button>
    </li>
  );
}

function Reader({ storyId, onClose, onOpen }) {
  const idx = STORIES.findIndex((s) => s.id === storyId);
  const story = STORIES[idx];
  const next = STORIES[(idx + 1) % STORIES.length];
  const scrollRef = useRef(null);
  useEffect(() => {
    const panel = scrollRef.current && scrollRef.current.closest('[role=dialog]');
    if (panel) panel.scrollTop = 0;
  }, [storyId]);
  return (
    <Overlay open={!!story} onClose={onClose} labelledBy="reader-title" variant="right">
      {story && (
        <>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface px-5 py-3">
            <CatLabel story={story} />
            <CloseButton onClick={onClose} label="Close story" />
          </div>
          <article ref={scrollRef} className="flex flex-col gap-5 px-5 py-7 sm:px-8">
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-muted">{story.date} · {story.read} read</p>
            <h2 id="reader-title" className="display text-[32px] font-semibold leading-[1.08] sm:text-[38px]">{story.title}</h2>
            <p className="font-serif text-[20px] leading-snug text-slate">{story.dek}</p>
            {story.stats && <div className="border-y border-line py-4"><StoryStats stats={story.stats} /></div>}
            {story.body.map((p) => <p key={p.slice(0, 24)} className="text-[16.5px] leading-[1.7] text-slate">{p}</p>)}
            <Takeaway>{story.takeaway}</Takeaway>
            <Sources list={story.sources} />
          </article>
          <div className="mt-auto border-t border-line px-5 py-4 sm:px-8">
            <button
              type="button"
              onClick={() => onOpen(next.id)}
              className="group flex w-full items-center justify-between gap-4 rounded-md py-2 text-left"
            >
              <span>
                <span className="eyebrow block">Next story</span>
                <span className="mt-1 block font-serif text-[19px] font-medium leading-snug text-ink"><span className="ulink">{next.title}</span></span>
              </span>
              <ArrowRight size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-ink" />
            </button>
          </div>
        </>
      )}
    </Overlay>
  );
}

function Stories({ onOpen }) {
  const [cat, setCat] = useState('all');
  const list = useMemo(() => STORIES.filter((s) => cat === 'all' || s.cat === cat), [cat]);
  return (
    <section id="stories" aria-labelledby="stories-title" className="gutter mx-auto max-w-page scroll-mt-20 pb-12 pt-14 lg:pt-16">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <SectionHead eyebrow="Latest stories" title="What's moving crypto" id="stories-title" />
        <p className="max-w-[40ch] text-[15.5px] text-slate">Tap a story to read the full thing. Each one ends with what it means for you.</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter stories by topic">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={cat === c.id}
            onClick={() => setCat(c.id)}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-colors ${cat === c.id ? 'border-ink bg-ink text-surface' : 'border-line bg-surface text-slate hover:border-ink hover:text-ink'}`}
          >
            {c.dot && <span className={`h-2 w-2 rounded-full ${c.dot}`} aria-hidden="true" />}
            {c.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} {list.length === 1 ? 'story' : 'stories'} shown</p>
      <ul className="mt-6 grid border-b border-line sm:grid-cols-2 sm:gap-x-6">
        {list.map((s, i) => {
          const featured = i === 0 && list.length > 1;
          const rest = list.length - (list.length > 1 ? 1 : 0);
          const wide = !featured && i === list.length - 1 && rest % 2 === 1;
          return <StoryRow key={s.id} story={s} featured={featured} wide={wide} onOpen={onOpen} />;
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Hacks chart                                                         */
/* ------------------------------------------------------------------ */

function Hacks() {
  const max = HACKS[0].v;
  return (
    <section id="hacks" aria-labelledby="hacks-title" className="gutter mx-auto max-w-page scroll-mt-20 py-10 lg:py-14">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <SectionHead
          eyebrow="2026 so far"
          title="The year's biggest hacks, to scale"
          id="hacks-title"
          intro="One theft dwarfs the rest. Every other hack on this list put together is less than a quarter of what was taken from Binance."
        />
        <div className="rounded-lg border border-line bg-surface p-5 sm:p-6">
          <ul className="flex flex-col gap-4">
            {HACKS.map((h, i) => (
              <li key={h.who} className="grid grid-cols-[1fr_auto] items-end gap-x-4 gap-y-1.5 sm:grid-cols-[150px_1fr_72px] sm:items-center">
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold leading-tight text-ink">{h.who}</span>
                  <span className="block font-mono text-[11.5px] text-muted">{h.meta}</span>
                </span>
                <span className="col-span-2 row-start-2 h-3 rounded-sm bg-wash sm:col-span-1 sm:row-start-auto" aria-hidden="true">
                  <span className={`block h-full rounded-sm ${i === 0 ? 'bg-amber' : 'bg-amber/40'}`} style={{ width: `${Math.max(1, (h.v / max) * 100)}%` }} />
                </span>
                <span className="num text-right font-mono text-[14px] font-semibold text-ink">{h.display}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-line pt-4 text-[13px] text-muted">
            Amounts as first reported; some estimates vary. Coldcard is shown at the low end of a $115–130m range. Sources:{' '}
            <a className="ulink-on hover:text-ink" href="https://www.trmlabs.com/resources/blog/north-korea-steals-usd-6-36-billion-from-binance-in-the-largest-hack-in-history" target="_blank" rel="noopener">TRM Labs</a>,{' '}
            <a className="ulink-on hover:text-ink" href="https://www.thestreet.com/crypto/markets/major-defi-hack-becomes-the-largest-of-2026-yet" target="_blank" rel="noopener">TheStreet</a>.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Quiz                                                                */
/* ------------------------------------------------------------------ */

function scoreLine(score, total) {
  if (score === total) return 'Full marks. You could write next week’s edition.';
  if (score >= total - 1) return 'Nearly perfect. You clearly read the stories.';
  if (score >= Math.ceil(total / 2)) return 'Not bad. Skim the stories above to pick up the rest.';
  return 'Tricky week. The stories above have every answer.';
}

function Quiz({ onJoin }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const qRef = useRef(null);
  const item = QUIZ[i];
  const answered = picked !== null;
  const last = i === QUIZ.length - 1;

  function pick(idx) {
    if (answered) return;
    setPicked(idx);
    if (idx === item.a) setScore((s) => s + 1);
  }
  function next() {
    if (last) { setFinished(true); return; }
    setI(i + 1);
    setPicked(null);
    setTimeout(() => qRef.current && qRef.current.focus(), 0);
  }
  function restart() {
    setI(0); setPicked(null); setScore(0); setFinished(false);
    setTimeout(() => qRef.current && qRef.current.focus(), 0);
  }

  return (
    <section id="quiz" aria-labelledby="quiz-title" className="gutter mx-auto max-w-page scroll-mt-20 py-12 lg:py-16">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <SectionHead
          eyebrow="Quiz"
          title="Were you paying attention?"
          id="quiz-title"
          intro={`${QUIZ.length} quick questions on this edition's stories. No sign-up needed.`}
        />
        <div className="rounded-lg border border-line bg-surface">
          {!finished ? (
            <>
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 sm:px-6">
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Question <span className="num text-ink">{i + 1}</span> of <span className="num">{QUIZ.length}</span>
                </span>
                <span className="flex gap-1" aria-hidden="true">
                  {QUIZ.map((_, k) => (
                    <span key={k} className={`h-1.5 w-6 rounded-sm ${k < i || (k === i && answered) ? 'bg-ink' : k === i ? 'bg-lime' : 'bg-line'}`} />
                  ))}
                </span>
              </div>
              <div className="flex flex-col gap-4 px-5 py-5 sm:px-6">
                <p ref={qRef} tabIndex={-1} className="display text-[23px] font-medium leading-snug outline-none sm:text-[26px]">{item.q}</p>
                <div className="grid gap-2" role="group" aria-label="Answers">
                  {item.o.map((opt, idx) => {
                    const right = answered && idx === item.a;
                    const wrong = answered && idx === picked && idx !== item.a;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => pick(idx)}
                        disabled={answered}
                        className={`flex min-h-[50px] items-center gap-3 rounded-md border px-4 py-3 text-left text-[15.5px] transition-colors ${
                          right ? 'border-olive bg-wash text-ink' : wrong ? 'border-amber-ink text-ink' : answered ? 'border-line text-muted' : 'border-line bg-alabaster text-ink hover:border-ink hover:bg-wash'
                        }`}
                      >
                        <span className="w-4 shrink-0 font-mono text-[12px] font-semibold text-muted">{'ABCD'[idx]}</span>
                        <span className="flex-1">{opt}</span>
                        {right && <Check size={18} strokeWidth={2.5} className="shrink-0 text-olive" aria-label="Correct answer" />}
                        {wrong && <X size={18} strokeWidth={2.5} className="shrink-0 text-amber-ink" aria-label="Your answer" />}
                      </button>
                    );
                  })}
                </div>
                <p className="min-h-[48px] text-[15px] text-slate" aria-live="polite">
                  {answered && (
                    <>
                      <span className={`font-semibold ${picked === item.a ? 'text-olive' : 'text-amber-ink'}`}>{picked === item.a ? 'Correct. ' : 'Not quite. '}</span>
                      {item.e}
                    </>
                  )}
                </p>
                <div>
                  <button
                    type="button"
                    onClick={next}
                    disabled={!answered}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-semibold text-surface transition-colors disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
                  >
                    {last ? 'See my score' : 'Next question'} <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-4 px-5 py-7 sm:px-6" aria-live="polite">
              <p className="eyebrow">Your score</p>
              <p className="num font-mono text-[56px] font-semibold leading-none tracking-[-0.03em] text-ink">
                {score}<span className="text-muted">/{QUIZ.length}</span>
              </p>
              <p className="display text-[22px] font-medium leading-snug">{scoreLine(score, QUIZ.length)}</p>
              <p className="text-[15px] text-slate">A new quiz comes with every edition. Join free to get it in your inbox.</p>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={onJoin} className="min-h-[46px] rounded-full bg-lime px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-[#A6DD1F]">Join free</button>
                <button type="button" onClick={restart} className="min-h-[46px] rounded-full border border-line bg-surface px-5 text-[15px] font-semibold text-ink transition-colors hover:border-ink hover:bg-wash">Play again</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Diary                                                               */
/* ------------------------------------------------------------------ */

function Diary() {
  return (
    <section id="diary" aria-labelledby="diary-title" className="gutter mx-auto max-w-page scroll-mt-20 pb-16 pt-12">
      <SectionHead eyebrow="Diary" title="Coming up" id="diary-title" />
      <ol className="mt-6 grid gap-3 md:grid-cols-3">
        {DIARY.map((d) => (
          <li key={d.title} className="grid grid-cols-[60px_1fr] gap-4 rounded-lg border border-line bg-surface p-4 sm:p-5">
            <span className="flex h-[64px] flex-col items-center justify-center rounded-md bg-wash text-center">
              <span className="num font-mono text-[22px] font-semibold leading-none text-ink">{d.day}</span>
              <span className="mt-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">{d.mon}</span>
            </span>
            <span className="min-w-0">
              <span className="block text-[16px] font-semibold leading-snug text-ink">{d.title}</span>
              <span className="mt-1 block text-[14.5px] leading-relaxed text-slate">{d.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Join modal                                                          */
/* ------------------------------------------------------------------ */

function JoinModal({ open, onClose }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(null); // null | { opened: boolean, url: string }
  const [copied, setCopied] = useState(false);

  useEffect(() => { if (open) { setDone(null); setError(''); setCopied(false); } }, [open]);

  const url = `${LINKS.subscribe}?email=${encodeURIComponent(email.trim())}`;

  function submit(e) {
    e.preventDefault();
    const v = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError('Enter a full email address, like name@example.com.');
      return;
    }
    setError('');
    let win = null;
    try { win = window.open(url, '_blank'); if (win) win.opener = null; } catch (err) { win = null; }
    setDone({ opened: !!win, url });
  }

  function copyEmail() {
    const ok = () => { setCopied(true); setTimeout(() => setCopied(false), 1600); };
    try { navigator.clipboard.writeText(LINKS.email).then(ok, () => {}); } catch (err) { /* text stays selectable */ }
  }

  return (
    <Overlay open={open} onClose={onClose} labelledBy="join-title" variant="center">
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Monogram size={36} />
          <h2 id="join-title" className="display text-[26px] font-semibold leading-tight">{done ? 'Nearly there' : 'Join the community'}</h2>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      {!done ? (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4 px-5 py-5 sm:px-6">
          <p className="text-[15.5px] text-slate">One free email a week with the stories that matter, explained in plain English. Readers' questions get answered in the next issue.</p>
          <ul className="flex flex-col gap-2 text-[14.5px] text-ink">
            {['A 5-minute weekly roundup, no jargon', 'Reader questions answered each week', 'A monthly deep-dive for accountants'].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <Check size={17} strokeWidth={2.5} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />{t}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="join-email" className="text-[14px] font-semibold text-ink">Email address</label>
            <input
              id="join-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              data-autofocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? 'join-error' : undefined}
              placeholder="name@example.com"
              className="min-h-[48px] rounded-md border border-line bg-alabaster px-3.5 text-[16px] text-ink placeholder:text-muted focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-ink"
            />
            {error && <p id="join-error" className="text-[13.5px] font-medium text-amber-ink">{error}</p>}
          </div>
          <button type="submit" className="min-h-[48px] rounded-full bg-lime px-5 text-[15.5px] font-semibold text-ink transition-colors hover:bg-[#A6DD1F]">
            Subscribe free
          </button>
          <p className="text-[12.5px] text-muted">Sign-up is handled by Substack. You can unsubscribe at any time.</p>
        </form>
      ) : (
        <div className="flex flex-col gap-4 px-5 py-5 sm:px-6">
          <p className="flex items-start gap-3 text-[15.5px] text-ink">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime"><Check size={15} strokeWidth={3} aria-hidden="true" /></span>
            {done.opened
              ? 'Substack has opened in a new tab with your email filled in. Press Subscribe there to finish.'
              : 'One last step: finish signing up on Substack. Your email is already filled in.'}
          </p>
          <a
            href={done.url}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-5 text-[15px] font-semibold text-surface"
          >
            {done.opened ? 'Open Substack again' : 'Finish on Substack'} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button type="button" onClick={() => setDone(null)} className="self-start text-[14px] font-medium text-slate"><span className="ulink-on">Use a different email</span></button>
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-line bg-alabaster px-5 py-4 sm:px-6">
        <p className="text-[14px] text-slate">Got a story tip or question?</p>
        <div className="flex flex-wrap items-center gap-2">
          <Mail size={16} className="text-muted" aria-hidden="true" />
          <code className="select-all font-mono text-[13.5px] text-ink">{LINKS.email}</code>
          <button type="button" onClick={copyEmail} className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-line px-2.5 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-wash">
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}{copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <div className="flex gap-4 text-[14px]">
          <a className="inline-flex items-center gap-1.5 text-ink" href={LINKS.instagram} target="_blank" rel="noopener"><Instagram size={16} aria-hidden="true" /><span className="ulink-on">@itsjust.crypto</span></a>
          <a className="inline-flex items-center gap-1.5 text-ink" href={LINKS.linkedin} target="_blank" rel="noopener"><Linkedin size={16} aria-hidden="true" /><span className="ulink-on">LinkedIn</span></a>
        </div>
      </div>
    </Overlay>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  function toTop() {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const target = document.getElementById('top');
    if (target) target.focus({ preventScroll: true });
  }
  return (
    <footer className="border-t border-line bg-alabaster">
      <div className="gutter mx-auto flex max-w-page flex-col gap-8 pb-12 pt-10 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-[58ch] flex-col gap-3">
          <span className="flex items-center gap-2.5"><Monogram size={28} /><Wordmark className="text-[19px]" /></span>
          <p className="text-[14px] leading-relaxed text-slate">
            Written by David Titilola, an ACA trainee who audits crypto and digital asset funds. Nothing here is financial advice. Always check the original sources before acting. Views are the author's own and don't represent any employer.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] font-medium text-ink">
          <a className="ulink-on" href={LINKS.substack} target="_blank" rel="noopener">Newsletter</a>
          <a className="ulink-on" href={LINKS.instagram} target="_blank" rel="noopener">Instagram</a>
          <a className="ulink-on" href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <button type="button" onClick={toTop} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-line bg-surface px-3 transition-colors hover:border-ink hover:bg-wash">
            <ArrowUp size={15} aria-hidden="true" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

function Rule() {
  return <div className="gutter mx-auto max-w-page"><hr className="m-0 border-0 border-t border-line" /></div>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [join, setJoin] = useState(false);
  const [storyId, setStoryId] = useState(null);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-surface">Skip to content</a>
      <Nav onMenu={() => setMenu(true)} onJoin={() => setJoin(true)} />
      <main id="main">
        <div id="top" tabIndex={-1} className="outline-none" />
        <Hero />
        <Rule />
        <LeadStory />
        <Rule />
        <Numbers />
        <Stories onOpen={setStoryId} />
        <Rule />
        <Hacks />
        <Rule />
        <Quiz onJoin={() => setJoin(true)} />
        <Rule />
        <Diary />
      </main>
      <Footer />
      <MenuDrawer open={menu} onClose={() => setMenu(false)} onJoin={() => setJoin(true)} />
      <Reader storyId={storyId} onClose={() => setStoryId(null)} onOpen={setStoryId} />
      <JoinModal open={join} onClose={() => setJoin(false)} />
    </>
  );
}
