import { ConnectSection } from '../components/ConnectSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { HeroSection } from '../components/HeroSection';
import { OffClockSection } from '../components/OffClockSection';
import { SelectedWorkSection } from '../components/SelectedWorkSection';
import { TechStackSection } from '../components/TechStackSection';

export function HomePage() {
  return (
    <>
      <HeroSection />

      <div className="mx-auto grid max-w-6xl gap-16 px-4 py-14 sm:gap-20 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <ExperienceSection />
        <SelectedWorkSection />
        <TechStackSection />
        <OffClockSection />
        <ConnectSection />
      </div>
    </>
  );
}
