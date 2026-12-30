import Section, { CardTitle, Tags } from './common/SectionHeader';
import { completedCount, employer, location, profile, focus, education } from '../data/portfolio';

function ExperienceCard({company, responsibilities}) {
  return <article className="card experience">
    <div>
      <span className="working">Currently working</span>
      <h3>{company}</h3>
      <strong>Information Technology · {location}</strong>
      <p>{profile.experience}</p>
      <Tags items={['React','TypeScript','Python','FastAPI','SQL Server','LDAP','FortiGate','FortiClient']} />
    </div>
    <div className="work-list">
      <h4>{completedCount} completed enterprise projects</h4>
      {responsibilities.map(group => <div className="work-area" key={group.title}>
        <h4>{group.title}</h4>
        <ul className="bullets">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
      </div>)}
    </div>
  </article>;
}

export function Experience() {
  return <Section id="experience" title="Work Experience">
    <ExperienceCard company={employer} responsibilities={profile.responsibilities} />
  </Section>;
}

export function Focus() {
  return <Section id="focus" title="Current Professional Focus" description={profile.focus}>
    <div className="cards">{focus.map(item => <article key={item.title} className="card">
      <CardTitle {...item} /><p>{item.text}</p>
    </article>)}</div>
  </Section>;
}

export function Education() {
  return <Section id="education" title="Education">
    <ol className="timeline">{education.map(([date,title,school,detail]) =>
      <li key={title}><strong>{date}</strong><div><h3>{title}</h3><p>{school}</p>{detail && <p>{detail}</p>}</div></li>)}</ol>
  </Section>;
}
