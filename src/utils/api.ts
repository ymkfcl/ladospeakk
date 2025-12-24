import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const gameAPI = {
  createGame: (data: any) => axios.post(`${API_URL}/games`, data),
  getGames: (userId: string) => axios.get(`${API_URL}/games?userId=${userId}`),
  getGameById: (id: string) => axios.get(`${API_URL}/games/${id}`),
  updateGame: (id: string, data: any) => axios.put(`${API_URL}/games/${id}`, data),
  deleteGame: (id: string) => axios.delete(`${API_URL}/games/${id}`),
  publishGame: (id: string) => axios.post(`${API_URL}/games/${id}/publish`),
};

export const sceneAPI = {
  createScene: (data: any) => axios.post(`${API_URL}/scenes`, data),
  getScene: (id: string) => axios.get(`${API_URL}/scenes/${id}`),
  updateScene: (id: string, data: any) => axios.put(`${API_URL}/scenes/${id}`, data),
  addElement: (sceneId: string, data: any) =>
    axios.post(`${API_URL}/scenes/${sceneId}/elements`, data),
  addTransition: (sceneId: string, data: any) =>
    axios.post(`${API_URL}/scenes/${sceneId}/transitions`, data),
};

export const aiAPI = {
  generateScene: (data: any) => axios.post(`${API_URL}/ai/generate-scene`, data),
  generateDialogue: (data: any) => axios.post(`${API_URL}/ai/generate-dialogue`, data),
  suggestGameLogic: (data: any) => axios.post(`${API_URL}/ai/suggest-logic`, data),
  analyzeMusicMood: (data: any) => axios.post(`${API_URL}/ai/analyze-music`, data),
};
