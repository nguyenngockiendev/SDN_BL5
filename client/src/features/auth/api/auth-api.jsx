import api from '../../../shared/api/axiosClient';

export const loginUserAPI = async (data) => {
  const response = await api.post('/auth/login', data);
  return response.data;
};

export const registerUserAPI = async (data) => {
  const response = await api.post('/auth/register', data);
  return response.data;
};
