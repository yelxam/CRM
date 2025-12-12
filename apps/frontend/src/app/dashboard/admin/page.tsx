'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Building2, Plus, Pencil, Trash2 } from 'lucide-react';
import Link from 'next/link';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface Tenant {
    id: string;
    name: string;
    slug: string;
    createdAt: string;
    _count: {
        users: number;
    }
}

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    tenant: {
        name: string;
    }
    createdAt: string;
}

export default function AdminPage() {
    const [tenants, setTenants] = useState<Tenant[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Edit/Delete State
    const [editTenant, setEditTenant] = useState<Tenant | null>(null);
    const [editUser, setEditUser] = useState<User | null>(null);
    const [isEditTenantOpen, setIsEditTenantOpen] = useState(false);
    const [isEditUserOpen, setIsEditUserOpen] = useState(false);
    const [tempName, setTempName] = useState('');
    const [tempRole, setTempRole] = useState('');

    const fetchData = async () => {
        try {
            const [tenantsRes, usersRes] = await Promise.all([
                api.get<Tenant[]>('/tenants'),
                api.get<User[]>('/users')
            ]);
            setTenants(tenantsRes.data);
            setUsers(usersRes.data);
        } catch (error) {
            console.error('Failed to fetch admin data', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDeleteTenant = async (id: string) => {
        if (!confirm('Tem certeza que deseja excluir esta empresa?')) return;
        try {
            await api.delete(`/tenants/${id}`);
            fetchData();
            toast.success('Empresa excluída');
        } catch (error) {
            console.error('Failed to delete tenant', error);
            toast.error('Erro ao excluir empresa');
        }
    };

    const handleDeleteUser = async (id: string) => {
        if (!confirm('Tem certeza que deseja excluir este usuário?')) return;
        try {
            await api.delete(`/users/${id}`);
            fetchData();
            toast.success('Usuário excluído');
        } catch (error) {
            console.error('Failed to delete user', error);
            toast.error('Erro ao excluir usuário');
        }
    };

    const openEditTenant = (tenant: Tenant) => {
        setEditTenant(tenant);
        setTempName(tenant.name);
        setIsEditTenantOpen(true);
    };

    const handleSaveTenant = async () => {
        if (!editTenant) return;
        try {
            await api.patch(`/tenants/${editTenant.id}`, { name: tempName });
            setIsEditTenantOpen(false);
            fetchData();
            toast.success('Empresa atualizada');
        } catch (error) {
            console.error('Failed to update tenant', error);
            toast.error('Erro ao atualizar empresa');
        }
    };

    const openEditUser = (user: User) => {
        setEditUser(user);
        setTempName(user.name);
        setTempRole(user.role);
        setIsEditUserOpen(true);
    };

    const handleSaveUser = async () => {
        if (!editUser) return;
        try {
            await api.patch(`/users/${editUser.id}`, { name: tempName, role: tempRole });
            setIsEditUserOpen(false);
            fetchData();
            toast.success('Usuário atualizado');
        } catch (error) {
            console.error('Failed to update user', error);
            toast.error('Erro ao atualizar usuário');
        }
    };

    if (isLoading) return <div className="text-white">Carregando painel administrativo...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Administração do Sistema</h2>
                    <p className="text-gray-400">Gerencie empresas e usuários da plataforma.</p>
                </div>
                <Link href="/dashboard/admin/tenants/new">
                    <Button className="bg-violet-600 hover:bg-violet-700">
                        <Plus className="mr-2 h-4 w-4" />
                        Nova Empresa
                    </Button>
                </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-gray-900 border-gray-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-gray-200">Total de Empresas</CardTitle>
                        <Building2 className="h-4 w-4 text-gray-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">{tenants.length}</div>
                    </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-gray-200">Total de Usuários</CardTitle>
                        <Users className="h-4 w-4 text-gray-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">{users.length}</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Tenants List */}
                <Card className="bg-gray-900 border-gray-800">
                    <CardHeader>
                        <CardTitle className="text-white">Empresas Recentes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {tenants.map(tenant => (
                                <div key={tenant.id} className="flex items-center justify-between border-b border-gray-800 pb-2 last:border-0">
                                    <div>
                                        <p className="font-medium text-white">{tenant.name}</p>
                                        <p className="text-xs text-gray-500">{tenant.slug}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="ghost" size="sm" onClick={() => openEditTenant(tenant)} className="text-blue-500 hover:text-blue-400">
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="sm" onClick={() => handleDeleteTenant(tenant.id)} className="text-red-500 hover:text-red-400">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Users List */}
                <Card className="bg-gray-900 border-gray-800">
                    <CardHeader>
                        <CardTitle className="text-white">Usuários Recentes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {users.slice(0, 10).map(user => (
                                <div key={user.id} className="flex items-center justify-between border-b border-gray-800 pb-2 last:border-0">
                                    <div>
                                        <p className="font-medium text-white">{user.name || user.email}</p>
                                        <p className="text-xs text-gray-500">{user.email}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${user.role === 'SUPERADMIN' ? 'bg-purple-500/10 text-purple-500' :
                                            user.role === 'ADMIN' ? 'bg-sky-500/10 text-sky-500' :
                                                'bg-gray-500/10 text-gray-500'
                                            }`}>
                                            {user.role}
                                        </span>
                                        <p className="text-xs text-gray-600 mt-1">{user.tenant?.name}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="ghost" size="sm" onClick={() => openEditUser(user)} className="text-blue-500 hover:text-blue-400">
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="sm" onClick={() => handleDeleteUser(user.id)} className="text-red-500 hover:text-red-400">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Edit Tenant Dialog */}
            <Dialog open={isEditTenantOpen} onOpenChange={setIsEditTenantOpen}>
                <DialogContent className="bg-gray-900 border-gray-800 text-white">
                    <DialogHeader>
                        <DialogTitle>Editar Empresa</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="t-name">Nome</Label>
                            <Input id="t-name" value={tempName} onChange={(e) => setTempName(e.target.value)} className="bg-gray-800 border-gray-700 text-white" />
                        </div>
                        <Button onClick={handleSaveTenant} className="bg-violet-600 hover:bg-violet-700 text-white">Salvar</Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Edit User Dialog */}
            <Dialog open={isEditUserOpen} onOpenChange={setIsEditUserOpen}>
                <DialogContent className="bg-gray-900 border-gray-800 text-white">
                    <DialogHeader>
                        <DialogTitle>Editar Usuário</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="u-name">Nome</Label>
                            <Input id="u-name" value={tempName} onChange={(e) => setTempName(e.target.value)} className="bg-gray-800 border-gray-700 text-white" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="u-role">Cargo (Role)</Label>
                            <select
                                id="u-role"
                                value={tempRole}
                                onChange={(e) => setTempRole(e.target.value)}
                                className="flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white"
                            >
                                <option value="USER">USER</option>
                                <option value="ADMIN">ADMIN</option>
                                <option value="SUPERADMIN">SUPERADMIN</option>
                            </select>
                        </div>
                        <Button onClick={handleSaveUser} className="bg-violet-600 hover:bg-violet-700 text-white">Salvar</Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
