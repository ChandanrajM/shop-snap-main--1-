import { Cake, Smartphone, ShoppingBasket, Shirt, BookOpen, Utensils, Wrench, Cross, Hammer, PenTool, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { name: "All", icon: LayoutGrid },
  { name: "Bakery", icon: Cake },
  { name: "Electronics", icon: Smartphone },
  { name: "Grocery", icon: ShoppingBasket },
  { name: "Fashion", icon: Shirt },
  { name: "Books", icon: BookOpen },
  { name: "Food & Restaurant", icon: Utensils },
  { name: "Services", icon: Wrench },
  { name: "Pharmacy", icon: Cross },
  { name: "Hardware", icon: Hammer },
  { name: "Stationery", icon: PenTool },
];

interface CategoryFilterProps {
  selected: string;
  onSelect: (cat: string) => void;
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map(({ name, icon: Icon }) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={cn(
            "flex flex-col items-center gap-1.5 min-w-[60px] py-2 px-1 rounded-xl transition-all",
            selected === name
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted"
          )}
        >
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
            selected === name ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
          )}>
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-medium whitespace-nowrap">{name}</span>
        </button>
      ))}
    </div>
  );
}
