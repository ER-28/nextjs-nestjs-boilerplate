import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface AdminListHeaderProps {
  title: string;
  description?: string;
  count?: number;
  newLabel?: string;
  newHref?: string;
}

export function AdminListHeader({
  title,
  description,
  count,
  newLabel,
  newHref,
}: AdminListHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-muted-foreground">
          {count !== undefined ? `${count} ${title.toLowerCase()}` : description}
        </p>
      </div>
      {newHref && (
        <Button asChild>
          <Link href={newHref}>
            <Plus className="mr-2 h-4 w-4" /> {newLabel || 'Nouveau'}
          </Link>
        </Button>
      )}
    </div>
  );
}

interface AdminSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function AdminSearchInput({
  value,
  onChange,
  placeholder = 'Rechercher...',
}: AdminSearchInputProps) {
  return (
    <div className="relative max-w-sm mb-6">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        placeholder={placeholder}
        className="pl-9"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
