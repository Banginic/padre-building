import { Card } from "@/components/ui/card";
import { EmployeeType } from "../../types";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { useTranslation } from "react-i18next";

function AdminEmployeeDetails({ employees }: { employees: EmployeeType[] }) {
  const { t } = useTranslation("employees");
  const employee = employees[0];
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);
  return (
    <Card className="p-2 w-[98%] mx-auto max-w-3xl flex flex-col gap-4 lg:flex-row rounded-xl">
      <div className="relative h-82 lg:h-92 w-full lg:w-1/2 rounded-lg overflow-hidden">
        <Image
          src={employee.photo}
          fill
          alt={employee.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 flex flex-col justify-between p-2 ">
        <div>
          <div className="flex justify-between items-start gap-2">
            <h2 className="font-semibold text-lg">{employee.name}</h2>
            <span className=" text-[11px] px-2 bg-muted rounded-full grid place-items-center">
              {new Date(employee.createdAt).toLocaleDateString("en-GB")}
            </span>
          </div>
          <p className="text-muted-foreground">{employee.position}</p>
          <p className="text-primary">{employee.qualification}</p>
          <div className="flex justify-between gap-2 mt-2 text-muted-foreground">
            <p className="text-[11px]  rounded-full">
              {employee.email}
            </p>
            <p className="text-[11px]  rounded-full">
              {employee.phone}
            </p>
          </div>

          <p className="mt-4 text-muted-foreground">{employee.bio}</p>
        </div>

        <div className="mt-8 flex justify-end gap-4">
          <Button size={"sm"} variant={"outline"}>
            <Edit />
            {t("edit")}
          </Button>
          <Button
            onClick={() =>
              openDeleteDialogue({
                endpoint: `/employees/${employee.id}`,
                method: "DELETE",
                title: "Employee",
              })
            }
            size={"sm"}
            variant={"secondary"}
          >
            <Trash />
            {t("delete")}
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default AdminEmployeeDetails;
