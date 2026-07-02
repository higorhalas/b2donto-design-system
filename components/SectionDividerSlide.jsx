/* SectionDividerSlide.jsx — Numbered section opener.
 *
 * Props:
 *   stepNum  string (e.g. "01")
 *   stepLabel string (e.g. "DIAGNÓSTICO 360°")
 *   title    JSX (e.g. <>Onde a clínica<br/><span className="grad">está hoje.</span></>)
 *   legend   string — small body below
 */
function SectionDividerSlide({ stepNum, stepLabel, title, legend, footer }) {
  return (
    <section className="divider" data-screen-label={`Section · ${stepLabel}`}>
      <div className="step"><span className="num">{stepNum}</span>{stepLabel}</div>
      <h2>{title}</h2>
      {legend && <div className="legend">{legend}</div>}
      {footer}
    </section>
  );
}
