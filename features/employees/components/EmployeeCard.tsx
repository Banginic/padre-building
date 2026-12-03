import Image from "next/image";
import { EmployeeType } from "../types";
import { Card } from "@/components/ui/card";

function EmployeeCard({ employee }: { employee: EmployeeType }) {
  return (
    <article key={employee.name}>
      <Card className="hover-lift group rounded-2xl bg-card p-1 text-center shadow-[0_4px_24px_-16px_rgba(17,24,39,0.15)]">
        <div className="relative mx-auto rounded-xl overflow-hidden h-78 lg:h-82 w-full">
          <div className="absolute  inset-0 rounded-full gold-gradient opacity-70 blur-xl transition-opacity group-hover:opacity-100" />
          <Image
            src={employee.photo}
            alt={employee.name}
            fill
            className="relative h-full w-full  object-cover "
          />
        </div>
        <div className="p-2 pb-4">
          <h3 className="mt-6 card-title ">{employee.name}</h3>
          <p className="mt-1 text-primary  ">{employee.position}</p>
          
          <p className="mt-2  text-muted-foreground">{employee.bio}</p>
        </div>
      </Card>
    </article>
  );
}

export default EmployeeCard;
