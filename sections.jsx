/* sections.jsx — Nav, Hero, About/Stats, Skills, Projects, GitHub, Blog, Contact, Footer, BackToTop */

const { useEffect, useRef, useState, useCallback } = React;

/* ─────────────  NAV  ───────────── */

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub Activity' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

function Nav({ active, onNavigate, route }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const resumeRef = useMagnetic(8, 80);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleLink = (id) => {
    setOpen(false);
    if (route.name !== 'home') {
      window.location.hash = '/';
      setTimeout(() => onNavigate(id), 320);
    } else {
      onNavigate(id);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-border' : 'border-b border-transparent'}`}
      style={{
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        background: scrolled ? 'rgba(10,10,10,0.72)' : 'transparent',
      }}>
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-18 flex items-center justify-between">
        {/* Logo */}
        <a href="#/" onClick={(e) => { e.preventDefault(); handleLink('top'); }}
           className="flex items-center gap-2.5 group" aria-label="Home">
          <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-xl grad-bg font-display font-extrabold text-sm tracking-tight text-black">
            MI
          </span>
          <span className="hidden sm:block text-sm font-medium text-ink/90">
            Muhammad Iqbal
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#/${l.id}`}
               onClick={(e) => { e.preventDefault(); handleLink(l.id); }}
               className={`nav-link px-3 py-2 text-sm text-ink/80 hover:text-ink transition-colors ${active === l.id ? 'active text-ink' : ''}`}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right: resume + hamburger */}
        <div className="flex items-center gap-2">
          <a ref={resumeRef} href="/resume" download="Muhammad_Iqbal_Resume.pdf"
             className="magnet hidden md:inline-flex items-center gap-1.5 cta-grad text-black font-semibold text-sm px-4 py-2 rounded-lg">
            <Icon name="download" size={14} />
            Resume
          </a>
          <button className="md:hidden p-2 rounded-lg text-ink/80 hover:text-ink hover:bg-white/5"
            onClick={() => setOpen(true)} aria-label="Open menu">
            <Icon name="menu" size={22} />
          </button>
        </div>
      </div>

      {/* Mobile full-screen menu */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50 bg-bg/95 mm-enter-active flex flex-col"
             style={{ backdropFilter: 'blur(20px)' }}>
          <div className="px-5 h-16 flex items-center justify-between border-b border-border">
            <span className="font-display font-semibold">Menu</span>
            <button className="p-2 rounded-lg hover:bg-white/5" onClick={() => setOpen(false)} aria-label="Close menu">
              <Icon name="x" size={22} />
            </button>
          </div>
          <div className="flex-1 flex flex-col justify-center px-8 gap-2">
            {NAV_LINKS.map((l, i) => (
              <a key={l.id} href={`#/${l.id}`} className="mm-item font-display font-semibold text-3xl py-3 border-b border-border/60"
                 style={{ animationDelay: `${0.05 + i * 0.06}s` }}
                 onClick={(e) => { e.preventDefault(); handleLink(l.id); }}>
                <span className="text-muted text-xs font-mono mr-3">0{i + 1}</span>
                {l.label}
              </a>
            ))}
            <a href="/resume" download="Muhammad_Iqbal_Resume.pdf"
               className="mm-item mt-6 inline-flex items-center justify-center gap-1.5 cta-grad text-black font-semibold px-5 py-3 rounded-lg w-full"
               style={{ animationDelay: `${0.05 + NAV_LINKS.length * 0.06}s` }}>
              <Icon name="download" size={16} /> Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ─────────────  HERO  ───────────── */

const ROLES = [
  'Full Stack Developer',
  'Next.js & Node.js Engineer',
  'CS Graduate 2026',
];

function Hero({ onNavigate }) {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState('in'); // 'in' | 'out'
  const ctaRef = useMagnetic(8, 80);
  const ghRef = useMagnetic(6, 70);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => {
      setPhase('out');
      setTimeout(() => {
        setIdx((i) => (i + 1) % ROLES.length);
        setPhase('in');
      }, 350);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative hero-grid pt-24 sm:pt-32 md:pt-40 pb-14 sm:pb-20 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="max-w-4xl">
          {/* Status pill */}
          <div className="reveal inline-flex items-center gap-2 text-xs font-medium text-muted bg-surface border border-border rounded-full px-3 py-1.5 mb-7">
            <span className="relative inline-flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-accent-cyan opacity-50 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-accent-cyan" />
            </span>
            BS Computer Science, 2026 — Available for interesting projects
          </div>

          {/* Headline */}
          <h1 className="reveal font-display font-extrabold tracking-tight text-[2.6rem] sm:text-5xl md:text-7xl lg:text-[88px] leading-[1.05] md:leading-[1.02]">
            Muhammad <span className="grad-text">Iqbal</span>
          </h1>

          {/* Rotator */}
          <div className="reveal mt-5 text-xl md:text-2xl font-display font-semibold text-ink/90 h-9 md:h-10">
            <span className={`rot-text ${phase}`} key={idx}>{ROLES[idx]}</span>
          </div>

          {/* Tagline */}
          <p className="reveal mt-5 max-w-2xl text-base md:text-lg text-muted leading-relaxed">
            Full Stack Developer — building real-world systems with React, Next.js, Node.js, and AI integration. I like products that solve a real problem and ship.
          </p>

          {/* CTAs */}
          <div className="reveal mt-8 flex flex-wrap items-center gap-3">
            <a ref={ctaRef} href="#/projects"
               onClick={(e) => { e.preventDefault(); onNavigate('projects'); }}
               className="magnet inline-flex items-center justify-center gap-2 cta-grad text-black font-semibold px-5 py-3 rounded-lg w-full sm:w-auto">
              See my work <Icon name="arrow-right" size={16} />
            </a>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a ref={ghRef} href="https://github.com/iqbaliqbaloo" target="_blank" rel="noopener noreferrer"
                 className="magnet inline-flex items-center justify-center gap-2 bg-surface border border-border hover:border-white/20 text-ink px-5 py-3 rounded-lg text-sm font-semibold transition-colors flex-1 sm:flex-none">
                <Icon name="github" size={16} /> GitHub
              </a>
              <a href="/resume" download="Muhammad_Iqbal_Resume.pdf"
                 className="inline-flex items-center justify-center gap-2 bg-surface border border-border hover:border-accent-cyan/50 text-ink px-5 py-3 rounded-lg text-sm font-semibold transition-colors flex-1 sm:flex-none">
                <Icon name="download" size={16} /> Resume
              </a>
            </div>
            <a href="#/contact"
               onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}
               className="inline-flex items-center gap-2 text-muted hover:text-ink text-sm font-semibold px-1 py-2 transition-colors">
              Get in touch <Icon name="arrow-right" size={14} />
            </a>
          </div>

          {/* Meta line */}
          <div className="reveal mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-x-6 sm:gap-y-2 text-xs font-mono text-muted">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-accent-cyan flex-shrink-0" /> Lahore, PK</span>
            <span className="flex items-center gap-1.5 break-all sm:break-normal"><span className="w-1.5 h-1.5 rounded-full bg-accent-violet flex-shrink-0" /> miqbal2226cs@gmail.com</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0" /> Open to interesting projects</span>
          </div>
        </div>
      </div>

      {/* Decorative orb */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 w-[480px] h-[480px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.25), transparent 60%)',
        }} />
    </section>
  );
}

