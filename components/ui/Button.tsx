import { Link } from "@/i18n/navigation";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "link";

const styles: Record<Variant, string> = {
  primary:
    "inline-flex min-h-11 items-center justify-center rounded px-6 text-sm font-medium text-white bg-intel-primary hover:bg-intel-primary-hover hover:-translate-y-0.5 transition-all duration-150",
  secondary:
    "inline-flex min-h-11 items-center justify-center rounded px-6 text-sm font-medium text-intel-primary border border-intel-primary bg-white hover:bg-intel-primary hover:text-white transition-all duration-150",
  link: "inline-flex items-center text-intel-primary font-medium hover:underline hover:text-[#0068b5]",
};

type Props = ComponentProps<typeof Link> & {
  variant?: Variant;
  children: ReactNode;
  external?: boolean;
  href: string;
};

export function Button({ variant = "primary", className = "", children, external, href, ...rest }: Props) {
  const cls = `${styles[variant]} ${className}`;

  if (external || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} {...(rest as ComponentProps<"a">)}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
