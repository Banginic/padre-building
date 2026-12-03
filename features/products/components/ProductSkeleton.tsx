import { Card } from "@/components/ui/card";

function ProductSkeleton() {
  const myArray = [1, 2, 3, 4, 5];
  return (
    <section className="max-w-7xl mx-auto py-12 relative">
      <ul className=" grid grid-cols-2 gap-1.5 lg:gap-4 md:grid-cols-3 lg:grid-cols-5 ">
        {myArray.map((index) => (
          <Card
            key={index}
            className="overflow-hidden w-[98%] mx-auto animate-pulse hover:shadow-lg transition-shadow duration-300  "
          >
            <div className="relative h-42 lg:h-52 w-full bg-foreground/30 rounded-lg overflow-hidden"></div>
            <div className="p-6 bg-foreground/10">
              <p className="h-4 w-22 bg-foreground/10"></p>
              <p className="h-14 mt-2 w-full bg-foreground/10"></p>
              <p className="h-5 mt-3 w-16 rounded bg-foreground/10 animate-pulse"></p>
            </div>
          </Card>
        ))}
      </ul>
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-background/70 to-background"></div>
    </section>
  );
}

export default ProductSkeleton;
