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
    <div className="w-full space-y-1 sm:w-auto">
      <span id={`${id}-label`} className="block text-sm">
        {label}
      </span>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            variant="outline"
            aria-labelledby={`${id}-label ${id}`}
            className="w-full justify-start font-normal sm:w-52"
          >
            <CalendarDays className="text-muted-foreground" />
            {format(value, 'PPP')}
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
