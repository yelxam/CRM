'use client';

import WhatsAppConnection from '@/components/settings/WhatsAppConnection';

export default function WhatsAppSettingsPage() {
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Configurações do WhatsApp</h1>
            <div className="max-w-md">
                <WhatsAppConnection />
            </div>
        </div>
    );
}
