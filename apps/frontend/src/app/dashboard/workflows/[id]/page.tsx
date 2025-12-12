'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'next/navigation';
import FlowEditor from '@/components/workflows/FlowEditor';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function WorkflowEditorPage() {
    const params = useParams();
    const id = params.id as string;
    const [workflow, setWorkflow] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        const fetchWorkflow = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/workflows/${id}`);
                setWorkflow(res.data);
            } catch (error) {
                console.error('Failed to load workflow', error);
            } finally {
                setLoading(false);
            }
        };
        fetchWorkflow();
    }, [id]);

    if (loading) {
        return <div className="p-8"><Skeleton className="h-[500px] w-full" /></div>;
    }

    if (!workflow) {
        return <div className="p-8">Workflow not found</div>;
    }

    return (
        <div className="flex flex-col h-full gap-4 p-4">
            <h1 className="text-2xl font-bold">{workflow.name}</h1>
            <FlowEditor
                workflowId={id}
                initialData={{
                    nodes: workflow.nodes || [],
                    edges: workflow.edges || []
                }}
            />
        </div>
    );
}
