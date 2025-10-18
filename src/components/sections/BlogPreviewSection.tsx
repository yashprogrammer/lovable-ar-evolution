import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export const BlogPreviewSection = () => {
  const mockBlogs = [
    {
      id: 1,
      title: "The Future of AR in Education",
      excerpt: "Exploring how augmented reality is reshaping the educational landscape and creating new opportunities for learners.",
      date: "2025-10-15",
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "5 Ways AR Enhances STEM Learning",
      excerpt: "Discover the key benefits of integrating AR technology into science, technology, engineering, and mathematics curricula.",
      date: "2025-10-10",
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "Student Success Stories",
      excerpt: "Real-world examples of how ARious has transformed learning experiences for students across different grade levels.",
      date: "2025-10-05",
      image: "/placeholder.svg"
    }
  ];

  return (
    <section className="relative h-screen flex items-center justify-center px-4 py-20">
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Latest Insights
          </span>
        </h2>
        <p className="text-xl text-center text-muted-foreground mb-16">
          Explore our latest thoughts on education, technology, and innovation
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {mockBlogs.map((blog) => (
            <Card key={blog.id} className="bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 overflow-hidden group">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden">
                <img 
                  src={blog.image} 
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {blog.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  {blog.excerpt}
                </CardDescription>
                <Button variant="ghost" className="group/btn p-0 h-auto font-semibold">
                  Read More 
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity">
            Search All Blogs
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

