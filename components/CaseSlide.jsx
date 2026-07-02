/* CaseSlide.jsx — Client case study (Dra. Thaís etc).
 *
 * The signature B2donto case slide always shows R$ values with cifras.
 * Apply the .grad class to the highest-impact number for a gradient text.
 *
 * Props:
 *   name, role, quote — strings
 *   stats — array of { value, label, gradient? }
 */
function CaseSlide({ eyebrow = 'Caso real · clínica parceira', name, role, quote, stats, footer }) {
  return (
    <section className="case-slide" data-screen-label={`Caso · ${name}`}>
      <div className="left">
        <div className="slide-eyebrow">{eyebrow}</div>
        <div className="name">{name}</div>
        <div className="role">{role}</div>
        <div className="quote">{quote}</div>
      </div>
      <div className="stats">
        {stats.map((s, i) => (
          <div className="stat" key={i}>
            <div className={`v ${s.gradient ? 'grad' : ''}`}>{s.value}</div>
            <div className="l">{s.label}</div>
          </div>
        ))}
      </div>
      {footer}
    </section>
  );
}
