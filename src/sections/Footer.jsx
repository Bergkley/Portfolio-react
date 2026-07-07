export function Footer({ copy }) {
  return (
    <footer className="site-footer">
      <p>{copy.footer}</p>
      <a href="#home" className="back-to-top" aria-label={copy.aria.backToTop}>
        <i className="bx bx-up-arrow-alt" aria-hidden="true" />
      </a>
    </footer>
  );
}
