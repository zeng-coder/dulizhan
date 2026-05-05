const navLinks = [
  { href: "/categories/buddha-statues", label: "Statues" },
  { href: "/categories/beads-and-malas", label: "Malas" },
  { href: "/stories", label: "Stories" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="/">
        Lotus Lantern
      </a>
      <nav className="site-header__nav" aria-label="Primary">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
