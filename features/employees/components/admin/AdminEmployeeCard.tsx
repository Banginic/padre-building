import ActionsPopover from "@/components/share/ActionsPopover";
import { EmployeeType } from "../../types";
import { usePathname } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";

function AdminEmployeeCard({
  employee,
  index,
}: {
  employee: EmployeeType;
  index: number;
}) {
  const pathname = usePathname();

  return (
    <Card className="group flex items-center justify-between gap-4 p-3 transition-colors hover:bg-muted/50">
      <Link
        href={`${pathname}/${employee.id}`}
        className="flex min-w-0 flex-1 items-center gap-3"
      >
        <div className="relative size-11 shrink-0 overflow-hidden rounded-full ring-1 ring-border lg:size-14">
          <Image
            alt={employee.name}
            fill
            sizes="(min-width: 1024px) 56px, 44px"
            className="object-cover"
            src={employee.photo}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="truncate font-semibold leading-tight group-hover:underline">
            {employee.name}
          </h2>
          <p className="truncate text-xs text-muted-foreground">
            {employee.email}
          </p>
          <div className="flex items-center gap-1.5 lg:hidden">
            <Badge variant="secondary" className="px-1.5 py-0 text-[10px] font-normal">
              {employee.position}
            </Badge>
          </div>
        </div>
      </Link>

      <div className="hidden shrink-0 flex-col items-end gap-1 lg:flex">
        <Badge variant="secondary" className="font-normal">
          {employee.position}
        </Badge>
        <p className="text-xs text-muted-foreground">{employee.phone}</p>
      </div>

      <div className="hidden lg:block">
        <ActionsPopover
          view={`${pathname}/${employee.id}`}
          remove={{
            endpoint: `/employees/${employee.id}`,
            title: "Employee",
          }}
        />
      </div>
    </Card>
  );
}

export default AdminEmployeeCard;