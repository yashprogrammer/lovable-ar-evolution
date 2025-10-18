import { Separator } from "@/components/ui/separator";
import { Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative h-screen flex items-center bg-background/90 backdrop-blur-sm border-t border-primary/20 py-12 px-4">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                ARious
              </span>
            </h3>
            <p className="text-muted-foreground">
              Learning, Reimagined
            </p>
          </div>

          {/* Links Section */}
          <div className="text-center">
            <h4 className="text-lg font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold mb-4 text-foreground">Contact Us</h4>
            <a 
              href="mailto:info@arious.com" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              info@arious.com
            </a>
          </div>
        </div>

        <Separator className="my-8 bg-primary/20" />

        <div className="text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ARious. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

