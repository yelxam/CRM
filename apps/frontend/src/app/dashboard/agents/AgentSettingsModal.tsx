
'use client';

import { useState, useEffect, FormEvent } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { tenantsApi } from '@/lib/api/tenants';
import { toast } from 'sonner';

interface AgentSettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AgentSettingsModal({ isOpen, onClose }: AgentSettingsModalProps) {
    const [openAiKey, setOpenAiKey] = useState('');
    const [metaAccessToken, setMetaAccessToken] = useState('');
    const [metaPhoneNumberId, setMetaPhoneNumberId] = useState('');
    const [metaWabaId, setMetaWabaId] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    useEffect(() => {
        if (isOpen) {
            fetchSettings();
        }
    }, [isOpen]);

    const fetchSettings = async () => {
        try {
            setIsFetching(true);
            const tenant = await tenantsApi.getMe(); // Assuming this endpoint exists and returns tenant details including keys (masked?)
            // Usually we don't return the full key for security, but for MVP we might.
            // If the key is hidden, we might just leave it blank or show '****'.
            if (tenant.openAiApiKey) setOpenAiKey(tenant.openAiApiKey);
            if (tenant.metaAccessToken) setMetaAccessToken(tenant.metaAccessToken);
            if (tenant.metaPhoneNumberId) setMetaPhoneNumberId(tenant.metaPhoneNumberId);
            if (tenant.metaWabaId) setMetaWabaId(tenant.metaWabaId);
        } catch (error) {
            console.error('Failed to fetch settings', error);
            toast.error('Failed to load settings');
        } finally {
            setIsFetching(false);
        }
    };

    const handleSave = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await tenantsApi.updateMe({
                openAiApiKey: openAiKey,
                metaAccessToken,
                metaPhoneNumberId,
                metaWabaId
            });
            toast.success('Settings saved successfully');
            onClose();
        } catch (error) {
            console.error('Failed to save settings', error);
            toast.error('Failed to save settings');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-gray-900 border-gray-800 text-white sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="text-white">Configure Integrations</DialogTitle>
                </DialogHeader>

                {isFetching ? (
                    <div className="py-4 text-center text-gray-400">Loading settings...</div>
                ) : (
                    <form onSubmit={handleSave} className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <h3 className="text-md font-medium text-emerald-500">OpenAI (AI Agents)</h3>
                            <label htmlFor="apiKey" className="text-sm font-medium text-gray-200">
                                API Key
                            </label>
                            <input
                                id="apiKey"
                                type="password"
                                value={openAiKey}
                                onChange={(e) => setOpenAiKey(e.target.value)}
                                className="flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                                placeholder="sk-..."
                            />
                            <p className="text-xs text-gray-400">
                                Required for the Auto-Response Agent and Sales Assistant.
                            </p>
                        </div>

                        <div className="grid gap-2 border-t border-gray-800 pt-4">
                            <h3 className="text-md font-medium text-blue-500">WhatsApp (Meta Cloud API)</h3>
                            <div className="grid gap-2">
                                <label htmlFor="metaAccessToken" className="text-sm font-medium text-gray-200">
                                    Access Token (Permanent)
                                </label>
                                <input
                                    id="metaAccessToken"
                                    type="password"
                                    value={metaAccessToken}
                                    onChange={(e) => setMetaAccessToken(e.target.value)}
                                    className="flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                                    placeholder="EAA..."
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <label htmlFor="metaPhoneNumberId" className="text-sm font-medium text-gray-200">
                                        Phone Number ID
                                    </label>
                                    <input
                                        id="metaPhoneNumberId"
                                        type="text"
                                        value={metaPhoneNumberId}
                                        onChange={(e) => setMetaPhoneNumberId(e.target.value)}
                                        className="flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                                        placeholder="123456789..."
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <label htmlFor="metaWabaId" className="text-sm font-medium text-gray-200">
                                        WhatsApp Business Account ID
                                    </label>
                                    <input
                                        id="metaWabaId"
                                        type="text"
                                        value={metaWabaId}
                                        onChange={(e) => setMetaWabaId(e.target.value)}
                                        className="flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                                        placeholder="123456789..."
                                    />
                                </div>
                            </div>
                            <p className="text-xs text-gray-400">
                                Required for official WhatsApp integration.
                            </p>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-700 h-10 px-4 py-2 disabled:opacity-50 transition-colors"
                            >
                                {isLoading ? 'Saving...' : 'Save Configuration'}
                            </button>
                        </div>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
}
