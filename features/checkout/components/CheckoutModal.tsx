'use client'
import { useCartStore } from "@/stores/useCartStore";
import CheckoutCard from "./CheckoutCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, RotateCcw, X } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import EmptyCart from "./EmptyCart";
import Link from "next/link";
import { useTranslation } from "react-i18next";

function CheckoutModal() {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const closeCart = useUIStore((state) => state.closeCart);
  const total = useCartStore((state) => state.total);
  const {t} = useTranslation('cart')

  return (
    <div className="w-full ">
      <Button
        onClick={closeCart}
        variant={"secondary"}
        className="fixed text-sm gap-1 mx-2 px-5 py-4  z-50 top-[23.5dvh] left-0 lg:left-[6vw]
         rounded-md h-6 lg:gap-1 items-center cursor-pointer"
      >
        <X />
        <span className=" hidden lg:inline">{t('close')}</span>
      </Button>
      {cart.length < 1 ? (
        <EmptyCart />
      ) : (
        <div className=" w-[95%] max-w-md mx-auto border p-4 bg-muted/20 backdrop-blur-2xl lg:mt-28 shadow-md rounded-xl ">
          <section className="flex flex-col gap-1.5 max-h-[50dvh] overflow-y-auto">
            {cart.map((item) => (
              <CheckoutCard key={item.id} item={item} />
            ))}
          </section>

          <div className="mt-4 flex justify-between gap-4">
            <Button
              onClick={clearCart}
              title={t('clearCart')}
              size={"sm"}
              variant={"secondary"}
              className=" "
            >
              <RotateCcw />
              {t('clear')}
            </Button>
            <p className="font-semibold text-lg text-primary">
              <span className="text-xs text-muted-foreground">FCFA</span>{" "}
              {total().toLocaleString()}
            </p>
          </div>
          <Button
            onClick={closeCart}
            title={t('proceed')}
            aria-label="Checkout button"
            asChild
            className="mt-8 w-full"
          >
            <Link href={"/checkout"}>
              {t('proceedToCheckout')} <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}

export default CheckoutModal;
