import ExploreToysContent from '../components/ExploreToysContent';
import useExploreToys from '../hooks/useExploreToys';
export default function ExploreToysPage() {
  const data = useExploreToys();
  return <ExploreToysContent {...data} />;
}
