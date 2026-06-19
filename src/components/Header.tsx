import { useState } from 'react';
import { Button, ButtonLink } from './ui/Button';
import { LoginModal } from './ui/LoginModal';
import { images } from '../constants/images';

const navLinks = [
  { label: 'Events', href: '#events' },
  { label: 'Programs', href: '#programs' },
  { label: 'Community', href: '#community' },
  { label: 'Ranks', href: '#ranks' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Events');

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-primary/95 backdrop-blur-sm">
        <nav className="relative mx-auto flex h-[68px] w-full items-center px-6 lg:h-[72px] lg:px-12">
          {/* Logo */}
          <a href="#" className="relative z-10 shrink-0">
            <img src={images.brand.logo} alt="BotLeague" className="h-9 w-auto lg:h-10" />
          </a>

          {/* Desktop nav — centered */}
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex">
            {navLinks.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setActiveLink(link.label)}
                    className={[
                      'font-sans text-[15px] font-medium leading-none transition-colors',
                      isActive
                        ? 'border-b-2 border-accent pb-1 text-white'
                        : 'text-white/90 hover:text-white',
                    ].join(' ')}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile menu */}
          <ul
            className={[
              'absolute left-0 right-0 top-[68px] z-40 border-b border-border bg-primary px-6 py-5 md:hidden',
              menuOpen ? 'block' : 'hidden',
            ].join(' ')}
          >
            {navLinks.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <li key={link.href} className="border-b border-border/50 py-3 last:border-b-0">
                  <a
                    href={link.href}
                    className={[
                      'block font-sans text-[15px] font-medium',
                      isActive ? 'text-accent' : 'text-white',
                    ].join(' ')}
                    onClick={() => {
                      setActiveLink(link.label);
                      closeMenu();
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="flex flex-col gap-2 pt-4">
              <Button variant="ghost" small fullWidth onClick={() => { closeMenu(); setLoginOpen(true); }}>
                LOGIN
              </Button>
              <ButtonLink href="#ecosystem" variant="primary" small fullWidth onClick={closeMenu}>
                REGISTER NOW
              </ButtonLink>
            </li>
          </ul>

          {/* Right actions */}
          <div className="relative z-10 ml-auto flex items-center gap-3">
            <Button
              variant="ghost"
              small
              className="hidden !px-5 !py-2 !text-[11px] !font-semibold !tracking-[0.12em] md:inline-flex"
              onClick={() => setLoginOpen(true)}
            >
              LOGIN
            </Button>
            <ButtonLink
              href="#ecosystem"
              variant="primary"
              small
              className="hidden !px-5 !py-2 !text-[11px] !font-semibold !tracking-[0.12em] md:inline-flex"
            >
              REGISTER NOW
            </ButtonLink>
            <button
              type="button"
              className="flex flex-col gap-1.5 p-1 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className={`block h-0.5 w-5 bg-white transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-5 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-5 bg-white transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </button>
          </div>
        </nav>
      </header>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
