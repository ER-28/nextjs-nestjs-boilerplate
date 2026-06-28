---
to: "<%= includeFrontend ? 'apps/frontend/providers/index.tsx' : '' %>"
---
'use client';

import { ReactNode, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
<% if (hasAuth) { -%>
import { AuthProvider } from '@/lib/auth';
<% } -%>

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
<% if (hasAuth) { -%>
      <AuthProvider>{children}</AuthProvider>
<% } else { -%>
      {children}
<% } -%>
    </QueryClientProvider>
  );
}
