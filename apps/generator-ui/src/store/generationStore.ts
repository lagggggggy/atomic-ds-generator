import { create } from 'zustand';
import { ComponentType } from '@atomic/core';

export interface GenerationTask {
    id: string;
    brandId: string;
    brandName: string;
    components: ComponentType[];
    status: 'pending' | 'generating' | 'completed' | 'failed';
    progress: number;
    createdAt: Date;
    completedAt?: Date;
    downloadUrl?: string;
    error?: string;
}

interface GenerationState {
    tasks: GenerationTask[];
    activeTaskId: string | null;

    // Actions
    addTask: (task: Omit<GenerationTask, 'id' | 'createdAt' | 'status' | 'progress'>) => string;
    updateTask: (id: string, updates: Partial<GenerationTask>) => void;
    removeTask: (id: string) => void;
    setActiveTask: (id: string | null) => void;

    // Computed
    getTask: (id: string) => GenerationTask | undefined;
    getActiveTasks: () => GenerationTask[];
}

export const useGenerationStore = create<GenerationState>((set, get) => ({
    tasks: [],
    activeTaskId: null,

    addTask: (task) => {
        const id = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const newTask: GenerationTask = {
            ...task,
            id,
            status: 'pending',
            progress: 0,
            createdAt: new Date(),
        };

        set((state) => ({
            tasks: [...state.tasks, newTask],
            activeTaskId: id,
        }));

        return id;
    },

    updateTask: (id, updates) => {
        set((state) => ({
            tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        }));
    },

    removeTask: (id) => {
        set((state) => ({
            tasks: state.tasks.filter((t) => t.id !== id),
            activeTaskId: state.activeTaskId === id ? null : state.activeTaskId,
        }));
    },

    setActiveTask: (id) => {
        set({ activeTaskId: id });
    },

    getTask: (id) => {
        return get().tasks.find((t) => t.id === id);
    },

    getActiveTasks: () => {
        return get().tasks.filter((t) => t.status === 'generating' || t.status === 'pending');
    },
}));
