import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, GraduationCap, Sparkles } from "lucide-react";

export const SolutionsSection = () => {
  const solutions = [
    {
      icon: <Lightbulb className="w-12 h-12 text-primary" />,
      title: "Interactive Learning",
      description: "Transform abstract concepts into tangible 3D models that students can explore and manipulate in real-time."
    },
    {
      icon: <GraduationCap className="w-12 h-12 text-primary" />,
      title: "Enhanced Retention",
      description: "AR-based learning increases information retention by up to 40%, making education more effective and lasting."
    },
    {
      icon: <Sparkles className="w-12 h-12 text-primary" />,
      title: "Engaging Experience",
      description: "Capture and maintain student attention with immersive experiences that make learning exciting and memorable."
    }
  ];

  return (
    <section className="relative h-screen flex items-center justify-center px-4 py-20">
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Our Solutions
          </span>
        </h2>
        <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
          Leveraging Augmented Reality to revolutionize STEM education and create meaningful learning experiences
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <Card key={index} className="bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
              <CardHeader>
                <div className="mb-4 flex justify-center">
                  {solution.icon}
                </div>
                <CardTitle className="text-2xl text-center">{solution.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  {solution.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

