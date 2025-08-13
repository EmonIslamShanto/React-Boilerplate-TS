import React, { useState } from 'react';
import { useAppSelector } from '@/hooks/redux';
import { useGetTasksQuery, useCreateTaskMutation, useDeleteTaskMutation } from '@/features/tasks/tasksApi';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import { Task, CreateTaskDto } from '@/types';
import { dateUtils } from '@/utils/dateUtils';

const TasksPage: React.FC = () => {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');

    const { data: tasksResponse, isLoading, error } = useGetTasksQuery({ page: 1, limit: 50 });
    const [createTask, { isLoading: isCreating }] = useCreateTaskMutation();
    const [deleteTask] = useDeleteTaskMutation();

    const [newTask, setNewTask] = useState<CreateTaskDto>({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
    });

    // Mock tasks for demonstration (replace with actual API data)
    const mockTasks: Task[] = [
        {
            id: '1',
            title: 'Complete project documentation',
            description: 'Write comprehensive documentation for the React boilerplate',
            completed: false,
            priority: 'high',
            dueDate: '2024-12-31',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
            userId: '1',
        },
        {
            id: '2',
            title: 'Set up CI/CD pipeline',
            description: 'Configure GitHub Actions for automated testing and deployment',
            completed: true,
            priority: 'medium',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
            userId: '1',
        },
        {
            id: '3',
            title: 'Write unit tests',
            description: 'Add comprehensive test coverage for all components',
            completed: false,
            priority: 'low',
            dueDate: '2024-12-15',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
            userId: '1',
        },
    ];

    const tasks = mockTasks; // Use mock data for now

    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
    });

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createTask(newTask).unwrap();
            setNewTask({ title: '', description: '', priority: 'medium', dueDate: '' });
            setIsCreateModalOpen(false);
        } catch (error) {
            console.error('Failed to create task:', error);
        }
    };

    const handleDeleteTask = async (taskId: string) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await deleteTask(taskId).unwrap();
            } catch (error) {
                console.error('Failed to delete task:', error);
            }
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'text-red-600 bg-red-50 border-red-200';
            case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
            case 'low': return 'text-green-600 bg-green-50 border-green-200';
            default: return 'text-gray-600 bg-gray-50 border-gray-200';
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Tasks</h1>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="flex gap-2">
                            <Button
                                variant={filter === 'all' ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => setFilter('all')}
                            >
                                All ({tasks.length})
                            </Button>
                            <Button
                                variant={filter === 'pending' ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => setFilter('pending')}
                            >
                                Pending ({tasks.filter(t => !t.completed).length})
                            </Button>
                            <Button
                                variant={filter === 'completed' ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => setFilter('completed')}
                            >
                                Completed ({tasks.filter(t => t.completed).length})
                            </Button>
                        </div>
                        <Button onClick={() => setIsCreateModalOpen(true)}>
                            Create Task
                        </Button>
                    </div>
                </div>

                {/* Tasks List */}
                <div className="space-y-4">
                    {filteredTasks.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500 dark:text-gray-400 text-lg">
                                {filter === 'all' ? 'No tasks yet.' : `No ${filter} tasks.`}
                            </p>
                            <Button
                                className="mt-4"
                                onClick={() => setIsCreateModalOpen(true)}
                            >
                                Create your first task
                            </Button>
                        </div>
                    ) : (
                        filteredTasks.map((task) => (
                            <div
                                key={task.id}
                                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className={`text-lg font-semibold ${task.completed
                                                    ? 'text-gray-500 dark:text-gray-400 line-through'
                                                    : 'text-gray-900 dark:text-white'
                                                }`}>
                                                {task.title}
                                            </h3>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                                                {task.priority}
                                            </span>
                                        </div>
                                        {task.description && (
                                            <p className="text-gray-600 dark:text-gray-300 mb-3">
                                                {task.description}
                                            </p>
                                        )}
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                                            <span>Created: {dateUtils.formatDate(task.createdAt)}</span>
                                            {task.dueDate && (
                                                <span className={dateUtils.isPast(task.dueDate) ? 'text-red-500' : ''}>
                                                    Due: {dateUtils.formatDate(task.dueDate)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex gap-2 ml-4">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDeleteTask(task.id)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Create Task Modal */}
                <Modal
                    isOpen={isCreateModalOpen}
                    onClose={() => setIsCreateModalOpen(false)}
                    title="Create New Task"
                >
                    <form onSubmit={handleCreateTask} className="space-y-4">
                        <Input
                            label="Title"
                            value={newTask.title}
                            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                            required
                            placeholder="Enter task title"
                        />

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Description
                            </label>
                            <textarea
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
                                rows={3}
                                value={newTask.description}
                                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                placeholder="Enter task description (optional)"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Priority
                            </label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
                                value={newTask.priority}
                                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as 'low' | 'medium' | 'high' })}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <Input
                            label="Due Date"
                            type="date"
                            value={newTask.dueDate}
                            onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                        />

                        <div className="flex gap-3 pt-4">
                            <Button
                                type="submit"
                                isLoading={isCreating}
                                disabled={!newTask.title.trim()}
                            >
                                Create Task
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsCreateModalOpen(false)}
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </Modal>
            </div>
        </div>
    );
};

export default TasksPage;
