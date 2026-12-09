import { useNavigate, useParams } from 'react-router-dom';
import CreateToyContent from '../components/CreateToyContent';
import useCreateToy from '../hooks/useCreateToy';
export default function CreateToyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = useCreateToy(id);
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
  return <CreateToyContent {...data} onSubmit={onSubmit} editing={Boolean(id)} />;
}
