import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Service } from "../constants";
import { Back } from "@/components/index";

interface ServiceDetailProps {
  service: Service;
}

export default function ServiceDetailsPage({ service }: ServiceDetailProps) {
  const {
    image,
    icon: Icon,
    title,
    subtitle,
    description,
    longDescription,
    features,
    benefits,
    process,
    gallery,
    ctaTitle,
    ctaDescription,
  } = service;


  return (
    <>
      {/* Hero */}
      <section className="border-b border-border">
        <Back />      
         <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="order-2 animate-in fade-in slide-in-from-bottom-4 duration-700 md:order-1">
            <div className="flex items-center gap-3">
              <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
            <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/contact-us">Demander un devis</Link>
              </Button>
            
            </div>
          </div>

          <div className="order-1 relative aspect-[4/3] w-full overflow-hidden border border-border md:order-2">
            <Image
              src={image}
              alt={title}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* Long description */}
      {longDescription ? (
        <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          <p className="text-lg leading-relaxed text-muted-foreground">
            {longDescription}
          </p>
        </section>
      ) : null}

      <Separator />

      {/* Features & Benefits */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-serif text-2xl text-foreground sm:text-3xl">
              Ce qui est inclus
            </h2>
            <ul className="mt-8 space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    strokeWidth={1.5}
                  />
                  <span className="text-base leading-relaxed text-foreground">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-foreground sm:text-3xl">
              Ce que vous y gagnez
            </h2>
            <ul className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    strokeWidth={1.5}
                  />
                  <span className="text-base leading-relaxed text-foreground">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process — a genuine sequence, so numbering earns its place here */}
      {process?.length ? (
        <section id="processus" className="border-y border-border bg-muted/30">
          <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
            <h2 className="font-serif text-2xl text-foreground sm:text-3xl">
              Notre processus
            </h2>
            <ol className="relative mt-12 space-y-0">
              {process
                .sort((a, b) => a.step - b.step)
                .map((item, index) => (
                  <li
                    key={item.step}
                    className="relative flex gap-6 pb-12 last:pb-0"
                  >
                    {index !== process.length - 1 ? (
                      <span
                        className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-border"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border font-serif text-sm text-foreground">
                      {item.step}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="font-serif text-lg text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Gallery */}
      {gallery?.length ? (
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h2 className="font-serif text-2xl text-foreground sm:text-3xl">
            Réalisations
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
            {gallery.map((img, index) => (
              <div key={index} className="relative aspect-square bg-background">
                <Image
                  src={img}
                  alt={`${title} — visuel ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 50vw"
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <Separator />

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
        <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
          {ctaTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          {ctaDescription}
        </p>
        <div className="mt-8 flex justify-center">
          <Button size="lg" asChild>
            <Link href="/contact-us">
              Discuter de votre projet
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
