'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User } from '@crm/types';
import { Users, Plus, ShieldCheck } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface Team {
    id: string;
    name: string;
    description?: string;
    _count: { users: number };
    users?: User[]; // Optional if we fetch details separately, but let's assume valid
}

export default function TeamsPage() {
    const [teams, setTeams] = useState<Team[]>([]);
    const [availableUsers, setAvailableUsers] = useState<User[]>([]);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isManageOpen, setIsManageOpen] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
    const [selectedUserId, setSelectedUserId] = useState('');
    const [teamName, setTeamName] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchTeams();
    }, []);

    const fetchTeams = async () => {
        try {
            const res = await api.get('/teams');
            setTeams(res.data);
            const usersRes = await api.get('/users/team');
            setAvailableUsers(usersRes.data);
        } catch (error) {
            console.error('Failed to fetch data', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/teams', { name: teamName });
            setIsCreateOpen(false);
            setTeamName('');
            fetchTeams();
        } catch (error) {
            console.error('Failed to create team', error);
        }
    };

    const handleAssignUser = async () => {
        if (!selectedTeam || !selectedUserId) return;
        try {
            await api.post(`/teams/${selectedTeam.id}/assign`, { userId: selectedUserId });
            setIsManageOpen(false);
            setSelectedUserId('');
            setSelectedTeam(null);
            fetchTeams();
            alert('Usuário adicionado com sucesso!');
        } catch (error) {
            console.error('Failed to assign user', error);
            alert('Erro ao adicionar membro.');
        }
    };

    const openManage = (team: Team) => {
        setSelectedTeam(team);
        setIsManageOpen(true);
    }

    if (isLoading) return <div className="text-white">Carregando equipes...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Equipes</h2>
                    <p className="text-gray-400">Gerencie equipes de atendimento e vendas.</p>
                </div>
                <Button onClick={() => setIsCreateOpen(true)} className="bg-violet-600 hover:bg-violet-700 text-white">
                    <Plus className="mr-2 h-4 w-4" />
                    Nova Equipe
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {teams.map(team => (
                    <Card key={team.id} className="bg-gray-900 border-gray-800">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-xl text-white flex items-center justify-between">
                                {team.name}
                                <ShieldCheck className="h-5 w-5 text-gray-500" />
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2 text-sm text-gray-400 mt-2 mb-4">
                                <Users className="h-4 w-4" />
                                <span>{team._count.users} membros</span>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => openManage(team)} className="w-full text-violet-400 border-violet-900 hover:bg-violet-900/20">
                                Gerenciar Membros
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Create Modal */}
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                <DialogContent className="bg-gray-900 border-gray-800 text-white">
                    <DialogHeader>
                        <DialogTitle>Criar Nova Equipe</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleCreate} className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nome da Equipe</Label>
                            <Input
                                id="name"
                                value={teamName}
                                onChange={(e) => setTeamName(e.target.value)}
                                className="bg-gray-800 border-gray-700 text-white"
                                placeholder="Equipe de Vendas"
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 text-white mt-2">
                            Criar Equipe
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Manage Members Modal */}
            <Dialog open={isManageOpen} onOpenChange={setIsManageOpen}>
                <DialogContent className="bg-gray-900 border-gray-800 text-white">
                    <DialogHeader>
                        <DialogTitle>Adicionar Membro - {selectedTeam?.name}</DialogTitle>
                        <DialogDescription className="text-gray-400">
                            Selecione um usuário para adicionar a esta equipe.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="user">Usuário</Label>
                            <select
                                id="user"
                                value={selectedUserId}
                                onChange={(e) => setSelectedUserId(e.target.value)}
                                className="flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-600"
                            >
                                <option value="">Selecione um usuário...</option>
                                {availableUsers.map(user => (
                                    <option key={user.id} value={user.id}>
                                        {user.name} ({user.email})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <Button onClick={handleAssignUser} className="w-full bg-violet-600 hover:bg-violet-700 text-white mt-2">
                            Adicionar à Equipe
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
