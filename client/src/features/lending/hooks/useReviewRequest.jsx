import { useEffect, useState } from 'react';
import { getLoanAPI, changeLoanAPI } from '../../borrowing/api/borrowing-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useReviewRequest(id) {
  const [loan, setLoan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    getLoanAPI(id)
      .then((result) => {
        if (active) setLoan(result.data);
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
  async function changeLoan(action, data = {}) {
    try {
      setBusy(true);
      setError('');
      setMessage('');
      const result = await changeLoanAPI(id, action, data);
      setLoan(result.data);
      setMessage(result.message);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }
  return { loan, loading, busy, error, message, changeLoan };
}
