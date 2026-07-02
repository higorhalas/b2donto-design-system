/* CompareSlide.jsx — Sistema vs sorte (do/don't comparison).
 *
 * Props:
 *   title    JSX — main title
 *   yes      { heading, items: string[] }
 *   no       { heading, items: string[] }
 */
function CompareSlide({ title, yes, no, eyebrow = 'Como a gente trabalha', footer }) {
  return (
    <section className="compare" data-screen-label="Comparativo">
      <div className="slide-eyebrow">{eyebrow}</div>
      <h2 className="slide-title" style={{ fontSize: 64, marginBottom: 0 }}>{title}</h2>
      <div className="grid">
        <div className="col yes">
          <div className="h">✓ B2donto</div>
          <h3>{yes.heading}</h3>
          <ul>{yes.items.map((it, i) => <li key={i}>{it}</li>)}</ul>
        </div>
        <div className="col no">
          <div className="h">✕ Sem método</div>
          <h3>{no.heading}</h3>
          <ul>{no.items.map((it, i) => <li key={i}>{it}</li>)}</ul>
        </div>
      </div>
      {footer}
    </section>
  );
}
