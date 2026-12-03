import PageHeading from "@/components/share/PageHeading";
import Services from "./Services";

export default function ServicesPage() {
  return (
    <div className="py-16 2xl:py-24 mx-auto max-w-7xl ">
      <PageHeading
        title="Nos Services"
        subtitle="Découvrez nos solutions en topographie, topographie foncière, architecture & VRD, géotechnique, expertise immobilière et imagerie drone, conçues pour accompagner vos projets avec précision et expertise."
      />

      <Services />
    </div>
  );
}
