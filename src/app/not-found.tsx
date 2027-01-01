import { Home, MapPinOff } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

export default function NotFound() {
  return (
    <main className="reveal grid min-h-svh place-items-center p-4">
      <Card className="w-full max-w-md">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MapPinOff />
            </EmptyMedia>
            <EmptyTitle>404 - Not found</EmptyTitle>
            <EmptyDescription>
              The page you are looking for does not exist or has been moved.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="brand" asChild>
              <Link href="/">
                <Home />
                Return to dashboard
              </Link>
            </Button>
          </EmptyContent>
        </Empty>
      </Card>
    </main>
  );
}
