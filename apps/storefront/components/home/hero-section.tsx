export function HeroSection() {
  return (
    <section className="hero-section page-shell">
      <div className="hero-section__copy">
        <p className="hero-section__eyebrow">Buddhist objects for home ritual and meaningful gifts</p>
        <h1>Buddhist objects for calm, sacred homes.</h1>
        <p>
          Lotus Lantern curates statues, malas, altar decor, and blessing gifts with clear
          material stories and respectful cultural framing.
        </p>
        <div className="hero-section__actions">
          <a href="/categories/buddha-statues">Shop statues</a>
          <a href="/stories">Read the stories</a>
        </div>
      </div>
      <div className="hero-section__visual" aria-hidden="true">
        <div className="hero-section__panel hero-section__panel--tall" />
        <div className="hero-section__panel hero-section__panel--stacked" />
      </div>
    </section>
  );
}
