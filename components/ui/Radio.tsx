import { cn } from "@/lib/utils";

interface RadioProps {
  checked?: boolean;
  onChange?: () => void;
  label: string;
  description?: string;
  id?: string;
}

export function Radio({ checked, onChange, label, description, id }: RadioProps) {
  return (
    <button
      type="button"
      id={id}
      onClick={onChange}
      className="flex gap-3 items-start w-full text-left"
    >
      <span
        className={cn(
          "mt-1 shrink-0 size-[18px] rounded-full border border-[var(--opacity-neutral-15)] bg-[var(--opacity-neutral-5)]",
          checked && "border-bistre bg-bistre"
        )}
      />
      <span className="flex flex-col gap-1">
        <span className="text-large text-neutral-darkest">{label}</span>
        {description && (
          <span className="text-medium text-neutral-darkest">{description}</span>
        )}
      </span>
    </button>
  );
}
