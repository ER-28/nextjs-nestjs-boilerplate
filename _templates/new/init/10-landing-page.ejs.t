---
to: "<%= includeFrontend ? 'apps/frontend/app/page.tsx' : '' %>"
---
'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-24 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Welcome to your <span className="text-primary">new project</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Get started by editing this page or exploring the available features.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
<% if (hasAuth) { -%>
            <Button size="lg" asChild>
              <Link href="/auth/signup">
                Get started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/auth/login">Sign in</Link>
            </Button>
<% } else { -%>
            <Button size="lg" asChild>
              <Link href="/search">
                Get started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
<% } -%>
          </div>
        </div>
      </section>
    </div>
  );
}
