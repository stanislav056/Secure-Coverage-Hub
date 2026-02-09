import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShieldCheck, ChevronDown, Car, Heart, Briefcase } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Nav() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-border/40 bg-white/80">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-heading font-bold text-2xl text-primary tracking-tight">
            <ShieldCheck className="h-8 w-8 text-primary" strokeWidth={2.5} />
            <span>S&V Insurance</span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium text-foreground/80">
          <Link href="/">
            <a className="hover:text-primary transition-colors">Home</a>
          </Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors outline-none cursor-pointer">
              Services <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48 p-2">
              <DropdownMenuItem className="cursor-pointer py-3 px-4 flex items-center gap-3">
                <Car className="h-4 w-4 text-primary" />
                <span>Auto Insurance</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer py-3 px-4 flex items-center gap-3">
                <Heart className="h-4 w-4 text-primary" />
                <span>Life Insurance</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer py-3 px-4 flex items-center gap-3">
                <Briefcase className="h-4 w-4 text-primary" />
                <span>Business Insurance</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <a href="#about" className="hover:text-primary transition-colors">About Us</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <Button className="bg-primary text-white hover:bg-primary/90 font-bold px-6 shadow-md hover:shadow-lg transition-all rounded-full">
            Get Quote
          </Button>
        </div>
      </div>
    </nav>
  );
}
