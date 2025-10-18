import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Brain, Zap, Clock } from "lucide-react";

export const AcademicResearchSection = () => {
  const stats = [
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      stat: "5x",
      label: "More Attention & 3x More Engagement",
      description: "in AR lessons"
    },
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      stat: "40%",
      label: "Better Retention",
      description: "~2x deeper comprehension of STEM concepts"
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      stat: "2x",
      label: "Faster Learning",
      description: "when AI tutoring + AR are combined"
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      stat: "-40%",
      label: "Less Teacher Prep Time",
      description: "freeing educators for personalized support"
    }
  ];

  return (
    <section className="relative h-screen flex items-center justify-center px-4 py-20">
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Academic Research
          </span>
        </h2>
        <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
          According to systematic academic research, here are the benefits of using AR in STEM Education
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <Card key={index} className="bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
              <CardContent className="pt-6 text-center space-y-4">
                <div className="flex justify-center">
                  {item.icon}
                </div>
                <div className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  {item.stat}
                </div>
                <div className="font-semibold text-lg text-foreground">
                  {item.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {item.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

