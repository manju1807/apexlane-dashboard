import { format } from 'date-fns';
import { CalendarDays } from 'lucide-react';
import { type ComponentProps, useId, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface DateFieldProps {
  label: string;
  value: Date;
  onValueChange: (value: Date) => void;
  disabled: ComponentProps<typeof Calendar>['disabled'];
}

export function DateField({
  label,
  value,
  onValueChange,
  disabled,
}: DateFieldProps) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-sm:space-y-1 sm:flex sm:w-auto sm:items-center sm:gap-1.5">
      <span
        id={`${id}-label`}
        className="block text-[13px] whitespace-nowrap text-muted-foreground"
      >
        {label}
      </span>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            variant="outline"
            size="sm"
            aria-labelledby={`${id}-label ${id}`}
            className="w-full justify-start bg-card font-normal sm:w-auto"
          >
            <CalendarDays className="text-muted-foreground" />
            {format(value, 'd MMM yyyy')}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            required
            autoFocus
            defaultMonth={value}
            selected={value}
            disabled={disabled}
            onSelect={(day) => {
              onValueChange(day);
              setIsOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
