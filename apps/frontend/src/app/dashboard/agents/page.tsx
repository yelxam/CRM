
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bot, Lightbulb, Zap, Settings } from 'lucide-react';
import { AgentSettingsModal } from './AgentSettingsModal';

export default function AgentsPage() {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Agentes IA</h2>
                    <p className="text-gray-400">Visualize e configure seus assistentes inteligentes.</p>
                </div>
                <button
                    onClick={() => setIsSettingsOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium transition-colors border border-gray-700"
                >
                    <Settings className="w-4 h-4" />
                    Configurar Credenciais
                </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-gray-900 border-gray-800">
                    <CardHeader className="flex flex-row items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                            <Bot className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-white">Agente de Auto-Resposta</CardTitle>
                            <CardDescription className="text-gray-400">Status: <span className="text-emerald-400 font-medium">Ativo</span></CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-300 mb-4">
                            Responde automaticamente a novas mensagens com base em palavras-chave como "oi", "preço" ou "ajuda".
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-950 p-2 rounded">
                            <Zap className="h-4 w-4 text-yellow-500" />
                            Acionado via Webhook (Simulado)
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800">
                    <CardHeader className="flex flex-row items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                            <Lightbulb className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-white">Assistente de Vendas</CardTitle>
                            <CardDescription className="text-gray-400">Status: <span className="text-emerald-400 font-medium">Ativo</span></CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-300">
                            IA avançada usando OpenAI para qualificar leads e agendar reuniões automaticamente.
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                <h3 className="text-lg font-medium text-white mb-2">Como testar?</h3>
                <p className="text-sm text-gray-400 mb-4">
                    Envie uma requisição POST para o webhook de simulação para ver o agente em ação.
                </p>
                <code className="block bg-black/50 p-3 rounded text-xs text-gray-300 font-mono">
                    POST http://localhost:3001/webhook/whatsapp<br />
                    Content-Type: application/json<br /><br />
                    {'{'}<br />
                    &nbsp;&nbsp;"from": "123456789",<br />
                    &nbsp;&nbsp;"content": "hello price",<br />
                    &nbsp;&nbsp;"tenantId": "YOUR_TENANT_ID"<br />
                    {'}'}
                </code>
            </div>

            <AgentSettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
            />
        </div>
    );
}
