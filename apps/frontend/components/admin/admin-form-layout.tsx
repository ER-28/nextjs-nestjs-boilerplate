import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { LoadingButton } from '@/components/shared/loading-button';

interface AdminFormLayoutProps {
  title: string;
  backHref: string;
  children: React.ReactNode;
  isLoading?: boolean;
}

export function AdminFormLayout({ title, backHref, children, isLoading }: AdminFormLayoutProps) {
  return (
    <div>
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href={backHref}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Retour
        </Link>
      </Button>
      <Card>
        {isLoading ? (
          <Skeleton className="h-96 w-full" />
        ) : (
          <>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>{children}</CardContent>
          </>
        )}
      </Card>
    </div>
  );
}

interface FormActionsProps {
  isPending: boolean;
  label?: string;
  loadingLabel?: string;
}

export function FormActions({
  isPending,
  label = 'Enregistrer',
  loadingLabel = 'Enregistrement...',
}: FormActionsProps) {
  return (
    <LoadingButton type="submit" loading={isPending} loadingText={loadingLabel}>
      <Save className="mr-2 h-4 w-4" />
      {label}
    </LoadingButton>
  );
}
