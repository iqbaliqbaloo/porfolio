/* app.jsx — root, custom cursor, active-section observer */

const { useEffect, useRef, useState, useCallback } = React;

/* ─────────  Custom cursor (animation 4)  ───────── */
function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (prefersReducedMotion()) return;

  const dot = document.getElementById('curDot');
  const ring = document.getElementById('curRing');
  if (!dot || !ring) return;

  document.body.classList.add('has-cursor');

  let mx = -100, my = -100;
  let rx = -100, ry = -100;

  const move = (e) => { mx = e.clientX; my = e.clientY; };
  window.addEventListener('mousemove', move);
  window.addEventListener('mouseleave', () => { mx = my = -200; });

  const tick = () => {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    dot.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
    ring.style.transform = `translate3d(${rx - 14}px, ${ry - 14}px, 0)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // Hot targets
  const HOT = 'a, button, [role="button"], input, textarea, select, label, .skill-chip, .proj-card';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest && e.target.closest(HOT)) {
      ring.classList.add('hot');
      dot.classList.add('hot');
    }
  }, true);
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest && e.target.closest(HOT)) {
      ring.classList.remove('hot');
      dot.classList.remove('hot');
    }
  }, true);
}

/* ─────────  Active nav highlight (animation 6)  ───────── */
function useActiveSection(routeName) {
  const [active, setActive] = useState('about');
  useEffect(() => {
    if (routeName !== 'home') { setActive(''); return; }
    const ids = ['about', 'projects', 'github', 'blog', 'contact'];
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!targets.length) return;
    const io = new IntersectionObserver((entries) => {
      // pick top-most intersecting target
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { threshold: 0, rootMargin: '-30% 0px -60% 0px' });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [routeName]);
  return active;
}

/* ─────────  App  ───────── */

function App() {
  const { route, leaving } = useRoute();
  const active = useActiveSection(route.name);

  // Run cursor init once
  useEffect(() => { initCursor(); }, []);

  // After route change to home with section anchor, scroll to it
  useEffect(() => {
    if (route.name === 'home' && route.section) {
      const t = setTimeout(() => scrollToSection(route.section), 60);
      return () => clearTimeout(t);
    }
  }, [route]);

  const onNavigate = useCallback((id) => scrollToSection(id), []);

  return (
    <div className={`page-fade ${leaving ? 'leaving' : ''}`}>
      <Nav active={active} onNavigate={onNavigate} route={route} />
      {route.name === 'home' && <HomePage active={active} onNavigate={onNavigate} route={route} />}
      {route.name === 'project' && <ProjectDetailPage slug={route.slug} onNavigate={onNavigate} />}
      {route.name === '404' && <NotFoundPage onNavigate={onNavigate} />}
      <Footer onNavigate={onNavigate} />
      <BackToTop />
    </div>
  );
}

function scrollToSection(id) {
  if (!id || id === 'top') {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (!el) {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    return;
  }
  const y = el.getBoundingClientRect().top + window.scrollY - 70;
  window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
