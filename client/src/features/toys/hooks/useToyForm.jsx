import { useEffect, useState } from 'react';
import { getToyAPI, getCategoriesAPI, saveToyAPI } from '../api/toys-api';
import { errorMessage } from '../../../shared/utils/format';
export default function useToyForm(id) {
  const [toy, setToy] = useState(null);
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [readingImages, setReadingImages] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    async function loadForm() {
      try {
        setLoading(true);
        setError('');
        const [list, detail] = await Promise.all([
          getCategoriesAPI(),
          id ? getToyAPI(id) : Promise.resolve(null),
        ]);
        if (active) {
          setCategories(list.data);
          setToy(detail?.data || null);
          setImages(detail?.data.images || []);
        }
      } catch (error) {
        if (active) setError(errorMessage(error));
      } finally {
        if (active) setLoading(false);
      }
    }
    loadForm();
    return () => {
      active = false;
    };
  }, [id]);
  async function selectImages(event) {
    const files = Array.from(event.target.files || []);
    try {
      setError('');
      if (
        files.length + images.length > 4 ||
        files.some(
          (file) =>
            file.size > 3 * 1024 * 1024 ||
            !['image/jpeg', 'image/png', 'image/webp'].includes(file.type),
        )
      )
        throw new Error('Chọn tối đa 4 ảnh JPG, PNG hoặc WEBP, mỗi ảnh tối đa 3 MB.');
      setReadingImages(true);
      const selected = await Promise.all(
        files.map(
          (file) =>
            new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result);
              reader.onerror = () => reject(new Error('Không đọc được ảnh.'));
              reader.readAsDataURL(file);
            }),
        ),
      );
      setImages((previous) => [...previous, ...selected]);
    } catch (error) {
      setError(error.message);
    } finally {
      setReadingImages(false);
      event.target.value = '';
    }
  }
  async function saveToy(data) {
    const name = typeof data.name === 'string' ? data.name.trim() : '';
    const description = typeof data.description === 'string' ? data.description.trim() : '';
    if (!name) {
      setError('Vui lòng nhập tên đồ chơi!');
      return null;
    }
    if (!description) {
      setError('Vui lòng nhập mô tả (không chỉ chứa khoảng trắng)!');
      return null;
    }
    if (!images.length) {
      setError('Vui lòng tải lên ít nhất 1 ảnh đồ chơi!');
      return null;
    }
    try {
      setBusy(true);
      setError('');
      return await saveToyAPI(id, { ...data, name, description, images });
    } catch (error) {
      setError(errorMessage(error));
      return null;
    } finally {
      setBusy(false);
    }
  }
  return {
    toy,
    categories,
    images,
    setImages,
    selectImages,
    loading,
    busy: busy || readingImages,
    error,
    saveToy,
  };
}
