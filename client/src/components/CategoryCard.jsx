import { Link } from "react-router-dom";
import { Container, Filter, Lightbulb, Sparkles, Apple, Wrench } from "lucide-react";

const iconMap = {
  container: Container,
  filter: Filter,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
  apple: Apple,
  wrench: Wrench
};

export function CategoryCard({ category }) {
  const IconComponent = iconMap[category.icon] || Container;

  return (
    <Link to={`/shop?category=${encodeURIComponent(category.name)}`} className="group">
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white transition-all hover:border-cyan-500 hover:shadow-lg">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={category.image}
            alt={category.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 p-2 backdrop-blur-sm">
            <IconComponent className="h-6 w-6 text-cyan-600" />
          </div>
        </div>
        <div className="p-4 text-center">
          <h3 className="font-medium text-gray-900 transition-colors group-hover:text-cyan-600">
            {category.name}
          </h3>
        </div>
      </div>
    </Link>
  );
}
