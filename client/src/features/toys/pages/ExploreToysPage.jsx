import ExploreToysContent from '../components/ExploreToysContent';
import useExploreToys from '../hooks/useExploreToys';
import useAuth from '../../../shared/hooks/useAuth';
export default function ExploreToysPage() {
  const data = useExploreToys();
  const { user } = useAuth();
  return <ExploreToysContent {...data} user={user} />;
}
