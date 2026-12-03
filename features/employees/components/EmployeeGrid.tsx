import { EmployeeType, } from "../types";
import EmployeeCard from "./EmployeeCard";


function EmployeeGrid({ employees }: { employees: EmployeeType[] }) {
  return (
    <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {employees.map((employee) => (
        <li key={employee.id}>
          <EmployeeCard employee={employee} />
        </li>
      ))}
    </ul>
  );
}

export default EmployeeGrid;
