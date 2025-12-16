import axios from 'axios';
import { ChatRoom } from '../types';

const API_BASE_URL = 'http://localhost:8080';

export const chatAPI = {
  sendMessage: async (roomId: number, userPrompt: string): Promise<string> => {
    const response = await axios.post(
      `${API_BASE_URL}/${roomId}/chat`,
      null,
      {
        params: { userPrompt }
      }
    );
    return response.data;
  },

  getRoomList: async (): Promise<ChatRoom[]> => {
    const response = await axios.get(`${API_BASE_URL}/rooms`);
    return response.data;
  },

  createRoom: async (): Promise<ChatRoom> => {
    const response = await axios.post(`${API_BASE_URL}/rooms`);
    return response.data;
  },

  deleteRoom: async (roomId: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/rooms/${roomId}`);
  }
};
