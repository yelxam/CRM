'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    MessageSquare,
    Users as UsersIcon,
    Settings,
    Kanban,
    Bot,
    GitBranch,
    Shield
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

const routes = [
    {
        label: 'Painel',
        icon: LayoutDashboard,
        href: '/dashboard',
        color: 'text-sky-500',
    },
    {
        label: 'Kanban',
        icon: Kanban,
        href: '/dashboard/kanban',
        color: 'text-violet-500',
    },
    {
        label: 'Mensagens',
        icon: MessageSquare,
        href: '/dashboard/messages',
        color: 'text-pink-700',
    },
    {
        label: 'Contatos',
        icon: UsersIcon, // Fixed icon usage
        href: '/dashboard/contacts',
        color: 'text-orange-700',
    },
    {
        label: 'Agentes IA',
        icon: Bot,
        href: '/dashboard/agents',
        color: 'text-emerald-500'
    },
    {
        label: 'Configurações',
        icon: Settings,
        href: '/dashboard/settings',
        color: 'text-gray-300',
    },
    {
        label: 'Automações',
        icon: GitBranch, // Using GitBranch as icon for flows
        href: '/dashboard/automations',
        color: 'text-orange-500',
    },
];

export function Sidebar() {
    const pathname = usePathname();
    const { user } = useAuth();
    const { brandName } = useTheme();

    return (
        <div className="space-y-4 py-4 flex flex-col h-full bg-slate-900 text-white">
            <div className="px-3 py-2 flex-1">
                <Link href="/dashboard" className="flex items-center pl-3 mb-14">
                    <h1 className="text-2xl font-bold">{brandName}</h1>
                </Link>
                <div className="space-y-1">
                    {routes.map((route) => (
                        <Link
                            key={route.href}
                            href={route.href}
                            className={cn(
                                'text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition',
                                pathname === route.href
                                    ? 'text-white bg-white/10'
                                    : 'text-zinc-400'
                            )}
                        >
                            <div className="flex items-center flex-1">
                                <route.icon className={cn('h-5 w-5 mr-3', route.color)} />
                                {route.label}
                            </div>
                        </Link>
                    ))}
                    {user?.role === 'SUPERADMIN' && (
                        <Link
                            href="/dashboard/admin"
                            className={cn(
                                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition",
                                pathname === "/dashboard/admin" ? "bg-purple-500/10 text-purple-400 font-medium" : "text-zinc-400"
                            )}
                        >
                            <div className="flex items-center flex-1">
                                <Shield className="h-5 w-5 mr-3 text-purple-400" />
                                Administração
                            </div>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
