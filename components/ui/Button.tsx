import { cn } from "@/lib/utils";

type ButtonVariant = "link" | "outline" | "primary";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  children: React.ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-bistre border border-bistre text-foreground px-6 py-2.5 rounded-[2px] hover:bg-[#3a261c] active:scale-[0.98]",
  outline:
    "border border-[var(--opacity-neutral-60)] text-neutral-darkest px-6 py-2.5 rounded-[2px] hover:border-bistre/40 active:scale-[0.98]",
  link: "p-0 border-0 bg-transparent no-underline text-inherit active:scale-[0.98]",
};

export function Button({
  variant = "outline",
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const isLink = variant === "link";

  const classes = cn(
    "inline-flex items-center transition-all duration-200 ease-out hover:opacity-80 cursor-pointer",
    isLink ? "gap-4" : "justify-center gap-4 text-base leading-normal",
    variants[variant],
    className
  );

  const content = isLink ? (
    <>
      <span>→</span>
      <span className="underline">{children}</span>
    </>
  ) : (
    children
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
