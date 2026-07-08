import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";

export type CaseSlide = {
  id: string;
  image: string;
  phoneImage?: string;
  handle?: string;
  caption?: string;
  postLabel?: string;
  stats?: string;
  brand: string;
  brandShort: string;
  headline: string;
  ctaLabel: string;
  accent: string;
  navIcon: "home" | "fork" | "dumbbell" | "glasses";
  topTag: string;
};

type Props = {
  slide: CaseSlide;
};

export function MobileUIPreview({ slide }: Props) {
  const style = { "--case-accent": slide.accent } as React.CSSProperties;
  const handle = slide.handle ?? "nucleo.digital";
  const postLabel = slide.postLabel ?? slide.topTag;
  const caption = slide.caption ?? slide.headline;
  const stats = slide.stats ?? "1.2k curtidas";
  const media = slide.phoneImage ?? slide.image;

  return (
    <div className="case-overlay case-overlay--instagram" style={style} aria-hidden="true">
      <header className="case-insta-topbar">
        <div className="case-insta-profile">
          <span className="case-insta-avatar">ND</span>
          <span className="case-insta-profile-copy">
            <strong>@{handle}</strong>
            <span>{postLabel}</span>
          </span>
        </div>
        <button className="case-insta-icon-button" type="button" tabIndex={-1} aria-label="Mais opções">
          <MoreHorizRoundedIcon fontSize="inherit" />
        </button>
      </header>

      <figure className="case-insta-post">
        <img className="case-insta-media" src={media} alt="" />
      </figure>

      <footer className="case-insta-footer">
        <div className="case-insta-actions">
          <span className="case-insta-action-group">
            <button className="case-insta-icon-button" type="button" tabIndex={-1} aria-label="Curtir">
              <FavoriteBorderRoundedIcon fontSize="inherit" />
            </button>
            <button className="case-insta-icon-button" type="button" tabIndex={-1} aria-label="Comentar">
              <ChatBubbleOutlineRoundedIcon fontSize="inherit" />
            </button>
            <button className="case-insta-icon-button" type="button" tabIndex={-1} aria-label="Enviar">
              <SendRoundedIcon fontSize="inherit" />
            </button>
          </span>
          <button className="case-insta-icon-button" type="button" tabIndex={-1} aria-label="Salvar">
            <BookmarkBorderRoundedIcon fontSize="inherit" />
          </button>
        </div>
        <p className="case-insta-stats">{stats}</p>
        <p className="case-insta-caption">
          <strong>@{handle}</strong> {caption}
        </p>
      </footer>
    </div>
  );
}
