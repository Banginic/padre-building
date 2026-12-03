
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2, Home, HardHat, Map, Construction, Zap, Hammer, Wheat,
  ShoppingBag, Globe2, CalendarDays, Megaphone, Gem, Handshake,
  Lightbulb, BadgeCheck, HeartHandshake, ArrowRight, UserRound, type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { EmployeeSection } from "@/components/index";

/* ---------- Animation helper ---------- */
function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, className }: { eyebrow?: string; title: string; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>}
      <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">{title}</h2>
    </div>
  );
}

/* ---------- Données ---------- */
type Expertise = { icon: LucideIcon; title: string; text: string; featured?: boolean };

const expertise: Expertise[] = [
  { icon: Building2, title: "Architecture", text: "Conception architecturale, planification et élaboration de projets de construction.", featured: true },
  { icon: Home, title: "Immobilier", text: "Services immobiliers et opportunités dans le secteur foncier et immobilier.", featured: true },
  { icon: HardHat, title: "Génie civil", text: "Solutions d'ingénierie et développement des infrastructures." },
  { icon: Map, title: "Topographie", text: "Travaux de levés topographiques et services de géomètre." },
  { icon: Construction, title: "Construction et infrastructures", text: "Bâtiment, assainissement, routes et réseaux de distribution." },
  { icon: Zap, title: "Travaux électriques", text: "Installations électriques et prestations connexes." },
  { icon: Hammer, title: "Menuiserie et ébénisterie", text: "Travaux de menuiserie, d'ébénisterie et fabrication de mobilier." },
  { icon: Wheat, title: "Agro-industrie", text: "Activités commerciales et professionnelles dans le secteur agricole." },
  { icon: ShoppingBag, title: "Commerce général", text: "Activités commerciales générales et opérations de négoce." },
  { icon: Globe2, title: "Import-export", text: "Opérations commerciales internationales et transfrontalières." },
  { icon: CalendarDays, title: "Organisation d'événements", text: "Planification, organisation et gestion d'événements." },
  { icon: Megaphone, title: "Communication", text: "Services de communication et prestations professionnelles connexes." },
];

const values = [
  { icon: Gem, title: "Excellence", text: "Maintenir des standards élevés dans chacune de nos réalisations." },
  { icon: Handshake, title: "Intégrité", text: "Construire des relations durables fondées sur l'honnêteté et la transparence." },
  { icon: Lightbulb, title: "Innovation", text: "Valoriser les idées créatives et adopter des solutions modernes." },
  { icon: BadgeCheck, title: "Professionnalisme", text: "Fournir des services avec responsabilité, rigueur et expertise." },
  { icon: HeartHandshake, title: "Engagement", text: "Placer la satisfaction de nos clients et la création de valeur durable au cœur de nos priorités." },
];

const glance = [
  { label: "Année de création", value: "2023" },
  { label: "Localisation", value: "Douala, Cameroun" },
  { label: "Forme juridique", value: "SARL" },
  { label: "Capital social", value: "1 000 000 FCFA" },
  { label: "Durée de vie de la société", value: "99 ans" },
  { label: "Activité principale", value: "Architecture" },
];

