import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { ServiceCard } from "@/components/service-card";
import { QuoteForm } from "@/components/quote-form";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/10 selection:text-primary">
      <Nav />
      <Hero />
      
      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary mb-4">Coverage You Can Count On</h2>
            <p className="text-lg text-muted-foreground">
              We offer a wide range of insurance products to keep you protected. 
              Choose the coverage that fits your life.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              type="car"
              title="Auto Insurance"
              description="Comprehensive coverage for your vehicle. From collision to liability, we keep you moving safely on the road."
              delay={0.1}
            />
            <ServiceCard 
              type="life"
              title="Life Insurance"
              description="Secure your family's future with our flexible term and whole life policies. Peace of mind for you and your loved ones."
              delay={0.2}
            />
            <ServiceCard 
              type="business"
              title="Business Insurance"
              description="Protect your livelihood. Tailored solutions for small businesses, liability, property, and workers' comp."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Quote / CTA Section */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary leading-tight">
                Ready to Secure Your Future?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Getting protected shouldn't be complicated. Our agents are ready to help you find the perfect plan at the best rate.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                  <h3 className="text-3xl font-bold text-emerald-600 mb-2">98%</h3>
                  <p className="text-sm font-medium text-muted-foreground">Customer Satisfaction</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-emerald-600 mb-2">24h</h3>
                  <p className="text-sm font-medium text-muted-foreground">Claim Resolution Avg</p>
                </div>
              </div>

              <Separator className="bg-slate-100" />
              
              <div className="flex flex-col gap-4">
                 <p className="font-semibold text-primary">Trusted by industry leaders</p>
                 <div className="flex gap-6 opacity-40 grayscale">
                    {/* Simple geometric placeholders for logos */}
                    <div className="h-8 w-24 bg-primary/40 rounded"></div>
                    <div className="h-8 w-24 bg-primary/40 rounded"></div>
                    <div className="h-8 w-24 bg-primary/40 rounded"></div>
                 </div>
              </div>
            </div>

            <div className="lg:pl-12">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-heading font-bold text-2xl mb-6">SecureGuard</h3>
              <p className="text-primary-foreground/70 leading-relaxed">
                Your trusted partner in protection. Serving families and businesses since 1995.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Insurance</h4>
              <ul className="space-y-3 text-primary-foreground/70">
                <li><a href="#" className="hover:text-white transition-colors">Auto</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Life</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Business</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Company</h4>
              <ul className="space-y-3 text-primary-foreground/70">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Claims</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-3 text-primary-foreground/70">
                <li>support@secureguard.com</li>
                <li>1-800-SECURE-1</li>
                <li>123 Protection Blvd.<br/>Safety City, ST 12345</li>
              </ul>
            </div>
          </div>
          <Separator className="bg-white/10 mb-8" />
          <div className="text-center text-primary-foreground/50 text-sm">
            © 2024 SecureGuard Insurance. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
