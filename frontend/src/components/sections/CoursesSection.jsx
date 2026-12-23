import courses from "../../data/courses.json";

export default function CoursesSection({ onLearnMore }) {
  return (
    <section className="section section-white" id="courses">
      <div className="container">
        <div className="section-heading">
          <h2>Popular Programs</h2>
          <p>Discover market-leading courses designed to transform you into a future-ready professional.</p>
        </div>
        <div className="card-grid">
          {courses.map((course) => (
            <article key={course.id} className="info-card">
              <div className={`course-icon ${course.tone}`}>
                <span className="material-symbols-outlined" aria-hidden="true">{course.icon}</span>
              </div>
              <p className={`card-kicker ${course.tone}`}>{course.category}</p>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <button className="text-button" type="button" onClick={() => onLearnMore(course.question)}>
                Learn More
                <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
