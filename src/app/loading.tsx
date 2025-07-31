
import { HeartPulse } from 'lucide-react';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex items-center space-x-4">
        <HeartPulse className="h-16 w-16 animate-pulse text-primary" />
        <div className="text-center">
            <h1 className="text-3xl font-headline">Loading...</h1>
            <p className="text-muted-foreground">Preparing your space for reflection.</p>
        </div>
      </div>
    </div>
  );
}
