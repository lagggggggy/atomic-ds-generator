import { describe, it, expect, beforeEach } from 'vitest';
import { useGenerationStore } from '../generationStore';

describe('GenerationStore', () => {
    beforeEach(() => {
        useGenerationStore.setState({
            tasks: [],
            activeTaskId: null,
        });
    });

    describe('Task Management', () => {
        it('should initialize with empty tasks', () => {
            const { tasks } = useGenerationStore.getState();
            expect(tasks).toEqual([]);
        });

        it('should add a task', () => {
            const taskId = useGenerationStore.getState().addTask({
                brandId: '1',
                brandName: 'Test Brand',
                components: ['button', 'input'],
            });

            const { tasks } = useGenerationStore.getState();

            expect(tasks).toHaveLength(1);
            expect(tasks[0].id).toBe(taskId);
            expect(tasks[0].status).toBe('pending');
            expect(tasks[0].progress).toBe(0);
        });

        it('should update a task', () => {
            const taskId = useGenerationStore.getState().addTask({
                brandId: '1',
                brandName: 'Test Brand',
                components: ['button'],
            });

            useGenerationStore.getState().updateTask(taskId, {
                status: 'generating',
                progress: 50,
            });

            const { tasks } = useGenerationStore.getState();

            expect(tasks[0].status).toBe('generating');
            expect(tasks[0].progress).toBe(50);
        });

        it('should remove a task', () => {
            const taskId = useGenerationStore.getState().addTask({
                brandId: '1',
                brandName: 'Test Brand',
                components: ['button'],
            });

            useGenerationStore.getState().removeTask(taskId);
            const { tasks } = useGenerationStore.getState();

            expect(tasks).toHaveLength(0);
        });

        it('should get task by id', () => {
            const taskId = useGenerationStore.getState().addTask({
                brandId: '1',
                brandName: 'Test Brand',
                components: ['button'],
            });

            const task = useGenerationStore.getState().getTask(taskId);

            expect(task).toBeDefined();
            expect(task?.id).toBe(taskId);
        });

        it('should get active tasks', () => {
            useGenerationStore.getState().addTask({
                brandId: '1',
                brandName: 'Brand 1',
                components: ['button'],
            });

            const taskId2 = useGenerationStore.getState().addTask({
                brandId: '2',
                brandName: 'Brand 2',
                components: ['input'],
            });

            useGenerationStore.getState().updateTask(taskId2, { status: 'generating' });

            const activeTasks = useGenerationStore.getState().getActiveTasks();

            expect(activeTasks).toHaveLength(2);
        });
    });

    describe('Active Task', () => {
        it('should set active task when adding', () => {
            const taskId = useGenerationStore.getState().addTask({
                brandId: '1',
                brandName: 'Test Brand',
                components: ['button'],
            });

            const { activeTaskId } = useGenerationStore.getState();

            expect(activeTaskId).toBe(taskId);
        });

        it('should clear active task when removed', () => {
            const taskId = useGenerationStore.getState().addTask({
                brandId: '1',
                brandName: 'Test Brand',
                components: ['button'],
            });

            useGenerationStore.getState().removeTask(taskId);
            const { activeTaskId } = useGenerationStore.getState();

            expect(activeTaskId).toBeNull();
        });
    });
});