/* ─────────────  ABOUT + STATS  ───────────── */

function StatCard({ stat }) {
  const [val, ref] = useCountUp(stat.value, 1200);
  return (
    <div ref={ref} className="reveal bg-surface border border-border rounded-xl p-5">
      <div className="font-display font-extrabold text-3xl md:text-4xl grad-text tabular-nums">
        {val}{stat.suffix}
      </div>
      <div className="mt-1 text-xs font-medium text-muted uppercase tracking-wider">{stat.label}</div>
    </div>
  );
}

function About() {
  const ref = useReveal();
  return (
    <section id="about" className="py-14 md:py-20 lg:py-28 scroll-mt-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeader eyebrow="01 / About" title="Building real systems, not toy demos." />
        <div className="mt-10 grid md:grid-cols-12 gap-8 lg:gap-10">
          <div className="md:col-span-7 space-y-5 text-ink/85 leading-relaxed reveal">
            <p>
              I'm Muhammad Iqbal — a final-year Computer Science student (BS, graduating 2026) who spent the last two years shipping full products instead of collecting tutorials. My favourite stack is React + TypeScript on the front, Node.js + Express on the back, with MongoDB or Postgres depending on what the problem actually needs.
            </p>
            <p>
              The projects on this page are real ones — an eight-tool productivity suite live on Vercel, a farmer marketplace with AI crop grading (my final-year project), and an AI-powered lost &amp; found platform. Each one taught me something the next one needed.
            </p>
            <p>
              Right now I'm focused on building. I'm not actively looking for internships, but I'm always open to interesting projects — especially anything where AI integration meets a problem worth solving.
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-3">
            {STATS.map((s) => <StatCard key={s.label} stat={s} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────  SECTION HEADER  ───────────── */

function SectionHeader({ eyebrow, title, kicker }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 md:gap-6">
      <div>
        <div className="reveal text-xs font-mono text-accent-cyan tracking-widest uppercase">{eyebrow}</div>
        <h2 className="reveal mt-2 md:mt-3 font-display font-extrabold tracking-tight text-2xl sm:text-3xl md:text-5xl max-w-3xl">{title}</h2>
      </div>
      {kicker && <p className="reveal text-sm text-muted max-w-sm md:text-right hidden sm:block">{kicker}</p>}
    </div>
  );
}

/* ─────────────  SKILLS  ───────────── */

function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" className="py-14 md:py-20 lg:py-28 scroll-mt-20 border-t border-border" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeader eyebrow="02 / Stack" title="Tools I actually reach for."
          kicker="No percentages — just what I've shipped with and where." />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {SKILLS.map((cat) => (
            <div key={cat.cat} className="reveal bg-surface border border-border rounded-xl p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-muted mb-4">{cat.cat}</div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((s) => (
                  <span key={s.name}
                    className="skill-chip relative inline-flex items-center gap-1.5 bg-surface-2 border border-border hover:border-accent-cyan/40 text-ink/90 text-xs font-medium px-3 py-1.5 rounded-full transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full grad-bg" />
                    {s.name}
                    <span className="skill-tip">{s.name} — Used in: {s.used}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────  PROJECTS  ───────────── */

function ProjectCard({ p }) {
  return (
    <a href={`#/projects/${p.slug}`}
       className="reveal proj-card group relative block bg-surface border border-border rounded-xl overflow-hidden">
      <div className="proj-img-wrap relative aspect-[16/10] overflow-hidden">
        <ProjectArt palette={p.palette} glyph={p.glyph} name={p.name} />
        {/* tag pills */}
        <div className="absolute top-3 left-3 flex gap-1.5 z-10">
          {p.tags.map((t) => (
            <span key={t} className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full backdrop-blur-md
              ${t === 'Featured'
                ? 'grad-bg text-black'
                : 'bg-black/40 border border-white/15 text-white/90'}`}>
              {t}
            </span>
          ))}
        </div>
        {/* hover overlay (animation 3) */}
        <div className="proj-overlay absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 to-black/30 backdrop-blur-[2px] px-5 py-4 flex items-center justify-between">
          <span className="font-display font-semibold text-sm text-white">View Case Study</span>
          <span className="w-8 h-8 rounded-full grad-bg flex items-center justify-center text-black">
            <Icon name="arrow-right" size={14} />
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display font-semibold text-xl tracking-tight">{p.name}</h3>
        <p className="mt-1.5 text-sm text-muted leading-relaxed">{p.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.slice(0, 5).map((t) => (
            <span key={t} className="text-[11px] font-mono text-muted bg-surface-2 border border-border px-2 py-1 rounded-md">{t}</span>
          ))}
        </div>
      </div>
    </a>
  );
}

function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" className="py-14 md:py-20 lg:py-28 scroll-mt-20 border-t border-border" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeader eyebrow="03 / Work" title="Selected projects."
          kicker="Each one solved a real problem — click in for the case study." />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  );
}

/* ─────────────  GITHUB ACTIVITY  ───────────── */

function GitHubCard({ src, alt, height = 200 }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const failTimer = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    failTimer.current = setTimeout(() => { if (!loaded) setFailed(true); }, 8000);
    return () => clearTimeout(failTimer.current);
  }, [loaded]);

  return (
    <div className="reveal relative bg-surface border border-border rounded-xl overflow-hidden" style={{ minHeight: height }}>
      {!loaded && !failed && (
        <div className="absolute inset-0 shimmer" />
      )}
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <Icon name="github" size={32} className="text-muted mb-3" />
          <div className="text-sm font-semibold text-ink">GitHub stats temporarily unavailable</div>
          <div className="text-xs text-muted mt-1.5">Try refreshing in a moment — or visit the GitHub profile directly.</div>
          <a href="https://github.com/iqbaliqbaloo" target="_blank" rel="noopener noreferrer"
             className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-cyan hover:text-white">
            Open profile <Icon name="arrow-up-right" size={12} />
          </a>
        </div>
      ) : (
        <img ref={imgRef} src={src} alt={alt}
          className={`w-full block transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function GitHubActivity() {
  const ref = useReveal();
  return (
    <section id="github" className="py-14 md:py-20 lg:py-28 scroll-mt-20 border-t border-border" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeader eyebrow="04 / GitHub" title="What I've been pushing lately."
          kicker="Live from the iqbaliqbaloo GitHub profile." />
        <div className="mt-12 grid md:grid-cols-5 gap-5">
          <div className="md:col-span-3">
            <GitHubCard
              src="https://github-readme-stats.vercel.app/api?username=iqbaliqbaloo&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0a0a0a&title_color=00d4ff&text_color=f5f5f5&icon_color=7c3aed"
              alt="GitHub stats" height={195} />
          </div>
          <div className="md:col-span-2">
            <GitHubCard
              src="https://github-readme-stats.vercel.app/api/top-langs/?username=iqbaliqbaloo&layout=compact&theme=tokyonight&hide_border=true&bg_color=0a0a0a&title_color=00d4ff&text_color=f5f5f5"
              alt="Top languages" height={195} />
          </div>
        </div>

        <div className="reveal mt-5 grid sm:grid-cols-2 gap-3">
          <a href="https://github.com/iqbaliqbaloo" target="_blank" rel="noopener noreferrer"
             className="flex items-center justify-between bg-surface border border-border hover:border-white/20 rounded-xl px-5 py-4 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-surface-2 border border-border flex items-center justify-center">
                <Icon name="github" size={20} />
              </span>
              <div>
                <div className="font-semibold text-sm">@iqbaliqbaloo</div>
                <div className="text-xs text-muted">All repos and commits</div>
              </div>
            </div>
            <Icon name="arrow-up-right" size={16} className="text-muted" />
          </a>
          <a href="https://leetcode.com/u/iqbaliqbaloo/" target="_blank" rel="noopener noreferrer"
             className="flex items-center justify-between bg-surface border border-border hover:border-amber-400/40 rounded-xl px-5 py-4 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-amber-400 font-bold text-sm">LC</span>
              <div>
                <div className="font-semibold text-sm">LeetCode</div>
                <div className="text-xs text-muted">@iqbaliqbaloo</div>
              </div>
            </div>
            <Icon name="arrow-up-right" size={16} className="text-muted" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────  BLOG  ───────────── */

function BlogCard({ post, idx }) {
  return (
    <article className="reveal relative bg-surface border border-border rounded-xl p-6 flex flex-col h-full hover:border-white/20 transition-colors">
      <div className="flex items-center justify-between mb-5">
        <span className="text-xs font-mono text-muted">{String(idx + 1).padStart(2, '0')}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan">
          Coming Soon
        </span>
      </div>
      <h3 className="font-display font-semibold text-lg tracking-tight leading-snug text-ink mb-3">
        {post.title}
      </h3>
      <p className="text-sm text-muted leading-relaxed">{post.excerpt}</p>
      <div className="mt-6 pt-5 border-t border-border text-xs text-muted">
        Will be published on{' '}
        <a href="https://hashnode.com/@iqbaloo12" target="_blank" rel="noopener noreferrer"
           className="text-accent-cyan hover:text-white transition-colors">
          Hashnode
        </a>.
      </div>
    </article>
  );
}

function Blog() {
  const ref = useReveal();
  return (
    <section id="blog" className="py-14 md:py-20 lg:py-28 scroll-mt-20 border-t border-border" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeader eyebrow="05 / Writing" title="Notes from the build."
          kicker="Long-form breakdowns of how the projects above were actually made." />
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {BLOG_POSTS.map((p, i) => <BlogCard key={i} post={p} idx={i} />)}
        </div>
        <div className="reveal mt-6 text-center">
          <a href="https://hashnode.com/@iqbaloo12" target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-accent-cyan transition-colors">
            Read all articles on Hashnode <Icon name="arrow-up-right" size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────  CONTACT  ───────────── */

function Contact() {
  const ref = useReveal();
  const sendRef = useMagnetic(8, 80);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errs, setErrs] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Please tell me your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'A valid email helps me reply.';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'A sentence or two, at minimum.';
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const ev = validate();
    setErrs(ev);
    if (Object.keys(ev).length) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('send failed');
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4500);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errs[k]) setErrs((er) => ({ ...er, [k]: undefined }));
  };

  return (
    <section id="contact" className="py-14 md:py-20 lg:py-28 scroll-mt-20 border-t border-border" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeader eyebrow="06 / Contact" title="Let's build something." />
        <div className="mt-12 grid md:grid-cols-12 gap-8 lg:gap-10">
          {/* Left blurb */}
          <div className="md:col-span-5 space-y-6">
            <p className="reveal text-ink/85 leading-relaxed">
              Currently focused on building. Always open to interesting projects — drop a line and I'll get back within a day or two.
            </p>
            <div className="space-y-3 reveal">
              <a href="mailto:miqbal2226cs@gmail.com" className="flex items-center gap-3 group">
                <span className="w-10 h-10 rounded-lg bg-surface border border-border group-hover:border-accent-cyan/50 flex items-center justify-center transition-colors">
                  <Icon name="mail" size={18} />
                </span>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-muted">Email</div>
                  <div className="text-sm font-medium group-hover:text-accent-cyan transition-colors">miqbal2226cs@gmail.com</div>
                </div>
              </a>
              <a href="https://github.com/iqbaliqbaloo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                <span className="w-10 h-10 rounded-lg bg-surface border border-border group-hover:border-accent-cyan/50 flex items-center justify-center transition-colors">
                  <Icon name="github" size={18} />
                </span>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-muted">GitHub</div>
                  <div className="text-sm font-medium group-hover:text-accent-cyan transition-colors">@iqbaliqbaloo</div>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/muhammad-iqbal-865b14415" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                <span className="w-10 h-10 rounded-lg bg-surface border border-border group-hover:border-accent-cyan/50 flex items-center justify-center transition-colors">
                  <Icon name="linkedin" size={18} />
                </span>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-muted">LinkedIn</div>
                  <div className="text-sm font-medium group-hover:text-accent-cyan transition-colors">linkedin/muhammad-iqbal</div>
                </div>
              </a>
            </div>

            <div className="reveal pt-4 text-xs text-muted leading-relaxed border-t border-border">
              <span className="text-ink/80 font-medium">Status:</span> Currently focused on building. Always open to interesting projects.
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="md:col-span-7 reveal bg-surface border border-border rounded-xl p-5 sm:p-6 md:p-8 grad-border" noValidate>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">Name</label>
                <input id="name" type="text" value={form.name} onChange={update('name')}
                  className={`field ${errs.name ? 'err' : ''}`} placeholder="Your name" autoComplete="name" />
                {errs.name && <div className="mt-1.5 text-xs text-red-400">{errs.name}</div>}
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">Email</label>
                <input id="email" type="email" value={form.email} onChange={update('email')}
                  className={`field ${errs.email ? 'err' : ''}`} placeholder="you@domain.com" autoComplete="email" />
                {errs.email && <div className="mt-1.5 text-xs text-red-400">{errs.email}</div>}
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">Message</label>
              <textarea id="message" rows={5} value={form.message} onChange={update('message')}
                className={`field resize-none ${errs.message ? 'err' : ''}`} placeholder="A line or two about what you're building." />
              {errs.message && <div className="mt-1.5 text-xs text-red-400">{errs.message}</div>}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button ref={sendRef} type="submit" disabled={status === 'sending'}
                className="magnet inline-flex items-center justify-center gap-2 cta-grad text-black font-semibold px-5 py-3 rounded-lg disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto">
                {status === 'sending' && <span className="w-3.5 h-3.5 border-2 border-black/40 border-t-black rounded-full animate-spin" />}
                {status === 'sent' && <Icon name="check" size={16} />}
                {(status === 'idle' || status === 'error') && <Icon name="arrow-right" size={16} />}
                {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Message sent!' : 'Send message'}
              </button>
            </div>
            {status === 'sent' && (
              <div className="mt-4 text-xs text-emerald-400 bg-emerald-400/5 border border-emerald-400/20 rounded-lg px-3 py-2">
                Got it — I'll get back to you within a day or two.
              </div>
            )}
            {status === 'error' && (
              <div className="mt-4 text-xs text-red-400 bg-red-400/5 border border-red-400/20 rounded-lg px-3 py-2">
                Something went wrong. Email me directly at miqbal2226cs@gmail.com.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

/* ─────────────  FOOTER  ───────────── */

function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-border py-10 mt-10">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-3 gap-5 items-center text-sm">
        <div className="text-muted text-center md:text-left">© 2026 Muhammad Iqbal</div>
        <nav className="flex justify-center gap-5 text-ink/80">
          <a href="#/about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }} className="hover:text-accent-cyan transition-colors">About</a>
          <a href="#/projects" onClick={(e) => { e.preventDefault(); onNavigate('projects'); }} className="hover:text-accent-cyan transition-colors">Projects</a>
          <a href="#/contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }} className="hover:text-accent-cyan transition-colors">Contact</a>
        </nav>
        <div className="flex justify-center md:justify-end gap-2">
          <a href="https://github.com/iqbaliqbaloo" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
             className="w-10 h-10 rounded-lg bg-surface border border-border hover:border-accent-cyan/50 hover:text-accent-cyan flex items-center justify-center transition-colors">
            <Icon name="github" size={18} />
          </a>
          <a href="https://www.linkedin.com/in/muhammad-iqbal-865b14415" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
             className="w-10 h-10 rounded-lg bg-surface border border-border hover:border-accent-cyan/50 hover:text-accent-cyan flex items-center justify-center transition-colors">
            <Icon name="linkedin" size={18} />
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-5 md:px-8 mt-6 pt-6 border-t border-border/60 text-xs text-muted font-mono text-center">
        Built with React + TypeScript — Deployed on Vercel
      </div>
    </footer>
  );
}

/* ─────────────  BACK TO TOP  ───────────── */

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}
      className={`btt ${show ? 'show' : ''} fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full grad-bg text-black flex items-center justify-center shadow-glow`}
      aria-label="Back to top">
      <Icon name="arrow-up" size={18} />
    </button>
  );
}

Object.assign(window, {
  Nav, Hero, About, Skills, Projects, GitHubActivity, Blog, Contact, Footer, BackToTop,
  SectionHeader, NAV_LINKS,
});
