import {
  Hero,
  WhatsAppButton,
  ProductSection,
  ServicesSection,
  FAQSection,
  GallerySection,
  AboutSection,
  ProjectSection,
  TestimonialSection,
  PartnerSection,
} from "@/components/index";
import WhyChooseUs from "@/features/about/components/WhyChooseUs";
import Trust from "@/features/about/components/Trust";
import Process from "@/features/about/components/Process";
import { HomeMetadata } from "@/features/home/metadata/homeMetadata";

export const metadata = HomeMetadata

function MainPage() {
  return (
    <div className="  mt-24 2xl:mt-32 relative  ">
      <div className=" -translate-y-10">
        <Hero />
      </div>
      <div className="">
        {/* <ServicesSection />
        <ProductSection />
        <ProjectSection />
        <AboutSection />
        <WhyChooseUs />
        <PartnerSection /> */}
        {/* <Trust /> */}
        {/* <Process /> */}
        <TestimonialSection />
        <GallerySection />
        <FAQSection />
      </div>
      <WhatsAppButton />
    </div>
  );
}

export default MainPage;
