'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search as SearchIcon } from 'lucide-react';
import { api } from '@/lib/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function SearchPage() {
  const [q, setQ] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['search', searchQuery],
    queryFn: () => api.get<{ results: unknown[] }>(`/search?q=${encodeURIComponent(searchQuery)}`),
    enabled: searchQuery.length >= 2,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(q);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Search</h1>
        <p className="text-muted-foreground">Search across the application</p>
      </div>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="relative max-w-xl">
          <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="pl-9 pr-20"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <Button
            type="submit"
            size="sm"
            className="absolute right-1 top-1/2 -translate-y-1/2"
            disabled={q.length < 2}
          >
            Search
          </Button>
        </div>
      </form>

      {!searchQuery ? (
        <p className="text-sm text-muted-foreground">
          Enter at least 2 characters to search.
        </p>
      ) : isLoading ? (
        <p className="text-sm text-muted-foreground">Searching...</p>
      ) : data ? (
        <div className="text-sm text-muted-foreground">
          Results will appear here.
        </div>
      ) : (
        <div className="text-center py-12">
          <SearchIcon className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-2 text-sm text-muted-foreground">
            No results for &quot;{searchQuery}&quot;
          </p>
        </div>
      )}
    </div>
  );
}
