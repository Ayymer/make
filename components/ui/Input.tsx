import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  dark?: boolean;
}

export function Input({ className, dark, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full px-3 py-2 text-base leading-normal border rounded-[2px] outline-none transition-colors duration-200",
        dark
          ? "bg-[var(--opacity-white-5)] border-[var(--opacity-white-15)] text-[var(--opacity-white-60)] placeholder:text-[var(--opacity-white-60)] focus:border-[var(--opacity-white-60)]"
          : "bg-[var(--opacity-neutral-5)] border-[var(--opacity-neutral-15)] text-[var(--opacity-neutral-60)] placeholder:text-[var(--opacity-neutral-60)] focus:border-bistre/40",
        className
      )}
      {...props}
    />
  );
}
