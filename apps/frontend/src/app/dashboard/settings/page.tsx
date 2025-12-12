'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User } from '@crm/types';
import { Plus, Trash2, Mail, Shield, CheckCircle, Smartphone, Pencil } from 'lucide-react';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from 'sonner';
import QRCode from "react-qr-code";
import { WebhookModal } from './WebhookModal';

export default function SettingsPage() {
    const [team, setTeam] = useState<User[]>([]);
    const [isInviteOpen, setIsInviteOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('USER');

    // Edit/Delete State
    const [editUser, setEditUser] = useState<User | null>(null);
    const [tempName, setTempName] = useState('');
    const [tempEmail, setTempEmail] = useState('');
    const [tempPassword, setTempPassword] = useState('');
    const [tempRole, setTempRole] = useState('');
    const [isEditUserOpen, setIsEditUserOpen] = useState(false);

    // Company Edit State
    const [companyName, setCompanyName] = useState('');
    const [companyLoading, setCompanyLoading] = useState(false);

    // Integration State
    const [metaToken, setMetaToken] = useState('');
    const [phoneId, setPhoneId] = useState('');
    const [openAiKey, setOpenAiKey] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Baileys State
    const [instances, setInstances] = useState<any[]>([]);
    const [newInstanceName, setNewInstanceName] = useState('');
    const [viewingInstance, setViewingInstance] = useState<any | null>(null);
    const [qrCode, setQrCode] = useState<string | null>(null);
    const [connectionStatus, setConnectionStatus] = useState('DISCONNECTED');

    // Webhooks State
    const [webhooks, setWebhooks] = useState<any[]>([]);
    const [isWebhookOpen, setIsWebhookOpen] = useState(false);
    const [editingWebhook, setEditingWebhook] = useState<any | null>(null);
    useEffect(() => {
        fetchData();
        // Poll for QR status
        const interval = setInterval(fetchQrCode, 5000);
        return () => clearInterval(interval);
    }, []);

    const fetchData = async () => {
        fetchTeam();
        fetchInstances();
        fetchWebhooks();
    };

    const fetchWebhooks = async () => {
        try {
            const res = await api.get('/webhooks/config');
            setWebhooks(res.data);
        } catch (error) {
            console.error('Failed to fetch webhooks', error);
        }
    };

    const handleSaveWebhook = async (data: any) => {
        try {
            if (editingWebhook) {
                await api.patch(`/webhooks/config/${editingWebhook.id}`, data);
                toast.success('Webhook atualizado');
            } else {
                await api.post('/webhooks/config', data);
                toast.success('Webhook criado');
            }
            setIsWebhookOpen(false);
            setEditingWebhook(null);
            fetchWebhooks();
        } catch (error) {
            console.error(error);
            toast.error('Erro ao salvar webhook');
        }
    };

    const openCreateWebhook = () => {
        setEditingWebhook(null);
        setIsWebhookOpen(true);
    };

    const openEditWebhook = (webhook: any) => {
        setEditingWebhook(webhook);
        setIsWebhookOpen(true);
    };

    const handleDeleteWebhook = async (id: string) => {
        if (!confirm('Remover este webhook?')) return;
        try {
            await api.delete(`/webhooks/config/${id}`);
            fetchWebhooks();
            toast.success('Webhook removido');
        } catch (error) {
            console.error(error);
            toast.error('Erro ao remover webhook');
        }
    };

    const fetchInstances = async () => {
        try {
            const res = await api.get('/messages/unofficial/instances');
            setInstances(res.data);
        } catch (error) {
            console.error('Failed to fetch instances', error);
        }
    };

    // Poll for QR when viewing a specific instance
    useEffect(() => {
        if (!viewingInstance) return;
        const interval = setInterval(async () => {
            try {
                const res = await api.get(`/messages/unofficial/instances/${viewingInstance.id}/qr`);
                setQrCode(res.data.qr);
                setConnectionStatus(res.data.status);
                // If connected, maybe stop polling or refresh list
                if (res.data.status === 'CONNECTED') {
                    fetchInstances();
                }
            } catch (e) { console.error(e); }
        }, 3000);
        return () => clearInterval(interval);
    }, [viewingInstance]);

    const handleCreateInstance = async () => {
        if (!newInstanceName) return;
        try {
            await api.post('/messages/unofficial/instances', { name: newInstanceName });
            setNewInstanceName('');
            fetchInstances();
            toast.success('Nova conexão criada');
        } catch (error) {
            console.error(error);
            toast.error('Erro ao criar conexão');
        }
    };

    const handleDeleteInstance = async (id: string) => {
        if (!confirm('Excluir esta conexão?')) return;
        try {
            await api.delete(`/messages/unofficial/instances/${id}`);
            fetchInstances();
            if (viewingInstance?.id === id) setViewingInstance(null);
            toast.success('Conexão removida');
        } catch (error) {
            console.error(error);
            toast.error('Erro ao remover conexão');
        }
    };

    const fetchTeam = async () => {
        try {
            const res = await api.get('/users/team');
            setTeam(res.data);

            // Fetch full tenant settings
            const tenantRes = await api.get('/tenants/me');
            if (tenantRes.data) {
                setCompanyName(tenantRes.data.name);
                setMetaToken(tenantRes.data.metaAccessToken || '');
                setPhoneId(tenantRes.data.metaPhoneNumberId || '');
                setOpenAiKey(tenantRes.data.openAiApiKey || '');
            }
        } catch (error) {
            console.error('Failed to fetch team/settings', error);
        }
    };

    const handleDeleteUser = async (id: string) => {
        if (!confirm('Tem certeza que deseja remover este membro da equipe?')) return;
        try {
            await api.delete(`/users/${id}`);
            fetchTeam();
            toast.success('Membro removido');
        } catch (error) {
            console.error('Failed to delete user', error);
            toast.error('Erro ao remover membro');
        }
    };

    const openEditUser = (user: User) => {
        setEditUser(user);
        setTempName(user.name || '');
        setTempEmail(user.email);
        setTempPassword(''); // Reset password field
        setTempRole(user.role);
        setIsEditUserOpen(true);
    };

    const handleSaveUser = async () => {
        if (!editUser) return;
        try {
            const payload: any = { name: tempName, role: tempRole, email: tempEmail };
            if (tempPassword) {
                payload.password = tempPassword;
            }
            await api.patch(`/users/${editUser.id}`, payload);
            setIsEditUserOpen(false);
            fetchTeam();
            toast.success('Membro atualizado');
        } catch (error) {
            console.error('Failed to update user', error);
            toast.error('Erro ao atualizar membro');
        }
    };

    const handleUpdateCompany = async () => {
        setCompanyLoading(true);
        try {
            await api.patch('/tenants/me', { name: companyName });
            toast.success('Dados da empresa atualizados');
        } catch (error) {
            console.error('Failed to update company', error);
            toast.error('Erro ao atualizar empresa');
        } finally {
            setCompanyLoading(false);
        }
    };

    const fetchQrCode = async () => {
        // Legacy single instance fetch, removed
    };

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/users/invite', { email, name, password, role });
            setIsInviteOpen(false);
            fetchTeam();
            toast.success('User created successfully');
        } catch (error) {
            console.error('Failed to invite', error);
            toast.error('Failed to create user');
        }
    };

    const handleSaveIntegrations = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await api.patch('/tenants/me', {
                metaAccessToken: metaToken,
                metaPhoneNumberId: phoneId,
                openAiApiKey: openAiKey
            });
            toast.success('Integrations saved!');
        } catch (error) {
            console.error('Failed to save', error);
            toast.error('Failed to save settings');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-white">Settings</h2>
                <p className="text-gray-400">Manage your workspace settings and team.</p>
            </div>

            <Tabs defaultValue="team" className="w-full">
                <TabsList className="grid w-full grid-cols-5 max-w-[800px]">
                    <TabsTrigger value="team">Membros</TabsTrigger>
                    <TabsTrigger value="company">Empresa</TabsTrigger>
                    <TabsTrigger value="groups">Equipes</TabsTrigger>
                    <TabsTrigger value="integrations">Integrações</TabsTrigger>
                    <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
                </TabsList>

                <TabsContent value="team" className="mt-6 space-y-4">
                    <Card className="bg-gray-900 border-gray-800">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-white">Team Members</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Manage who has access to your workspace.
                                </CardDescription>
                            </div>
                            <Button onClick={() => setIsInviteOpen(true)} className="bg-violet-600 hover:bg-violet-700 text-white">
                                <Plus className="mr-2 h-4 w-4" />
                                Add Member
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {team.map((member) => (
                                    <div key={member.id} className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-800">
                                        <div className="flex items-center space-x-4">
                                            <div className="h-10 w-10 rounded-full bg-violet-900/50 flex items-center justify-center text-violet-200 font-bold">
                                                {member.name?.[0] || member.email[0].toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-white">{member.name || 'Unnamed'}</p>
                                                <p className="text-sm text-gray-400">{member.email}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span className="px-2 py-1 rounded-full bg-gray-700 text-xs text-gray-300">
                                                {member.role || 'USER'}
                                            </span>
                                            <Button variant="ghost" size="sm" onClick={() => openEditUser(member)} className="text-blue-500 hover:text-blue-400 h-8 w-8 p-0">
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="sm" onClick={() => handleDeleteUser(member.id)} className="text-red-500 hover:text-red-400 h-8 w-8 p-0">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>


                </TabsContent>

                <TabsContent value="groups" className="mt-6 space-y-4">
                    <Card className="bg-gray-900 border-gray-800">
                        <CardHeader>
                            <CardTitle className="text-white">Equipes de Atendimento</CardTitle>
                            <CardDescription className="text-gray-400">
                                Gerencie equipes e distribua os membros.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col items-start gap-4">
                                <p className="text-gray-300">
                                    Crie grupos de atendimento (ex: Vendas, Suporte) e organize seus usuários.
                                </p>
                                <a href="/dashboard/settings/teams">
                                    <Button className="bg-violet-600 hover:bg-violet-700 text-white">
                                        Gerenciar Equipes
                                    </Button>
                                </a>
                            </div>
                        </CardContent>
                    </Card>


                </TabsContent>

                {/* Company & Integrations in one tab or separate? Let's add a Company Tab */}
                <TabsContent value="company" className="mt-6 space-y-4">
                    <Card className="bg-gray-900 border-gray-800">
                        <CardHeader>
                            <CardTitle className="text-white">Dados da Empresa</CardTitle>
                            <CardDescription className="text-gray-400">
                                Atualize as informações da sua empresa.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label className="text-white">Nome da Empresa</Label>
                                    <Input
                                        value={companyName}
                                        onChange={(e) => setCompanyName(e.target.value)}
                                        className="bg-gray-800 border-gray-700 text-white"
                                    />
                                </div>
                                <Button onClick={handleUpdateCompany} disabled={companyLoading} className="w-full bg-violet-600 hover:bg-violet-700 text-white">
                                    {companyLoading ? 'Salvando...' : 'Salvar Alterações'}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>


                </TabsContent>

                <TabsContent value="integrations" className="mt-6 space-y-4">
                    <Card className="bg-gray-900 border-gray-800">
                        <CardHeader>
                            <CardTitle className="text-white flex items-center gap-2">
                                <Smartphone className="h-5 w-5 text-green-500" />
                                WhatsApp (Meta Official)
                            </CardTitle>
                            <CardDescription className="text-gray-400">
                                Configure your official WhatsApp Business API credentials.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSaveIntegrations} className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="text-white">Phone Number ID</Label>
                                    <Input
                                        value={phoneId}
                                        onChange={e => setPhoneId(e.target.value)}
                                        placeholder="e.g. 100609346..."
                                        className="bg-gray-800 border-gray-700 text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-white">Permanent Access Token</Label>
                                    <Input
                                        value={metaToken}
                                        onChange={e => setMetaToken(e.target.value)}
                                        type="password"
                                        placeholder="EAAG..."
                                        className="bg-gray-800 border-gray-700 text-white"
                                    />
                                </div>
                                <Button type="submit" disabled={isSaving} className="bg-green-600 hover:bg-green-700 text-white">
                                    {isSaving ? 'Saving...' : 'Save Configuration'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-900 border-gray-800">
                        <CardHeader>
                            <CardTitle className="text-white flex items-center gap-2">
                                <Shield className="h-5 w-5 text-purple-500" />
                                AI Agents (OpenAI)
                            </CardTitle>
                            <CardDescription className="text-gray-400">
                                Configure your OpenAI API Key to enable AI features.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSaveIntegrations} className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="text-white">OpenAI API Key</Label>
                                    <Input
                                        value={openAiKey}
                                        onChange={e => setOpenAiKey(e.target.value)}
                                        type="password"
                                        placeholder="sk-..."
                                        className="bg-gray-800 border-gray-700 text-white"
                                    />
                                    <p className="text-xs text-gray-500">
                                        Required for AI auto-responses and agents. Keys are stored securely.
                                    </p>
                                </div>
                                <Button type="submit" disabled={isSaving} className="bg-purple-600 hover:bg-purple-700 text-white">
                                    {isSaving ? 'Saving...' : 'Save AI Settings'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-900 border-gray-800">
                        <CardHeader>
                            <CardTitle className="text-white">Unofficial WhatsApp (Baileys)</CardTitle>
                            <CardDescription className="text-gray-400">Gerencie múltiplas conexões de WhatsApp.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Create New Instance */}
                            <div className="flex gap-4 items-end border-b border-gray-800 pb-6">
                                <div className="grid gap-2 flex-1">
                                    <Label className="text-white">Nome da Nova Conexão</Label>
                                    <Input
                                        placeholder="Ex: Suporte Principal"
                                        value={newInstanceName}
                                        onChange={(e) => setNewInstanceName(e.target.value)}
                                        className="bg-gray-800 border-gray-700 text-white"
                                    />
                                </div>
                                <Button onClick={handleCreateInstance} className="bg-violet-600 hover:bg-violet-700 text-white">
                                    <Plus className="mr-2 h-4 w-4" /> Criar
                                </Button>
                            </div>

                            {/* List Instances */}
                            <div className="space-y-3">
                                {instances.map((inst) => (
                                    <div key={inst.id} className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-800">
                                        <div>
                                            <p className="font-medium text-white">{inst.name}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className={`h-2 w-2 rounded-full ${inst.status === 'CONNECTED' ? 'bg-green-500' : inst.status === 'QR_READY' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                                                <p className="text-xs text-gray-400">{inst.status}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" onClick={() => { setViewingInstance(inst); setQrCode(null); }} className="border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700">
                                                <Smartphone className="h-4 w-4 mr-2" />
                                                {inst.status === 'CONNECTED' ? 'Ver Status' : 'Escanear QR'}
                                            </Button>
                                            <Button variant="destructive" size="sm" onClick={() => handleDeleteInstance(inst.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                {instances.length === 0 && <p className="text-gray-500 text-sm">Nenhuma conexão criada.</p>}
                            </div>

                            {/* QR Code Viewer Modal/Area */}
                            {viewingInstance && (
                                <Dialog open={!!viewingInstance} onOpenChange={(o) => { if (!o) setViewingInstance(null); }}>
                                    <DialogContent className="bg-gray-900 border-gray-800 text-white">
                                        <DialogHeader>
                                            <DialogTitle>Conectar {viewingInstance.name}</DialogTitle>
                                        </DialogHeader>
                                        <div className="flex flex-col items-center justify-center p-4">
                                            {connectionStatus === 'CONNECTED' ? (
                                                <div className="flex flex-col items-center text-green-500">
                                                    <CheckCircle className="h-16 w-16 mb-2" />
                                                    <p className="font-bold">Conectado com Sucesso!</p>
                                                </div>
                                            ) : qrCode && !qrCode.startsWith('mock') ? (
                                                // Try to render QR. Creating generic component or using img if base64. 
                                                // Since we simulate text QR in backend ("mock-qr..."), react-qr-code handles text fine.
                                                <div className="bg-white p-4 rounded-lg">
                                                    <QRCode value={qrCode} size={200} />
                                                </div>
                                            ) : (
                                                <div className="text-center space-y-4">
                                                    {qrCode?.startsWith('mock') ? (
                                                        <div className="bg-white p-4 rounded-lg">
                                                            {/* Render Mock QR Text as actual QR code visually */}
                                                            <QRCode value={qrCode} size={200} />
                                                        </div>
                                                    ) : (
                                                        <div className="h-48 w-48 flex items-center justify-center border-2 border-dashed border-gray-700 rounded-lg">
                                                            <p className="text-gray-500 animate-pulse">Gerando QR Code...</p>
                                                        </div>
                                                    )}
                                                    <p className="text-sm text-gray-400">Abra o WhatsApp {'>'} Aparelhos Conectados {'>'} Conectar Aparelho</p>
                                                </div>
                                            )}
                                            <div className="mt-4 text-center">
                                                <p className="text-xs text-gray-500">ID: {viewingInstance.id}</p>
                                                <p className="text-xs text-gray-500">Status: {connectionStatus}</p>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            )}
                        </CardContent>
                    </Card>


                </TabsContent>

                <TabsContent value="webhooks" className="mt-6 space-y-4">
                    <Card className="bg-gray-900 border-gray-800">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-white">Webhooks</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Configure webhooks para receber eventos em tempo real no seu sistema externo.
                                </CardDescription>
                            </div>
                            <Button onClick={openCreateWebhook} className="bg-violet-600 hover:bg-violet-700 text-white">
                                <Plus className="mr-2 h-4 w-4" />
                                Adicionar Webhook
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {webhooks.map((hook) => (
                                    <div key={hook.id} className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-800">
                                        <div>
                                            <p className="font-medium text-white">{hook.name}</p>
                                            <p className="text-sm text-gray-400 truncate max-w-md">{hook.url}</p>
                                            <div className="flex gap-2 mt-1">
                                                {hook.events?.slice(0, 3).map((ev: string) => (
                                                    <span key={ev} className="px-1.5 py-0.5 rounded bg-gray-700 text-[10px] text-gray-300">
                                                        {ev}
                                                    </span>
                                                ))}
                                                {(hook.events?.length || 0) > 3 && (
                                                    <span className="px-1.5 py-0.5 rounded bg-gray-700 text-[10px] text-gray-300">
                                                        +{hook.events.length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Button variant="ghost" size="sm" onClick={() => openEditWebhook(hook)} className="text-blue-500 hover:text-blue-400 h-8 w-8 p-0">
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="sm" onClick={() => handleDeleteWebhook(hook.id)} className="text-red-500 hover:text-red-400 h-8 w-8 p-0">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                {webhooks.length === 0 && (
                                    <div className="text-center py-8 text-gray-500">
                                        Nenhum webhook configurado.
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Invite/Create Modal */}
            {/* Invite/Create Modal */}
            <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
                <DialogContent className="bg-gray-900 border-gray-800 text-white">
                    <DialogHeader>
                        <DialogTitle>Create New Member</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleCreateUser} className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>Full Name</Label>
                            <Input value={name} onChange={e => setName(e.target.value)} className="bg-gray-800 border-gray-700 text-white" required />
                        </div>
                        <div className="grid gap-2">
                            <Label>Email</Label>
                            <Input value={email} onChange={e => setEmail(e.target.value)} type="email" className="bg-gray-800 border-gray-700 text-white" required />
                        </div>
                        <div className="grid gap-2">
                            <Label>Password</Label>
                            <Input value={password} onChange={e => setPassword(e.target.value)} type="password" className="bg-gray-800 border-gray-700 text-white" required />
                        </div>
                        <div className="grid gap-2">
                            <Label>Role</Label>
                            <select
                                value={role}
                                onChange={e => setRole(e.target.value)}
                                className="flex h-10 w-full items-center justify-between rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white"
                            >
                                <option value="USER">User (Agent)</option>
                                <option value="ADMIN">Admin</option>
                                <option value="SUPERADMIN">Super Admin</option>
                            </select>
                        </div>
                        <Button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 text-white mt-2">
                            Create Member
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>
            {/* Edit User Dialog */}
            <Dialog open={isEditUserOpen} onOpenChange={setIsEditUserOpen}>
                <DialogContent className="bg-gray-900 border-gray-800 text-white">
                    <DialogHeader>
                        <DialogTitle>Editar Membro</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="u-name">Nome</Label>
                            <Input id="u-name" value={tempName} onChange={(e) => setTempName(e.target.value)} className="bg-gray-800 border-gray-700 text-white" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="u-email">Email (Login)</Label>
                            <Input id="u-email" type="email" value={tempEmail} onChange={(e) => setTempEmail(e.target.value)} className="bg-gray-800 border-gray-700 text-white" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="u-pass">Nova Senha (deixe em branco para manter)</Label>
                            <Input id="u-pass" type="password" value={tempPassword} onChange={(e) => setTempPassword(e.target.value)} className="bg-gray-800 border-gray-700 text-white" placeholder="******" />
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
            <WebhookModal
                isOpen={isWebhookOpen}
                onClose={() => setIsWebhookOpen(false)}
                onSave={handleSaveWebhook}
                initialData={editingWebhook}
            />
        </div>
    );
}
