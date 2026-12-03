"use client";
import { useCartStore } from "@/stores/useCartStore";
import CheckoutCard from "./CheckoutCard";
import { Button } from "@/components/ui/button";
import {  RotateCcw,  } from "lucide-react";
import EmptyCart from "./EmptyCart";
import {createWhatsAppMessage} from '../lib/createWhatsAppMessage'
import { Back } from "@/components/index";
import { projectDetails } from "@/constants/project-details";
import Image from "next/image";
import { useTranslation } from "react-i18next";

function CheckoutPage() {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const total = useCartStore((state) => state.total);
  const {t} = useTranslation('cart')

  const message = createWhatsAppMessage(cart);
  const whatsappUrl = `https://wa.me/${projectDetails.whatsApp}?text=${encodeURIComponent(
  message
)}`;

function handleSendMessage(){
    window.open(whatsappUrl, "_blank");
}

  return (
    <div className="w-full min-h-screen py-28 lg:py-16 2xl:py-24">
      <Back link="" name="" />
      {cart.length < 1 ? (
        <EmptyCart />
      ) : (
        <div className=" w-[95%] max-w-lg mx-auto border p-4 bg-muted/20 backdrop-blur-2xl lg:mt-28 shadow-md rounded-xl ">
          <section className="flex flex-col gap-1.5 max-h-[50dvh] overflow-y-auto">
            {cart.map((item) => (
              <CheckoutCard key={item.id} item={item} />
            ))}
          </section>

          <div className="mt-4 flex justify-between gap-4">
            <Button
              onClick={clearCart}
              title="Clear cart"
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
            onClick={handleSendMessage}
            title="Buy"
            aria-label="Buy button"
         
            className="mt-8 w-full"
          >
            
            <Image src={'/icons/whatsApp.png'} height={22} width={22} alt="WhatsApp icon" />
            {t('send')}
          </Button>
        </div>
      )}
    </div>
  );
}

export default CheckoutPage;
