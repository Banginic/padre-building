export const revalidate = 86400;
import AboutPage from "@/features/about/components/AboutPage";
import { AboutMetadata } from "@/features/about/metadata/aboutMetadata";

export const meatadata = AboutMetadata;

function page() {
  return (
    <div className="px-2 lg:px-6 max-w-4xl mx-auto py-16 2xl:py-32 min-h-screen">
      {/* <AboutPage /> */}
    </div>
  );
}

export default page;
