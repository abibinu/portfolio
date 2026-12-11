import "./styles/Work.css";

interface Props {
  index: string;
  title: string;
  image: string;
  alt: string;
  diagramLabel: string;
}

const WorkImage = ({ index, image, alt, diagramLabel }: Props) => {
  return (
    <div className="work-preview-frame">
      <div className="work-preview-topbar">
        <span className="mono-label work-preview-code">
          FIG.{index} · {diagramLabel}
        </span>
        <span className="work-preview-dots" aria-hidden="true">
          <i />
          <i />
        </span>
      </div>
      <div className="work-preview-media">
        <img src={image} alt={alt} loading="lazy" />
        <div className="work-preview-grid-overlay" aria-hidden="true">
          <span className="work-crosshair work-crosshair-tl" />
          <span className="work-crosshair work-crosshair-br" />
        </div>
      </div>
    </div>
  );
};

export default WorkImage;
