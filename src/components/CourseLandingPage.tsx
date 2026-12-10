import { course, CTA_DESTINATION } from '@/config/program';

const Cta = ({ children }: { children: string }) => <a className="cta" href={CTA_DESTINATION}>{children}</a>;
const Video = ({ label }: { label: string }) => <div className="video" role="region" aria-label={label}>Video</div>;
const Header = ({ title, description, light = false }: { title: string; description?: string; light?: boolean }) => <header className={`section-header ${light ? 'light' : ''}`}><h2>{title}</h2>{description && <p>{description}</p>}</header>;
const Visual = ({ label, dark = false }: { label: string; dark?: boolean }) => <div className={`visual ${dark ? 'visual-dark' : ''}`} role="img" aria-label={`${label} image placeholder`}><span aria-hidden="true" className="printer-art"><i /><b /><em /></span><small>{label}</small></div>;

export function CourseLandingPage() {
  const headlineWords = course.hero.headline.split(' ');

  return <main>
    <div className="announcement">
      <strong>{course.brand}</strong>
      <span>4-hour course</span>
    </div>
    <section className="hero dark"><div className="wrap">
      <div className="wordmark" aria-label={course.brand}><span>3D</span><strong>PRINTING <i>MILLIONAIRE</i></strong></div>
      <h1><span>{headlineWords.slice(0, 6).join(' ')}</span>{' '}{headlineWords.slice(6).join(' ')}</h1>
      <p>{course.hero.description}</p><Video label="Course introduction video" /><Cta>{course.hero.cta}</Cta>
    </div></section>
    <section className="section cream reviews" aria-label="Results and reviews"><div className="wrap"><div className="review-placeholder" aria-hidden="true"><span /><span /><span /></div></div></section>
    <section className="section sand comparison"><div className="wrap"><Header title={course.transformation.heading} /><div className="compare-grid">
      <article className="compare-card"><h3>BEFORE</h3>{course.transformation.before.map(x => <p key={x}><i>×</i><b>{x}</b></p>)}</article><span className="versus" aria-hidden="true">VS</span><article className="compare-card after"><h3>AFTER — Your Business Roadmap</h3>{course.transformation.after.map(x => <p key={x}><i>✓</i><b>{x}</b></p>)}</article>
    </div><div className="center"><Cta>{course.hero.cta}</Cta><p className="fine">{course.transformation.disclaimer}</p></div></div></section>
    <section className="section cream"><div className="wrap"><Header title={course.opportunities.heading} description={course.opportunities.description} /><div className="opportunity-grid">{course.opportunities.items.map(([n,t,industry,d]) => <article className="opportunity" key={n}><Visual label={t} /><div><span>{n}</span><small>INDUSTRY: {industry}</small><h3>{t}</h3><p>{d}</p></div></article>)}</div><div className="center"><Cta>{course.opportunities.cta}</Cta></div></div></section>
    <section className="section sand"><div className="wrap"><Header title={course.pillars.heading} description={course.pillars.description} /><div className="pillar-grid">{course.pillars.items.map(([t,d], i) => <article key={t}><span>0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
    <section className="section cream"><div className="wrap split"><div><Header title={course.practical.heading} description={course.practical.description} /></div><Visual label="3D printing equipment and product creation" /></div></section>
    <section className="section dark experience"><div className="wrap"><Header light title={course.experience.heading} description={course.experience.description} /><Video label="Course experience video" /><div className="center"><Cta>{course.experience.cta}</Cta></div></div></section>
    <section className="section cream audience"><div className="wrap"><Header title={course.audience.heading} description={course.audience.description} /><h3 className="subheading">{course.audience.subheading}</h3><div className="audience-grid">{course.audience.items.map(([n,t,d]) => <article key={n}><span>{n}</span><h4>{t}</h4><p>{d}</p></article>)}</div></div></section>
    <section className="section cream faq">
      <div className="wrap">
        <Header title="Frequently Asked Questions" />
        <div className="faq-list">
          {course.faqs.map(([question, answer], index) => (
            <details key={question}>
              <summary>{index + 1}. {question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <div className="faq-action center"><Cta>{course.final.cta}</Cta></div>
      </div>
    </section>
    <section className="section dark final">
      <div className="wrap narrow center">
        <Header light title={course.final.heading} description={course.final.description} />
        <p><strong>{course.final.emphasis}</strong></p>
        <ul>{course.final.points.map(point => <li key={point}>{point}</li>)}</ul>
        <p><strong>{course.final.close}</strong></p>
        <Cta>{course.final.cta}</Cta>
      </div>
      <div id="enrolment-pending" className="pending" aria-label="Enrollment integration status">Course enrolment destination pending.</div>
    </section>
  </main>;
}
