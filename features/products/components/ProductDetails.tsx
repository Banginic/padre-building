import { Card } from "@/components/ui/card";
import { ProductType } from "../types";
import Image from "next/image";
import { placeholdeImage } from "@/assets/photos";
import { Button } from "@/components/ui/button";
import { Minus, ShoppingBasket } from "lucide-react";
import ShareLink from "@/components/share/ShareLink";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/stores/useCartStore";

function ProductDetails({ products }: { products: ProductType[] }) {
  const product = products[0];
  const pathname = usePathname();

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

  const link = `${pathname}/${product.slug}`;

  return (
    <article className="max-w-lg mx-auto">
      <Card className="p-1 lg:p-2  relative">
     
        <div className="relative h-82 lg:h-92 w-full  overflow-hidden">
          <Image
            src={product.photo ?? placeholdeImage}
            fill
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-2 mt-2">
          <div className="flex justify-between gap-2">
            <p className=" font-medium">{product.name}</p>
            <ShareLink link={link} title="Product" />
          </div>

          <p className="text-muted-foreground mt-2 text-xs lg:text-sm">
            {product.category}
          </p>
          <div className="flex justify-between gap-2 flex-wrap">
            <h4 className="card-title font-semibold hidden">
              <span className="text-[11px] text-muted-foreground">FCFA</span>{" "}
              {product.price.toLocaleString()}
            </h4>

            {!product.inStock && (
              <span className="text-[11px] danger ">Out of stock</span>
            )}
          </div>
          <div className="text-muted-foreground mt-2 text-xs lg:text-sm space-y-2">
             {product.description
              .split(/\n\s*\n/)
              .filter(Boolean)
              .map((paragraph, index) => (
                <p className="leading-5" key={index}>{paragraph.trim()}</p>
              ))}
          </div>
          <Button
            title="Add to cart"
            onClick={() => handleAddToCart(product)}
            size={"sm"}
            variant={isSelected ? "danger" : "default"}
            className={`group   relative overflow-hidden mt-4 w-full  border  border-ring/20  hover:shadow-lg `}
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

export default ProductDetails;
