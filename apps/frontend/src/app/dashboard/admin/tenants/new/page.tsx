'use client';

import { useState } from 'react';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewTenantPage() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [slug, setSlug] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const generatedSlug = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
            await api.post('/tenants', { name, slug: generatedSlug });
            router.push('/dashboard/admin');
        } catch (error) {
            console.error('Failed to create tenant', error);
            alert('Erro ao criar empresa. Verifique se o slug é único.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <Link href="/dashboard/admin" className="flex items-center text-sm text-gray-400 hover:text-white transition-colors">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar para Administração
            </Link>

            <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                    <CardTitle className="text-white">Nova Empresa</CardTitle>
                    <CardDescription>Crie uma nova empresa no sistema.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-white">Nome da Empresa</Label>
                            <Input
                                id="name"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);
                                }}
                                className="bg-gray-800 border-gray-700 text-white"
                                placeholder="Minha Empresa Ltda"
                                required
                            />
                        </div>
                        {/* Slug is now auto-generated randomly */}
                        <input type="hidden" value={slug} />
                        <Button type="submit" className="w-full bg-violet-600 hover:bg-violet-700" disabled={loading}>
                            {loading ? 'Criando...' : 'Criar Empresa'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
