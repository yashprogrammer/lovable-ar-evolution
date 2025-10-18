import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const FutureVisionSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center px-4 py-20">
      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Future Vision
          </span>
        </h2>
        
        {/* <Card className="bg-background/80 backdrop-blur-sm border-primary/20 mb-8">
          <CardContent className="pt-8">
            <div className="space-y-4 text-center">
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                We envision a world where every classroom is equipped with AR technology, making abstract 
                concepts tangible and accessible to all students.
              </p>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Our goal is to empower millions of students globally, transforming education into an 
                immersive journey of discovery and wonder.
              </p>
            </div>
          </CardContent>
        </Card> */}

        <Card className="bg-background/80 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              See the Future of Learning
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <p className="text-muted-foreground text-lg">
                  Video showcase coming soon
                </p>
                <p className="text-sm text-muted-foreground/60">
                  Preview of AR-enabled classroom experiences
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

