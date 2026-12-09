import api from '../../../shared/api/axiosClient';
export const getUsersAPI = async (search) =>
  (await api.get('/admin/users', { params: { search } })).data;
export const setUserStatusAPI = async (id, status) =>
  (await api.patch('/admin/users/' + id + '/status', { status })).data;
export const saveCategoryAPI = async (id, data) =>
  (id ? await api.patch('/categories/' + id, data) : await api.post('/categories', data)).data;
export const deleteCategoryAPI = async (id) => (await api.delete('/categories/' + id)).data;
export const getModerationToysAPI = async (status) =>
  (await api.get('/admin/toys', { params: { status } })).data;
export const reviewToyAPI = async (id, status, reason) =>
  (await api.post('/admin/toys/' + id + '/review', { status, reason })).data;
