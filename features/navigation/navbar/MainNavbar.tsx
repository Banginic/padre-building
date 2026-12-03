"use client";
import Link from "next/link";
import { Logo } from "@/components/index";
import Navlinks from "../components/NavLinks";
import Hamburger from "../components/Hamburger";
import Sidebar from "../sidebar/Sidebar";
import { mainNavlinks, mainSidelinks } from "../contant";
import { Button } from "@/components/ui/button";
import CartTotal from "@/features/checkout/components/CartTotal";
import { useUIStore } from "@/stores/useUIStore";
import LanguagesToggler from "../components/LanguagesToggler";

function MainNavbar() {
  const closeCart = useUIStore((state) => state.closeCart);
  const cartOpen = useUIStore((state) => state.cartOpen);

  function handleCartOpen() {
    if (cartOpen) {
      closeCart();
    }
  }

  return (
    <div
      onClick={handleCartOpen}
      className="max-w-7xl mx-auto h-[8dvh] lg:h-[12dvh]  flex py-12 items-center relative  "
    >
      <nav
        className={`flex border-0.5 items-center justify-between py-2 pl-4 lg:justify-around bg-primary/10 backdrop-blur-2xl rounded-full w-full max-w-6xl mx-auto px-2 lg:py-1`}
      >
        <Link href={"/"}>
          <Logo textSize="lg:text-xl" logoSize={'h-14 w-30 lg:h-18 lg:w-32 '} />
        </Link>

        <Navlinks navlinks={mainNavlinks} />

        <div
          className={` px-4 py-1 lg:p-0 lg:bg-transparent rounded-full flex items-center gap-4 lg:gap-6`}
        >
          {/* <CartTotal /> */}
          <LanguagesToggler />

          <Button className="hidden lg:flex" size={"sm"} asChild>
            <Link href={"/contact-us"}>Contactez-nous</Link>
          </Button>
          <Hamburger />
        </div>
      </nav>
      <div>
        <Sidebar navlinks={mainSidelinks} />
      </div>
    </div>
  );
}

export default MainNavbar;
