"use client";
import { Contours, Item, Reveal } from "@/components/share/Shared";
import { benefits } from "../constants";

export default function WhyChooseUs() {
  return (
    <div className="overflow-hidden bg-accent-foreground py-20 text-accent lg:py-28 mb-16">
      <section className="relative max-w-6xl overflow-hidden mx-auto px-2">
        <Contours className="absolute -right-24 bottom-0 h-[520px] w-[520px] text-background/10" />
        <div className={`  relative`}>
          <p className="text-xs uppercase text-center text-primary">
            Pourquoi nous choisir ?
          </p>
          <h2 className="section-title">
            Un partenaire technique pour avancer avec confiance
          </h2>
          <Reveal className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <Item
                key={b.title}
                className="rounded-xl border border-background/15 p-6 transition-colors hover:border-primary"
              >
                <b.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-5 card-title">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-accent/70">
                  {b.text}
                </p>
              </Item>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
