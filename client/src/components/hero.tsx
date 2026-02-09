import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import heroBg from "../assets/hero-bg.png";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Insurance Protection" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-secondary/50 text-secondary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-secondary">
                Trusted by 50,000+ Families
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-heading font-bold text-primary leading-tight mb-6">
              Protecting Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                Future Today
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Comprehensive coverage for your car, life, and business. 
              We provide peace of mind with tailored insurance solutions designed for your specific needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 h-14 px-8 text-lg font-semibold shadow-xl hover:translate-y-[-2px] transition-all">
                Get Your Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg bg-white/50 backdrop-blur-sm border-primary/20 text-primary hover:bg-white font-semibold">
                View Plans
              </Button>
            </div>

            <div className="flex items-center gap-6 text-sm font-medium text-foreground/70">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>24/7 Claims Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>Instant Coverage</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
