import { useEffect, useState } from 'react';
import { getUsersAPI, setUserStatusAPI } from '../api/admin-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useManageUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function loadUsers() {
    try {
      setLoading(true);
      setError('');
      const result = await getUsersAPI(search);
      setUsers(result.data);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadUsers();
  }, [search]);
  async function changeStatus(user) {
    try {
      setBusy(true);
      setError('');
      await setUserStatusAPI(user._id, user.status === 'active' ? 'inactive' : 'active');
      await loadUsers();
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }
  return { users, loading, busy, error, setSearch, changeStatus };
}
