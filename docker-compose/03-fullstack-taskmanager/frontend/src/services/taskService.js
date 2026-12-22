import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const taskService = {
  async getAllTasks() {
    const response = await axios.get(`${API_URL}/tasks`);
    return response.data;
  },

  async getTaskById(id) {
    const response = await axios.get(`${API_URL}/tasks/${id}`);
    return response.data;
  },

  async createTask(task) {
    const response = await axios.post(`${API_URL}/tasks`, task);
    return response.data;
  },

  async updateTask(id, task) {
    const response = await axios.put(`${API_URL}/tasks/${id}`, task);
    return response.data;
  },

  async deleteTask(id) {
    await axios.delete(`${API_URL}/tasks/${id}`);
  }
};
