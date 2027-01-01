import Image from 'next/image';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { ShineBorder } from '@/components/magicui/shine-border';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import graphicsImg from '@/custom/assets/graphic-illustration-1.png';
import type { DashboardStats } from '@/services';

interface DriverAnalysisCardProps {
  drivers: DashboardStats['drivers'];
}

export default function DriverAnalysisCard({
  drivers,
}: DriverAnalysisCardProps) {
  const counts = [
    { count: drivers.available, label: 'Available' },
    { count: drivers.offline, label: 'Offline' },
    { count: drivers.onTrip, label: 'On Trip' },
    { count: drivers.total, label: 'Total' },
  ];

  return (
    <Card className="relative border-transparent bg-brand text-brand-foreground @2xl:col-span-2">
      <ShineBorder
        borderWidth={2}
        shineColor={['var(--color-primary-200)', 'var(--color-info-300)']}
      />
      <CardHeader className="gap-1">
        <CardTitle className="text-xl">Voyager Pro Analysis</CardTitle>
        <p className="text-sm">Driver Analysis</p>
      </CardHeader>
      <CardContent className="flex flex-1 items-center justify-between gap-4">
        <dl className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
          {counts.map(({ count, label }) => (
            <div key={label} className="flex items-center gap-3">
              <dt className="order-last text-sm font-medium">{label}</dt>
              <dd className="flex h-8 w-12 shrink-0 items-center justify-center rounded-md bg-black/15 font-medium">
                <NumberTicker value={count} />
              </dd>
            </div>
          ))}
        </dl>
        <Image
          src={graphicsImg}
          alt=""
          preload
          sizes="160px"
          className="h-32 w-auto shrink-0 object-contain sm:h-40"
        />
      </CardContent>
    </Card>
  );
}
