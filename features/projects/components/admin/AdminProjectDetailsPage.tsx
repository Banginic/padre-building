import { DataRenderer, Title } from '@/components/index';
import { useQuery } from '@tanstack/react-query';
import AdminProjectDetails from './AdminProjectDetails';
import { getProject } from '../../actions/getProject';
import { useTranslation } from 'react-i18next';

function AdminProjectDetailsPage({id}:{id: string}) {
  const {t} = useTranslation('projects')
  const { isError, isFetching, data } = useQuery({
    queryKey: [id],
    queryFn: () => getProject(id),
  });
  return (
    <div className="w-[98%] max-w-2xl mx-auto py-16">
      <Title message={t('projectDetails')} />
      <section className="mt-12">
        <DataRenderer
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          title={t('projectDetails')}
          renderBack
        >
          {(projects) => (
            <AdminProjectDetails projects={projects} />
          )}
        </DataRenderer>
      </section>
    </div>
  )
}

export default AdminProjectDetailsPage