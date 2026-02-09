import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Car, Heart, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceCardProps {
  type: "car" | "life" | "business";
  title: string;
  description: string;
  delay?: number;
}

const icons = {
  car: Car,
  life: Heart,
  business: Briefcase
};

const colors = {
  car: "text-blue-600 bg-blue-50",
  life: "text-emerald-600 bg-emerald-50",
  business: "text-indigo-600 bg-indigo-50"
};

export function ServiceCard({ type, title, description, delay = 0 }: ServiceCardProps) {
  const Icon = icons[type];
  const colorClass = colors[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all hover:translate-y-[-4px] group overflow-hidden bg-white">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <Icon className="w-32 h-32" />
        </div>
        
        <CardHeader>
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${colorClass}`}>
            <Icon className="w-7 h-7" />
          </div>
          <CardTitle className="text-2xl font-heading font-bold text-primary">{title}</CardTitle>
          <CardDescription className="text-base leading-relaxed mt-2">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-auto pt-0">
          <Button variant="ghost" className="p-0 font-semibold text-primary hover:bg-transparent hover:text-primary/80 group-hover:translate-x-1 transition-transform">
            Learn more <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
