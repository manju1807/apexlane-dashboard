import { MapPin } from 'lucide-react';
import { IconTile } from '@/components/common/icon-tile';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { Card, CardContent } from '@/components/ui/card';
import { TrendArea } from './lazy-charts';

export default function LocationStatsCard({ total }: { total: number }) {
  return (
    <Card className="overflow-hidden pb-0">
      <CardContent className="space-y-2">
        <IconTile icon={MapPin} tone="success" />
        <p className="text-4xl font-semibold">
          <NumberTicker value={total} />
        </p>
        <p className="text-xs text-muted-foreground">All Locations</p>
      </CardContent>
      <div className="mt-auto h-24" aria-hidden="true">
        <TrendArea />
      </div>
    </Card>
  );
}
