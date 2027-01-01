import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const ALL = 'All';

interface StatusFilterProps {
  statuses: readonly string[];
  value: string | undefined;
  onValueChange: (value: string | undefined) => void;
}

export function StatusFilter({
  statuses,
  value,
  onValueChange,
}: StatusFilterProps) {
  return (
    <Select
      value={value ?? ALL}
      onValueChange={(next) => onValueChange(next === ALL ? undefined : next)}
    >
      <SelectTrigger aria-label="Filter by status" className="w-full sm:w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL}>All statuses</SelectItem>
        {statuses.map((status) => (
          <SelectItem key={status} value={status}>
            {status}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
