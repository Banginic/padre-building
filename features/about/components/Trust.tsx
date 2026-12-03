"use client";

import Reveal from "@/components/share/Reveal";
import SectionHeading from "@/components/share/SectionHeading";
import { Item } from "@/components/share/Shared";
import { Quote } from "lucide-react";
import { collaboration } from "../constants";

export default function Trust() {
  return (
    <section className="bg-surface py-20 lg:py-28 px-2">
      <div className={"max-w-6xl mx-auto"}>
        <SectionHeading
          center
          eyebrow="Notre engagement"
          title="Une collaboration fondée sur la confiance"
        />
        <Reveal className="mt-12 grid gap-6 md:grid-cols-3">
          {collaboration.map((c) => (
            <Item key={c.title} className="rounded-xl border bg-card p-7">
              <Quote className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-bold card-title">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {c.text}
              </p>
            </Item>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
