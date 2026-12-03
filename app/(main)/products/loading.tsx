import PageHeading from "@/components/share/PageHeading";
import ProductSkeleton from "@/features/products/components/ProductSkeleton";


function loading() {
  return (
    <div className="py-16 2xl:py-24 mx-auto max-w-7xl px-2 lg:px-6">
      <PageHeading
        title="Nos Équipements"
        subtitle="Explorez notre catalogue d’équipements et de matériels professionnels pour la topographie, l’ingénierie et la construction. Trouvez les solutions adaptées à vos besoins."
      />
      <div className="mt-12">
        <ProductSkeleton />
      </div>
    </div>
  )
}

export default loading