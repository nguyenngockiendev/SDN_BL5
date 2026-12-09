import MyLendsContent from '../components/MyLendsContent';
import useMyLends from '../hooks/useMyLends';
import useAuth from '../../../shared/hooks/useAuth';
export default function MyLendsPage() {
  const data = useMyLends();
  const { user } = useAuth();
  return <MyLendsContent {...data} user={user} title="Tôi cho mượn" />;
}
