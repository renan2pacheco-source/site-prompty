import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

type ShimmerBaseProps = {
  children: ReactNode;
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  className?: string;
};

type ShimmerAnchorProps = ShimmerBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ShimmerButtonNativeProps = ShimmerBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ShimmerButtonProps = ShimmerAnchorProps | ShimmerButtonNativeProps;

export function ShimmerButton({
  children,
  shimmerColor = "#9feaff",
  shimmerSize = "1px",
  borderRadius = "999px",
  shimmerDuration = "3.2s",
  background = "rgba(5, 5, 5, 0.96)",
  className = "",
  ...props
}: ShimmerButtonProps) {
  const style = {
    "--shimmer-color": shimmerColor,
    "--shimmer-size": shimmerSize,
    "--shimmer-radius": borderRadius,
    "--shimmer-speed": shimmerDuration,
    "--shimmer-bg": background,
  } as CSSProperties;
  const classes = `magic-button shimmer-button ${className}`.trim();
  const content = (
    <>
      <span className="shimmer-button-spark" aria-hidden="true" />
      <span className="shimmer-button-content">{children}</span>
    </>
  );

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a className={classes} href={href} style={style} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = props as ShimmerButtonNativeProps;

  return (
    <button className={classes} type="button" style={style} {...buttonProps}>
      {content}
    </button>
  );
}
