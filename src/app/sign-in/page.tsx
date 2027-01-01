import { LogIn } from 'lucide-react';
import type { Metadata } from 'next';
import { ThemeToggle } from '@/components/features/theme-toggle';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import LogoSVG from '@/custom/svgs/logo-svg';
import { signIn } from './actions';
import { PixelField } from './pixel-field';

export const metadata: Metadata = { title: 'Sign in | Voyager Pro' };

export default function SignInPage() {
  return (
    <main className="grid min-h-svh items-center p-4 sm:p-8 lg:p-14 short:p-8">
      <Card className="mx-auto size-full max-h-208 max-w-7xl gap-0 overflow-hidden p-0 [--card-shadow:0_4px_12px_rgb(47_43_61/0.1),0_32px_64px_-12px_hsl(var(--gradient-purple-start)/0.45)] md:flex-row dark:[--card-shadow:0_2px_6px_rgb(15_20_34/0.3),0_24px_32px_-24px_rgb(15_20_34/0.7)]">
        <div className="relative flex min-h-40 items-center overflow-hidden bg-linear-to-r from-card from-45% to-brand/85 p-6 md:bg-linear-to-b md:from-25% md:w-1/2 md:items-start md:p-10 lg:p-14">
          <PixelField />
          <p className="pointer-events-none relative max-w-lg max-md:w-3/5 text-xl/7 font-semibold tracking-tight text-balance text-[color-mix(in_oklab,var(--color-brand)_45%,var(--color-foreground))] dark:text-foreground md:text-3xl/10 xl:text-4xl/12">
            Your drivers, vehicles and trips{' '}
            <span className="md:text-brand md:dark:text-[color-mix(in_oklab,var(--color-brand),white_40%)]">
              in one place
            </span>
          </p>
        </div>
        <div className="reveal flex flex-1 flex-col p-6 md:p-10 lg:p-14">
          <div className="flex items-center gap-3 font-semibold">
            <LogoSVG fill="var(--color-brand)" className="size-8 shrink-0" />
            Voyager Pro
            <div className="ml-auto">
              <ThemeToggle />
            </div>
          </div>
          <div className="m-auto w-full max-w-md py-8">
            <h1 className="text-2xl font-semibold md:text-3xl">Sign in</h1>
            <p className="mt-2 text-muted-foreground">
              This is a demo, so the details are filled in for you.
            </p>
            <form action={signIn} className="mt-8 grid gap-5">
              {/* The fields have no name, so the browser never sends what is typed. */}
              <div className="grid gap-1.5">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="demo@example.com"
                  autoComplete="off"
                  className="h-11 md:text-base"
                  required
                />
              </div>
              <div className="grid gap-1.5">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  defaultValue="demo-password"
                  autoComplete="off"
                  className="h-11 md:text-base"
                  required
                />
              </div>
              <Button
                type="submit"
                variant="brand"
                size="lg"
                className="mt-2 h-11 text-base"
              >
                <LogIn />
                Sign in
              </Button>
            </form>
          </div>
        </div>
      </Card>
    </main>
  );
}
