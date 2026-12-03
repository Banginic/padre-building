import { Button } from "@/components/ui/button";
import { useUIStore } from "@/stores/useUIStore";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";

function EmptyCart() {
  const closeCart = useUIStore((state) => state.closeCart);
  const {t} = useTranslation('cart')
  return (
    <section className="grid place-items-center w-4/5 mx-auto mt-[5dvh] lg:mt-[25dvh] rounded-md bg-card p-6 border-ring/20  min-w-80 max-w-md">
      <div className="text-center ">
        <div className="text-6xl mb-4 opacity-30">🔍</div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {t('emptyTitle')}
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          {t('emptyDescription')}
        </p>
        <Button onClick={closeCart} asChild>
          <Link href={"/products"}>
            {t('products')} <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export default EmptyCart;
