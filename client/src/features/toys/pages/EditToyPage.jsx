import { useNavigate, useParams } from 'react-router-dom';
import EditToyContent from '../components/EditToyContent';
import useEditToy from '../hooks/useEditToy';
export default function EditToyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = useEditToy(id);
  async function onSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = await data.saveToy({
      name: form.get('name'),
      category: form.get('category'),
      description: form.get('description'),
      condition: form.get('condition'),
    });
    if (result?.success) navigate('/my-toys');
  }
  return <EditToyContent {...data} onSubmit={onSubmit} editing={Boolean(id)} />;
}
