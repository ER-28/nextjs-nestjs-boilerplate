'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import {
  LayoutDashboard,
  Users,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const adminRole = ['superadmin', 'admin', 'moderator', 'contributor'];

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users', icon: Users, adminOnly: true },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !user || !adminRole.includes(user.role))) {
      router.push('/auth/login');
    }
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading || !user || !adminRole.includes(user.role)) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <Skeleton className="h-8 w-48" />
      </div>
    );
  }

  const visibleNav =
    user.role === 'superadmin' || user.role === 'admin'
      ? navItems
      : navItems.filter((n) => !n.adminOnly);

  return (
    <div className="flex min-h-[80vh]">
      <aside
        className={cn(
          'border-r bg-muted/30 flex flex-col transition-all duration-200',
          collapsed ? 'w-16' : 'w-56',
        )}
      >
        <div className="flex items-center justify-between p-4 border-b">
          {!collapsed && (
            <Link href="/" className="font-bold text-sm">
              App
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            className={cn('h-7 w-7', collapsed && 'mx-auto')}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="flex-1 p-2 space-y-1">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={active ? 'secondary' : 'ghost'}
                  size="sm"
                  className={cn('w-full justify-start gap-3', collapsed && 'justify-center px-0')}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span className="text-sm">{item.label}</span>}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t">
          {!collapsed && <p className="text-xs text-muted-foreground truncate">{user.name}</p>}
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="container mx-auto px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
