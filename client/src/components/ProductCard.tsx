import { Link } from "wouter";
import { LucideIcon, ArrowRight } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export function ProductCard({ id, title, description, icon: Icon, color }: ProductCardProps) {
  return (
    <Link href={`/produtos/${id}`}>
      <a className="group block h-full">
        <div className={`h-full bg-white border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer`}>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300 ${color}`}>
            <Icon size={24} className="text-white" />
          </div>
          
          <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {description}
          </p>
          
          <div className="flex items-center text-primary font-semibold text-sm group-hover:translate-x-1 transition-transform">
            Saiba Mais <ArrowRight size={16} className="ml-2" />
          </div>
        </div>
      </a>
    </Link>
  );
}
