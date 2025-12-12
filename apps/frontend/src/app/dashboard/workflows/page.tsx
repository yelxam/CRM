'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Plus } from 'lucide-react';
// Assuming Button is available in common UI components, if not standard button.
// I will check for button availability or use standard HTML for now to be safe, but usually it's in components/ui/button
// Based on file list, I don't see components/ui listed explicitly in open files but usually they exist. 
// I'll try to use standard Tailwind classes first to avoid import errors, or valid imports if I'm sure.
// User has shadcn/ui likely (radix-ui deps). I'll assume @/components/ui/button exists.

export default function WorkflowsPage() {
    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Fluxos de Trabalho</h1>
                <Link href="/dashboard/workflows/new" className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
                    <Plus className="mr-2 h-4 w-4" /> Novo Fluxo
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Placeholder for fetching workflows */}
                <Card>
                    <CardHeader>
                        <CardTitle>Mensagem de Boas-vindas</CardTitle>
                        <CardDescription>Acionado novo contato</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link href="/dashboard/workflows/demo" className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
                            Abrir Editor
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
