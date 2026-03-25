import api from './axios';

// Backend CurrencyDto: { id, name } — code емес, name!
export interface Currency {
  id: number;
  name: string;
}

export const getAll = () => api.get<Currency[]>('/api/currencies');