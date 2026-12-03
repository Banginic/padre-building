"use client";

import React from "react";
import { News, Cookies, MainFooter } from "@/components/index";
import MainNavbar from "@/features/navigation/navbar/MainNavbar";
import { useUIStore } from "@/stores/useUIStore";
import CheckoutModal from "@/features/checkout/components/CheckoutModal";

function MainLayout({ children }: { children: React.ReactNode }) {
  const cartOpen = useUIStore((state) => state.cartOpen);

  return (
    <div
      className={`relative overflow-x-hidden  bg-background text-foreground `}
    ><div id="google_translate_element hidden" ></div>
      {/* CART PAGE........................................................................ */}
      {cartOpen && (
        <div className="inset-0 fixed bg-black/5 backdrop-blur-2xl z-40  h-screen  overflow-y-auto  grid place-items-center ">
          <CheckoutModal />
        </div>
      )}
      <header className="fixed top-0 left-0  right-0 z-100 ">
        <News />
        <div className="  bg-background b g-[url('/nav-bg.jpg')] bg-cover bg-center ">
          <MainNavbar />
        </div>
      </header>
      <main className="mt-24 z-35">{children}</main>
      <Cookies />
      <MainFooter />
    </div>
  );
}

export default MainLayout;
