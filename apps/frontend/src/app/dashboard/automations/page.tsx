'use client';

import { useState, useCallback, useRef } from 'react';
import ReactFlow, {
    ReactFlowProvider,
    addEdge,
    useNodesState,
    useEdgesState,
    Controls,
    Background,
    MiniMap,
    Connection,
    Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Save, Zap, Bot, MessageSquare, Play } from 'lucide-react';
import { toast } from 'sonner';

// Custom Nodes will go here or imported
import { CustomNode } from '@/components/flow/CustomNode';

const nodeTypes = {
    webhook: CustomNode,
    ai_generate: CustomNode,
    whatsapp_send: CustomNode,
    default: CustomNode
};

export default function AutomationsPage() {
    return (
        <ReactFlowProvider>
            <FlowBuilder />
        </ReactFlowProvider>
    );
}

function FlowBuilder() {
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

    const onConnect = useCallback(
        (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
        [setEdges]
    );

    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow');
            if (typeof type === 'undefined' || !type) {
                return;
            }

            const position = reactFlowInstance.screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });
            const newNode = {
                id: `${type}-${Date.now()}`,
                type: type, // Use the actual type (webhook, ai_generate, etc.)
                position,
                data: { label: `${type} node`, iconType: type },
            };

            setNodes((nds) => nds.concat(newNode));
        },
        [reactFlowInstance, setNodes]
    );

    return (
        <div className="flex h-[calc(100vh-100px)] flex-col">
            <div className="flex justify-between items-center mb-4 px-4">
                <h2 className="text-2xl font-bold text-white">Flow Builder</h2>
                <div className="flex gap-2">
                    <Button className="bg-green-600 hover:bg-green-700"><Save className="w-4 h-4 mr-2" /> Save</Button>
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden border border-gray-800 rounded-lg bg-gray-900">
                {/* Sidebar Palette */}
                <div className="w-64 border-r border-gray-800 p-4 bg-gray-900 overflow-y-auto">
                    <h3 className="text-sm font-semibold text-gray-400 mb-4">Triggers</h3>
                    <div
                        className="p-3 bg-gray-800 rounded mb-2 cursor-move border border-gray-700 hover:border-violet-500 flex items-center gap-2"
                        onDragStart={(event) => event.dataTransfer.setData('application/reactflow', 'webhook')}
                        draggable
                    >
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="text-white text-sm">Webhook</span>
                    </div>

                    <h3 className="text-sm font-semibold text-gray-400 mb-4 mt-6">Actions</h3>
                    <div
                        className="p-3 bg-gray-800 rounded mb-2 cursor-move border border-gray-700 hover:border-violet-500 flex items-center gap-2"
                        onDragStart={(event) => event.dataTransfer.setData('application/reactflow', 'ai_generate')}
                        draggable
                    >
                        <Bot className="w-4 h-4 text-blue-400" />
                        <span className="text-white text-sm">AI Generate</span>
                    </div>
                    <div
                        className="p-3 bg-gray-800 rounded mb-2 cursor-move border border-gray-700 hover:border-violet-500 flex items-center gap-2"
                        onDragStart={(event) => event.dataTransfer.setData('application/reactflow', 'whatsapp_send')}
                        draggable
                    >
                        <MessageSquare className="w-4 h-4 text-green-500" />
                        <span className="text-white text-sm">Send WhatsApp</span>
                    </div>
                </div>

                {/* Canvas */}
                <div className="flex-1 h-full" ref={reactFlowWrapper}>
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        onInit={setReactFlowInstance}
                        onDrop={onDrop}
                        onDragOver={onDragOver}
                        nodeTypes={nodeTypes}
                        fitView
                        className="bg-gray-950"
                    >
                        <Controls />
                        <MiniMap style={{ background: '#1f2937' }} nodeColor={() => '#6366f1'} />
                        <Background color="#374151" gap={16} />
                    </ReactFlow>
                </div>
            </div>
        </div>
    );
}
