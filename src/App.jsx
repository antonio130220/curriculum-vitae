import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { copy, persistLang, readStoredLang } from "./copy.js";
import { CircuitAccent, MailIcon, Motif, PhoneIcon, PinIcon, PrinterIcon, XIcon } from "./motifs.jsx";
import PrintCv from "./PrintCv.jsx";

const SPRING = { type: "spring", stiffness: 320, damping: 28 };

const TILES = [
  { id: "profile", motif: "profile", tone: "ink", span: "profile", index: "01" },
  { id: "education", motif: "education", tone: "paper", span: "education", index: "02" },
  { id: "tutoring", motif: "tutoring", tone: "sand", span: "tutoring", index: "03" },
  { id: "ai", motif: "ai", tone: "ink", span: "ai", index: "04" },
  { id: "hobbies", motif: "hobbies", tone: "paper", span: "hobbies", index: "05" },
  { id: "skills", motif: "skills", tone: "sand", span: "skills", index: "06" },
  { id: "contact", motif: "contact", tone: "paper", span: "contact", index: "07" },
];

function tileCopy(id, t) {
  switch (id) {
    case "profile":
      return {
        kicker: t.location,
        title: "António Gonga",
        teaser: t.subtitleShort,
      };
    case "education":
      return { title: t.educationTitle, teaser: t.educationTeaser, metric: t.educationMetric };
    case "tutoring":
      return { title: t.tutoringClosed, teaser: t.tutoringTeaser };
    case "ai":
      return { title: t.aiClosed, teaser: t.aiTeaser };
    case "hobbies":
      return { title: t.hobbiesClosed, teaser: t.hobbiesTeaser };
    case "skills":
      return { title: t.skillsClosed, teaser: t.skillsTeaser };
    case "contact":
      return { title: t.contactClosed, teaser: t.contactTeaser };
    default:
      return { title: "", teaser: "" };
  }
}

function sheetMeta(id, t) {
  switch (id) {
    case "profile":
      return { eyebrow: t.profileTitle, title: "António Gonga" };
    case "education":
      return { eyebrow: t.educationTitle, title: t.educationTitle };
    case "tutoring":
      return { eyebrow: t.exp1Meta, title: t.exp1Title };
    case "ai":
      return { eyebrow: t.exp2Meta, title: t.exp2Title };
    case "hobbies":
      return { eyebrow: t.hobbiesTitle, title: t.hobbiesTitle };
    case "skills":
      return { eyebrow: t.skillsClosed, title: t.skillsClosed };
    default:
      return { eyebrow: t.contactTitle, title: t.contactClosed };
  }
}

function IconBadge({ name }) {
  return (
    <span className="icon-badge">
      <Motif name={name} />
    </span>
  );
}

function TileIndex({ index, extra }) {
  return (
    <span className="tile-index">
      <span>
        {index}
        {extra ? ` · ${extra}` : ""}
      </span>
      <span className="tile-expand" aria-hidden="true">
        ↗
      </span>
    </span>
  );
}

function TileFace({ id, index, t }) {
  const item = tileCopy(id, t);

  if (id === "contact") {
    return (
      <div className="contact-tile">
        <div className="tile-top">
          <IconBadge name="contact" />
          <TileIndex index={index} />
        </div>
        <div className="contact-tile-row">
          <div className="tile-copy">
            <h2 className="tile-title">{item.title}</h2>
            <p className="tile-teaser">{item.teaser}</p>
          </div>
          <div className="contact-tile-meta">
            <span className="contact-chip">antoniogonga041@gmail.com</span>
            <span className="contact-chip">+244 949 931 679</span>
            <span className="contact-chip">@antnio_gonga</span>
            <span className="contact-expand" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
        <span className="sr-only">{t.tapOpen}</span>
      </div>
    );
  }

  return (
    <>
      {id === "profile" ? <CircuitAccent /> : null}
      <div className="tile-top">
        <IconBadge name={id} />
        <TileIndex index={index} extra={id === "profile" ? item.kicker : null} />
      </div>
      <div className="tile-copy">
        <h2 className={id === "profile" ? "tile-title is-hero" : "tile-title"}>{item.title}</h2>
        {id === "profile" ? (
          <div className="hero-footer">
            <p className="tile-teaser">{item.teaser}</p>
            <span className="hero-cta">{t.exploreProfile}</span>
          </div>
        ) : (
          <>
            <p className="tile-teaser">{item.teaser}</p>
            {item.metric ? <p className="tile-metric">{item.metric}</p> : null}
          </>
        )}
      </div>
      <span className="sr-only">{t.tapOpen}</span>
    </>
  );
}

