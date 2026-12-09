import axios from 'axios';
import { getCurrentUser } from '../utils/auth';
const api = axios.create({ baseURL: '/api', timeout: 20000 });
api.interceptors.request.use((config) => {
  const user = getCurrentUser();
  if (user) config.headers['x-user-id'] = user._id;
  return config;
});
export default api;
