import { useParams } from 'react-router-dom';
import ToyDetailContent from '../components/ToyDetailContent';
import useToyDetail from '../hooks/useToyDetail';
import useAuth from '../../../shared/hooks/useAuth';
export default function ToyDetailPage() {
  const { id } = useParams();
  const data = useToyDetail(id);
  const { user } = useAuth();
  return <ToyDetailContent {...data} user={user} />;
}
