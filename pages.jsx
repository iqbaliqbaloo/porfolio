/* pages.jsx — HomePage, ProjectDetailPage, NotFoundPage */

const { useEffect, useState } = React;

/* ─────────────  HOME  ───────────── */

function HomePage({ active, onNavigate, route }) {
  return (
    <main>
      <Hero onNavigate={onNavigate} />
      <About />
      <Skills />
      <Projects />
      <GitHubActivity />
      <Blog />
      <Contact />
    </main>
  );
}

/* ─────────────  PROJECT DETAIL  ───────────── */

function ArchitectureDiagram() {
  // Simple, on-brand architecture diagram for Digital Kisan
  const Node = ({ x, y, w = 140, h = 56, label, sub, fill = '#111111', strokeClass = 'stroke-border' }) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" className={strokeClass} fill={fill} strokeWidth="1" />
      <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" className="fill-ink" style={{ font: '600 12px Sora, sans-serif' }}>{label}</text>
      <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" className="fill-muted" style={{ font: '500 10px Inter, sans-serif' }}>{sub}</text>
    </g>
  );

  const Edge = ({ x1, y1, x2, y2 }) => (
    <path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke="url(#edgeGrad)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
  );

  return (
    <div className="bg-surface border border-border rounded-xl p-6 overflow-hidden">
      <div className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Architecture</div>
      <svg viewBox="0 0 720 380" className="w-full h-auto">
        <defs>
          <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#00d4ff" stopOpacity="0.6" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Layer labels */}
        <text x="20" y="30" className="fill-muted" style={{ font: '500 11px JetBrains Mono, monospace' }}>CLIENT</text>
        <text x="20" y="180" className="fill-muted" style={{ font: '500 11px JetBrains Mono, monospace' }}>SERVER</text>
        <text x="20" y="330" className="fill-muted" style={{ font: '500 11px JetBrains Mono, monospace' }}>DATA · AI</text>

        {/* Clients */}
        <Node x={120} y={20} label="Farmer App" sub="React + TS" />
        <Node x={300} y={20} label="Buyer App" sub="React + TS" />
        <Node x={480} y={20} label="Admin" sub="React + TS" />

        {/* API */}
        <Node x={210} y={160} w={300} h={64} label="Express API Gateway" sub="REST · JWT auth · rate-limit" fill="#0c0c0c" />

        {/* Services */}
        <Node x={40} y={300} label="MongoDB" sub="Listings · Users" />
        <Node x={200} y={300} label="Escrow Service" sub="Node · Stripe" />
        <Node x={360} y={300} label="AI Grading" sub="Vision model" />
        <Node x={520} y={300} label="Notifications" sub="Email · push" />

        {/* Edges */}
        <Edge x1={190} y1={76} x2={300} y2={160} />
        <Edge x1={370} y1={76} x2={360} y2={160} />
        <Edge x1={550} y1={76} x2={430} y2={160} />

        <Edge x1={260} y1={224} x2={110} y2={300} />
        <Edge x1={320} y1={224} x2={270} y2={300} />
        <Edge x1={380} y1={224} x2={430} y2={300} />
        <Edge x1={440} y1={224} x2={590} y2={300} />
      </svg>

      <div className="mt-4 text-xs text-muted leading-relaxed">
        Listings flow through a hardened API gateway; escrow only releases on confirmed delivery, and the vision model returns a grade + confidence the buyer sees before purchase.
      </div>
    </div>
  );
}

