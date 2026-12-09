import { useEffect, useState } from 'react';
import { getLoansAPI } from '../../borrowing/api/borrowing-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useIncomingRequests() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  useEffect(() => {
    let active = true;
    getLoansAPI('requests')
      .then((result) => {
        if (active) setLoans(result.data);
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
  }, []);
  return { loans, loading, error, filter, setFilter };
}
