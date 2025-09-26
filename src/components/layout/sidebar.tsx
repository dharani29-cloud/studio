'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { FaceGuardLogo } from '@/components/icons';
import { Bot, Image as ImageIcon, FileText, ShieldCheck, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/profile-generator', label: 'Profile Generator', icon: Bot },
  { href: '/dashboard/avatar-generator', label: 'Avatar Generator', icon: ImageIcon },
  { href: '/dashboard/content-simulator', label: 'Content Simulator', icon: FileText },
  { href: '/dashboard/authenticity-analyzer', label: 'Authenticity Analyzer', icon: ShieldCheck },
];

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r">
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <FaceGuardLogo className="h-6 w-6 text-primary" />
            <span className="text-lg">FaceGuard</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                 <SidebarMenuButton 
                  isActive={pathname === item.href}
                  className={cn(pathname === item.href && "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground")}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                 </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
