import "./styles/Work.css";

export interface PreviewLine {
  prefix: string;
  text: string;
  badge?: string;
}

interface Props {
  index: string;
  diagramLabel: string;
  lines: PreviewLine[];
  footerNote: string;
}

const WorkImage = ({ index, diagramLabel, lines, footerNote }: Props) => {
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
      <div className="work-preview-terminal">
        <div className="work-preview-lines">
          {lines.map((line, i) => (
            <div key={i} className="work-terminal-line">
              <span className="work-terminal-prefix">{line.prefix}</span>
              <span className="work-terminal-text">{line.text}</span>
              {line.badge && (
                <span className="work-terminal-badge">{line.badge}</span>
              )}
            </div>
          ))}
        </div>
        <div className="work-preview-footer">
          <span className="mono-label">{footerNote}</span>
        </div>
      </div>
    </div>
  );
};

export default WorkImage;
