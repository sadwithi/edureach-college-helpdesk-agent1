import { useEffect, useState } from "react";
import { scrollToSection } from "../../utils/scrollToSection";

const LINKS = [
  { id: "courses", label: "Courses" },
  { id: "admissions", label: "Admissions" },
  { id: "placements", label: "Placements" },
  { id: "faqs", label: "FAQs" },
];

export default function Navbar({ onOpenChat, onSearch }) {
  const [activeId, setActiveId] = useState("courses");
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id === "faqs" ? "faqs" : visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3] }
    );

    LINKS.forEach((link) => {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  function goTo(id) {
    setActiveId(id);
    setMenuOpen(false);
    scrollToSection(id);
  }

  function submitSearch(event) {
    event.preventDefault();
    const text = query.trim();
    if (!text) return;
    onSearch(text);
    setQuery("");
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button className="brand" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          EduQuery Help Desk
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Page sections">
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className={activeId === link.id ? "nav-link active" : "nav-link"}
              onClick={() => goTo(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          <form className="search" onSubmit={submitSearch}>
            <span className="material-symbols-outlined" aria-hidden="true">search</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search knowledge base..."
              aria-label="Search knowledge base"
            />
          </form>
          <button className="btn btn-primary" type="button" onClick={onOpenChat}>
            Student Portal
          </button>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
