/* ClosingSlide.jsx — Encerramento.
 *
 * Centred dent symbol with glow, gradient title, contact strip below.
 */
function ClosingSlide({ logoSrc, title, next, contacts }) {
  return (
    <section className="closing" data-screen-label="Encerramento">
      <div className="symbol"><img src={logoSrc} alt="B2donto"/></div>
      <h2>{title}</h2>
      <div className="next">{next}</div>
      <div className="contact">
        {contacts.map((c, i) => (
          <div key={i}>{c.label}<b>{c.value}</b></div>
        ))}
      </div>
    </section>
  );
}
