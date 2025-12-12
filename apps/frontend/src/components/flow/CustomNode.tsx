
import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Zap, Bot, MessageSquare, MoreHorizontal } from 'lucide-react';

const icons = {
    webhook: Zap,
    ai_generate: Bot,
    whatsapp_send: MessageSquare,
    default: MoreHorizontal
};

const colors = {
    webhook: 'border-yellow-500 bg-yellow-500/10 text-yellow-500',
    ai_generate: 'border-blue-400 bg-blue-400/10 text-blue-400',
    whatsapp_send: 'border-green-500 bg-green-500/10 text-green-500',
    default: 'border-gray-500 bg-gray-500/10 text-gray-500'
};

export const CustomNode = memo(({ data, type }: NodeProps) => {
    const Icon = icons[data.iconType as keyof typeof icons] || icons.default;
    const colorClass = colors[data.iconType as keyof typeof colors] || colors.default;

    return (
        <div className={`px-4 py-2 shadow-md rounded-md bg-gray-900 border-l-4 min-w-[150px] ${colorClass.split(' ')[0]} border-y border-r border-gray-700`}>
            <div className="flex items-center">
                <div className={`rounded-full p-1 mr-2 ${colorClass}`}>
                    <Icon className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-gray-200">{data.label}</div>
            </div>

            {/* Inputs */}
            {type !== 'webhook' && <Handle type="target" position={Position.Left} className="w-3 h-3 bg-gray-500" />}

            {/* Outputs */}
            <Handle type="source" position={Position.Right} className="w-3 h-3 bg-gray-500" />
        </div>
    );
});
