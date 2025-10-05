// This layout will wrap all pages under /dashboard
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { dashboardNavLinks } from '@/lib/data';
import { LogOut, Settings } from 'lucide-react';
import { Logo } from '@/components/logo';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {dashboardNavLinks.map((link) => (
              <SidebarMenuItem key={link.name}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href}
                >
                  <Link href={link.href}>{link.name}</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className='flex-col-reverse'>
          <div className="flex items-center gap-3 rounded-lg border p-3">
             <Avatar>
                <AvatarFallback>JD</AvatarFallback>
             </Avatar>
             <div className="flex-1">
                <p className="font-semibold text-sm">John Doe</p>
                <p className="text-xs text-muted-foreground">john.doe@email.com</p>
             </div>
             <Button variant="ghost" size="icon" asChild>
                <Link href="/"><LogOut /></Link>
             </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8">
            {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
