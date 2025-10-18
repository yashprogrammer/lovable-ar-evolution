import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const ProfileSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center px-4 py-20">
      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Founder's Profile
          </span>
        </h2>
        
        <Card className="bg-background/80 backdrop-blur-sm border-primary/20">
          <CardContent className="pt-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <Avatar className="w-32 h-32 md:w-40 md:h-40 ring-4 ring-primary/20">
                  <AvatarFallback className="text-4xl bg-gradient-primary text-white">
                    AF
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <div className="flex-1 space-y-4 text-center md:text-left">
                <h3 className="text-3xl font-bold text-foreground">
                  Dr. John Smith
                </h3>
                <p className="text-xl text-primary font-semibold">
                  Founder & CEO
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  With over 20 years of experience in education technology and a Ph.D. in Computer Science, 
                  Dr. Smith has dedicated his career to bridging the gap between technology and education. 
                  His vision for ARious stems from witnessing firsthand the challenges students face in 
                  visualizing complex scientific concepts.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  As a father and educator, he believes that every child deserves access to tools that make 
                  learning not just easier, but truly inspiring.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

