import api from '../../../shared/api/axiosClient';
export const getToysAPI = async (params) => (await api.get('/toys', { params })).data;
export const getMyToysAPI = async () => (await api.get('/toys/my')).data;
export const getToyAPI = async (id) => (await api.get('/toys/' + id)).data;
export const getCategoriesAPI = async (all) =>
  (await api.get('/categories', { params: { all } })).data;
export const saveToyAPI = async (id, data) =>
  (id ? await api.patch('/toys/' + id, data) : await api.post('/toys', data)).data;
export const setToyVisibilityAPI = async (id, hidden) =>
  (await api.patch('/toys/' + id + '/visibility', { hidden })).data;
export const deleteToyAPI = async (id) => (await api.delete('/toys/' + id)).data;
