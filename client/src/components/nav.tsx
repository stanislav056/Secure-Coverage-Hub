import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

export function Nav() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-border/40 bg-white/80">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-heading font-bold text-2xl text-primary tracking-tight">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <span>SecureGuard</span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium text-foreground/80">
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#about" className="hover:text-primary transition-colors">About Us</a>
          <a href="#claims" className="hover:text-primary transition-colors">Claims</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden lg:block text-sm font-semibold text-foreground/70">
            1-800-SECURE-1
          </span>
          <Button className="bg-primary text-white hover:bg-primary/90 font-semibold shadow-lg hover:shadow-xl transition-all">
            Get a Quote
          </Button>
        </div>
      </div>
    </nav>
  );
}
