'use client';

import { useEffect, useState } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import api from '@/lib/axios';
import { Pipeline, Deal } from '@crm/types';
import { KanbanColumn } from './KanbanColumn';
import { DealModal } from './DealModal';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function KanbanBoard() {
    const [pipeline, setPipeline] = useState<Pipeline | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            // Fetch pipelines
            const res = await api.get<Pipeline[]>('/kanban/pipelines');
            if (res.data.length > 0) {
                setPipeline(res.data[0]);
            } else {
                // Create default pipeline if none exists
                const newPipeline = await api.post<Pipeline>('/kanban/pipelines', { name: 'Sales Pipeline' });
                // Refetch to get the full structure with stages
                const res2 = await api.get<Pipeline[]>('/kanban/pipelines');
                setPipeline(res2.data[0]);
            }
        } catch (error) {
            console.error('Failed to fetch pipeline', error);
        } finally {
            setLoading(false);
        }
    };

    const onDragEnd = async (result: DropResult) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        // Optimistic Update
        const startStageId = source.droppableId;
        const finishStageId = destination.droppableId;

        // Deep clone to avoid mutation issues
        // Note: In a real app we'd use Immer or more robust state management
        const newPipeline = JSON.parse(JSON.stringify(pipeline));
        const startStage = newPipeline.stages.find((s: any) => s.id === startStageId);
        const finishStage = newPipeline.stages.find((s: any) => s.id === finishStageId);

        // Remove from source
        const [movedDeal] = startStage.deals.splice(source.index, 1);

        // Add to destination
        // Update the deal's stageId locally
        movedDeal.stageId = finishStageId;
        finishStage.deals.splice(destination.index, 0, movedDeal);

        setPipeline(newPipeline);

        try {
            // Call API
            await api.patch(`/kanban/deals/${draggableId}`, {
                stageId: finishStageId,
            });
        } catch (error) {
            console.error('Failed to update deal', error);
            // Revert on error (could fetch fresh data)
            fetchData();
        }
    };

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDeal, setEditingDeal] = useState<Deal | undefined>(undefined);

    const handleCreateDeal = () => {
        setEditingDeal(undefined);
        setIsModalOpen(true);
    };

    const handleEditDeal = (deal: Deal) => {
        setEditingDeal(deal);
        setIsModalOpen(true);
    };

    const handleSaveDeal = async (data: any) => {
        try {
            if (editingDeal) {
                // Determine if stage changed separately to standard update
                const isStageChange = data.stageId && data.stageId !== editingDeal.stageId;

                // For now, simple patch. If backend separated deal update vs stage move, we'd handle it.
                // Assuming PATCH /kanban/deals/:id handles all fields or we need separate endpoint.
                // The current controller calls updateDealStage for PATCH. We might need to update the controller.
                // Let's assume we need to fix backend if it only updates stage.
                await api.patch(`/kanban/deals/${editingDeal.id}`, data);
            } else {
                await api.post('/kanban/deals', data);
            }
            fetchData();
        } catch (error) {
            console.error('Failed to save deal', error);
        }
    };

    if (loading) return <div className="text-white">Carregando quadro...</div>;
    if (!pipeline) return <div className="text-white">Nenhum pipeline encontrado.</div>;

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6 px-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white">{pipeline.name}</h2>
                    <p className="text-sm text-gray-400">Gerencie seus negócios e progresso</p>
                </div>
                <Button onClick={handleCreateDeal} className="bg-sky-600 hover:bg-sky-700 text-white">
                    <Plus className="mr-2 h-4 w-4" />
                    Novo Negócio
                </Button>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex flex-1 gap-6 overflow-x-auto pb-4 items-start">
                    {pipeline.stages?.map((stage) => (
                        <KanbanColumn
                            key={stage.id}
                            stage={stage}
                            deals={stage.deals || []}
                            onDealClick={handleEditDeal}
                        />
                    ))}
                </div>
            </DragDropContext>

            <DealModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveDeal}
                deal={editingDeal}
                stages={pipeline.stages || []}
            />
        </div>
    );
}
