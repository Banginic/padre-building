import { CategoryType } from "../types";
import CategoriesCard from "./CategoriesCard";

function CategoryGrid({ categories }: { categories: CategoryType[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
      {categories.map((category) => (
        <CategoriesCard key={category.id} category={category} />
      ))}
    </div>
  );
}

export default CategoryGrid;
