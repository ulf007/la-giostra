import { useQuery } from '@tanstack/react-query';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { ManagerCards } from '../components/ManagerCards';
import { ManagerGrid } from '../components/ManagerGrid';
import { RumorsPanel } from '../components/RumorsPanel';
import { getAppData } from '../data/selectors';

export function HomePage() {
  const { data } = useQuery({
    queryKey: ['app-data'],
    queryFn: async () => getAppData(),
    initialData: getAppData,
  });

  return (
    <main className="page">
      <Header lastUpdatedAt={data.meta.lastUpdatedAt} />
      <ManagerGrid managers={data.managers} clubs={data.clubs} stints={data.stints} rumors={data.rumors} />
      <ManagerCards managers={data.managers} clubs={data.clubs} stints={data.stints} />
      <RumorsPanel rumors={data.rumors} managers={data.managers} clubs={data.clubs} />
      <Footer />
    </main>
  );
}
