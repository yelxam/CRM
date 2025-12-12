
import api from '@/lib/axios';

export const tenantsApi = {
    getAll: async () => {
        const response = await api.get('/tenants');
        return response.data;
    },

    getMe: async () => {
        const response = await api.get('/tenants/me');
        return response.data;
    },

    updateMe: async (data: any) => {
        const response = await api.patch('/tenants/me', data);
        return response.data;
    },

    // SuperAdmin
    create: async (data: any) => {
        const response = await api.post('/tenants', data);
        return response.data;
    },

    update: async (id: string, data: any) => {
        const response = await api.patch(`/tenants/${id}`, data);
        return response.data;
    },

    delete: async (id: string) => {
        const response = await api.delete(`/tenants/${id}`);
        return response.data;
    }
};
