import { useParams } from 'react-router-dom';
import ReviewRequestContent from '../components/ReviewRequestContent';
import useReviewRequest from '../hooks/useReviewRequest';
import useAuth from '../../../shared/hooks/useAuth';
export default function ReviewRequestPage() {
  const { id } = useParams();
  const data = useReviewRequest(id);
  const { user } = useAuth();
  return <ReviewRequestContent {...data} user={user} />;
}
