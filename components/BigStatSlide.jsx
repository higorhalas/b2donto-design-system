/* BigStatSlide.jsx — Hero-number slide (e.g. "23×")
 *
 * Props:
 *   eyebrow   string — uppercase context (e.g. "4 anos · 300+ clínicas")
 *   number    JSX — the hero numeral; use <sup>×</sup> for multipliers
 *   label     string — supporting sentence
 *   note      string — small tagline below
 */
function BigStatSlide({ eyebrow, number, label, note, footer }) {
  return (
    <section className="bigstat" data-screen-label="Hero stat">
      <div className="slide-eyebrow">{eyebrow}</div>
      <div className="number">{number}</div>
      <div className="label">{label}</div>
      {note && <div className="note">{note}</div>}
      {footer}
    </section>
  );
}
