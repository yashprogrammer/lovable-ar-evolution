import { DotLottieReact } from '@lottiefiles/dotlottie-react';

export const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center px-4">
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Brand Logo Text */}
        <h1 className="text-6xl md:text-8xl font-bold text-foreground tracking-tight mb-6">
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            ARious
          </span>
        </h1>
        
        {/* Tagline */}
        <p className="text-2xl md:text-4xl text-muted-foreground font-light tracking-wide mb-12">
          Learning, Reimagined
        </p>

        {/* Lottie Animations */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mt-16">
          <div className="w-24 h-24 md:w-32 md:h-32">
            <DotLottieReact
              src="/animations/atom.lottie"
              loop={true}
              autoplay
            />
          </div>
          <div className="w-24 h-24 md:w-32 md:h-32">
            <DotLottieReact
              src="/animations/dna.lottie"
              loop={true}
              autoplay
            />
          </div>
          <div className="w-24 h-24 md:w-32 md:h-32">
            <DotLottieReact
              src="/animations/Flasks.lottie"
              loop={true}
              autoplay
            />
          </div>
        </div>
      </div>
    </section>
  );
};

