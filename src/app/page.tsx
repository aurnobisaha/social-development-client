import CommunityGallery from "@/components/CommunityGallery";
import RecentEvents from "@/components/RecentEvents";
import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";

export default function Home() {
  return (
    <>
      

      <main className="flex-1">
        <HeroSection />
        <FeatureSection />
         <RecentEvents />
         <CommunityGallery />
      </main>
    </>
  );
}



