import { PartnerType,  } from "../../types";
import AdminPartnerCard from "./AdminPartnerCard";


function AdminPartnerGrid({ partners }: { partners: PartnerType[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
      {partners.map((item) => (
        <AdminPartnerCard key={item.id} partner={item} />
      ))}
    </div>
  );
}

export default AdminPartnerGrid;
