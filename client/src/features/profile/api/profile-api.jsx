import api from '../../../shared/api/axiosClient';
export const getProfileAPI = async () => (await api.get('/profile')).data;
export const updateProfileAPI = async (data) => (await api.patch('/profile', data)).data;
export const changePasswordAPI = async (data) => (await api.post('/profile/password', data)).data;
