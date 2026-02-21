const cards = [
  { title: 'Featured Projects', text: 'Weekly curated exhibitions chosen for craftsmanship and growth.' },
  { title: 'Skill Spotlights', text: 'Browse by discipline instead of popularity-based ranking.' },
  { title: 'Universe Update', text: 'Track canon shifts and timeline events in the shared world.' },
  { title: 'Studio News', text: 'Discover new editor capabilities, templates, and creator tools.' }
];

export function HomeOverview() {
  return (
    <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px,1fr))' }}>
      {cards.map((card) => (
        <article className="glass" style={{ padding: '1.2rem' }} key={card.title}>
          <h3>{card.title}</h3>
          <p style={{ color: 'var(--muted)' }}>{card.text}</p>
        </article>
      ))}
    </section>
  );
}
