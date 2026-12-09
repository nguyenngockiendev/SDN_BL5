import { useEffect, useState } from 'react';
import { getCategoriesAPI } from '../../toys/api/toys-api';
import { saveCategoryAPI, deleteCategoryAPI } from '../api/admin-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useManageCategories() {
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  async function loadCategories() {
    try {
      setLoading(true);
      const result = await getCategoriesAPI(true);
      setCategories(result.data);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadCategories();
  }, []);
  async function saveCategory(data) {
    try {
      setBusy(true);
      setError('');
      const result = await saveCategoryAPI(editing?._id, data);
      setEditing(null);
      setMessage(result.message);
      await loadCategories();
      return true;
    } catch (error) {
      setError(errorMessage(error));
      return false;
    } finally {
      setBusy(false);
    }
  }
  async function deleteCategory(id) {
    if (!window.confirm('Xóa danh mục này?')) return;
    try {
      setBusy(true);
      setError('');
      await deleteCategoryAPI(id);
      await loadCategories();
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }
  return {
    categories,
    editing,
    setEditing,
    loading,
    busy,
    error,
    message,
    saveCategory,
    deleteCategory,
  };
}
