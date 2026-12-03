'use client'

import Reveal from "@/components/share/Reveal";
import SectionHeading from "@/components/share/SectionHeading";
import { Item } from "@/components/share/Shared";
import {steps} from '../constants'

export default function Process() {
  return (
    <section className="py-20 lg:py-28 px-2">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          center
          eyebrow="Notre démarche"
          title="Comment se déroule votre projet ?"
          subtitle="Une démarche structurée pour mieux comprendre vos besoins et préparer votre intervention."
        />
        <Reveal className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-6">
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-border lg:block"
            aria-hidden
          />
          <div
            className="absolute bottom-0 left-6 top-0 w-px bg-border lg:hidden"
            aria-hidden
          />
          {steps.map((s) => (
            <Item key={s.n} className="relative flex gap-5 lg:block">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-primary bg-background font-mono text-sm font-bold text-primary">
                {s.n}
              </span>
              <div>
                <h3 className="font-bold lg:mt-6 card-title">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
              </div>
            </Item>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
