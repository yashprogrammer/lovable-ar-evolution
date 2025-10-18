import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const PurposeSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center px-4 py-20">
      <div className="relative z-10 max-w-5xl mx-auto">
        <Card className="bg-background/80 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="text-4xl md:text-5xl text-center mb-6">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Our Purpose
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-lg md:text-xl text-muted-foreground">
            <p className="text-center">
              At ARious, we believe that education should be engaging, immersive, and accessible to all. 
              Traditional learning methods often struggle to capture students' attention and help them truly 
              understand complex STEM concepts.
            </p>
            <div className="mt-8 p-6 bg-primary/10 rounded-lg">
              <h3 className="text-2xl font-semibold text-foreground mb-4 text-center">
                The Problem We're Solving
              </h3>
              <p className="text-center">
                Students face challenges visualizing abstract scientific concepts, leading to decreased engagement 
                and retention. Teachers spend countless hours preparing materials without seeing meaningful results. 
                We're here to change that through the power of Augmented Reality.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

