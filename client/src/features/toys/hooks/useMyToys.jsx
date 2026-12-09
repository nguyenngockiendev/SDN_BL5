import { useEffect, useState } from 'react';
import { getMyToysAPI, setToyVisibilityAPI, deleteToyAPI } from '../api/toys-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useMyToys() {
  const [toys, setToys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  async function loadToys() {
    try {
      setLoading(true);
      const result = await getMyToysAPI();
      setToys(result.data);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadToys();
  }, []);
  async function changeVisibility(toy) {
    try {
      setBusy(true);
      setError('');
      const result = await setToyVisibilityAPI(toy._id, toy.status !== 'hidden');
      setMessage(result.message);
      await loadToys();
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }
  async function deleteToy(id) {
    if (!window.confirm('Xóa món đồ chơi này?')) return;
    try {
      setBusy(true);
      setError('');
      const result = await deleteToyAPI(id);
      setMessage(result.message);
      await loadToys();
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }
  return { toys, loading, busy, error, message, changeVisibility, deleteToy };
}
