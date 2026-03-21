import { Link } from '@inertiajs/react';
import {
    BookOpen,
    FileText,
    LayoutGrid,
    Settings,
    Tag,
    Layers,
    Calendar,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarGroup,
    SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const adminNavItems: NavItem[] = [
    {
        title: 'Resumen General',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Actividades',
        href: '/actividades',
        icon: Calendar,
    },
    {
        title: 'Posts',
        href: '/posts',
        icon: FileText,
    },
    {
        title: 'Categorías',
        href: '/categories',
        icon: Layers,
    },
    {
        title: 'Tags',
        href: '/tags',
        icon: Tag,
    },
];

const settingsNavItems: NavItem[] = [
    {
        title: 'Configuración',
        href: '/settings/profile',
        icon: Settings,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Ver Blog',
        href: '/',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant='floating'>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Administración</SidebarGroupLabel>
                    <NavMain items={adminNavItems} />
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel>Sitio</SidebarGroupLabel>
                    <NavMain items={settingsNavItems} />
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
