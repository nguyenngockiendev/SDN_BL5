import { useParams } from 'react-router-dom';
import LendDetailContent from '../components/LendDetailContent';
import useLendDetail from '../hooks/useLendDetail';
import useAuth from '../../../shared/hooks/useAuth';
export default function LendDetailPage() {
  const { id } = useParams();
  const data = useLendDetail(id);
  const { user } = useAuth();
  return <LendDetailContent {...data} user={user} />;
}
