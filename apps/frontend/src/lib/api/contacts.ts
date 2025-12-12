import api from '@/lib/axios';
import { CreateContactDto, UpdateContactDto, Contact } from '@crm/types';

export const contactsApi = {
    getAll: async () => {
        const response = await api.get<Contact[]>('/contacts');
        return response.data;
    },
    getOne: async (id: string) => {
        const response = await api.get<Contact>(`/contacts/${id}`);
        return response.data;
    },
    create: async (data: CreateContactDto) => {
        const response = await api.post<Contact>('/contacts', data);
        return response.data;
    },
    update: async (id: string, data: UpdateContactDto) => {
        const response = await api.patch<Contact>(`/contacts/${id}`, data);
        return response.data;
    },
    delete: async (id: string) => {
        const response = await api.delete<void>(`/contacts/${id}`);
        return response.data;
    },
};
