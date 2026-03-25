import { Task } from '../types/task';

let tasks: Task[] = [
  {
    id: 1,
    title: "Complete project setup",
    description: "Set up the React frontend and Spring Boot backend",
    status: "COMPLETED",
    priority: "HIGH",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Implement CRUD operations",
    description: "Create, Read, Update, Delete functionality for tasks",
    status: "IN_PROGRESS",
    priority: "HIGH",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 3,
    title: "Add styling with TailwindCSS",
    description: "Style the components using TailwindCSS",
    status: "TODO",
    priority: "MEDIUM",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let nextId = 4;

export const mockApiService = {
  getAllTasks: async (): Promise<Task[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...tasks];
  },

  getTaskById: async (id: number): Promise<Task | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return tasks.find(task => task.id === id) || null;
  },

  createTask: async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const newTask: Task = {
      ...task,
      id: nextId++,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    tasks.push(newTask);
    return newTask;
  },

  updateTask: async (id: number, task: Partial<Task>): Promise<Task | null> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null;
    
    tasks[index] = {
      ...tasks[index],
      ...task,
      updatedAt: new Date().toISOString()
    };
    return tasks[index];
  },

  deleteTask: async (id: number): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return false;
    
    tasks.splice(index, 1);
    return true;
  },

  getTasksByStatus: async (status: string): Promise<Task[]> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return tasks.filter(task => task.status === status);
  },

  searchTasks: async (title: string): Promise<Task[]> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return tasks.filter(task => 
      task.title.toLowerCase().includes(title.toLowerCase())
    );
  }
};
