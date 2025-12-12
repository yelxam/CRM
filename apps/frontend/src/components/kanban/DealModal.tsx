'use client';

import { useState, useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { CreateDealDto, Deal, Stage } from '@crm/types';

interface DealModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: Partial<Deal>) => Promise<void>;
    deal?: Deal;
    stages: Stage[];
}

export function DealModal({ isOpen, onClose, onSave, deal, stages }: DealModalProps) {
    const [title, setTitle] = useState('');
    const [value, setValue] = useState(0);
    const [priority, setPriority] = useState('MEDIUM');
    const [stageId, setStageId] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (deal) {
            setTitle(deal.title);
            setValue(Number(deal.value));
            setPriority(deal.priority);
            setStageId(deal.stageId);
        } else {
            setTitle('');
            setValue(0);
            setPriority('MEDIUM');
            setStageId(stages.length > 0 ? stages[0].id : '');
        }
    }, [deal, isOpen, stages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await onSave({
                title,
                value,
                priority,
                stageId
            });
            onClose();
        } catch (error) {
            console.error('Failed to save deal', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog.Root open={isOpen} onOpenChange={onClose}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
                <Dialog.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg bg-gray-900 text-white border-gray-800">
                    <div className="flex flex-col space-y-1.5 text-center sm:text-left">
                        <Dialog.Title className="text-lg font-semibold leading-none tracking-tight">
                            {deal ? 'Edit Deal' : 'Create Deal'}
                        </Dialog.Title>
                        <Dialog.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none text-gray-400 hover:text-white">
                            <X className="h-4 w-4" />
                            <span className="sr-only">Close</span>
                        </Dialog.Close>
                    </div>
                    <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                        {/* Title */}
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label htmlFor="title" className="text-right text-sm font-medium">Title</label>
                            <input
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="col-span-3 flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                                required
                            />
                        </div>

                        {/* Value */}
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label htmlFor="value" className="text-right text-sm font-medium">Value</label>
                            <input
                                id="value"
                                type="number"
                                value={value}
                                onChange={(e) => setValue(Number(e.target.value))}
                                className="col-span-3 flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                            />
                        </div>

                        {/* Priority */}
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label htmlFor="priority" className="text-right text-sm font-medium">Priority</label>
                            <select
                                id="priority"
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="col-span-3 flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                            >
                                <option value="LOW">Low</option>
                                <option value="MEDIUM">Medium</option>
                                <option value="HIGH">High</option>
                            </select>
                        </div>

                        {/* Stage */}
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label htmlFor="stage" className="text-right text-sm font-medium">Stage</label>
                            <select
                                id="stage"
                                value={stageId}
                                onChange={(e) => setStageId(e.target.value)}
                                className="col-span-3 flex h-10 w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                            >
                                {stages.map(s => (
                                    <option key={s.id} value={s.id}>{s.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-sky-600 text-white hover:bg-sky-700 h-10 px-4 py-2"
                            >
                                {isLoading ? 'Saving...' : 'Save'}
                            </button>
                        </div>
                    </form>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
