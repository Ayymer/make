import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "outline-dark" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  children: React.ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-bistre border border-bistre text-foreground px-6 py-2.5 rounded-[2px]",
  outline:
    "border border-[var(--opacity-neutral-15)] text-neutral-darkest px-6 py-2.5 rounded-[2px]",
  "outline-dark":
    "border border-[var(--opacity-neutral-60)] text-neutral-darkest px-6 py-2.5 rounded-[1px]",
  ghost: "text-bistre-lightest gap-3 flex items-center",
};

export function Button({
  variant = "outline",
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center text-base leading-normal transition-opacity hover:opacity-80 cursor-pointer",
    variants[variant],
    className
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
