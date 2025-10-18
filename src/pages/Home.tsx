import { Canvas3D } from "@/components/Canvas3D";
import { HeroSection } from "@/components/sections/HeroSection";
import { PurposeSection } from "@/components/sections/PurposeSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { AcademicResearchSection } from "@/components/sections/AcademicResearchSection";
import { WhoWeAreSection } from "@/components/sections/WhoWeAreSection";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { FutureVisionSection } from "@/components/sections/FutureVisionSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { Footer } from "@/components/sections/Footer";
import ReactFullpage from '@fullpage/react-fullpage';

const Home = () => {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      {/* Fixed 3D Background Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas3D />
      </div>

      {/* Background gradient overlay for better text readability */}
      <div className="fixed inset-0 bg-gradient-to-br from-background/60 via-background/80 to-background/60 pointer-events-none z-0" />

      {/* Fullpage Scrollable Content with Navigation */}
      <ReactFullpage
        navigation
        navigationPosition="right"
        navigationTooltips={[
          'Home',
          'Purpose',
          'Solutions',
          'Research',
          'About Us',
          'Team',
          'Vision',
          'Blog',
          'Contact'
        ]}
        showActiveTooltip={false}
        scrollingSpeed={700}
        css3={true}
        easingcss3="ease"
        render={({ state, fullpageApi }) => {
          return (
            <ReactFullpage.Wrapper>
              <div className="section">
                <HeroSection />
              </div>
              <div className="section">
                <PurposeSection />
              </div>
              <div className="section">
                <SolutionsSection />
              </div>
              <div className="section">
                <AcademicResearchSection />
              </div>
              <div className="section">
                <WhoWeAreSection />
              </div>
              <div className="section">
                <ProfileSection />
              </div>
              <div className="section">
                <FutureVisionSection />
              </div>
              <div className="section">
                <BlogPreviewSection />
              </div>
              <div className="section">
                <Footer />
              </div>
            </ReactFullpage.Wrapper>
          );
        }}
      />
    </div>
  );
};

export default Home;

