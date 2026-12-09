import { useNavigate, useParams } from 'react-router-dom';
import CreateBorrowRequestContent from '../components/CreateBorrowRequestContent';
import useCreateBorrowRequest from '../hooks/useCreateBorrowRequest';
export default function CreateBorrowRequestPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = useCreateBorrowRequest(id);
  async function onSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = await data.sendRequest({
      toyId: id,
      dueDate: form.get('dueDate'),
      note: form.get('note'),
    });
    if (result?.success) navigate('/my-borrows/' + result.data._id);
  }
  return <CreateBorrowRequestContent {...data} onSubmit={onSubmit} />;
}
