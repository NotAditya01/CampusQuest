import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function MapPage() {
  return (
    <section className="space-y-5">
      <RetroCard
        badge="/map"
        badgeTone="open"
        title="Interactive Campus Map"
        subtitle="Pin-drop navigation for IIIT Allahabad hostels, gates, ATMs, and Jhalwa spots."
      />

      <RetroCard variant="dashed" className="flex min-h-52 items-center justify-center text-center">
        <div className="max-w-md space-y-3">
          <span className="cq-badge cq-badge--xp">MAP CANVAS READY</span>
          <p className="text-sm text-[var(--cq-text-muted)]">
            Week 2 map pins, walking routes, and layer filters will mount here.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <RetroButton variant="success" size="sm">
              Locate Me
            </RetroButton>
            <RetroButton size="sm">Filter Pins</RetroButton>
          </div>
        </div>
      </RetroCard>
    </section>
  );
}
