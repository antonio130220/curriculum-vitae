export default function PrintCv({ t }) {
  return (
    <article className="print-cv" aria-hidden="true">
      <header className="masthead">
        <h1>António Gonga</h1>
        <p className="subtitle">{t.subtitle}</p>
        <p className="contact-row">
          <span>Morro Bento, Luanda, Angola</span>
          <span className="sep" aria-hidden="true">
            ·
          </span>
          <a href="tel:+244949931679">+244 949 931 679</a>
          <span className="sep" aria-hidden="true">
            ·
          </span>
          <a href="mailto:antoniogonga041@gmail.com">antoniogonga041@gmail.com</a>
          <span className="sep" aria-hidden="true">
            ·
          </span>
          <a href="https://x.com/antnio_gonga">X @antnio_gonga</a>
        </p>
      </header>

      <section className="block">
        <h2>{t.profileTitle}</h2>
        <p className="profile">{t.profile}</p>
      </section>

      <section className="block">
        <h2>{t.educationTitle}</h2>
        <ol className="education">
          <li>
            <div className="edu-row">
              <h3>ISPTEC — Instituto Superior Politécnico de Tecnologias e Ciências</h3>
              <p className="edu-date">{t.edu1Date}</p>
            </div>
            <div className="edu-row">
              <p className="edu-degree">{t.edu1Degree}</p>
              <p className="edu-place">Luanda, Angola</p>
            </div>
          </li>
          <li>
            <div className="edu-row">
              <h3>Universidade Oscar Ribas</h3>
              <p className="edu-date">2023</p>
            </div>
            <div className="edu-row">
              <p className="edu-degree">{t.edu2Degree}</p>
              <p className="edu-place">Luanda, Angola</p>
            </div>
          </li>
          <li>
            <div className="edu-row">
              <h3>Instituto Politécnico n.º 699 — Humpata</h3>
              <p className="edu-date">2019 – 2023</p>
            </div>
            <div className="edu-row">
              <p className="edu-degree">{t.edu3Degree}</p>
              <p className="edu-place">Humpata, Angola</p>
            </div>
            <p className="edu-highlights">{t.edu3Highlights}</p>
          </li>
        </ol>
      </section>

      <section className="block">
        <h2>{t.experienceTitle}</h2>
        <ol className="experience">
          <li>
            <div className="edu-row">
              <h3>{t.exp1Title}</h3>
              <p className="edu-date">{t.exp1Meta}</p>
            </div>
            <ul className="role-points">
              <li>{t.exp1Bullet1}</li>
              <li>{t.exp1Bullet2}</li>
            </ul>
          </li>
          <li>
            <div className="edu-row">
              <h3>{t.exp2Title}</h3>
              <p className="edu-date">{t.exp2Meta}</p>
            </div>
            <ul className="role-points">
              <li>{t.exp2Bullet1}</li>
              <li>{t.exp2Bullet2}</li>
            </ul>
          </li>
        </ol>
      </section>

      <section className="block">
        <h2>{t.skillsTitle}</h2>
        <p className="skill-row">
          <strong>{t.skillsSoftwarePrintLabel}</strong> <span>{t.skillsSoftware}</span>
        </p>
        <p className="skill-row">
          <strong>{t.skillsEngineeringPrintLabel}</strong> <span>{t.skillsEngineering}</span>
        </p>
      </section>

      <section className="block">
        <h2>{t.languagesTitle}</h2>
        <p className="languages">{t.languages}</p>
      </section>
    </article>
  );
}
