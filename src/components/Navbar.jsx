import { FaMoon, FaSun } from 'react-icons/fa';
import { useRef, useState } from 'react';
import { navItems } from '../data/portfolio';
import { Icons } from '../utils/icons.jsx';

export default function Navbar({ activeSection }) {
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  function toggleTheme() {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { window.localStorage.setItem('theme', theme); } catch { /* Storage can be disabled. */ }
  }
  const Toggle = open ? Icons.times : Icons.bars;
  return (
    <header className="site-header" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={event => {
      if (event.key === 'Escape') { setOpen(false); menu.current?.focus(); }
    }}>
      <div className="intro-width site-bar">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span>B</span>Bimun
        </a>
        <button ref={menu} className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open}
          aria-controls="primary-nav" onClick={() => setOpen(!open)}><Toggle /></button>
        <nav id="primary-nav" aria-label="Main navigation" className={open ? 'expanded' : ''}>
          {navItems.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              aria-current={activeSection === id ? 'location' : undefined}
              className={id === 'contact' ? 'purple-button' : undefined}>{label}</a>
          ))}
        </nav>
        <button className="theme" aria-label="Dark mode" aria-pressed={dark} onClick={toggleTheme}>
          {dark ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </header>
  );
}