/* ---------- Page ---------- */
export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      {/* 1. HERO */}
      <section className="relative isolate flex min-h-[85vh] items-end overflow-hidden bg-secondary">
       
        <div className="container mx-auto px-4 pb-16 pt-40 sm:px-6 lg:pb-24">
          <Reveal className="max-w-3xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-primary">Qui sommes-nous ?</p>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Bâtir des visions. <span className="text-primary">Créer une valeur durable.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              ARCHICARTE est une entreprise pluridisciplinaire basée à Douala, au Cameroun.
              Elle propose des solutions professionnelles dans les domaines de l'architecture,
              de la construction, de l'ingénierie, de l'immobilier et de plusieurs autres secteurs d'activité.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#expertise">Découvrir nos domaines d'expertise <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact-us">Contacter notre équipe</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. PRESENTATION */}
      <section className="container mx-auto grid items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-12 lg:py-32">
        <Reveal className="lg:col-span-6">
          <SectionHeading eyebrow="Présentation de l'entreprise" title="Qui sommes-nous ?" />
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>
              ARCHICARTE est une entreprise camerounaise pluridisciplinaire créée dans le but
              de fournir des services et des solutions professionnels dans plusieurs secteurs d'activité.
            </p>
            <p>
              Son activité principale est l'architecture, soutenue par des compétences complémentaires
              dans les domaines de l'ingénierie, de la construction, de l'immobilier, du commerce
              et d'autres secteurs d'activité enregistrés.
            </p>
            <p className="text-foreground">
              Nous associons expertise technique, créativité et professionnalisme afin de répondre
              efficacement aux besoins de chacun de nos clients.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border lg:ml-12">
            <Image src="/images/hero1.jpg" alt="Architectes examinant des plans de construction" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-4 hidden h-32 w-32 rounded-2xl bg-primary sm:block lg:left-2" aria-hidden />
        </Reveal>
      </section>

      {/* 3. NOTRE HISTOIRE */}
      <section className="bg-muted/50 py-24 lg:py-32">
        <div className="container mx-auto grid gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Notre histoire" title="Une vision ambitieuse. Un avenir plein de possibilités." />
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>
              <strong className="font-semibold text-foreground">ARCHICARTE – IMMO &amp; COLOSSALE FOOD’AF SARL</strong>{" "}
              a été officiellement immatriculée à Douala, au Cameroun, le 11 octobre 2023.
            </p>
            <p>
              Sa création traduit la volonté de développer une entreprise pluridisciplinaire
              capable d'intervenir dans les domaines de l'architecture, de l'ingénierie,
              de la construction, de l'immobilier et de diverses activités commerciales.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. DOMAINES D'EXPERTISE */}
      <section id="expertise" className="container mx-auto scroll-mt-20 px-4 py-24 sm:px-6 lg:py-32">
        <Reveal>
          <SectionHeading eyebrow="Nos domaines d'expertise" title="Une entreprise. Plusieurs domaines de compétence." />
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Les secteurs présentés ci-dessous correspondent aux activités commerciales
            enregistrées de l'entreprise.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.06} className={cn(item.featured && "lg:col-span-2")}>
              <Card
                className={cn(
                  "group h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
                  item.featured ? "border-primary/40 bg-primary text-primary-foreground" : "bg-card"
                )}
              >
                <CardContent className={cn("flex h-full flex-col gap-4 p-6", item.featured && "lg:p-8")}>
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110",
                      item.featured ? "bg-primary-foreground/15" : "bg-secondary text-primary"
                    )}
                  >
                    <item.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className={cn("font-semibold", item.featured ? "text-2xl" : "text-lg")}>{item.title}</h3>
                  <p className={cn("text-sm", item.featured ? "text-primary-foreground/80" : "text-muted-foreground")}>
                    {item.text}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. MISSION ET VISION */}
      <section className="container mx-auto grid gap-6 px-4 pb-24 sm:px-6 lg:grid-cols-2 lg:pb-32">
        <Reveal>
          <div className="h-full rounded-2xl bg-secondary p-8 text-secondary-foreground lg:p-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Notre mission</p>
            <p className="mt-5 text-xl leading-relaxed sm:text-2xl">
              Fournir des solutions innovantes, fiables et professionnelles qui transforment
              les idées en réalisations concrètes, créent de la valeur pour nos clients
              et contribuent au développement durable.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="h-full rounded-2xl border border-border bg-card p-8 text-card-foreground lg:p-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Notre vision</p>
            <p className="mt-5 text-xl leading-relaxed sm:text-2xl">
              Devenir une entreprise pluridisciplinaire de référence, reconnue pour son excellence,
              son innovation et son professionnalisme dans les domaines de l'architecture,
              de l'immobilier, de l'ingénierie, de la construction et d'autres secteurs d'activité,
              au Cameroun et au-delà.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 6. NOS VALEURS */}
      <section className="bg-muted/50 py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6">
          <Reveal><SectionHeading eyebrow="Nos valeurs fondamentales" title="Les principes qui guident chacune de nos actions." /></Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="bg-background">
                <div className="group h-full p-6 transition-colors hover:bg-accent lg:p-8">
                  <v.icon className="h-6 w-6 text-primary transition-transform group-hover:scale-110" aria-hidden />
                  <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DIRECTION */}
      <EmployeeSection/>

      {/* 8. L'ENTREPRISE EN BREF */}
      <section className="bg-secondary py-20 text-secondary-foreground lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <Reveal><SectionHeading eyebrow="ARCHICARTE en bref" title="Les informations essentielles." /></Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-3">
            {glance.map((g, i) => (
              <Reveal key={g.label} delay={i * 0.05}>
                <div className="border-t border-primary/60 pt-4">
                  <dt className="text-sm uppercase tracking-widest text-secondary-foreground/70">{g.label}</dt>
                  <dd className="mt-2 text-2xl font-semibold sm:text-3xl">{g.value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
          <p className="mt-10 text-xs text-secondary-foreground/60">
            Société enregistrée sous la dénomination ARCHICARTE – IMMO &amp; COLOSSALE FOOD’AF SARL.
          </p>
        </div>
      </section>

      {/* 9. APPEL À L'ACTION */}
      <section className="container mx-auto px-4 py-24 sm:px-6 lg:py-32">
        <Reveal>
          <div className="rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground sm:px-12 lg:py-24">
            <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Construisons ensemble des projets remarquables.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-primary-foreground/85">
              Que vous ayez un projet architectural, un chantier de construction,
              une opportunité immobilière ou une proposition de collaboration commerciale,
              ARCHICARTE est à votre écoute.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary"><Link href="/contact-us">Démarrer un projet</Link></Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link href="/contact-us">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

