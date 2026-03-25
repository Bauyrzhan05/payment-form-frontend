import api from './axios';
 
// Backend PaymentDto өрістерімен толық сәйкес
export interface PaymentPayload {
  walletNumber: string;
  accountId: number;
  email: string;
  phoneNumber: string;
  amount: number;
  currencyDto: { id: number; name: string }; // name! (code емес)
  comment: string;
}
 
export const getAll = () => api.get('/api/payments');
export const create = (data: PaymentPayload) => api.post('/api/payments', data);
export const getStats = () => api.get('/api/payments/stats');