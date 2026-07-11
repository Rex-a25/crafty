import Link from 'next/link';

export default function Header() {
  return (
    <header className="main-header" id="main-header">
      <div className="header-inner">
        <Link href="#" className="logo">Event Craft.</Link>
        <nav className="nav-links">
          <Link href="#philosophy">About</Link>
          <Link href="#packages">Packages</Link>
          <Link href="#network">Vendor Network</Link>
          <Link href="#contact" className="nav-cta">Initiate Consultation</Link>
        </nav>
      </div>
    </header>
  );
}

