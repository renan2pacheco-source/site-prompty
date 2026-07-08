import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  className?: string;
};

type RainbowAnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type RainbowButtonNativeProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type RainbowButtonProps = RainbowAnchorProps | RainbowButtonNativeProps;

export function RainbowButton({ children, className = "", ...props }: RainbowButtonProps) {
  const classes = `magic-button rainbow-button ${className}`.trim();

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a className={classes} href={href} {...anchorProps}>
        <span>{children}</span>
      </a>
    );
  }

  const buttonProps = props as RainbowButtonNativeProps;

  return (
    <button className={classes} type="button" {...buttonProps}>
      <span>{children}</span>
    </button>
  );
}
