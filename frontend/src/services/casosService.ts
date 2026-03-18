import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const casosService = {
  obtenerCasos: async (): Promise<any[]> => {
    const response = await api.get('/casos');
    return response.data;
  },

  obtenerCaso: async (id: number): Promise<any> => {
    const response = await api.get(`/casos/${id}`);
    return response.data;
  },

  crearCaso: async (caso: any) => {
    const response = await api.post('/casos', caso);
    return response.data;
  },

  actualizarCompletado: async (id: number, completado: boolean) => {
    const response = await api.patch(`/casos/${id}/completar`, { completado });
    return response.data;
  },

  eliminarCaso: async (id: number) => {
    const response = await api.delete(`/casos/${id}`);
    return response.data;
  }
};