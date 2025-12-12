'use client';

import React, { useState, useCallback, useEffect } from 'react';
import ReactFlow, {
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge,
    Connection,
    Edge,
    Node,
    ReactFlowProvider,
    Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import axios from 'axios';

const initialNodes: Node[] = [
    {
        id: 'start',
        type: 'input',
        data: { label: 'Webhook Start' },
        position: { x: 250, y: 5 },
    },
];

const initialEdges: Edge[] = [];

// Custom Node Types (For future expansion)
const nodeTypes = {};

interface FlowEditorProps {
    workflowId: string;
    initialData?: {
        nodes: Node[];
        edges: Edge[];
    };
}

const FlowEditorContent = ({ workflowId, initialData }: FlowEditorProps) => {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialData?.nodes || initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialData?.edges || initialEdges);

    const onConnect = useCallback(
        (params: Connection) => setEdges((eds) => addEdge(params, eds)),
        [setEdges],
    );

    const onSave = async () => {
        try {
            await axios.patch(`http://localhost:3000/workflows/${workflowId}`, {
                nodes,
                edges
            });
            toast.success('Workflow saved successfully');
        } catch (error) {
            toast.error('Failed to save workflow');
            console.error(error);
        }
    };

    const onAddNode = (type: string, label: string) => {
        const id = `${type}-${Date.now()}`;
        const newNode: Node = {
            id,
            type: type === 'action' ? 'default' : type,
            data: { label },
            position: {
                x: Math.random() * 400,
                y: Math.random() * 400
            }
        };
        setNodes((nds) => nds.concat(newNode));
    };

    return (
        <div className="h-[80vh] w-full border rounded-lg bg-white overflow-hidden">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background />
                <Controls />
                <Panel position="top-right" className="flex gap-2">
                    <Button size="sm" onClick={() => onAddNode('action', 'Action Node')}>Add Action</Button>
                    <Button size="sm" onClick={onSave}>Save Workflow</Button>
                </Panel>
            </ReactFlow>
        </div>
    );
};

export default function FlowEditor(props: FlowEditorProps) {
    return (
        <ReactFlowProvider>
            <FlowEditorContent {...props} />
        </ReactFlowProvider>
    );
}
