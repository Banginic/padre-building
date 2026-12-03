import ProductSkeleton from "@/components/share/ProductSkeleton";
import SectionHeading from "@/components/share/SectionHeading";

function EmployeeSectionSkeleton() {
  return (
    <div className="py-24 md:py-32 mx-auto max-w-7xl lg:px-4 px-6">
      <SectionHeading
        title="Servants of God, shepherds of the flock."
        subtitle="A dedicated team called to teach, guide, and love the family of Throne Of Fire Ministry."
      />
      <ProductSkeleton />
    </div>
  );
}

export default EmployeeSectionSkeleton;
