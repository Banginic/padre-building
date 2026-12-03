import { Minus, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CartItem, useCartStore } from "@/stores/useCartStore";
import { useTranslation } from "react-i18next";

function CheckoutCard({ item }: { item: CartItem }) {
  const addItem = useCartStore((state) => state.addItem);
  const decreaseItem = useCartStore((state) => state.decreaseItem);
  const itemTotal = useCartStore((state) => state.itemTotal);
  const {t} = useTranslation('cart')

  return (
    <Card className="flex items-center justify-between gap-2 bg-card  py-2 2xl:py-4 px-6 ">
      <div className="space-y-2">
        <h4 className="text-xs lg:text-sm font-semibold">{item.name}</h4>
        <p className="text-muted-foreground text-[11px]">{item.category}</p>
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold">
          <span className="text-muted-foreground text-[11px]">FCFA</span>{" "}
          {itemTotal(item.id).toLocaleString()}
        </p>
        <div className="flex items-center gap-2">
          <button
            title={t('subtract')}
            onClick={() => decreaseItem(item.id)}
            className="bg-secondary/50 hover:bg-secondary rounded p-1 px-2 2x:px-4 cursor-pointer"
          >
            <Minus className="size-3" />
          </button>
          <span>{item.quantity}</span>
          <button
            title={t('add')}
            onClick={() => addItem(item)}
            className="bg-accent/50 hover:bg-accent rounded p-1 px-2 2x:px-4 cursor-pointer"
          >
            <Plus className="size-3" />
          </button>
        </div>
      </div>
    </Card>
  );
}

export default CheckoutCard;
