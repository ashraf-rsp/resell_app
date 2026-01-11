'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Database,
  Users,
  Settings,
  LogOut,
  Package2,
  FileText,
} from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { SheetTitle } from '@/components/ui/sheet';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/sales-records', label: 'Sales Records', icon: Database },
  { href: '/order-generator', label: 'Order Generator', icon: FileText },
];

const adminItems = [{ href: '/admin/users', label: 'Users', icon: Users }];

type AppSidebarProps = {
  userRole: string;
};

export default function AppSidebar({ userRole }: AppSidebarProps) {
  const pathname = usePathname();
  const isAdmin = userRole === 'Admin';

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <Sidebar>
      <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
            <Package2 className="h-6 w-6 text-primary" />
            <h2 className="text-lg font-semibold font-headline tracking-tight">Resell Ease</h2>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-grow">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={isActive(item.href)}
                  tooltip={item.label}
                  asChild
                >
                  <div>
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        {isAdmin && (
            <>
                <Separator className="my-4" />
                <SidebarMenu>
                    <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Admin</p>
                {adminItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                    <Link href={item.href}>
                        <SidebarMenuButton
                        isActive={isActive(item.href)}
                        tooltip={item.label}
                        asChild
                        >
                        <div>
                            <item.icon />
                            <span>{item.label}</span>
                        </div>
                        </SidebarMenuButton>
                    </Link>
                    </SidebarMenuItem>
                ))}
                </SidebarMenu>
            </>
        )}
      </SidebarContent>
      <SidebarFooter>
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                 <Link href="/">
                    <SidebarMenuButton tooltip="Logout" asChild>
                      <div>
                        <LogOut />
                        <span>Logout</span>
                      </div>
                    </SidebarMenuButton>
                 </Link>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