function ProjectDetailPage({ slug, onNavigate }) {
  const p = PROJECTS.find((x) => x.slug === slug);
  const ref = useReveal();

  useEffect(() => {
    if (!p) return;
    document.title = `${p.name} — Muhammad Iqbal`;
    return () => { document.title = 'Muhammad Iqbal — Full Stack Developer'; };
  }, [p]);

  if (!p) return <NotFoundPage onNavigate={onNavigate} />;

  return (
    <main className="pt-24 sm:pt-28 md:pt-36 pb-12 md:pb-16" ref={ref}>
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        {/* Back */}
        <a href="#/projects" onClick={(e) => { e.preventDefault(); onNavigate('projects'); }}
           className="reveal inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-ink transition-colors mb-8">
          <Icon name="arrow-left" size={14} /> Back to projects
        </a>

        {/* Tags */}
        <div className="reveal flex flex-wrap gap-2 mb-4">
          {p.tags.map((t) => (
            <span key={t} className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full ${
              t === 'Featured' ? 'grad-bg text-black' : 'bg-surface border border-border text-ink/85'
            }`}>{t}</span>
          ))}
        </div>

        {/* Heading */}
        <h1 className="reveal font-display font-extrabold tracking-tight text-3xl sm:text-4xl md:text-6xl leading-[1.05]">{p.name}</h1>
        <p className="reveal mt-3 md:mt-4 text-base md:text-xl text-muted max-w-2xl">{p.tagline}</p>

        {/* Hero image */}
        <div className="reveal mt-10 relative aspect-[16/8] rounded-xl overflow-hidden border border-border">
          <ProjectArt palette={p.palette} glyph={p.glyph} name={p.name} />
        </div>

        {/* Links */}
        <div className="reveal mt-6 flex flex-wrap gap-3">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 cta-grad text-black font-semibold px-5 py-2.5 rounded-lg text-sm">
              Live demo <Icon name="external" size={14} />
            </a>
          )}
          <a href={p.repo} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 bg-surface border border-border hover:border-white/20 text-ink px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors">
            <Icon name="github" size={14} /> Repository
          </a>
        </div>

        {/* Meta row */}
        <div className="reveal mt-12 grid sm:grid-cols-3 gap-3">
          <div className="bg-surface border border-border rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted">Role</div>
            <div className="mt-1.5 text-sm text-ink">{p.role}</div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted">Stack</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <span key={t} className="text-[11px] font-mono text-muted bg-surface-2 border border-border px-2 py-1 rounded-md">{t}</span>
              ))}
            </div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted">Status</div>
            <div className="mt-1.5 text-sm text-ink flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent-cyan" />
              {p.live ? 'Live in production' : 'Source available'}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="reveal mt-12 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="font-display font-bold text-2xl tracking-tight">Overview</h2>
              <p className="mt-3 text-ink/85 leading-relaxed">{p.description}</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl tracking-tight">The hard part</h2>
              <p className="mt-3 text-ink/85 leading-relaxed">{p.challenge}</p>
            </div>
          </div>

          <aside>
            <div className="bg-surface border border-border rounded-xl p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-muted mb-3">Key features</div>
              <ul className="space-y-3">
                {p.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink/90 leading-snug">
                    <span className="mt-1 w-3.5 h-3.5 rounded-full grad-bg flex items-center justify-center text-black flex-shrink-0">
                      <Icon name="check" size={9} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Architecture diagram (Digital Kisan only) */}
        {p.architecture && (
          <div className="reveal mt-12">
            <ArchitectureDiagram />
          </div>
        )}

        {/* Next project */}
        <NextProject current={slug} onNavigate={onNavigate} />
      </div>
    </main>
  );
}

function NextProject({ current, onNavigate }) {
  const idx = PROJECTS.findIndex((p) => p.slug === current);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  return (
    <a href={`#/projects/${next.slug}`}
       className="reveal mt-16 group block bg-surface border border-border hover:border-white/20 rounded-xl p-6 transition-colors">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted">Next project</div>
          <div className="mt-1 font-display font-bold text-2xl tracking-tight group-hover:grad-text transition-colors">{next.name}</div>
          <div className="text-sm text-muted">{next.tagline}</div>
        </div>
        <span className="w-11 h-11 rounded-full grad-bg text-black flex items-center justify-center flex-shrink-0">
          <Icon name="arrow-right" size={18} />
        </span>
      </div>
    </a>
  );
}

/* ─────────────  404  ───────────── */

function NotFoundPage({ onNavigate }) {
  const ref = useReveal();
  const ctaRef = useMagnetic(8, 80);
  return (
    <main className="min-h-[80vh] flex items-center pt-24" ref={ref}>
      <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
        <div className="reveal text-xs font-mono text-accent-cyan tracking-widest uppercase">Error · 404</div>
        <h1 className="reveal mt-4 font-display font-extrabold tracking-tight text-7xl md:text-9xl grad-text">404</h1>
        <p className="reveal mt-4 font-display font-bold text-2xl md:text-3xl">Page not found</p>
        <p className="reveal mt-3 text-muted max-w-md mx-auto">This page doesn't exist. It probably never did. Let's get you back to safer ground.</p>
        <a ref={ctaRef} href="#/" onClick={(e) => { e.preventDefault(); window.location.hash = '/'; setTimeout(() => onNavigate('top'), 320); }}
           className="reveal magnet mt-8 inline-flex items-center gap-2 cta-grad text-black font-semibold px-5 py-3 rounded-lg">
          <Icon name="arrow-left" size={16} /> Back to Home
        </a>
      </div>
    </main>
  );
}

Object.assign(window, { HomePage, ProjectDetailPage, NotFoundPage });
