/* RadialHubSlide.jsx — Plano de Ação with hub + orbiting cards.
 *
 * Signature B2donto layout for showing a method or plan with 6 frentes.
 * Cards are coloured by priority (urgent · important · default/crescimento).
 *
 * Props:
 *   eyebrow, title — strings
 *   cards — array of { num, text, side: 'left'|'right', priority?: 'urgent'|'important' }
 *           Use 6 cards (3 left + 3 right) for best layout.
 *   logoSrc — path to dent symbol PNG (gradient)
 */
function RadialHubSlide({ eyebrow, title, cards, logoSrc, footer }) {
  const left = cards.filter(c => c.side === 'left');
  const right = cards.filter(c => c.side === 'right');
  // Interleave: row1 left/right, row2 left/right, ...
  const rows = [];
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    if (left[i]) rows.push({ ...left[i], side: 'left' });
    if (right[i]) rows.push({ ...right[i], side: 'right' });
  }
  return (
    <section className="plan" data-screen-label="Plano de Ação">
      <div className="head">
        <div className="left">
          <div className="eyebrow">{eyebrow}</div>
          <h2>{title}</h2>
        </div>
        <div className="right">
          Legenda · <span style={{ color: '#FF7090' }}>URGENTE</span> ·{' '}
          <span style={{ color: '#FFC857' }}>IMPORTANTE</span> ·{' '}
          <span style={{ color: '#00E1C3' }}>CRESCIMENTO</span>
        </div>
      </div>
      <div className="hub-stage">
        <Spirograph />
        <Connectors />
        <div className="hub-center"><img src={logoSrc} alt=""/></div>
        <div className="hub-cards">
          {rows.map((c, i) => (
            <div key={i} className={`hub-card ${c.side === 'right' ? 'right' : ''} ${c.priority || ''}`}>
              <span className="num">{c.num}</span>
              <span className="txt">{c.text}</span>
            </div>
          ))}
        </div>
      </div>
      {footer}
    </section>
  );
}

function Spirograph() {
  const ellipses = [];
  for (let r = 0; r < 180; r += 15) ellipses.push(<ellipse key={`b${r}`} cx="0" cy="0" rx="85" ry="35" transform={`rotate(${r})`}/>);
  const cyans = [];
  for (let r = 7; r < 90; r += 15) cyans.push(<ellipse key={`c${r}`} cx="0" cy="0" rx="75" ry="25" transform={`rotate(${r})`}/>);
  return (
    <div className="spirograph">
      <svg viewBox="-100 -100 200 200">
        <g fill="none" stroke="rgba(74,108,247,0.45)" strokeWidth="0.3">{ellipses}</g>
        <g fill="none" stroke="rgba(0,225,195,0.25)" strokeWidth="0.25">{cyans}</g>
      </svg>
    </div>
  );
}

function Connectors() {
  return (
    <div className="connectors">
      <svg viewBox="0 0 100 56.25" preserveAspectRatio="none">
        <line x1="22" y1="15" x2="50" y2="28"/>
        <line x1="22" y1="28" x2="50" y2="28"/>
        <line x1="22" y1="41" x2="50" y2="28"/>
        <line x1="50" y1="28" x2="78" y2="15"/>
        <line x1="50" y1="28" x2="78" y2="28"/>
        <line x1="50" y1="28" x2="78" y2="41"/>
      </svg>
    </div>
  );
}
