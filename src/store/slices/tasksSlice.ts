// src/store/slices/tasksSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import type {  PayloadAction } from '@reduxjs/toolkit';
 import type{ Task, CreateTaskPayload, UpdateTaskPayload, MoveTaskPayload, TaskStatus } from '../../types';


interface TasksState {
  tasks: Task[];
  tasksByStatus: {
    todo: Task[];
    'in-progress': Task[];
    done: Task[];
  };
}

const initialState: TasksState = {
  tasks: [],
  tasksByStatus: {
    todo: [],
    'in-progress': [],
    done: [],
  },
};

// Helper function to generate unique ID
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Helper function to group tasks by status
const groupTasksByStatus = (tasks: Task[]): TasksState['tasksByStatus'] => {
  return tasks.reduce(
    (acc, task) => {
      acc[task.status].push(task);
      return acc;
    },
    {
      todo: [] as Task[],
      'in-progress': [] as Task[],
      done: [] as Task[],
    }
  );
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Add a new task
    addTask: (state, action: PayloadAction<CreateTaskPayload>) => {
      const newTask: Task = {
        id: generateId(),
        ...action.payload,
        status: action.payload.status || 'todo',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      state.tasks.push(newTask);
      state.tasksByStatus[newTask.status].push(newTask);
    },

    // Update an existing task
    updateTask: (state, action: PayloadAction<UpdateTaskPayload>) => {
      const { id, ...updates } = action.payload;
      const taskIndex = state.tasks.findIndex(task => task.id === id);
      
      if (taskIndex !== -1) {
        const oldTask = state.tasks[taskIndex];
        const updatedTask = {
          ...oldTask,
          ...updates,
          updatedAt: new Date().toISOString(),
        };

        // Update in main tasks array
        state.tasks[taskIndex] = updatedTask;

        // If status changed, move between status arrays
        if (updates.status && updates.status !== oldTask.status) {
          // Remove from old status
          const oldStatusIndex = state.tasksByStatus[oldTask.status].findIndex(
            task => task.id === id
          );
          if (oldStatusIndex !== -1) {
            state.tasksByStatus[oldTask.status].splice(oldStatusIndex, 1);
          }

          // Add to new status
          state.tasksByStatus[updates.status].push(updatedTask);
        } else {
          // Update in current status array
          const statusTaskIndex = state.tasksByStatus[updatedTask.status].findIndex(
            task => task.id === id
          );
          if (statusTaskIndex !== -1) {
            state.tasksByStatus[updatedTask.status][statusTaskIndex] = updatedTask;
          }
        }
      }
    },

    // Delete a task
    deleteTask: (state, action: PayloadAction<string>) => {
      const taskId = action.payload;
      const taskIndex = state.tasks.findIndex(task => task.id === taskId);
      
      if (taskIndex !== -1) {
        const task = state.tasks[taskIndex];
        
        // Remove from main tasks array
        state.tasks.splice(taskIndex, 1);
        
        // Remove from status-specific array
        const statusTaskIndex = state.tasksByStatus[task.status].findIndex(
          t => t.id === taskId
        );
        if (statusTaskIndex !== -1) {
          state.tasksByStatus[task.status].splice(statusTaskIndex, 1);
        }
      }
    },

    // Move task between columns (drag and drop)
    moveTask: (state, action: PayloadAction<MoveTaskPayload>) => {
      const { taskId, sourceStatus, destinationStatus, sourceIndex, destinationIndex } = action.payload;
      
      // Find and update task status
      const taskIndex = state.tasks.findIndex(task => task.id === taskId);
      if (taskIndex !== -1) {
        state.tasks[taskIndex].status = destinationStatus;
        state.tasks[taskIndex].updatedAt = new Date().toISOString();
      }

      // Move task between status arrays
      const [movedTask] = state.tasksByStatus[sourceStatus].splice(sourceIndex, 1);
      movedTask.status = destinationStatus;
      state.tasksByStatus[destinationStatus].splice(destinationIndex, 0, movedTask);
    },

    // Reorder tasks within same column
    reorderTasks: (state, action: PayloadAction<{
      status: TaskStatus;
      sourceIndex: number;
      destinationIndex: number;
    }>) => {
      const { status, sourceIndex, destinationIndex } = action.payload;
      const [movedTask] = state.tasksByStatus[status].splice(sourceIndex, 1);
      state.tasksByStatus[status].splice(destinationIndex, 0, movedTask);
    },

    // Load tasks from localStorage
    loadTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
      state.tasksByStatus = groupTasksByStatus(action.payload);
    },

    // Clear all tasks
    clearTasks: (state) => {
      state.tasks = [];
      state.tasksByStatus = {
        todo: [],
        'in-progress': [],
        done: [],
      };
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  moveTask,
  reorderTasks,
  loadTasks,
  clearTasks,
} = tasksSlice.actions;

export default tasksSlice.reducer;