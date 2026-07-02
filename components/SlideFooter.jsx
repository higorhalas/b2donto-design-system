/* SlideFooter.jsx — pinned bottom strip used on every internal slide.
 *
 * Props:
 *   client   string
 *   manager  string
 *   page     string (e.g. "04 / 11")
 *   logoSrc  path to white symbol
 */
function SlideFooter({ client, manager, page, logoSrc }) {
  return (
    <div className="slide-footer">
      <div className="meta">
        <img src={logoSrc} alt=""/>
        <span>{client} · {manager}</span>
      </div>
      <span className="pagenum">{page}</span>
    </div>
  );
}
