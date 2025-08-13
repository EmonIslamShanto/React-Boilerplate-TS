import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task } from '@/types';

interface TasksState {
    tasks: Task[];
    selectedTask: Task | null;
    filter: 'all' | 'completed' | 'pending';
    isLoading: boolean;
    error: string | null;
}

const initialState: TasksState = {
    tasks: [],
    selectedTask: null,
    filter: 'all',
    isLoading: false,
    error: null,
};

const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        setTasks: (state, action: PayloadAction<Task[]>) => {
            state.tasks = action.payload;
        },
        addTask: (state, action: PayloadAction<Task>) => {
            state.tasks.unshift(action.payload);
        },
        updateTask: (state, action: PayloadAction<Task>) => {
            const index = state.tasks.findIndex(task => task.id === action.payload.id);
            if (index !== -1) {
                state.tasks[index] = action.payload;
            }
        },
        removeTask: (state, action: PayloadAction<string>) => {
            state.tasks = state.tasks.filter(task => task.id !== action.payload);
        },
        setSelectedTask: (state, action: PayloadAction<Task | null>) => {
            state.selectedTask = action.payload;
        },
        setFilter: (state, action: PayloadAction<'all' | 'completed' | 'pending'>) => {
            state.filter = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        toggleTaskCompleted: (state, action: PayloadAction<string>) => {
            const task = state.tasks.find(task => task.id === action.payload);
            if (task) {
                task.completed = !task.completed;
                task.updatedAt = new Date().toISOString();
            }
        },
    },
});

export const {
    setTasks,
    addTask,
    updateTask,
    removeTask,
    setSelectedTask,
    setFilter,
    setLoading,
    setError,
    toggleTaskCompleted,
} = tasksSlice.actions;

export default tasksSlice.reducer;
