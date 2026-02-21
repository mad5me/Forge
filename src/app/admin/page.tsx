const actions = [
  'Content moderation queue',
  'Report triage',
  'Universe theme management',
  'Credibility abuse detection',
  'Cooldown override',
  'Emergency shutdown'
];

export default function AdminPage() {
  return (
    <section className="glass" style={{ padding: '1rem' }}>
      <h2>Admin Moderation System</h2>
      <ul>
        {actions.map((action) => (
          <li key={action}>{action}</li>
        ))}
      </ul>
    </section>
  );
}
