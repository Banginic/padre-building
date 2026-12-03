export const revalidate = 86400;
import ServicesPage from '@/features/services/components/ServicesPage';
import { ServicesMetadata } from '@/features/services/metadata/servicesPageMetadata';

export const metadata = ServicesMetadata;

function page() {
  return (
    <div><ServicesPage /></div>
   
  )
}

export default page