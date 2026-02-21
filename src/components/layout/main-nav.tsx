import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/studio', label: 'Studio' },
  { href: '/admin', label: 'Admin' }
];

export function MainNav() {
  return (
    <header className="container">
      <div className="glass" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
        <strong>Forge</strong>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