function ContactAction({ href, icon, label, value, external, onCopy, copyLabel, wide }) {
  const content = (
    <>
      <span className="contact-action-top">
        {icon}
        <span>{label}</span>
      </span>
      <strong>{value}</strong>
    </>
  );

  if (onCopy) {
    return (
      <div className={wide ? "contact-action is-wide" : "contact-action"}>
        <a href={href}>{content}</a>
        <button type="button" className="copy-btn" onClick={onCopy}>
          {copyLabel}
        </button>
      </div>
    );
  }

  return (
    <a
      className={wide ? "contact-action is-wide" : "contact-action"}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}

function ContactActions({ t, copied, onCopyEmail, includePlace }) {
  return (
    <div className={includePlace ? "contact-actions is-quad" : "contact-actions is-profile"}>
      <ContactAction
        href="mailto:antoniogonga041@gmail.com"
        icon={<MailIcon />}
        label={t.emailLabel}
        value="antoniogonga041@gmail.com"
        onCopy={onCopyEmail}
        copyLabel={copied ? t.copied : t.copyEmail}
        wide={!includePlace}
      />
      <ContactAction href="tel:+244949931679" icon={<PhoneIcon />} label={t.callCta} value="+244 949 931 679" />
      <ContactAction
        href="https://x.com/antnio_gonga"
        icon={<XIcon />}
        label={t.xLabel}
        value="@antnio_gonga"
        external
      />
      {includePlace ? (
        <div className="contact-action">
          <span className="contact-action-top">
            <PinIcon />
            <span>{t.placeLabel}</span>
          </span>
          <strong>{t.locationFull}</strong>
        </div>
      ) : null}
    </div>
  );
}

function ExpandedBody({ id, t }) {
  if (id === "profile") {
    return (
      <>
        <p className="sheet-lead">{t.subtitle}</p>
        <p className="sheet-body">{t.profile}</p>
      </>
    );
  }

  if (id === "education") {
    return (
      <ol className="stack-list">
        <li>
          <p className="mono">{t.edu1Date}</p>
          <h3>ISPTEC — Instituto Superior Politécnico de Tecnologias e Ciências</h3>
          <p>{t.edu1Degree}</p>
          <p className="muted">Luanda, Angola</p>
        </li>
        <li>
          <p className="mono">2023</p>
          <h3>Universidade Oscar Ribas</h3>
          <p>{t.edu2Degree}</p>
          <p className="muted">Luanda, Angola</p>
        </li>
        <li>
          <p className="mono">2019 – 2023</p>
          <h3>Instituto Politécnico n.º 699 — Humpata</h3>
          <p>{t.edu3Degree}</p>
          <p className="muted">Humpata, Angola</p>
          <ul className="grade-list">
            <li>{t.tagAverage}</li>
            <li>{t.tagInternship}</li>
            <li>{t.tagPap}</li>
            <li>{t.tagElectronics}</li>
            <li>{t.tagTelecom}</li>
            <li>{t.tagProject}</li>
          </ul>
        </li>
      </ol>
    );
  }

  if (id === "tutoring") {
    return (
      <>
        <p className="sheet-body">{t.exp1Bullet1}</p>
        <p className="sheet-body">{t.exp1Bullet2}</p>
        <ul className="chip-list">
          {t.tutoringSubjects.map((subject) => (
            <li key={subject}>{subject}</li>
          ))}
        </ul>
      </>
    );
  }

  if (id === "ai") {
    return (
      <>
        <p className="sheet-body">{t.exp2Bullet1}</p>
        <p className="sheet-body">{t.exp2Bullet2}</p>
        <ul className="chip-list">
          <li>Grok Bot</li>
          <li>Hugging Face → Google Drive</li>
          <li>Cloud / Mobile</li>
        </ul>
      </>
    );
  }

  if (id === "hobbies") {
    return (
      <div className="hobby-grid">
        <section>
          <h3>{t.hobbyLabTitle}</h3>
          <p>{t.hobbyLab}</p>
        </section>
        <section>
          <h3>{t.hobbyChessTitle}</h3>
          <p>{t.hobbyChess}</p>
        </section>
        <section>
          <h3>{t.hobbyGymTitle}</h3>
          <p>{t.hobbyGym}</p>
        </section>
      </div>
    );
  }

  if (id === "skills") {
    return (
      <div className="skill-columns">
        <section>
          <h3>{t.skillsSoftwareLabel}</h3>
          <ul className="chip-list">
            {t.softwareItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>{t.skillsEngineeringLabel}</h3>
          <ul className="chip-list">
            {t.engineeringItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>{t.languagesTitle}</h3>
          <ul className="chip-list">
            <li>{t.langPt}</li>
            <li>{t.langEn}</li>
          </ul>
        </section>
      </div>
    );
  }

  return <p className="sheet-lead">{t.contactTeaser}</p>;
}

export default function App() {
  const reduceMotion = useReducedMotion();
  const [lang, setLang] = useState(readStoredLang);
  const [openId, setOpenId] = useState(null);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef(null);
  const lastTileIdRef = useRef(null);
  const t = copy[lang];
  const spring = reduceMotion ? { duration: 0.01 } : SPRING;

  const openTile = useMemo(() => TILES.find((tile) => tile.id === openId) ?? null, [openId]);
  const openMeta = openTile ? sheetMeta(openTile.id, t) : null;

  useEffect(() => {
    document.documentElement.lang = lang;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t.description);
    persistLang(lang);
  }, [lang, t.description]);

  useEffect(() => {
    if (!openId) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event) {
      if (event.key === "Escape") setOpenId(null);
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      document.querySelector(`[data-tile="${lastTileIdRef.current}"]`)?.focus();
    };
  }, [openId]);

  async function copyEmail() {
    const value = "antoniogonga041@gmail.com";
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">
        {t.skip}
      </a>

      <LayoutGroup>
        <div className={openId ? "site is-open" : "site"}>
          <header className="dock">
            <div className="dock-inner">
              <a className="brand" href="#conteudo">
                António Gonga
              </a>
              <div className="lang-switch" role="group" aria-label="Idioma / Language">
                <button
                  type="button"
                  className={lang === "pt" ? "lang-btn is-active" : "lang-btn"}
                  aria-pressed={lang === "pt"}
                  onClick={() => setLang("pt")}
                >
                  PT
                </button>
                <button
                  type="button"
                  className={lang === "en" ? "lang-btn is-active" : "lang-btn"}
                  aria-pressed={lang === "en"}
                  onClick={() => setLang("en")}
                >
                  EN
                </button>
              </div>
              <button type="button" className="print-btn" onClick={() => window.print()}>
                <PrinterIcon />
                <span>{t.print}</span>
              </button>
            </div>
          </header>

          <main id="conteudo" className="canvas">
            <div className="bento">
              {TILES.map((tile) => {
                const selected = openId === tile.id;
                if (selected) {
                  return (
                    <div
                      key={tile.id}
                      className={`tile span-${tile.span} is-placeholder`}
                      aria-hidden="true"
                    />
                  );
                }

                return (
                  <motion.button
                    key={tile.id}
                    type="button"
                    data-tile={tile.id}
                    layoutId={reduceMotion ? undefined : `tile-${tile.id}`}
                    className={`tile tone-${tile.tone} span-${tile.span}`}
                    onClick={() => {
                      lastTileIdRef.current = tile.id;
                      setOpenId(tile.id);
                    }}
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                    transition={spring}
                    aria-haspopup="dialog"
                    aria-expanded={false}
                  >
                    <TileFace id={tile.id} index={tile.index} t={t} />
                  </motion.button>
                );
              })}
            </div>
          </main>
        </div>

        <AnimatePresence>
          {openTile ? (
            <motion.div className="overlay" role="presentation" key="overlay">
              <motion.button
                type="button"
                className="backdrop"
                aria-label={t.close}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.22 }}
                onClick={() => setOpenId(null)}
              />
              <motion.div
                layoutId={reduceMotion ? undefined : `tile-${openTile.id}`}
                className="sheet"
                role="dialog"
                aria-modal="true"
                aria-labelledby="sheet-title"
                transition={spring}
              >
                <motion.div
                  className="sheet-frame"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.2, delay: reduceMotion ? 0 : 0.08 }}
                >
                  <header className="sheet-header">
                    <div className="sheet-heading">
                      <IconBadge name={openTile.id} />
                      <div>
                        <p className="sheet-kicker">{openMeta.eyebrow}</p>
                        <h2 id="sheet-title">{openMeta.title}</h2>
                      </div>
                    </div>
                    <button
                      ref={closeRef}
                      type="button"
                      className="sheet-close"
                      onClick={() => setOpenId(null)}
                    >
                      <span aria-hidden="true">×</span>
                      <span className="sr-only">{t.close}</span>
                    </button>
                  </header>
                  <div className="sheet-inner">
                    <ExpandedBody id={openTile.id} t={t} />
                  </div>
                  {openTile.id === "profile" || openTile.id === "contact" ? (
                    <footer className="sheet-footer">
                      <ContactActions
                        t={t}
                        copied={copied}
                        onCopyEmail={copyEmail}
                        includePlace={openTile.id === "contact"}
                      />
                    </footer>
                  ) : null}
                </motion.div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </LayoutGroup>

      <PrintCv t={t} />
    </>
  );
}
