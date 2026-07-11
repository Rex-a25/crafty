import ConsultationHero from '@/components/client/ConsultationHero';
import ConsultationProcess from '@/components/client/ConsultationProcess';
import ConsultationCTA from '@/components/client/ConsultationCTA';

export default function ConsultationLandingPage() {
  return (
    <main>
      <ConsultationHero />
      <ConsultationProcess />
      <ConsultationCTA />
    </main>
  );
}
