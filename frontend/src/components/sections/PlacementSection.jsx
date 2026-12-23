import placements from "../../data/placements.json";

export default function PlacementSection() {
  return (
    <section className="section placements" id="placements">
      <div className="container place-grid">
        <div>
          <h2>Career Excellence & Placements</h2>
          <p className="place-summary">{placements.summary}</p>
          <div className="stat-grid">
            {placements.stats.map((stat) => (
              <article key={stat.label}>
                <p>{stat.label}</p>
                <strong>{stat.value}</strong>
              </article>
            ))}
          </div>
        </div>
        <div className="partner-panel">
          <p className="partner-label">Top Hiring Partners</p>
          <ul>
            {placements.partners.map((partner) => (
              <li key={partner}>{partner}</li>
            ))}
          </ul>
          <div className="place-note">
            <span className="material-symbols-outlined" aria-hidden="true">rocket_launch</span>
            <p>{placements.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
