import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';
import type { UserRole } from '../../components/Navbar';

interface ProfilePageProps {
  role: UserRole;
}

export default function ProfilePage({ role }: ProfilePageProps) {
  return (
    <section className="space-y-5">
      <RetroCard
        badge="/profile"
        badgeTone="accent"
        title="Explorer Profile"
        subtitle="Track earned XP, discovered campus pins, and saved food spots."
      >
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="cq-badge cq-badge--xp">XP: 420</span>
          <span className="cq-badge cq-badge--default">
            Active Role: <span className="capitalize">{role}</span>
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <RetroButton variant="warning" size="sm">
            Claim Bonus
          </RetroButton>
          <RetroButton size="sm">Saved Spots</RetroButton>
        </div>
      </RetroCard>
    </section>
  );
}
