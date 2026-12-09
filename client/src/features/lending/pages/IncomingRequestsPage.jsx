import IncomingRequestsContent from '../components/IncomingRequestsContent';
import useIncomingRequests from '../hooks/useIncomingRequests';
import useAuth from '../../../shared/hooks/useAuth';
export default function IncomingRequestsPage() {
  const data = useIncomingRequests();
  const { user } = useAuth();
  return <IncomingRequestsContent {...data} user={user} title="Yêu cầu gửi đến tôi" />;
}
