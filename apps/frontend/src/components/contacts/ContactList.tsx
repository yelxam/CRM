'use client';

import { useState, useEffect } from 'react';
import { Contact } from '@crm/types';
import { contactsApi } from '@/lib/api/contacts';
import { ContactModal } from './ContactModal';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';

export default function ContactList() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingContact, setEditingContact] = useState<Contact | undefined>(undefined);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchContacts = async () => {
        try {
            const data = await contactsApi.getAll();
            setContacts(data);
        } catch (error) {
            console.error('Failed to fetch contacts', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const handleCreate = () => {
        setEditingContact(undefined);
        setIsModalOpen(true);
    };

    const handleEdit = (contact: Contact) => {
        setEditingContact(contact);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this contact?')) {
            try {
                await contactsApi.delete(id);
                fetchContacts();
            } catch (error) {
                console.error('Failed to delete contact', error);
            }
        }
    };

    const handleSave = async (data: any) => {
        try {
            if (editingContact) {
                await contactsApi.update(editingContact.id, data);
            } else {
                await contactsApi.create(data);
            }
            fetchContacts();
        } catch (error) {
            console.error('Failed to save contact', error);
            throw error;
        }
    };

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (contact.email && contact.email.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (isLoading) {
        return <div className="text-white">Loading contacts...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div className="relative w-72">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                        placeholder="Search contacts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-8 h-9 w-full rounded-md border border-gray-700 bg-gray-800 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                </div>
                <button
                    onClick={handleCreate}
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-sky-600 text-white hover:bg-sky-700 h-9 px-4 py-2"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Contact
                </button>
            </div>

            <div className="rounded-md border border-gray-800 bg-gray-900/50">
                <div className="w-full overflow-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="border-b border-gray-800 bg-gray-800/50 uppercase text-gray-400">
                            <tr>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Email</th>
                                <th className="px-6 py-3">Phone</th>
                                <th className="px-6 py-3">Tags</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredContacts.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                        No contacts found
                                    </td>
                                </tr>
                            ) : (
                                filteredContacts.map((contact) => (
                                    <tr key={contact.id} className="border-b border-gray-800 hover:bg-gray-800/20">
                                        <td className="px-6 py-4 font-medium text-white">{contact.name}</td>
                                        <td className="px-6 py-4">{contact.email}</td>
                                        <td className="px-6 py-4">{contact.phone}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-1 flex-wrap">
                                                {contact.tags.map((tag, i) => (
                                                    <span key={i} className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-500">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(contact)}
                                                    className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors"
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(contact.id)}
                                                    className="p-2 hover:bg-gray-800 rounded-full text-red-500 hover:text-red-400 transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                contact={editingContact}
            />
        </div>
    );
}
