import { scrollToSection } from "../../utils/scrollToSection";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAi-RhMSSC3KzIVGrHM23Yv4Va3F6I1b5aPzcReLAtHRL716hwmTvLOgCs96ZyVqtAy-5uVK7lCaraHP6Nf0ZYLeftNxK5lMEPIKVo_IgENBkEntCjrqnqCZWIGSepxjcGcU1zE-V0v0PVwFq_BFOrLDRV9sqcSydARhhqAc8RZ0CdA5JCdkVqiyXV3siJLSnn5ljpzrBKPt8oErXICjXq6BAwTUDIe_33d9wdHG4M9f_WQ4xE1Dg7_Tj-zpCBq08sjBGOvnd0KFbLg";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Intelligent Guidance</p>
          <h1>Your Academic Journey Starts Here</h1>
          <p className="lede">
            Navigate the complexities of university life with EduQuery. Our AI-powered help desk provides instant
            clarity on courses, admissions, and careers, tailored specifically for your future.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" type="button" onClick={() => scrollToSection("courses")}>
              Explore Programs
            </button>
            <button className="btn btn-ghost btn-lg" type="button" onClick={() => scrollToSection("admissions")}>
              View Admission Guide
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src={HERO_IMAGE}
            alt="Students collaborating in a bright campus lounge"
          />
          <div className="hero-badge">
            <span className="badge-icon material-symbols-outlined" aria-hidden="true">verified</span>
            <span>
              <strong>UGC Accredited</strong>
              <small>Top Tier Institution</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
