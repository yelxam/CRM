import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X } from 'lucide-react';

const WEBHOOK_EVENTS = [
    { id: 'conversation_created', label: 'Conversa Criada (conversation_created)' },
    { id: 'conversation_status_changed', label: 'Status de conversa alterado (conversation_status_changed)' },
    { id: 'conversation_updated', label: 'Conversa Atualizada (conversation_updated)' },
    { id: 'message_created', label: 'Mensagem criada (message_created)' },
    { id: 'message_updated', label: 'Mensagem atualizada (message_updated)' },
    { id: 'webwidget_triggered', label: 'Widget de chat aberto pelo usuário (webwidget_triggered)' },
    { id: 'contact_created', label: 'Contato criado (contact_created)' },
    { id: 'contact_updated', label: 'Contato atualizado (contact_updated)' },
    { id: 'conversation_typing_on', label: 'Status de Digitação ativado (conversation_typing_on)' },
    { id: 'conversation_typing_off', label: 'Status de Digitação desativado (conversation_typing_off)' },
    { id: 'provider_event_received', label: 'Evento do Provedor Recebido (provider_event_received)' },
];

interface WebhookModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => Promise<void>;
    initialData?: any;
}

export function WebhookModal({ isOpen, onClose, onSave, initialData }: WebhookModalProps) {
    const [name, setName] = useState('');
    const [url, setUrl] = useState('');
    const [selectedEvents, setSelectedEvents] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setName(initialData.name || '');
                setUrl(initialData.url || '');
                setSelectedEvents(initialData.events || []);
            } else {
                setName('');
                setUrl('');
                setSelectedEvents(['message_created']); // Default
            }
        }
    }, [isOpen, initialData]);

    const handleToggleEvent = (eventId: string) => {
        setSelectedEvents(curr =>
            curr.includes(eventId)
                ? curr.filter(e => e !== eventId)
                : [...curr, eventId]
        );
    };

    const handleSubmit = async () => {
        if (!name || !url) return;
        setIsLoading(true);
        try {
            await onSave({ name, url, events: selectedEvents });
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-xl bg-gray-900 border-gray-800 text-white max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <div className="flex items-center justify-between">
                        <DialogTitle>{initialData ? 'Editar webhook' : 'Adicionar webhook'}</DialogTitle>
                        {/* Close button handled by Dialog primitive but we can add explicit if needed */}
                    </div>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label>URL do Webhook</Label>
                        <Input
                            value={url}
                            onChange={e => setUrl(e.target.value)}
                            className="bg-gray-800 border-gray-700 text-white"
                            placeholder="https://..."
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Caixa de Entrada</Label>
                        <Select disabled>
                            <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                                <SelectValue placeholder="Padrão" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="default">Padrão</SelectItem>
                            </SelectContent>
                        </Select>
                        <p className="text-xs text-gray-500">Multicanal em breve.</p>
                    </div>

                    <div className="space-y-2">
                        <Label>Nome do Webhook</Label>
                        <Input
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="bg-gray-800 border-gray-700 text-white"
                            placeholder="Ex: Integração N8N"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Eventos</Label>
                        <div className="space-y-2 mt-2">
                            {WEBHOOK_EVENTS.map(ev => (
                                <div key={ev.id} className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id={ev.id}
                                        checked={selectedEvents.includes(ev.id)}
                                        onChange={() => handleToggleEvent(ev.id)}
                                        className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-violet-600 focus:ring-violet-500 focus:ring-offset-gray-900"
                                    />
                                    <label htmlFor={ev.id} className="text-sm text-gray-300 font-medium cursor-pointer select-none">
                                        {ev.label}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={onClose} className="border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800">
                        Cancelar
                    </Button>
                    <Button onClick={handleSubmit} disabled={isLoading} className="bg-blue-600 hover:bg-blue-700 text-white">
                        {isLoading ? 'Salvando...' : (initialData ? 'Atualizar webhook' : 'Criar webhook')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
