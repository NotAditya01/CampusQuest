import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function AdminPage() {
  return (
    <section className="space-y-5">
      <RetroCard
        badge="/admin · Moderator Only"
        badgeTone="closed"
        variant="accent"
        title="Moderator Console"
        subtitle="Review community location submissions, verify campus updates, and manage quests."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <RetroCard
          as="article"
          headingAs="h3"
          badge="3 PENDING"
          badgeTone="xp"
          title="Pending Spot Approvals"
        >
          <p className="text-sm text-[var(--cq-text-muted)]">
            Moderation queue module mounts here.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <RetroButton variant="success" size="sm">
              Approve
            </RetroButton>
            <RetroButton variant="error" size="sm">
              Reject
            </RetroButton>
          </div>
        </RetroCard>

        <RetroCard
          as="article"
          headingAs="h3"
          badge="ACTIVE"
          badgeTone="open"
          title="Quest Management"
        >
          <p className="text-sm text-[var(--cq-text-muted)]">
            Create and schedule campus challenges.
          </p>
          <div className="mt-3">
            <RetroButton variant="primary" size="sm">
              New Quest
            </RetroButton>
          </div>
        </RetroCard>
      </div>
    </section>
  );
}
