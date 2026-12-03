import { projectDetails } from "@/constants/project-details";
import ServicesDetailsPage from "@/features/services/components/ServicesDetailsPage";
import { SERVICES } from "@/features/services/constants";
import { generateServiceMetadata } from "@/features/services/metadata/serviceGeneratedMetdata";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const paramsId = await params;
  const selectedService = SERVICES.find(
    (service) => service.slug === paramsId.slug,
  );

  if (!selectedService) {
    return {
      title: `Service Not Found - ${projectDetails.projectName}`,
      description: "This service data could not be found.",
    };
  }

  return generateServiceMetadata(selectedService);
}

async function page({ params }: { params: Promise<{ slug: string }> }) {
  const paramsId = await params;

  const selectedService = SERVICES.find(
    (service) => service.slug === paramsId.slug,
  );

  if (!selectedService) {
    notFound();
  }
  return <ServicesDetailsPage service={selectedService} />;
}

export default page;
