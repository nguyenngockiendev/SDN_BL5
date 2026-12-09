import BorrowHistoryContent from '../components/BorrowHistoryContent';
import useBorrowHistory from '../hooks/useBorrowHistory';
import useAuth from '../../../shared/hooks/useAuth';
export default function BorrowHistoryPage() {
  const data = useBorrowHistory();
  const { user } = useAuth();
  return <BorrowHistoryContent {...data} user={user} title="Lịch sử mượn và cho mượn" />;
}
