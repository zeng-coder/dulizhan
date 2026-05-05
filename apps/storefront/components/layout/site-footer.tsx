const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/materials", label: "Materials" },
  { href: "/faq", label: "FAQ" },
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="site-footer__label">Lotus Lantern</p>
        <p className="site-footer__copy">
          Buddhist objects selected for home ritual, gifting, and quiet spaces.
        </p>
      </div>
      <nav aria-label="Footer">
        {footerLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
