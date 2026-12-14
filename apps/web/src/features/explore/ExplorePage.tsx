import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function ExplorePage() {
  return (
    <section className="space-y-5">
      <RetroCard
        badge="/explore"
        badgeTone="accent"
        title="Explore Jhalwa & IIITA"
        subtitle="Discover campus quests, hidden study corners, and verified local guides."
      >
        <div className="mt-2 flex flex-wrap items-center gap-2.5">
          <RetroButton variant="primary" size="sm">
            Start Quest
          </RetroButton>
          <RetroButton variant="warning" size="sm">
            +50 XP Daily
          </RetroButton>
        </div>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {[
          {
            title: 'Campus Landmarks',
            desc: 'CC3, Library, SAC, and academic blocks.',
            badge: 'OPEN',
            tone: 'open' as const,
          },
          {
            title: 'Active Quests',
            desc: 'Weekly scavenger challenges for freshers & seniors.',
            badge: '+120 XP',
            tone: 'xp' as const,
          },
          {
            title: 'Student Tips',
            desc: 'Shortcut routes, Wi-Fi zones, and hostel essentials.',
            badge: 'GUIDE',
            tone: 'accent' as const,
          },
        ].map((card) => (
          <RetroCard
            key={card.title}
            as="article"
            headingAs="h3"
            badge={card.badge}
            badgeTone={card.tone}
            title={card.title}
            variant="muted"
          >
            <p className="text-sm text-[var(--cq-text-muted)]">{card.desc}</p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
