
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default function Loading() {
  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8 animate-pulse">
      {/* Title Skeleton */}
      <div className="text-center space-y-3">
        <Skeleton className="h-12 w-3/4 mx-auto rounded-lg" />
        <Skeleton className="h-6 w-1/2 mx-auto rounded-lg" />
      </div>

      {/* Mood Card Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/2 mb-2 rounded-lg" />
          <Skeleton className="h-4 w-3/4 rounded-lg" />
        </CardHeader>
        <CardContent>
          <div className="flex justify-center space-x-4">
            <Skeleton className="h-24 w-24 rounded-lg" />
            <Skeleton className="h-24 w-24 rounded-lg" />
            <Skeleton className="h-24 w-24 rounded-lg" />
          </div>
        </CardContent>
      </Card>

      {/* Main Grid Skeleton */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Chart Skeleton */}
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-3/4 mb-2 rounded-lg" />
            <Skeleton className="h-4 w-1/2 rounded-lg" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-64 w-full rounded-lg" />
          </CardContent>
        </Card>

        {/* Side Cards Skeleton */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-2/3 rounded-lg" />
              <Skeleton className="h-4 w-full mt-1 rounded-lg" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-10 w-full rounded-lg" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-2/3 rounded-lg" />
              <Skeleton className="h-4 w-full mt-1 rounded-lg" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-10 w-full rounded-lg" />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Reviews Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/3 mb-4 rounded-lg" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start gap-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/4 rounded-lg" />
              <Skeleton className="h-4 w-full rounded-lg" />
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/4 rounded-lg" />
              <Skeleton className="h-4 w-full rounded-lg" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
