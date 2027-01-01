import Image from 'next/image';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { ShineBorder } from '@/components/magicui/shine-border';
import { Card } from '@/components/ui/card';
import graphicsImg from '@/custom/assets/graphic-illustration-1.png';
import type { DashboardStats } from '@/services';

interface DriversHeroProps {
  drivers: DashboardStats['drivers'];
}

export function DriversHero({ drivers }: DriversHeroProps) {
  const counts = [
    { count: drivers.onTrip, label: 'On trip' },
    { count: drivers.available, label: 'Available' },
    { count: drivers.offline, label: 'Offline' },
    { count: drivers.total, label: 'Total drivers' },
  ];

  return (
    <Card className="relative flex-row items-center justify-between gap-4 overflow-hidden border-transparent bg-linear-to-r from-brand from-45% to-brand-end p-5 text-brand-foreground sm:max-md:col-span-2 md:col-span-12 md:p-6 xl:col-span-5 xl:p-5 short:px-4 short:py-3">
      <ShineBorder
        borderWidth={2}
        shineColor={['var(--color-primary-200)', 'var(--color-info-300)']}
      />
      <div className="min-w-0">
        <h2 className="text-xl/7 font-semibold md:text-2xl/8 xl:text-xl/6.5">
          {drivers.onTrip} of {drivers.total} drivers are on the road
        </h2>
        <dl className="mt-5 grid justify-start gap-x-5 gap-y-2.5 sm:grid-cols-[auto_auto] md:grid-cols-[repeat(4,auto)] xl:mt-4 xl:grid-cols-[auto_auto] xl:gap-x-4 xl:gap-y-2 short:mt-2.5">
          {counts.map(({ count, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <dt className="order-last text-sm font-medium max-[1399px]:text-[13px]">
                {label}
              </dt>
              <dd className="flex h-8 w-10 shrink-0 items-center justify-center rounded-md bg-black/20 text-base font-semibold">
                <NumberTicker value={count} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Image
        src={graphicsImg}
        alt=""
        preload
        sizes="160px"
        className="-mr-3 h-auto w-28 shrink-0 md:mr-0 md:w-40 xl:w-37 xl:max-[1399px]:w-29"
      />
    </Card>
  );
}
