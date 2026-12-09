import { useEffect, useState } from 'react';
import { getLoansAPI } from '../api/borrowing-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useMyBorrows() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  useEffect(() => {
    let active = true;
    getLoansAPI('borrowing')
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
