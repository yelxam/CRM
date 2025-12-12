'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Search, User, Phone, Mail, MoreHorizontal } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

interface Contact {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    tags: string[];
}

export default function ContactsPage() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    // New Contact State
    const [newName, setNewName] = useState('');
    const [newEmail, setNewEmail] = useState('');
    const [newPhone, setNewPhone] = useState('');

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const res = await api.get('/contacts');
            setContacts(res.data);
        } catch (error) {
            console.error('Failed to fetch contacts', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/contacts', {
                name: newName,
                email: newEmail || undefined,
                phone: newPhone || undefined,
                tags: []
            });
            setIsCreateOpen(false);
            setNewName('');
            setNewEmail('');
            setNewPhone('');
            fetchContacts();
        } catch (error) {
            console.error('Failed to create contact', error);
        }
    };

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (isLoading) return <div className="text-white">Carregando contatos...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Contatos</h2>
                    <p className="text-gray-400">Gerencie seus contatos e clientes.</p>
                </div>
                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-violet-600 hover:bg-violet-700">
                            <Plus className="mr-2 h-4 w-4" />
                            Novo Contato
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] bg-gray-900 border-gray-800 text-white">
                        <DialogHeader>
                            <DialogTitle>Novo Contato</DialogTitle>
                            <DialogDescription className="text-gray-400">
                                Adicione um novo contato à sua base.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleCreate}>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">
                                        Nome
                                    </Label>
                                    <Input
                                        id="name"
                                        value={newName}
                                        onChange={(e) => setNewName(e.target.value)}
                                        className="col-span-3 bg-gray-800 border-gray-700 text-white"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="email" className="text-right">
                                        E-mail
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={newEmail}
                                        onChange={(e) => setNewEmail(e.target.value)}
                                        className="col-span-3 bg-gray-800 border-gray-700 text-white"
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="phone" className="text-right">
                                        Telefone
                                    </Label>
                                    <Input
                                        id="phone"
                                        value={newPhone}
                                        onChange={(e) => setNewPhone(e.target.value)}
                                        className="col-span-3 bg-gray-800 border-gray-700 text-white"
                                        placeholder="+55 11 99999-9999"
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit" className="bg-violet-600 hover:bg-violet-700">Salvar Contato</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="flex items-center space-x-2 bg-gray-900 p-2 rounded-lg border border-gray-800 w-full md:w-1/3">
                <Search className="h-4 w-4 text-gray-400" />
                <Input
                    placeholder="Buscar contatos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-white"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredContacts.map(contact => (
                    <Card key={contact.id} className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-white flex items-center">
                                <div className="h-8 w-8 rounded-full bg-violet-900/50 flex items-center justify-center mr-2 text-violet-400">
                                    <User className="h-4 w-4" />
                                </div>
                                {contact.name}
                            </CardTitle>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2 mt-2">
                                {contact.email && (
                                    <div className="flex items-center text-sm text-gray-400">
                                        <Mail className="mr-2 h-3 w-3" />
                                        {contact.email}
                                    </div>
                                )}
                                {contact.phone && (
                                    <div className="flex items-center text-sm text-gray-400">
                                        <Phone className="mr-2 h-3 w-3" />
                                        {contact.phone}
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
