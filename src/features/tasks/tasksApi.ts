import { api } from '@/services/api';
import { Task, CreateTaskDto, UpdateTaskDto, ApiResponse, PaginatedResponse } from '@/types';

export const tasksApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getTasks: builder.query<ApiResponse<PaginatedResponse<Task>>, { page?: number; limit?: number; filter?: string }>({
            query: ({ page = 1, limit = 10, filter } = {}) => ({
                url: '/tasks',
                method: 'GET',
                params: { page, limit, filter },
            }),
            providesTags: (result) =>
                result?.data?.data
                    ? [
                        ...result.data.data.map(({ id }) => ({ type: 'Task' as const, id })),
                        { type: 'Task', id: 'LIST' },
                    ]
                    : [{ type: 'Task', id: 'LIST' }],
        }),
        getTask: builder.query<ApiResponse<Task>, string>({
            query: (id) => ({
                url: `/tasks/${id}`,
                method: 'GET',
            }),
            providesTags: (result, error, id) => [{ type: 'Task', id }],
        }),
        createTask: builder.mutation<ApiResponse<Task>, CreateTaskDto>({
            query: (taskData) => ({
                url: '/tasks',
                method: 'POST',
                data: taskData,
            }),
            invalidatesTags: [{ type: 'Task', id: 'LIST' }],
        }),
        updateTask: builder.mutation<ApiResponse<Task>, { id: string; data: UpdateTaskDto }>({
            query: ({ id, data }) => ({
                url: `/tasks/${id}`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Task', id },
                { type: 'Task', id: 'LIST' },
            ],
        }),
        deleteTask: builder.mutation<ApiResponse<null>, string>({
            query: (id) => ({
                url: `/tasks/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'Task', id },
                { type: 'Task', id: 'LIST' },
            ],
        }),
        toggleTaskComplete: builder.mutation<ApiResponse<Task>, string>({
            query: (id) => ({
                url: `/tasks/${id}/toggle`,
                method: 'PATCH',
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'Task', id },
                { type: 'Task', id: 'LIST' },
            ],
        }),
    }),
});

export const {
    useGetTasksQuery,
    useGetTaskQuery,
    useCreateTaskMutation,
    useUpdateTaskMutation,
    useDeleteTaskMutation,
    useToggleTaskCompleteMutation,
} = tasksApi;
