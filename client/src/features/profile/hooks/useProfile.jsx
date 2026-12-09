import { useEffect, useState } from 'react';
import { getProfileAPI, updateProfileAPI, changePasswordAPI } from '../api/profile-api';
import { saveCurrentUser } from '../../../shared/utils/auth';
import { errorMessage } from '../../../shared/utils/format';
export default function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  useEffect(() => {
    let active = true;
    getProfileAPI()
      .then((result) => {
        if (active) setProfile(result.data);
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
  async function updateProfile(data) {
    try {
      setBusy(true);
      setError('');
      setMessage('');
      const result = await updateProfileAPI(data);
      setProfile(result.data);
      saveCurrentUser(result.data);
      setMessage(result.message);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }
  async function changePassword(data) {
    try {
      setBusy(true);
      setError('');
      setMessage('');
      const result = await changePasswordAPI(data);
      setMessage(result.message);
      return true;
    } catch (error) {
      setError(errorMessage(error));
      return false;
    } finally {
      setBusy(false);
    }
  }
  return { profile, loading, busy, error, message, updateProfile, changePassword };
}
