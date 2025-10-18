import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const WhoWeAreSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center px-4 py-20">
      <div className="relative z-10 max-w-5xl mx-auto">
        <Card className="bg-background/80 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="text-4xl md:text-5xl text-center mb-6">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Who We Are
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-lg md:text-xl text-muted-foreground">
            <p className="text-center">
              ARious is a pioneering educational technology company dedicated to transforming how students 
              learn and understand complex STEM concepts. Founded by passionate educators and technologists, 
              we combine cutting-edge Augmented Reality with proven pedagogical methods.
            </p>
            <p className="text-center">
              Our team consists of experienced educators, AR developers, and learning scientists who share 
              a common vision: making education more accessible, engaging, and effective for every student, 
              everywhere.
            </p>
            <div className="mt-8 p-6 bg-primary/10 rounded-lg">
              <h3 className="text-2xl font-semibold text-foreground mb-4 text-center">
                Our Mission
              </h3>
              <p className="text-center">
                To empower the next generation of learners by providing immersive, interactive educational 
                experiences that spark curiosity and foster deep understanding of STEM subjects.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

