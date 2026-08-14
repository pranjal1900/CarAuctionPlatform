import { Checkbox } from "@/components/ui/checkbox";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface FilterAdsProps {
  onFilterChange: (filters: {
    approved: boolean;
    notApproved: boolean;
    waiting: boolean;
    date?: Date;
  }) => void;
}

const FilterCheckBox = ({
  id,
  label,
  labelClassName,
  inputClassName,
  onChange,
}: {
  id: string;
  label: string;
  labelClassName?: string;
  inputClassName?: string;
  onChange: (e: any) => void;
}) => {
  return (
    <div className="flex items-center space-x-2 cols-4 pl-4 py-3">
      <Checkbox id={id} className={cn("h-6 w-6", inputClassName)} onChange={onChange} />
      <label
        htmlFor={id}
        className={cn(
          "text-xl font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
          labelClassName
        )}
      >
        {label}
      </label>
    </div>
  );
};
const FilterAds = ({ onFilterChange }: { onFilterChange: (filters: { approved: boolean, rejected: boolean, pending: boolean, date?: Date }) => void }) => {
  const [date, setDate] = useState<Date>();
  const [approved, setApproved] = useState<boolean>(false);
  const [rejected, setRejected] = useState<boolean>(false);
  const [pending, setPending] = useState<boolean>(false);

  // Handle change in filter values and pass them to the parent
  const handleFiltersChange = () => {
    onFilterChange({
      approved,
      rejected,
      pending,
      date,
    });
  };

  // UseEffect to handle changes in checkboxes or date
  useEffect(() => {
    handleFiltersChange();
  }, [approved, rejected, pending, date]);

  return (
    <div className="mt-4 lg:mt-10 shadow-lg py-3">
      <div className="flex flex-col lg:flex-row gap-x-4 lg:divide-x-2">
        <div className="flex items-center space-x-2 cols-4 pl-4 py-3">
          <Checkbox
            id="approved-ads"
            checked={approved}
            onCheckedChange={(checked) => setApproved(!!checked)}
            className="h-6 w-6"
          />
          <label htmlFor="approved-ads" className="text-lg font-normal">
            Show only approved ads
          </label>
        </div>

        <div className="flex items-center space-x-2 cols-4 pl-4 py-3">
          <Checkbox
            id="rejected-ads"
            checked={rejected}
            onCheckedChange={(checked) => setRejected(!!checked)}
            className="h-6 w-6"
          />
          <label htmlFor="rejected-ads" className="text-lg font-normal">
            Show only rejected ads
          </label>
        </div>

        <div className="flex items-center space-x-2 cols-4 pl-4 py-3">
          <Checkbox
            id="pending-ads"
            checked={pending}
            onCheckedChange={(checked) => setPending(!!checked)}
            className="h-6 w-6"
          />
          <label htmlFor="pending-ads" className="text-lg font-normal">
            Show only pending ads
          </label>
        </div>

        
      </div>
    </div>
  );
};

export default FilterAds;
