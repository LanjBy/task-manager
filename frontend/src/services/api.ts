import { Task } from '../types/task';
import { mockApiService } from './mockApi';

const API_BASE_URL = 'http://localhost:8081/api/tasks';

export const taskService = {
  getAllTasks: async (): Promise<Task[]> => {
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    } catch (error) {
      console.warn('Backend not available, using mock data');
      return mockApiService.getAllTasks();
    }
  },

  getTaskById: async (id: number): Promise<Task> => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    } catch (error) {
      console.warn('Backend not available, using mock data');
      const task = await mockApiService.getTaskById(id);
      if (!task) throw new Error('Task not found');
      return task;
    }
  },

  createTask: async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(task),
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    } catch (error) {
      console.warn('Backend not available, using mock data');
      return mockApiService.createTask(task);
    }
  },

  updateTask: async (id: number, task: Partial<Task>): Promise<Task> => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(task),
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    } catch (error) {
      console.warn('Backend not available, using mock data');
      const updatedTask = await mockApiService.updateTask(id, task);
      if (!updatedTask) throw new Error('Task not found');
      return updatedTask;
    }
  },

  deleteTask: async (id: number): Promise<void> => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
    } catch (error) {
      console.warn('Backend not available, using mock data');
      const deleted = await mockApiService.deleteTask(id);
      if (!deleted) throw new Error('Task not found');
    }
  },

  getTasksByStatus: async (status: string): Promise<Task[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/status/${status}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    } catch (error) {
      console.warn('Backend not available, using mock data');
      return mockApiService.getTasksByStatus(status);
    }
  },

  searchTasks: async (title: string): Promise<Task[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/search?title=${title}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    } catch (error) {
      console.warn('Backend not available, using mock data');
      return mockApiService.searchTasks(title);
    }
  }
};
