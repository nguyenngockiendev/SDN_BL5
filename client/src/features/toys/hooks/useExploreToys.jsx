import { useEffect, useState } from 'react';
import { getToysAPI, getCategoriesAPI } from '../api/toys-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useExploreToys() {
  const [toys, setToys] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ search: '', category: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    async function loadToys() {
      setLoading(true);
      setError('');
      try {
        const [toysResult, categoriesResult] = await Promise.all([
          getToysAPI(filters),
          getCategoriesAPI(),
        ]);
        if (active) {
          setToys(toysResult.data);
          setCategories(categoriesResult.data);
        }
      } catch (error) {
        if (active) setError(errorMessage(error));
      } finally {
        if (active) setLoading(false);
      }
    }
    loadToys();
    return () => {
      active = false;
    };
  }, [filters.search, filters.category]);
  return { toys, categories, filters, setFilters, loading, error };
}
