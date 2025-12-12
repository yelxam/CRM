'use client';

import { Draggable } from '@hello-pangea/dnd';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Deal } from '@crm/types';
import { cn } from '@/lib/utils';
import { Badge } from 'lucide-react'; // Placeholder, we might want a real badge component later

interface KanbanCardProps {
    deal: Deal;
    index: number;
    onClick?: () => void;
}

export function KanbanCard({ deal, index, onClick }: KanbanCardProps) {
    return (
        <Draggable draggableId={deal.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={provided.draggableProps.style}
                    className="mb-3"
                >
                    <Card className={cn(
                        "cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow",
                        snapshot.isDragging ? "shadow-lg ring-2 ring-primary/20 rotate-2" : ""
                    )}>
                        <CardHeader className="p-4 pb-2">
                            <CardTitle className="text-sm font-medium leading-none">
                                {deal.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-2">
                            <div className="flex justify-between items-center text-xs text-muted-foreground">
                                <span>${deal.value.toLocaleString()}</span>
                                <span className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase",
                                    deal.priority === 'HIGH' ? "bg-red-100 text-red-700" :
                                        deal.priority === 'LOW' ? "bg-slate-100 text-slate-700" :
                                            "bg-amber-100 text-amber-700"
                                )}>
                                    {deal.priority}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </Draggable>
    );
}
