import HeroSection from '@/components/home/HeroSection';
import MeetPupsSection from '@/components/home/MeetPupsSection';
import TwoWaysSection from '@/components/home/TwoWaysSection';
import WhatsAppJourneySection from '@/components/home/WhatsAppJourneySection';
import TrustPassportSection from '@/components/home/TrustPassportSection';
import PhotowallSection from '@/components/home/PhotowallSection';
import StarryFAQSection from '@/components/home/StarryFAQSection';
import DoorwayCTASection from '@/components/home/DoorwayCTASection';
import PupJourney from '@/components/PupJourney';
import { puppies } from '@/data/puppies';

export default function HomePage() {
  // Pass only summary fields needed for the horizontal carousel (avoids shipping full puppies.js to the client)
  const homePuppies = puppies.slice(0, 15).map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    displayName: p.displayName,
    genderLabel: p.genderLabel,
    age: p.age,
    hasVideo: Boolean(p.media?.some((m) => m.kind === 'video')),
    cover: p.cover
      ? {
          url: p.cover.url,
          alt: p.cover.alt,
          focalX: p.cover.focalX,
          focalY: p.cover.focalY,
          color: p.cover.color,
        }
      : null,
  }));

  return (
    <div data-page="home" className="tp-page">
      <HeroSection />
      <MeetPupsSection puppies={homePuppies} />
      <TwoWaysSection />
      <WhatsAppJourneySection />
      <TrustPassportSection />
      <PhotowallSection />
      <StarryFAQSection />
      <DoorwayCTASection />
      <PupJourney />
    </div>
  );
}

