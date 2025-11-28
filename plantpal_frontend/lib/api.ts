import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const plantAPI = {

  health: () => api.get('/plants/health'),
  
  getAllPlants: (userId?: string) => 
    api.get('/plants', { params: userId ? { userId } : {} }),
  
  createPlant: (data: any) => api.post('/plants/create', data),
  
  getPlant: (id: number) => api.get(`/plants/${id}`),

  deletePlant: (plantId: number) => api.delete(`/plants/${plantId}`),
  
  chat: (plantId: number, message: string, history: string[]) =>
    api.post(`/plants/${plantId}/chat`, { message, history }),
  
  getSchedule: (plantId: number, plantType: string, potSize: string, light: string) =>
    api.post(`/plants/${plantId}/schedule`, { 
      commonName: plantType, 
      potSize, 
      lightCondition: light 
    }),

    identifyPlant: (imageFile: File) => {
      const formData = new FormData();
      formData.append('image', imageFile);
      return api.post('/plants/identify', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    },
};

export default api;