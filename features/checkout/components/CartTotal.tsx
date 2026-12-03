import { ShoppingBag } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { useCartStore } from "@/stores/useCartStore";

function CartTotal() {
  const openCart = useUIStore((state) => state.openCart);
  const closeAll = useUIStore((state) => state.closeAll);
  const totalItems = useCartStore((state) => state.cart.length);

  function handleCartToggle() {
    closeAll();
    openCart();
  }

  return (
    <button
      onClick={handleCartToggle}
      className="relative cursor-pointer group"
    >
      {totalItems > 0 && (
        <span className="absolute  -right-1 text-[11px] lg:text-xs bg-primary size-4 grid place-items-center rounded-full text-background ">
          {totalItems}
        </span>
      )}
      <span className=" p-1.5  hover:text-foreground ">
        <ShoppingBag className="size-5 text-foreground group-hover:text-primary" />
      </span>
    </button>
  );
}

export default CartTotal;
