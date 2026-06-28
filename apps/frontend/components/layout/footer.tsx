import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between">
        <Link href="/" className="text-sm font-medium">
          App
        </Link>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} App
        </p>
      </div>
    </footer>
  );
}
