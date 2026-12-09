import MyBorrowsContent from '../components/MyBorrowsContent';
import useMyBorrows from '../hooks/useMyBorrows';
import useAuth from '../../../shared/hooks/useAuth';
export default function MyBorrowsPage() {
  const data = useMyBorrows();
  const { user } = useAuth();
  return <MyBorrowsContent {...data} user={user} title="Tôi đi mượn" />;
}
