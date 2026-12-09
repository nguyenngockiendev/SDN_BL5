import { useParams } from 'react-router-dom';
import BorrowDetailContent from '../components/BorrowDetailContent';
import useBorrowDetail from '../hooks/useBorrowDetail';
import useAuth from '../../../shared/hooks/useAuth';
export default function BorrowDetailPage() {
  const { id } = useParams();
  const data = useBorrowDetail(id);
  const { user } = useAuth();
  return <BorrowDetailContent {...data} user={user} />;
}
