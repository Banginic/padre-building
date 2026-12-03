import { ProductType } from "../types";
import ProductCard from "./ProductCard";


function ProductGrid({ products }: { products: ProductType[] }) {
  return (
    <ul className="grid grid-cols-2 gap-1.5 lg:gap-4 md:grid-cols-3 lg:grid-cols-5 ">
      {products.map((product, index) => (
        <li key={index}>
          <ProductCard product={product} />
        </li>
      ))}
     
    </ul>
  );
}

export default ProductGrid;
