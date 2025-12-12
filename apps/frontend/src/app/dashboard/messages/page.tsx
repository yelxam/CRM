'use client';

import { useEffect, useState, useRef } from 'react';
import api from '@/lib/axios';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, User as UserIcon, Phone } from 'lucide-react';
import { Contact, Message } from '@crm/types';
import { useAuth } from '@/context/AuthContext';

interface Conversation extends Contact {
    messages: Message[];
}

export default function MessagesPage() {
    const { user } = useAuth();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [selectedContact, setSelectedContact] = useState<Conversation | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Fetch conversations
    useEffect(() => {
        fetchConversations();
    }, []);

    // Fetch messages when contact selected
    useEffect(() => {
        if (selectedContact) {
            fetchMessages(selectedContact.id);
        }
    }, [selectedContact]);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const fetchConversations = async () => {
        try {
            const res = await api.get('/messages/conversations');
            setConversations(res.data);
            if (res.data.length > 0 && !selectedContact) {
                setSelectedContact(res.data[0]);
            }
        } catch (error) {
            console.error('Failed to fetch conversations', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchMessages = async (contactId: string) => {
        try {
            const res = await api.get(`/messages/${contactId}`);
            setMessages(res.data);
        } catch (error) {
            console.error('Failed to fetch messages', error);
        }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedContact) return;

        try {
            const tempId = Math.random().toString();
            // Optimistic update
            const optimisticMsg: Message = {
                id: tempId,
                content: newMessage,
                direction: 'OUTBOUND',
                status: 'SENT',
                channel: 'WHATSAPP',
                contactId: selectedContact.id,
                userId: user?.id,
                createdAt: new Date(),
                updatedAt: new Date()
            };
            setMessages(prev => [...prev, optimisticMsg]);
            setNewMessage('');

            await api.post('/messages', {
                contactId: selectedContact.id,
                content: optimisticMsg.content
            });

            // Refresh to get real ID and status
            fetchMessages(selectedContact.id);
            fetchConversations(); // Update last message snippet
        } catch (error) {
            console.error('Failed to send message', error);
        }
    };

    if (isLoading) return <div className="text-white">Carregando conversas...</div>;

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-4">
            {/* Sidebar List */}
            <Card className="w-1/3 bg-gray-900 border-gray-800 flex flex-col">
                <div className="p-4 border-b border-gray-800">
                    <h2 className="text-lg font-semibold text-white">Chats</h2>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {conversations.length === 0 && (
                        <div className="p-4 text-center text-gray-500 text-sm">
                            Nenhuma conversa. Inicie em Contatos.
                        </div>
                    )}
                    {conversations.map(conv => (
                        <div
                            key={conv.id}
                            onClick={() => setSelectedContact(conv)}
                            className={`p-4 border-b border-gray-800 cursor-pointer hover:bg-gray-800/50 transition-colors ${selectedContact?.id === conv.id ? 'bg-gray-800' : ''}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <span className="font-medium text-white">{conv.name}</span>
                                <span className="text-xs text-gray-500">
                                    {conv.messages[0] && new Date(conv.messages[0].createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                            <p className="text-sm text-gray-400 truncate">
                                {conv.messages[0]?.content || 'Sem mensagens'}
                            </p>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Chat Window */}
            <Card className="flex-1 bg-gray-900 border-gray-800 flex flex-col">
                {selectedContact ? (
                    <>
                        {/* Header */}
                        <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-violet-900/50 flex items-center justify-center text-violet-300">
                                    <UserIcon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">{selectedContact.name}</h3>
                                    <p className="text-xs text-gray-400 flex items-center gap-1">
                                        <Phone className="h-3 w-3" /> {selectedContact.phone || 'Sem telefone'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-950/30">
                            {messages.map(msg => {
                                const isMe = msg.direction === 'OUTBOUND';
                                return (
                                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm ${isMe
                                            ? 'bg-violet-600 text-white rounded-br-none'
                                            : 'bg-gray-800 text-gray-200 rounded-bl-none'
                                            }`}>
                                            <p>{msg.content}</p>
                                            <span className={`text-[10px] block text-right mt-1 opacity-70`}>
                                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-gray-800">
                            <form onSubmit={handleSendMessage} className="flex gap-2">
                                <Input
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type a message..."
                                    className="bg-gray-800 border-gray-700 text-white focus-visible:ring-violet-500"
                                />
                                <Button type="submit" size="icon" className="bg-violet-600 hover:bg-violet-700 text-white">
                                    <Send className="h-4 w-4" />
                                </Button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-500">
                        Selecione uma conversa para começar
                    </div>
                )}
            </Card>
        </div>
    );
}
