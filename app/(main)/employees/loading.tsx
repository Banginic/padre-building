import PageHeading from '@/components/share/PageHeading';
import ProductSkeleton from '@/components/share/ProductSkeleton';


function page() {
  return (
     <div className="p-1 py-16 2xl:py-32 max-w-7xl mx-auto lg:px-6">
      <PageHeading
        title="Meet Our Pharmacy Team"
        subtitle="Dedicated professionals committed to providing trusted pharmaceutical care and helping you make informed decisions about your health."
      />
     <ProductSkeleton />
     <div className="inset-0 fixed bg-linear-to-b from-transparent to-background"></div>

    </div>
  )
}

export default page