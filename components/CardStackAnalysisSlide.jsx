/* CardStackAnalysisSlide.jsx
 * Analysis slide pattern: lateral Card Stack (you-are-here) + main findings grid.
 * Used for slides 4..8 of the Briefing Raio-X (one per axis).
 *
 * Props:
 *   axes      [{ id, label }]                  — all stack items
 *   active    id of currently active axis
 *   title     JSX — h2 of the analysis
 *   findings  array of { kind: 'good'|'bad', tag, title, note }
 */
function CardStackAnalysisSlide({ axes, active, title, axisLabel, findings, footer }) {
  return (
    <section className="analysis" data-screen-label={`Análise · ${axisLabel}`}>
      <div className="stack">
        <div className="slide-eyebrow" style={{ marginBottom: 4 }}>Eixos</div>
        {axes.map(a => (
          <div key={a.id} className={`item ${a.id === active ? 'active' : ''}`}>
            <div className="num">{a.num}</div>
            <div className="nm" dangerouslySetInnerHTML={{ __html: a.label }} />
          </div>
        ))}
      </div>
      <div className="content">
        <div className="head">
          <div className="axis">{axisLabel}</div>
          <h2>{title}</h2>
        </div>
        <div className="findings">
          {findings.map((f, i) => (
            <div className={`card ${f.kind}`} key={i}>
              <div className="tag">{f.kind === 'good' ? '✓ Positivo' : '✕ Crítico'}</div>
              <div className="t">{f.title}</div>
              <div className="n">{f.note}</div>
            </div>
          ))}
        </div>
      </div>
      {footer}
    </section>
  );
}
