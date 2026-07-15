import type { ReactNode } from "react";

export type SocialBrand = "instagram" | "whatsapp";

interface SocialIconButtonProps {
  href: string;
  external?: boolean;
  brand: SocialBrand;
  icon: ReactNode;
  label: string;
  tooltipName: string;
  tooltipHandle: string;
  tooltipAbout: string;
  avatarLetter: string;
}

const BRAND_COLORS: Record<SocialBrand, string> = {
  instagram: "#e6683c",
  whatsapp: "#25D366",
};

export function SocialIconButton({
  href,
  external = false,
  brand,
  icon,
  label,
  tooltipName,
  tooltipHandle,
  tooltipAbout,
  avatarLetter,
}: SocialIconButtonProps) {
  return (
    <a
      className="tooltip-container"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={`${label}: ${tooltipHandle}`}
      style={{ "--brand-color": BRAND_COLORS[brand] } as React.CSSProperties}
    >
      {/* Tooltip flutuante com perfil glassmorphism */}
      <div className="tooltip social-tooltip">
        <div className="profile">
          <div className="user">
            <div className="img">
              <span>{avatarLetter}</span>
            </div>
            <div className="details">
              <div className="name">{tooltipName}</div>
              <div className="about_handle">{tooltipHandle}</div>
            </div>
          </div>
          <div className="about">{tooltipAbout}</div>
        </div>
      </div>

      {/* Ícone com layers que se separam ao hover */}
      <div className="icon social-icon">
        <div className="layer">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="icon-center">{icon}</div>
        <div className={`text text--${brand}`}>{label}</div>
      </div>
    </a>
  );
}
