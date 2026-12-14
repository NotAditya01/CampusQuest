import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function EatsPage() {
  return (
    <section className="space-y-5">
      <RetroCard
        badge="/eats"
        badgeTone="xp"
        title="Campus & Jhalwa Eats"
        subtitle="Canteens, late-night maggi points, and budget-friendly spots rated by students."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          {
            name: 'Night Canteen',
            status: 'OPEN LATE',
            tone: 'open' as const,
            note: 'On Campus · Maggi, chai, and midnight parathas.',
          },
          {
            name: 'Jhalwa Food Lane',
            status: 'CLOSED 11 PM',
            tone: 'closed' as const,
            note: '5 min walk · Budget thalis and street snacks.',
          },
        ].map((spot) => (
          <RetroCard
            key={spot.name}
            as="article"
            headingAs="h3"
            badge={spot.status}
            badgeTone={spot.tone}
            title={spot.name}
            variant="muted"
          >
            <p className="text-sm text-[var(--cq-text-muted)]">{spot.note}</p>
            <div className="mt-3">
              <RetroButton variant="primary" size="sm">
                View Menu
              </RetroButton>
            </div>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
