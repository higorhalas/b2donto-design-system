/* ProvocacaoSlide.jsx — Big-quote provocation slide.
 *
 * Voice rule: every provocação confronts a belief, never asks softly.
 * Wrap the punch word in <span className="b2d-text-gradient">.
 *
 * Props:
 *   quote       JSX — main statement
 *   attribution string — uppercased footnote
 */
function ProvocacaoSlide({ quote, attribution, footer }) {
  return (
    <section className="provocacao" data-screen-label="Provocação">
      <div className="slide-eyebrow">Provocação</div>
      <div className="quote">{quote}</div>
      <div className="attribution">{attribution}</div>
      {footer}
    </section>
  );
}
