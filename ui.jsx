/* ui.jsx — primitives, hooks, icons */

const { useEffect, useRef, useState, useCallback, useMemo, createContext, useContext } = React;

/* ────────────────────────────────────────────────────────────
   Data
   ──────────────────────────────────────────────────────────── */

const PROJECTS = [
  {
    slug: 'toolsuite',
    name: 'ToolSuite',
    tagline: 'Eight practical productivity tools in one clean, deployed app.',
    tags: ['Live', 'Personal'],
    palette: 'pg-purple',
    glyph: 'tool',
    tech: ['Next.js', 'React', 'JavaScript', 'Tailwind CSS', 'Vercel'],
    features: [
      'Resume Builder — export-ready professional CV',
      'Invoice Generator — branded, printable invoices',
      'BMI Calculator — health metric tracker',
      '5 more productivity utilities in one clean interface',
    ],
    description:
      'ToolSuite is a collection of eight practical everyday tools shipped as one polished Next.js app. Resume builder, invoice generator, BMI calculator, and five more — all fast, clean, and ad-free. No accounts, no friction. Live on Vercel.',
    challenge:
      "Making eight distinct tools feel like one cohesive product. A unified design system and shared component library keep the UX consistent while each tool's logic stays isolated and independently testable.",
    role: 'Solo build — design system, all eight tools, Vercel deployment.',
    live: 'https://toolsuite-bice.vercel.app',
    repo: 'https://github.com/iqbaliqbaloo/toolsuite',
  },
  {
    slug: 'digital-kisan',
    name: 'Digital Kisan',
    tagline: 'Direct farmer-to-buyer marketplace with AI crop grading.',
    tags: ['Featured', 'FYP', 'Team'],
    palette: 'pg-green',
    glyph: 'leaf',
    tech: ['React Native', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Escrow payments protecting both farmer and buyer',
      'AI crop grading from a single image upload',
      'Dual dashboards for farmers and buyers',
      'End-to-end order tracking & dispute resolution',
    ],
    description:
      "Digital Kisan removes middlemen from Pakistan's agricultural supply chain. Farmers list produce, an AI model scores crop quality from a single photo, and escrow holds payment until delivery is confirmed. Built as my final-year project with a small team.",
    challenge:
      'The hardest problem was building trust between strangers transacting across provinces. We solved it with three layers: AI-verified quality grades, escrow-held payments, and order milestones that release funds only after buyer confirmation.',
    role: 'Full-stack lead — architecture, AI pipeline integration, escrow flow, and farmer dashboard.',
    live: 'https://digitalkisan.vercel.app',
    repo: 'https://github.com/iqbaliqbaloo/digital-kisan',
    architecture: true,
  },
  {
    slug: 'reclaim',
    name: 'Reclaim',
    tagline: 'AI-powered lost & found platform.',
    tags: ['Personal'],
    palette: 'pg-blue',
    glyph: 'compass',
    tech: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
    features: [
      'AI image + text matching to surface likely pairs',
      'Claim verification flow with proof-of-ownership questions',
      'Real-time notifications when matches appear',
      'Privacy-first contact handoff between parties',
    ],
    description:
      'Reclaim turns the awkward bulletin board of "lost & found" into a real product. Users post what they lost or found; an AI model matches descriptions and images, then a structured verification step protects rightful owners before contact is exchanged.',
    challenge:
      'False positives are the entire game here. The model has to be confident enough to surface matches but humble enough to demand verification — we tuned a two-stage pipeline (vector similarity, then structured Q&A) to keep the signal high.',
    role: 'Solo build — ML matching pipeline, claim verification UX, notification system.',
    live: 'https://reclaim.vercel.app',
    repo: 'https://github.com/iqbaliqbaloo/reclaim',
  },
];

