import HeroSection from '@/components/home/HeroSection';
import MeetPupsSection from '@/components/home/MeetPupsSection';
import TwoWaysSection from '@/components/home/TwoWaysSection';
import WhatsAppJourneySection from '@/components/home/WhatsAppJourneySection';
import TrustPassportSection from '@/components/home/TrustPassportSection';
import PhotowallSection from '@/components/home/PhotowallSection';
import StarryFAQSection from '@/components/home/StarryFAQSection';
import DoorwayCTASection from '@/components/home/DoorwayCTASection';

export default function HomePage() {
  return (
    <div data-page="home" className="tp-page">
      <HeroSection />
      <MeetPupsSection />
      <TwoWaysSection />
      <WhatsAppJourneySection />
      <TrustPassportSection />
      <PhotowallSection />
      <StarryFAQSection />
      <DoorwayCTASection />
    </div>
  );
}
