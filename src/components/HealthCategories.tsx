import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Brain, Utensils, Activity } from "lucide-react";

interface HealthCategoriesProps {
  onCategorySelect: (category: string) => void;
}

const categories = [
  {
    id: 'remedies',
    label: 'Home Remedies',
    icon: Heart,
    description: 'Natural treatments for common ailments',
    color: 'healing'
  },
  {
    id: 'mental-health',
    label: 'Mental Health',
    icon: Brain,
    description: 'Stress, anxiety & wellness tips',
    color: 'medical'
  },
  {
    id: 'diet',
    label: 'Diet & Nutrition',
    icon: Utensils,
    description: 'Healthy eating guidance',
    color: 'soft'
  },
  {
    id: 'exercise',
    label: 'Exercise & Fitness',
    icon: Activity,
    description: 'Physical activity recommendations',
    color: 'soft'
  }
];

export function HealthCategories({ onCategorySelect }: HealthCategoriesProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {categories.map((category) => {
        const Icon = category.icon;
        return (
          <Card key={category.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer border border-border/50" onClick={() => onCategorySelect(category.id)}>
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${
                category.color === 'healing' ? 'bg-secondary-soft text-secondary' :
                category.color === 'medical' ? 'bg-primary-soft text-primary' :
                'bg-accent text-accent-foreground'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm text-card-foreground">{category.label}</h3>
                <p className="text-xs text-muted-foreground mt-1">{category.description}</p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}