const SKILLS = [
  {
    cat: 'Languages',
    items: [
      { name: 'JavaScript', used: 'ToolSuite, Digital Kisan, Reclaim' },
      { name: 'TypeScript', used: 'Digital Kisan, Reclaim' },
    ],
  },
  {
    cat: 'Frontend',
    items: [
      { name: 'React', used: 'every project' },
      { name: 'Next.js', used: 'ToolSuite, Reclaim' },
      { name: 'React Native', used: 'Digital Kisan (mobile app)' },
      { name: 'Tailwind CSS', used: 'ToolSuite, Reclaim' },
    ],
  },
  {
    cat: 'Backend',
    items: [
      { name: 'Node.js', used: 'Digital Kisan, Reclaim' },
      { name: 'Express.js', used: 'Digital Kisan, Reclaim' },
    ],
  },
  {
    cat: 'Databases',
    items: [
      { name: 'MongoDB', used: 'Digital Kisan, Reclaim' },
      { name: 'PostgreSQL', used: 'Reclaim' },
    ],
  },
  {
    cat: 'Tools',
    items: [
      { name: 'Git', used: 'version control across every project' },
      { name: 'Postman', used: 'API testing' },
      { name: 'Vercel', used: 'deployment for all projects' },
      { name: 'VS Code', used: 'daily driver' },
    ],
  },
];

const STATS = [
  { label: 'Projects shipped', value: 3, suffix: '' },
  { label: 'Tools in ToolSuite', value: 8, suffix: '' },
  { label: 'GitHub repos', value: 10, suffix: '+' },
  { label: 'Year of graduation', value: 2026, suffix: '' },
];

const BLOG_POSTS = [
  {
    title: 'Building ToolSuite: 8 tools, one clean interface',
    excerpt: 'How I designed and shipped a multi-tool productivity suite — resume builder, invoice generator, BMI calculator, and more.',
  },
  {
    title: 'How I built an AI crop grading system for Digital Kisan',
    excerpt: 'From a single phone photo to a confidence-scored grade — the model, the dataset, and the production tradeoffs.',
  },
  {
    title: 'Building Reclaim: AI matching for lost & found',
    excerpt: 'Vector similarity gets you to "interesting"; structured verification gets you to "safe to contact a stranger".',
  },
];

/* ────────────────────────────────────────────────────────────
   Hooks
   ──────────────────────────────────────────────────────────── */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) { el.classList.add('in'); return; }
    const items = el.matches('.reveal') ? [el] : Array.from(el.querySelectorAll('.reveal'));
    items.forEach((node, i) => { node.style.transitionDelay = `${i * 0.08}s`; });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

function useCountUp(target, duration = 1200) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) { setVal(target); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(eased * target));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);
  return [val, ref];
}

function useMagnetic(strength = 8, radius = 80) {
  const ref = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < radius + Math.max(r.width, r.height) / 2) {
        const f = Math.min(1, (radius - Math.max(0, dist - Math.max(r.width, r.height) / 2)) / radius);
        const tx = (dx / dist) * strength * f || 0;
        const ty = (dy / dist) * strength * f || 0;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => { el.style.transform = `translate(${tx}px, ${ty}px)`; });
      } else if (el.style.transform) {
        el.style.transform = '';
      }
    };
    const onLeave = () => { el.style.transform = ''; };
    window.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [strength, radius]);
  return ref;
}

/* ────────────────────────────────────────────────────────────
   Hash router
   ──────────────────────────────────────────────────────────── */

