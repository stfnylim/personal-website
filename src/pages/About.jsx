import { Link } from 'react-router-dom';
import styles from './About.module.css';

const skills = {
  'Pipeline & Rendering': [
    'Deadline', 'ftrack', 'ShotGrid / Flow', 'Perforce', 'Git', 'REST services',
    'Golaem', 'Alembic', 'glTF', 'OpenEXR', 'Publishing Pipelines', 'Validator Frameworks',
  ],
  'Languages': [
    'Python', 'JavaScript / TypeScript', 'MEL', 'PyMEL', 'Bash / Shell', 'HLSL / GLSL', 'C++', 'C#',
  ],
  'DCC & Engines': [
    'Maya', 'Houdini', 'Cinema 4D', 'Unreal Engine 5', 'Nuke', 'V-Ray', 'OpenRV', 'Unity',
  ],
  'Web & XR': [
    'React', 'three.js', 'WebXR', 'Meta Quest',
  ],
  'AI & ML': [
    'MCP (Model Context Protocol)', 'LLM Integration', 'Ollama',
    'Claude API', 'PyTorch', 'scikit-learn',
  ],
};

export default function About() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>About</h1>
      </header>

      <div className={styles.twoCol}>
        {/* ── Bio ── */}
        <section className={styles.bio}>
          <h2 className={styles.sectionHeading}>Background</h2>
          <p>
            I'm a Pipeline Technical Director at <strong>MakeMake Entertainment</strong>, where I've
            built publish, render and review tools for Maya, Houdini and Unreal since 2022. I like
            turning messy production handoffs into tools artists can rely on.
          </p>
          <p>
            Right now I look after Unreal rendering on the Deadline farm for Cosm's 360-degree dome
            version of Star Wars: A New Hope, including automatic 360 stitching, dailies and seated
            VR review. Before that I worked on Cosm's dome versions of The Matrix, Willy Wonka &amp;
            the Chocolate Factory and Harry Potter and the Sorcerer's Stone, along with Golaem crowd
            publishing and other Maya pipeline tools.
          </p>
          <p>
            I am open to Pipeline TD and Lead roles where I can stay close to both the artists and
            the engineering problems. My full resume is on the <Link to="/resume">Resume</Link> page.
          </p>

          <div className={styles.ctaLinks}>
            <a href="/Stephanie_Lim_Resume.pdf" className={styles.ctaBtn}>Download Resume ↓</a>
            <a href="https://www.linkedin.com/in/stfnylim/" target="_blank" rel="noopener noreferrer" className={styles.ctaLink}>LinkedIn</a>
          </div>
        </section>

        {/* ── Skills ── */}
        <section className={styles.skills}>
          <h2 className={styles.sectionHeading}>Skills & Tools</h2>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className={styles.skillGroup}>
              <h3 className={styles.skillCategory}>{category}</h3>
              <div className={styles.skillList}>
                {items.map((item) => (
                  <span key={item} className={styles.skillPill}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
