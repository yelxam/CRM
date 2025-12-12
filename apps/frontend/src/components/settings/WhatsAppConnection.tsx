'use client';

import { useState, useEffect } from 'react';
import QRCode from 'react-qr-code';
// import { Button } from '@/components/ui/button'; // Assuming shadcn, fall back to standard if issues

export default function WhatsAppConnection() {
    const [status, setStatus] = useState('DISCONNECTED');
    const [qrCode, setQrCode] = useState<string | null>(null);
    const [tenantId] = useState('default-tenant'); // Hardcoded for demo

    const connect = async () => {
        try {
            await fetch(`http://localhost:3000/whatsapp/connect/${tenantId}`, { method: 'POST' });
            setStatus('CONNECTING');
        } catch (e) {
            console.error('Connection failed', e);
        }
    };

    const disconnect = async () => {
        await fetch(`http://localhost:3000/whatsapp/disconnect/${tenantId}`, { method: 'POST' });
        setStatus('DISCONNECTED');
        setQrCode(null);
    };

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (status === 'CONNECTING' || status === 'CONNECTED') {
            interval = setInterval(async () => {
                const res = await fetch(`http://localhost:3000/whatsapp/status/${tenantId}`);
                const data = await res.json();
                setStatus(data.status);
                setQrCode(data.qrCode);
                if (data.status === 'CONNECTED') {
                    // Stop polling or slow down
                }
            }, 2000);
        }
        return () => clearInterval(interval);
    }, [status, tenantId]);

    return (
        <div className="flex flex-col items-center justify-center space-y-4 p-6 border rounded-lg bg-white shadow-sm">
            <h2 className="text-xl font-semibold">Conexão WhatsApp</h2>

            {/* Since Status values come from backend/state (DISCONNECTED, CONNECTING, CONNECTED), 
                we might want to map them or just translate the label "Status:"
                I'll map the display text for better UX if possible, or just the label. 
                Let's map them inline for simplicity or just translate label now. */}
            <div className="text-sm font-medium">Status:
                <span className={status === 'CONNECTED' ? 'text-green-600' : 'text-yellow-600'}> {status === 'CONNECTED' ? 'CONECTADO' : status === 'CONNECTING' ? 'CONECTANDO' : 'DESCONECTADO'}</span>
            </div>

            {qrCode && (
                <div className="p-4 border rounded bg-white">
                    <QRCode value={qrCode} size={256} />
                    <p className="mt-2 text-center text-xs text-muted-foreground">Escaneie com o WhatsApp</p>
                </div>
            )}

            {status === 'DISCONNECTED' && (
                <button onClick={connect} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                    Conectar WhatsApp
                </button>
            )}

            {status === 'CONNECTED' && (
                <button onClick={disconnect} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                    Desconectar
                </button>
            )}

            {status === 'CONNECTING' && !qrCode && (
                <div className="flex items-center space-x-2">
                    <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full"></div>
                    <span>Gerando QRCode...</span>
                </div>
            )}
        </div>
    );
}
