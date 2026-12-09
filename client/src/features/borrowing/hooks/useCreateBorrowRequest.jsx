import { useState } from 'react';
import useToyDetail from '../../toys/hooks/useToyDetail';
import { createBorrowRequestAPI } from '../api/borrowing-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useCreateBorrowRequest(id) {
  const detail = useToyDetail(id);
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState('');
  async function sendRequest(data) {
    try {
      setBusy(true);
      setSubmitError('');
      return await createBorrowRequestAPI(data);
    } catch (error) {
      setSubmitError(errorMessage(error));
      return null;
    } finally {
      setBusy(false);
    }
  }
  return { ...detail, error: submitError || detail.error, busy, sendRequest };
}
