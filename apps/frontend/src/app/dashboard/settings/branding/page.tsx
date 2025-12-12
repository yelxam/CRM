'use client';

import { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function BrandingSettingsPage() {
    const { brandName, primaryColor, setBranding } = useTheme();
    const [name, setName] = useState(brandName);
    const [color, setColor] = useState(primaryColor);

    const handleSave = () => {
        setBranding(name, color);
        // Here we would also save to Backend API
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Configurações de Marca</h1>
            <Card className="max-w-md">
                <CardHeader>
                    <CardTitle>Personalização White-label</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label>Nome da Marca</label>
                        <Input value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <label>Cor Primária (Hex)</label>
                        <div className="flex gap-2">
                            <Input type="color" className="w-12 h-10 p-1" value={color} onChange={(e) => setColor(e.target.value)} />
                            <Input value={color} onChange={(e) => setColor(e.target.value)} />
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSave}>Salvar Alterações</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
