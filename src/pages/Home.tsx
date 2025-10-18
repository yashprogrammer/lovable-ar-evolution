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
import { SectionAnimationWrapper } from "@/components/SectionAnimationWrapper";
import { TransitionProvider, useTransition } from "@/contexts/TransitionContext";
import { TransitionCanvas } from "@/components/TransitionCanvas";
import ReactFullpage from '@fullpage/react-fullpage';

const HomeContent = () => {
  const { triggerTransition } = useTransition();

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      {/* Fixed 3D Background Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas3D />
      </div>

      {/* Transition Canvas - appears during section changes */}
      <TransitionCanvas />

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
        scrollingSpeed={2600}
        autoScrolling={true}
        fitToSection={true}
        fitToSectionDelay={600}
        scrollBar={false}
        easing="easeInOutCubic"
        easingcss3="cubic-bezier(0.645, 0.045, 0.355, 1)"
        css3={true}
        normalScrollElements=".no-scroll"
        touchSensitivity={15}
        bigSectionsDestination="top"
        onLeave={(origin, destination, direction) => {
          // Trigger the 3D model transition animation
          triggerTransition();
        }}
        render={({ state, fullpageApi }) => {
          return (
            <ReactFullpage.Wrapper>
              <div className="section">
                <SectionAnimationWrapper>
                  <HeroSection />
                </SectionAnimationWrapper>
              </div>
              <div className="section">
                <SectionAnimationWrapper>
                  <PurposeSection />
                </SectionAnimationWrapper>
              </div>
              <div className="section">
                <SectionAnimationWrapper>
                  <SolutionsSection />
                </SectionAnimationWrapper>
              </div>
              <div className="section">
                <SectionAnimationWrapper>
                  <AcademicResearchSection />
                </SectionAnimationWrapper>
              </div>
              <div className="section">
                <SectionAnimationWrapper>
                  <WhoWeAreSection />
                </SectionAnimationWrapper>
              </div>
              <div className="section">
                <SectionAnimationWrapper>
                  <ProfileSection />
                </SectionAnimationWrapper>
              </div>
              <div className="section">
                <SectionAnimationWrapper>
                  <FutureVisionSection />
                </SectionAnimationWrapper>
              </div>
              <div className="section">
                <SectionAnimationWrapper>
                  <BlogPreviewSection />
                </SectionAnimationWrapper>
              </div>
              <div className="section">
                <SectionAnimationWrapper>
                  <Footer />
                </SectionAnimationWrapper>
              </div>
            </ReactFullpage.Wrapper>
          );
        }}
      />
    </div>
  );
};

const Home = () => {
  return (
    <TransitionProvider>
      <HomeContent />
    </TransitionProvider>
  );
};

export default Home;
