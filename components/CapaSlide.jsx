/* CapaSlide.jsx — Briefing cover slide (Slide 01)
 *
 * Static-HTML-equivalent in index.html uses the same class names.
 * Use this component when generating decks programmatically.
 *
 * Required props:
 *   deckCode    e.g. "Briefing · #BRX-2026-0142"
 *   title       JSX or string (use <span className="grad"> for accent)
 *   client      string — clinic name
 *   manager     string — gestor responsável
 *   date        string — e.g. "16 · Mai · 2026"
 *   sealSrc     path to Sistema Autoprogressivo target PNG
 */
function CapaSlide({ deckCode, title, client, manager, date, sealSrc }) {
  return (
    <section className="capa" data-screen-label="01 Capa">
      <div className="left">
        <div className="deckcode">{deckCode}</div>
        <div className="h-display">{title}</div>
        <div className="client">{client}</div>
        <div className="meta-row">
          <div>Cliente<b>{client}</b></div>
          <div>Gestor<b>{manager}</b></div>
          <div>Data<b>{date}</b></div>
        </div>
      </div>
      <div className="right">
        <img className="seal" src={sealSrc} alt="Sistema Autoprogressivo"/>
      </div>
    </section>
  );
}
