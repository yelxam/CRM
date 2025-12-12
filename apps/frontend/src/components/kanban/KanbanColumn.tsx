'use client';

import { Droppable } from '@hello-pangea/dnd';
import { Stage, Deal } from '@crm/types';
import { KanbanCard } from './KanbanCard';
import { cn } from '@/lib/utils';

interface KanbanColumnProps {
    stage: Stage;
    deals: Deal[];
    onDealClick: (deal: Deal) => void;
}

export function KanbanColumn({ stage, deals, onDealClick }: KanbanColumnProps) {
    return (
        <div className="flex flex-col w-80 shrink-0">
            <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="font-semibold text-sm text-slate-500 uppercase tracking-wider">
                    {stage.name}
                </h3>
                <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                    {deals.length}
                </span>
            </div>

            <Droppable droppableId={stage.id}>
                {(provided, snapshot) => (
                    <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className={cn(
                            "flex-1 bg-slate-50/50 rounded-xl p-2 min-h-[500px] transition-colors",
                            snapshot.isDraggingOver ? "bg-slate-100/80" : ""
                        )}
                    >
                        {deals.map((deal, index) => (
                            <KanbanCard
                                key={deal.id}
                                deal={deal}
                                index={index}
                                onClick={() => onDealClick(deal)}
                            />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
}
