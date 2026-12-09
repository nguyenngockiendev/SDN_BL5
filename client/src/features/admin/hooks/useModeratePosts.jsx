import { useEffect, useState } from 'react';
import { getModerationToysAPI, reviewToyAPI } from '../api/admin-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useModeratePosts() {
  const [toys, setToys] = useState([]);
  const [status, setStatus] = useState('pending');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  async function loadToys() {
    try {
      setLoading(true);
      const result = await getModerationToysAPI(status);
      setToys(result.data);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    setError('');
    loadToys();
  }, [status]);
  async function reviewToy(id, decision, reason) {
    try {
      setBusy(true);
      setError('');
      const result = await reviewToyAPI(id, decision, reason);
      setMessage(result.message);
      await loadToys();
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }
  return { toys, status, setStatus, loading, busy, error, message, reviewToy };
}
