import { Card } from "@/components/ui/card";
import { ProductType } from "../types";
import Image from "next/image";
import { placeholdeImage } from "@/assets/photos";
import { Button } from "@/components/ui/button";
import { Minus, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/stores/useCartStore";

function ProductCard({ product }: { product: ProductType }) {
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const cart = useCartStore((state) => state.cart);

  const isSelected = !!cart.find((item) => item.id === product.id);

  function handleAddToCart(item: ProductType) {
    if (isSelected) {
      removeItem(item.id);
    } else {
      addItem(item);
    }
  }
  return (
    <article>
      <Card className="p-1 lg:p-2  relative ">
        <Link href={`/products/${product.slug}`}>
          <div className="relative h-42 lg:h-52 w-full  overflow-hidden">
            <Image
              src={product.photo ?? placeholdeImage}
              fill
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </Link>
        <div className="p-2 mt-2">
          <h3 className="text-sm lg:text-sm">{product.name}</h3>
        

          <p className="text-muted-foreground mt-2 text-xs lg:text-sm">
            {product.category}
          </p>
          <div className="justify-between gap-2 flex-wrap hidden">
            <h4 className="card-title font-semibold">
              <span className="text-[11px] text-muted-foreground">FCFA</span>{" "}
              {product.price.toLocaleString()}
            </h4>

            {!product.inStock && (
              <span className="text-[11px] danger ">Out of stock</span>
            )}
          </div>
          <Button
            title="Add to cart"
            onClick={() => handleAddToCart(product)}
            size={"sm"}
            variant={isSelected ? "outline" : "default"}
            className={`group   relative overflow-hidden mt-4 w-full border  border-ring/20  hover:shadow-lg `}
          >
            {isSelected ? (
              <>
                <Minus />
                Remove
              </>
            ) : (
              <>
                <ShoppingBasket />
                Ajouter
              </>
            )}
          </Button>
        </div>
      </Card>
    </article>
  );
}

export default ProductCard;
