import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-gold text-bg-void font-display font-semibold tracking-[0.06em] border border-accent-gold hover:bg-[#ebbf64] hover:shadow-[0_0_24px_rgba(226,179,84,0.38)] hover:-translate-y-0.5",
  secondary:
    "bg-transparent text-text-starlight font-medium tracking-[0.04em] border border-accent-aether/60 hover:bg-accent-aether/12 hover:border-accent-aether hover:text-white hover:shadow-[0_0_20px_rgba(56,214,196,0.22)] hover:-translate-y-0.5",
  ghost:
    "bg-bg-panel/60 text-text-starlight font-medium border border-border-celestial hover:border-accent-gold/55 hover:bg-bg-panel hover:text-accent-gold",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-2",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-6 py-3.5 text-sm md:text-base gap-2.5",
};

function isLinkProps(props: ButtonProps): props is LinkButtonProps {
  return typeof props.href === "string";
}

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";
  const className = props.className ?? "";

  const baseClass = [
    "inline-flex items-center justify-center rounded-lg select-none cursor-pointer transition-all duration-200 ease-out whitespace-nowrap",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (isLinkProps(props)) {
    const { href, external, children, ...anchorProps } = props;
    delete anchorProps.variant;
    delete anchorProps.size;
    delete anchorProps.className;

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClass}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={baseClass} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { children, ...buttonProps } = props;
  delete buttonProps.variant;
  delete buttonProps.size;
  delete buttonProps.className;

  return (
    <button type="button" className={baseClass} {...buttonProps}>
      {children}
    </button>
  );
}
