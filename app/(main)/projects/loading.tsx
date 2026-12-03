import { Card } from "@/components/ui/card";
import { Title } from "@/components/index";

function ProjectSkeleton() {
  const myArray = [1, 2, 3];
  return (
    <section className="min-h-screen py-16 2xl:py-24 max-w-7xl mx-auto px-2 ">
      <div>
        <Title message="Nos Projets & Réalisations" />
        <p className="subtitle text-muted-foreground max-w-3xl text-center mx-auto my-4">
          Découvrez les projets réalisés par Archicarte SARL, illustrant notre
          expertise, notre savoir-faire technique et notre engagement envers la
          qualité et l’excellence.
        </p>
      </div>
      <div className=" grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-12">
        {myArray.map((index) => (
          <Card
            key={index}
            className="overflow-hidden w-[98%] mx-auto animate-pulse hover:shadow-lg transition-shadow duration-300  border-pink-400/10"
          >
            <div className="relative h-52 w-full bg-foreground/20 animate-pulse"></div>
            <div className="p-6 bg-muted">
              <p className="h-4 w-22 bg-foreground/20"></p>
              <p className="h-14 mt-2 w-full bg-foreground/20"></p>
              <p className="h-5 mt-3 w-16 rounded bg-foreground/20 animate-pulse"></p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default ProjectSkeleton;
