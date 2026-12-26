import resume from '../data/resume.json';
import styles from './Resume.module.css';

const PDF_PATH = '/Stephanie_Lim_Resume.pdf';

function Bullets({ items }) {
  return (
    <ul className={styles.bullets}>
      {items.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );
}

export default function Resume() {
  const { experience: exp } = resume;

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>{resume.title}</p>
        <h1 className={styles.title}>{resume.name}</h1>
        <nav className={styles.contact} aria-label="Contact">
          {resume.contact.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <p className={styles.summary}>{resume.summary}</p>
        <a href={PDF_PATH} className={styles.download} download>
          Download PDF ↓
        </a>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Highlights</h2>
        <Bullets items={resume.highlights} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Production credits</h2>
        <p className={styles.note}>{resume.credits.intro}</p>
        <ul className={styles.credits}>
          {resume.credits.items.map(({ title, note, when }) => (
            <li key={title}>
              <span className={styles.creditTitle}>{title}</span>
              <span className={styles.creditMeta}> ({note}), {when}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Skills</h2>
        <dl className={styles.skills}>
          {resume.skills.map(({ label, text }) => (
            <div key={label} className={styles.skillRow}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Experience</h2>
        <p className={styles.job}>
          <strong>{exp.company}</strong>, {exp.role}
          <span className={styles.jobMeta}> · {exp.place} · {exp.dates}</span>
        </p>
        {exp.areas.map(({ heading, bullets }) => (
          <div key={heading} className={styles.area}>
            <h3 className={styles.areaHeading}>{heading}</h3>
            <Bullets items={bullets} />
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Personal projects</h2>
        <ul className={styles.bullets}>
          {resume.projects.map(({ name, meta, text, link }) => (
            <li key={name}>
              <strong>{name}</strong> ({meta}): {text}
              {link && (
                <>
                  {' '}
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Education and training</h2>
        <ul className={styles.bullets}>
          {resume.education.map(({ name, text }) => (
            <li key={name}>
              <strong>{name}</strong>: {text}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
