import { useEffect, useState } from 'react';
import { getToyAPI } from '../api/toys-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useToyDetail(id) {
  const [toy, setToy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    getToyAPI(id)
      .then((result) => {
        if (active) setToy(result.data);
      })
      .catch((error) => {
        if (active) setError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);
  return { toy, loading, error };
}
