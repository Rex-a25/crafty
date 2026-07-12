'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname() || '';
  const [menuOpen, setMenuOpen] = useState(false);

  const isVendorRoute = pathname.startsWith('/vendors');
  const isConsultationRoute = pathname.startsWith('/consultation') || pathname.startsWith('/brochure');

  const closeMenu = () => setMenuOpen(false);

  const getLinkClass = (href: string) => {
    return pathname === href ? 'active' : '';
  };

  return (
    <header className="main-header" id="main-header">
      <div className="header-inner">
        <Link href="/" className="logo-link" onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', textDecoration: 'none' }}>
          <img
            src="/logo.jpg"
            alt="Event Craft Logo"
            style={{ 
              width: '52px', 
              height: '52px', 
              objectFit: 'contain', 
              borderRadius: '8px',
              border: '1.5px solid rgba(197, 168, 128, 0.4)',
              boxShadow: '0 4px 10px rgba(7, 26, 61, 0.1)',
              background: '#ffffff',
              padding: '2px'
            }}
          />
          <span style={{ fontWeight: 800, fontSize: '1.35rem', letterSpacing: '0.04em', fontFamily: 'var(--font-display)' }}>
            <span style={{ color: 'var(--navy)' }}>EVENT </span>
            <span style={{ color: 'var(--gold)' }}>CRAFT</span>
          </span>
        </Link>
        
        {/* Hamburger Icon */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {isVendorRoute ? (
            <>
              <Link href="/vendors" className={getLinkClass('/vendors')} onClick={closeMenu}>Vendor Home</Link>
              <Link href="/vendors/register" className={getLinkClass('/vendors/register')} onClick={closeMenu}>Register</Link>
              <Link href="/vendors/resources" className={getLinkClass('/vendors/resources')} onClick={closeMenu}>Resources</Link>
              <Link href="/vendors/register" className="nav-cta" onClick={closeMenu}>Become a Partner</Link>
            </>
          ) : isConsultationRoute ? (
            <>
              <Link href="/" className={getLinkClass('/')} onClick={closeMenu}>Home</Link>
              <Link href="/consultation" className={getLinkClass('/consultation')} onClick={closeMenu}>Consultation</Link>
              <Link href="/brochure" className={getLinkClass('/brochure')} onClick={closeMenu}>Brochure</Link>
              <Link href="/consultation/start" className="nav-cta" onClick={closeMenu}>Start Consultation</Link>
            </>
          ) : (
            <>
              <Link href="/#philosophy" onClick={closeMenu}>About</Link>
              <Link href="/#packages" onClick={closeMenu}>Packages</Link>
              <Link href="/#network" onClick={closeMenu}>Vendor Network</Link>
              <Link href="/vendors" className={getLinkClass('/vendors')} onClick={closeMenu}>I&apos;m a Vendor</Link>
              <Link href="/brochure" className={getLinkClass('/brochure')} onClick={closeMenu}>Brochure</Link>
              <Link href="/consultation" className="nav-cta" onClick={closeMenu}>Initiate Consultation</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
