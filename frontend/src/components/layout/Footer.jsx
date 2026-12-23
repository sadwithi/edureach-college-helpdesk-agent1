const FOOTER_LINKS = ["Privacy Policy", "Admissions Support", "Campus Security", "Contact Faculty"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">EduQuery</p>
          <p className="footer-copy">© 2024 University Help Desk. Providing calm clarity for every student journey.</p>
        </div>
        <div className="footer-links">
          {FOOTER_LINKS.map((label) => (
            <a key={label} href={`#${label.toLowerCase().replace(/\s+/g, "-")}`} onClick={(event) => event.preventDefault()}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
