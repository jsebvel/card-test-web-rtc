export interface RecipeCardData {
  image: string;
  imageAlt: string;
  label?: string;
  title: string;
  description: string;
  time: number;
  calories: number;
  servings: number;
  tags: string[];
  buttonText?: string;
}

export interface RecipeCardProps extends RecipeCardData {
  hoverData?: RecipeCardData;
  onButtonClick?: () => void;
}
