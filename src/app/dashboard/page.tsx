import { CooldownCard } from '@/components/projects/cooldown-card';
import { SkillGraph } from '@/components/graphs/skill-graph';
import { getCooldownRemaining } from '@/lib/services/slow-posting.service';

const sampleNodes = [
  { skill: 'animation', complexityScore: 58, peerRating: 8, milestoneCount: 5 },
  { skill: 'editing', complexityScore: 70, peerRating: 9, milestoneCount: 6 },
  { skill: 'music', complexityScore: 42, peerRating: 7, milestoneCount: 3 },
  { skill: 'writing', complexityScore: 39, peerRating: 7, milestoneCount: 2 },
  { skill: 'design', complexityScore: 76, peerRating: 9, milestoneCount: 7 },
  { skill: 'programming', complexityScore: 64, peerRating: 8, milestoneCount: 6 },
  { skill: '3d', complexityScore: 30, peerRating: 6, milestoneCount: 2 }
] as const;

export default function DashboardPage() {
  const fakeLastPublished = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString();
  const remainingMs = getCooldownRemaining(fakeLastPublished);

  return (
    <section className="grid">
      <CooldownCard remainingMs={remainingMs} />
      <SkillGraph nodes={[...sampleNodes]} />
    </section>
  );
}
