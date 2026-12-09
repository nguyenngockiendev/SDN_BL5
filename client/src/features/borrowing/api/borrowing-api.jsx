import api from '../../../shared/api/axiosClient';
export const getLoansAPI = async (view) => (await api.get('/loans/list/' + view)).data;
export const getLoanAPI = async (id) => (await api.get('/loans/' + id)).data;
export const createBorrowRequestAPI = async (data) => (await api.post('/loans', data)).data;
export const changeLoanAPI = async (id, action, data = {}) =>
  (await api.post('/loans/' + id + '/' + action, data)).data;