function parseHash() {
  const h = (window.location.hash || '#/').replace(/^#/, '') || '/';
  if (h === '/' || h === '') return { name: 'home', path: '/' };
  const m = h.match(/^\/projects\/([\w-]+)$/);
  if (m) return { name: 'project', slug: m[1], path: h };
  // section anchors like /#about — treated as home + section
  if (/^\/[a-z-]+$/i.test(h)) return { name: 'home', section: h.slice(1), path: '/' };
  return { name: '404', path: h };
}

function useRoute() {
  const [route, setRoute] = useState(parseHash());
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const onHash = () => {
      if (prefersReducedMotion()) { setRoute(parseHash()); window.scrollTo({ top: 0, behavior: 'auto' }); return; }
      setLeaving(true);
      setTimeout(() => {
        setRoute(parseHash());
        window.scrollTo({ top: 0, behavior: 'auto' });
        requestAnimationFrame(() => setLeaving(false));
      }, 280);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return { route, leaving };
}

function nav(to) {
  if (window.location.hash !== `#${to}`) window.location.hash = to;
}

/* ────────────────────────────────────────────────────────────
   Icons (inline SVG, no deps)
   ──────────────────────────────────────────────────────────── */

const Icon = ({ name, size = 18, className = '' }) => {
  const s = size;
  const stroke = 'currentColor';
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', className };
  switch (name) {
    case 'github': return (
      <svg {...props} fill="currentColor" stroke="none">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.9.58.11.79-.25.79-.55v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.72-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.45.11-3.02 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.57.23 2.73.11 3.02.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.15v3.19c0 .31.21.66.8.55C20.22 21.38 23.5 17.07 23.5 12 23.5 5.65 18.35.5 12 .5Z"/>
      </svg>
    );
    case 'linkedin': return (
      <svg {...props} fill="currentColor" stroke="none">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.11 1 2.5 1s2.48 1.12 2.48 2.5ZM.22 8h4.56v14H.22V8Zm7.36 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.28c0-1.5-.03-3.43-2.09-3.43-2.09 0-2.41 1.63-2.41 3.32V22H7.58V8Z"/>
      </svg>
    );
    case 'mail': return (
      <svg {...props}>
        <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
        <path d="M3 6 12 13l9-7" />
      </svg>
    );
    case 'arrow-right': return (
      <svg {...props}><path d="M5 12h14M13 5l7 7-7 7" /></svg>
    );
    case 'arrow-up': return (
      <svg {...props}><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    );
    case 'arrow-up-right': return (
      <svg {...props}><path d="M7 17 17 7M9 7h8v8" /></svg>
    );
    case 'arrow-left': return (
      <svg {...props}><path d="M19 12H5M11 5l-7 7 7 7" /></svg>
    );
    case 'check': return (<svg {...props}><path d="M5 13l4 4L19 7" /></svg>);
    case 'x': return (<svg {...props}><path d="M6 6l12 12M18 6 6 18" /></svg>);
    case 'menu': return (<svg {...props}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
    case 'external': return (<svg {...props}><path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" /></svg>);
    case 'spark': return (<svg {...props}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" /></svg>);
    case 'leaf': return (<svg {...props}><path d="M4 20c8 0 16-4 16-16 0 0-12 0-14 8a4 4 0 0 0-2 8Z"/><path d="M4 20l8-8"/></svg>);
    case 'compass': return (<svg {...props}><circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4 4-2Z"/></svg>);
    case 'peak': return (<svg {...props}><path d="M3 19h18L14 7l-3 5-2-3-6 10Z"/></svg>);
    case 'controller': return (<svg {...props}><path d="M6 18a4 4 0 0 1-4-4l1-5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3l1 5a4 4 0 0 1-4 4c-1.6 0-2.5-1-3-2H9c-.5 1-1.4 2-3 2Z"/><path d="M8 11v3M6.5 12.5h3M15 12h.01M17.5 14h.01"/></svg>);
    case 'pulse': return (<svg {...props}><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>);
    case 'tool': return (<svg {...props}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>);
    case 'download': return (<svg {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>);
    default: return null;
  }
};

/* ────────────────────────────────────────────────────────────
   Project gradient artwork (placeholder, replaces missing image)
   ──────────────────────────────────────────────────────────── */

const ProjectArt = ({ palette, glyph, name }) => (
  <div className={`proj-img absolute inset-0 ${palette} flex items-center justify-center`}>
    <div className="absolute inset-0 opacity-30" style={{
      backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18), transparent 40%)'
    }} />
    <div className="relative flex flex-col items-center gap-3 text-white/85">
      <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center backdrop-blur-sm">
        <Icon name={glyph} size={28} />
      </div>
      <div className="font-display font-semibold tracking-tight text-lg">{name}</div>
    </div>
    <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-white/5 blur-2xl" />
    <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/5 blur-2xl" />
  </div>
);

/* Expose to window for cross-script access */
Object.assign(window, {
  PROJECTS, SKILLS, STATS, BLOG_POSTS,
  useReveal, useCountUp, useMagnetic, useRoute, parseHash, nav, prefersReducedMotion,
  Icon, ProjectArt,
});
