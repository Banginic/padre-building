export const revalidate = 86400;
import PageHeading from "@/components/share/PageHeading";
import ContactPage from "@/features/contact/components/ContactPage";
import { ContactMetadata } from "@/features/contact/metadata/contactMetadata";

export const metadata = ContactMetadata;

function page() {
  return (
    <div className="py-16 2xl:py-32 p-1">
      <PageHeading
        title="Parlons de votre prochain projet"
        subtitle="Vous avez un projet de construction, de génie civil ou de rénovation ? Contactez PADRE BUILDING. Notre équipe est à votre écoute pour vous accompagner dans sa réalisation."
      />
      <ContactPage />
    </div>
  );
}

export default page;
